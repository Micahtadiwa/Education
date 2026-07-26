import { Link } from 'react-router-dom'
import { Logo } from '@/components/common/Logo'
import { APP } from '@/constants/app'
import { ROUTES } from '@/constants/routes'

const COLUMNS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: ROUTES.features },
      { label: 'Marketplace', to: ROUTES.marketplace },
      { label: 'Pricing', to: ROUTES.pricing },
      { label: 'AI Assistant', to: ROUTES.features },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Blog', to: ROUTES.blog },
      { label: 'Contact', to: ROUTES.contact },
      { label: 'FAQs', to: ROUTES.faqs },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Sign in', to: ROUTES.login },
      { label: 'Create account', to: ROUTES.register },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">{APP.description}</p>
          <p className="text-sm font-medium text-primary">{APP.tagline}</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {APP.name}. All rights reserved.
          </p>
          <p>Made with 💙 in Zimbabwe</p>
        </div>
      </div>
    </footer>
  )
}
