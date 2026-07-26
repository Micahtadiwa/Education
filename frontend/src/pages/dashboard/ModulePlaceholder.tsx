import { useLocation } from 'react-router-dom'
import { Hammer } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const toTitle = (segment: string) =>
  segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

/**
 * Rendered for feature routes whose rich page is scheduled for a later build
 * module. Keeps every sidebar link navigable during incremental delivery.
 */
export default function ModulePlaceholder() {
  const { pathname } = useLocation()
  const segment = pathname.split('/').filter(Boolean).pop() ?? 'Module'
  const title = toTitle(segment)

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={`The ${title} module is part of EduSphere's phased rollout.`}
        icon={<Hammer className="size-5" />}
      />
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Hammer className="size-8" />
          </div>
          <div>
            <Badge variant="accent">Coming soon</Badge>
            <h2 className="mt-3 text-xl font-semibold">{title} is under construction</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              The architecture, routing, guards and layout are wired up. This screen is a
              placeholder that will be replaced with the full {title.toLowerCase()} experience in
              an upcoming module.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
