import { NavLink } from 'react-router-dom'
import { PanelLeftClose, PanelLeft } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/common/Logo'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { ROLE_NAVIGATION } from '@/constants/navigation'
import { useAuthStore } from '@/store/auth.store'
import { useUIStore } from '@/store/ui.store'
import type { NavItem } from '@/types/navigation'

function SidebarLink({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const Icon = item.icon
  const link = (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
          collapsed && 'justify-center px-0',
          isActive
            ? 'bg-primary/10 text-primary'
            : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="sidebar-active"
              className="absolute inset-y-1 left-0 w-1 rounded-full bg-primary"
            />
          )}
          <Icon className="size-[1.15rem] shrink-0" />
          {!collapsed && <span className="truncate">{item.label}</span>}
          {!collapsed && item.badge != null && (
            <Badge variant="accent" className="ml-auto">
              {item.badge}
            </Badge>
          )}
        </>
      )}
    </NavLink>
  )

  if (!collapsed) return link
  return (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{item.label}</TooltipContent>
    </Tooltip>
  )
}

export function Sidebar() {
  const role = useAuthStore((s) => s.user?.role)
  const { sidebarCollapsed, toggleSidebar } = useUIStore()
  // Fall back to an empty list if the role is missing or not a known key
  // (e.g. a stale persisted role from before the role model changed), so a bad
  // value never crashes the whole app.
  const sections = (role && ROLE_NAVIGATION[role]) || []

  return (
    <aside
      className={cn(
        'hidden shrink-0 border-r border-border bg-sidebar transition-[width] duration-300 lg:flex lg:flex-col',
        sidebarCollapsed ? 'w-[76px]' : 'w-64',
      )}
    >
      <div className={cn('flex h-16 items-center px-4', sidebarCollapsed && 'justify-center px-2')}>
        <Logo showText={!sidebarCollapsed} />
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {sections.map((section, i) => (
          <div key={section.title ?? i} className="space-y-1">
            {section.title && !sidebarCollapsed && (
              <p className="px-3 pb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-muted-foreground/70">
                {section.title}
              </p>
            )}
            <AnimatePresence initial={false}>
              {section.items.map((item) => (
                <SidebarLink key={item.to} item={item} collapsed={sidebarCollapsed} />
              ))}
            </AnimatePresence>
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={toggleSidebar}
        className="flex h-12 items-center gap-2 border-t border-border px-4 text-sm text-muted-foreground hover:text-foreground"
      >
        {sidebarCollapsed ? (
          <PanelLeft className="size-5" />
        ) : (
          <>
            <PanelLeftClose className="size-5" />
            <span>Collapse</span>
          </>
        )}
      </button>
    </aside>
  )
}
