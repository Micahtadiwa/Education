import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Sparkles, Store, MessagesSquare, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/constants/routes'
import { useUIStore } from '@/store/ui.store'
import type { LucideIcon } from 'lucide-react'

const ITEMS: { label: string; to?: string; icon: LucideIcon; action?: boolean }[] = [
  { label: 'Home', to: ROUTES.dashboard, icon: LayoutDashboard },
  { label: 'AI', to: ROUTES.aiAssistant, icon: Sparkles },
  { label: 'Market', to: ROUTES.appMarketplace, icon: Store },
  { label: 'Chats', to: ROUTES.messages, icon: MessagesSquare },
  { label: 'Menu', icon: Menu, action: true },
]

/** Bottom navigation shown on small screens only. */
export function MobileNav() {
  const setMobileSidebarOpen = useUIStore((s) => s.setMobileSidebarOpen)

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-stretch border-t border-border bg-background/90 backdrop-blur-md lg:hidden">
      {ITEMS.map((item) => {
        const Icon = item.icon
        const content = (
          <>
            <Icon className="size-[1.35rem]" />
            <span className="text-[0.65rem] font-medium">{item.label}</span>
          </>
        )
        if (item.action) {
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="flex flex-1 flex-col items-center justify-center gap-1 text-muted-foreground"
            >
              {content}
            </button>
          )
        }
        return (
          <NavLink
            key={item.label}
            to={item.to!}
            end
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center justify-center gap-1',
                isActive ? 'text-primary' : 'text-muted-foreground',
              )
            }
          >
            {content}
          </NavLink>
        )
      })}
    </nav>
  )
}
