import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/common/Logo'
import { ROUTES } from '@/constants/routes'

export default function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-background bg-aurora px-6">
      <div className="text-center">
        <Logo className="justify-center" />
        <p className="mt-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-8xl font-black text-transparent">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild variant="outline">
            <Link to={ROUTES.home}>
              <ArrowLeft /> Go back
            </Link>
          </Button>
          <Button asChild variant="gradient">
            <Link to={ROUTES.dashboard}>
              <Home /> Dashboard
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
