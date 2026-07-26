import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { ROUTES } from '@/constants/routes'

const toTitle = (segment: string) =>
  segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())

export function Breadcrumbs() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)

  // Drop the leading "app" segment — it maps to the dashboard home.
  const parts = segments[0] === 'app' ? segments.slice(1) : segments

  return (
    <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm md:flex">
      <Link to={ROUTES.dashboard} className="text-muted-foreground hover:text-foreground">
        <Home className="size-4" />
      </Link>
      {parts.map((segment, index) => {
        const to = `/app/${parts.slice(0, index + 1).join('/')}`
        const isLast = index === parts.length - 1
        return (
          <span key={to} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5 text-muted-foreground/50" />
            {isLast ? (
              <span className="font-medium text-foreground">{toTitle(segment)}</span>
            ) : (
              <Link to={to} className="text-muted-foreground hover:text-foreground">
                {toTitle(segment)}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
