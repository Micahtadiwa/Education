import { Mail, Phone, School as SchoolIcon, ShieldCheck, CalendarDays } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/lib/utils'
import { useAuthStore } from '@/store/auth.store'
import { ROLE_META } from '@/constants/roles'

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user)
  if (!user) return null

  const fullName = `${user.firstName} ${user.lastName}`
  const roleMeta = ROLE_META[user.role]

  const details = [
    { icon: Mail, label: 'Email', value: user.email },
    { icon: Phone, label: 'Phone', value: user.phone ?? 'Not provided' },
    { icon: SchoolIcon, label: 'School', value: user.school?.name ?? '—' },
    {
      icon: CalendarDays,
      label: 'Joined',
      value: new Date(user.createdAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Profile" description="Your public EduSphere profile." />

      <Card className="overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-primary to-accent" />
        <CardContent className="pt-0">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <Avatar className="size-24 border-4 border-card shadow-lg">
                <AvatarImage src={user.avatarUrl} alt={fullName} />
                <AvatarFallback className="text-2xl">{getInitials(fullName)}</AvatarFallback>
              </Avatar>
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">{fullName}</h2>
                  {user.isEmailVerified && (
                    <ShieldCheck className="size-5 text-accent" aria-label="Verified" />
                  )}
                </div>
                <Badge className={roleMeta.chip}>{roleMeta.label}</Badge>
              </div>
            </div>
            <Button variant="outline">Edit profile</Button>
          </div>

          {user.bio && <p className="mt-5 max-w-2xl text-sm text-muted-foreground">{user.bio}</p>}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Contact details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {details.map((d) => (
              <div key={d.label} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-lg bg-secondary text-muted-foreground">
                  <d.icon className="size-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">{d.label}</p>
                  <p className="text-sm font-medium">{d.value}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-3.5">
              <div>
                <p className="text-sm font-medium">Email verification</p>
                <p className="text-xs text-muted-foreground">Confirms account ownership.</p>
              </div>
              <Badge variant={user.isEmailVerified ? 'success' : 'warning'}>
                {user.isEmailVerified ? 'Verified' : 'Pending'}
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3.5">
              <div>
                <p className="text-sm font-medium">Two-factor authentication</p>
                <p className="text-xs text-muted-foreground">Extra layer of security.</p>
              </div>
              <Badge variant={user.isTwoFactorEnabled ? 'success' : 'secondary'}>
                {user.isTwoFactorEnabled ? 'Enabled' : 'Off'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
