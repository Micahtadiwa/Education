import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Demo accounts mirror the frontend login hints (e.g. teacher@edusphere.co.zw).
const demoUsers: Array<{
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}> = [
  { email: 'admin@edusphere.co.zw', firstName: 'Admin', lastName: 'User', role: UserRole.ADMIN },
  { email: 'teacher@edusphere.co.zw', firstName: 'Tendai', lastName: 'Moyo', role: UserRole.TEACHER },
  { email: 'student@edusphere.co.zw', firstName: 'Rudo', lastName: 'Chikafu', role: UserRole.STUDENT },
  { email: 'parent@edusphere.co.zw', firstName: 'Farai', lastName: 'Ncube', role: UserRole.PARENT },
  { email: 'seller@edusphere.co.zw', firstName: 'Nyasha', lastName: 'Dube', role: UserRole.SELLER },
];

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  for (const u of demoUsers) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: { ...u, passwordHash, isEmailVerified: true },
    });
    console.log(`✔ seeded ${u.role.padEnd(8)} ${u.email}`);
  }
}

main()
  .then(() => console.log('🌱 Seed complete'))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
