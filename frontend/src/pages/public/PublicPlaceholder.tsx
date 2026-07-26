import { useLocation, Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ROUTES } from '@/constants/routes'

const toTitle = (segment: string) =>
  segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

/** Generic marketing page shell for public routes built in later modules. */
export default function PublicPlaceholder() {
  const { pathname } = useLocation()
  const title = toTitle(pathname.split('/').filter(Boolean).pop() ?? 'Page')

  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <Badge variant="accent" className="mb-4">
        <Sparkles className="size-3.5" /> Coming soon
      </Badge>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
        This page is part of EduSphere&apos;s phased rollout. The routing and layout are ready — the
        full {title.toLowerCase()} experience lands in an upcoming module.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild variant="outline">
          <Link to={ROUTES.home}>Back home</Link>
        </Button>
        <Button asChild variant="gradient">
          <Link to={ROUTES.register}>Get started</Link>
        </Button>
      </div>
    </div>
  )
}
