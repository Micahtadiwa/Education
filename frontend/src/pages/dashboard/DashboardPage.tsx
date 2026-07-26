import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Wand2, ArrowRight, Store, FolderOpen } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatCard } from '@/components/common/StatCard'
import { EmptyState } from '@/components/common/EmptyState'
import { useAuthStore } from '@/store/auth.store'
import { DASHBOARD_STATS } from '@/services/mock/dashboard.mock'
import { ROLE_META } from '@/constants/roles'
import { ROUTES } from '@/constants/routes'

const QUICK_ACTIONS = [
  { label: 'Ask AI Assistant', to: ROUTES.aiAssistant, icon: Sparkles, variant: 'gradient' as const },
  { label: 'Generate Resource', to: ROUTES.aiGenerator, icon: Wand2, variant: 'outline' as const },
  { label: 'Browse Marketplace', to: ROUTES.appMarketplace, icon: Store, variant: 'outline' as const },
  { label: 'My Library', to: ROUTES.library, icon: FolderOpen, variant: 'outline' as const },
]

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  if (!user) return null

  const stats = DASHBOARD_STATS[user.role]
  const roleMeta = ROLE_META[user.role]
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-accent p-6 text-white sm:p-8"
      >
        <div className="absolute inset-0 bg-[radial-gradient(30rem_30rem_at_100%_0%,rgba(255,255,255,0.2),transparent)]" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge className="bg-white/20 text-white">{roleMeta.label}</Badge>
            <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
              {greeting}, {user.firstName} 👋
            </h1>
            <p className="mt-1 max-w-lg text-white/80">{roleMeta.description}</p>
          </div>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link to={ROUTES.aiAssistant}>
              <Sparkles /> Open AI Assistant
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard key={stat.label} {...stat} index={i} />
        ))}
      </div>

      {/* Quick actions + activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {QUICK_ACTIONS.map((action) => (
              <Button
                key={action.to}
                asChild
                variant={action.variant}
                className="w-full justify-start"
              >
                <Link to={action.to}>
                  <action.icon />
                  {action.label}
                  <ArrowRight className="ml-auto size-4" />
                </Link>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent activity</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link to={ROUTES.notifications}>View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="Your activity will appear here"
              description="Once you start teaching, learning and collaborating, recent events and insights show up in this feed."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
