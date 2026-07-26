import { Suspense } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Logo } from '@/components/common/Logo'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { RouteFallback } from '@/components/common/LoadingScreen'
import { APP } from '@/constants/app'
import { ROUTES } from '@/constants/routes'

/** Split-screen auth layout: brand panel + form panel. */
export function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-primary via-primary to-accent p-12 text-white lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(40rem_40rem_at_120%_-10%,rgba(255,255,255,0.18),transparent)]" />
        <Logo className="relative text-white [&_span]:text-white" to={ROUTES.home} />
        <div className="relative my-auto max-w-md">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold leading-tight"
          >
            {APP.tagline}
          </motion.h2>
          <p className="mt-4 text-lg text-white/80">
            Zimbabwe&apos;s AI-powered ecosystem for teachers, students, parents and schools —
            all in one place.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              ['50K+', 'Learners'],
              ['3K+', 'Teachers'],
              ['500+', 'Schools'],
            ].map(([stat, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold">{stat}</p>
                <p className="text-sm text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-sm text-white/60">
          © {new Date().getFullYear()} {APP.name}
        </p>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col bg-background">
        <div className="flex items-center justify-between p-6">
          <Link to={ROUTES.home} className="lg:invisible">
            <Logo />
          </Link>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12">
          <div className="w-full max-w-md">
            <Suspense fallback={<RouteFallback />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
