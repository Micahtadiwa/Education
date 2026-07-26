import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/common/Logo'
import { Badge } from '@/components/ui/badge'
import { ROLE_NAVIGATION } from '@/constants/navigation'
import { useAuthStore } from '@/store/auth.store'
import { useUIStore } from '@/store/ui.store'

/** Full navigation drawer for mobile / tablet. */
export function MobileSidebar() {
  const role = useAuthStore((s) => s.user?.role)
  const { mobileSidebarOpen, setMobileSidebarOpen } = useUIStore()
  const { pathname } = useLocation()
  const sections = role ? ROLE_NAVIGATION[role] : []

  // Close the drawer whenever navigation completes.
  useEffect(() => {
    setMobileSidebarOpen(false)
  }, [pathname, setMobileSidebarOpen])

  return (
    <Dialog.Root open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
      <AnimatePresence>
        {mobileSidebarOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                className="fixed inset-y-0 left-0 z-50 flex w-[80%] max-w-xs flex-col bg-sidebar shadow-2xl lg:hidden"
              >
                <div className="flex h-16 items-center justify-between px-4">
                  <Logo />
                  <Dialog.Close className="grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-secondary">
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
                  {sections.map((section, i) => (
                    <div key={section.title ?? i} className="space-y-1">
                      {section.title && (
                        <p className="px-3 pb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-muted-foreground/70">
                          {section.title}
                        </p>
                      )}
                      {section.items.map((item) => {
                        const Icon = item.icon
                        return (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                              cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium',
                                isActive
                                  ? 'bg-primary/10 text-primary'
                                  : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                              )
                            }
                          >
                            <Icon className="size-5 shrink-0" />
                            <span className="truncate">{item.label}</span>
                            {item.badge != null && (
                              <Badge variant="accent" className="ml-auto">
                                {item.badge}
                              </Badge>
                            )}
                          </NavLink>
                        )
                      })}
                    </div>
                  ))}
                </nav>
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
