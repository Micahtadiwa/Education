import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { APP } from '@/constants/app'
import { ROUTES } from '@/constants/routes'

interface LogoProps {
  className?: string
  showText?: boolean
  to?: string
}

export function Logo({ className, showText = true, to = ROUTES.home }: LogoProps) {
  return (
    <Link to={to} className={cn('flex items-center gap-2.5 font-bold', className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-white shadow-md">
        <GraduationCap className="size-5" />
      </span>
      {showText && (
        <span className="text-lg leading-tight tracking-tight">
          Edu<span className="text-primary">Sphere</span>
        </span>
      )}
      <span className="sr-only">{APP.name}</span>
    </Link>
  )
}
