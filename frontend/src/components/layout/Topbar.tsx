import { Link } from 'react-router-dom'
import { Bell, Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/common/ThemeToggle'
import { LanguageSwitch } from '@/components/common/LanguageSwitch'
import { Breadcrumbs } from './Breadcrumbs'
import { UserMenu } from './UserMenu'
import { ROUTES } from '@/constants/routes'
import { useUIStore } from '@/store/ui.store'

export function Topbar() {
  const setMobileSidebarOpen = useUIStore((s) => s.setMobileSidebarOpen)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setMobileSidebarOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </Button>

      <Breadcrumbs />

      <div className="ml-auto flex items-center gap-1.5">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search EduSphere…"
            className="h-10 w-56 rounded-full border border-input bg-secondary/60 pl-9 pr-4 text-sm outline-none transition-all focus:w-72 focus:ring-2 focus:ring-ring"
          />
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
          <Search className="size-5" />
        </Button>

        <LanguageSwitch />
        <ThemeToggle />

        <Button variant="ghost" size="icon" asChild aria-label="Notifications" className="relative">
          <Link to={ROUTES.notifications}>
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-accent ring-2 ring-background" />
          </Link>
        </Button>

        <div className="mx-1 h-6 w-px bg-border" />
        <UserMenu />
      </div>
    </header>
  )
}
