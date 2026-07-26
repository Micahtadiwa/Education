import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { PublicHeader } from '@/components/layout/PublicHeader'
import { Footer } from '@/components/layout/Footer'
import { RouteFallback } from '@/components/common/LoadingScreen'

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background bg-aurora">
      <div className="px-3 sm:px-4">
        <PublicHeader />
      </div>
      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
