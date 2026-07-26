import { Monitor, Moon, Sun, Settings as SettingsIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { useThemeStore, type ThemeMode } from '@/store/theme.store'
import { useUIStore, type Language } from '@/store/ui.store'

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

const LANGUAGES: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'sn', label: 'Shona' },
  { value: 'nd', label: 'Ndebele' },
]

const NOTIFICATION_PREFS = [
  { id: 'assignments', label: 'Assignment reminders', desc: 'Due dates and new tasks.' },
  { id: 'messages', label: 'Messages', desc: 'Direct and group chat notifications.' },
  { id: 'marketplace', label: 'Marketplace', desc: 'Sales, orders and reviews.' },
  { id: 'ai', label: 'AI generations', desc: 'Notify me when generations finish.' },
]

export default function SettingsPage() {
  const { mode, setMode } = useThemeStore()
  const { language, setLanguage } = useUIStore()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your appearance, language and notification preferences."
        icon={<SettingsIcon className="size-5" />}
      />

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Choose how EduSphere looks to you.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-medium">Theme</p>
            <div className="grid max-w-md grid-cols-3 gap-3">
              {THEME_OPTIONS.map((opt) => {
                const active = mode === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setMode(opt.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 rounded-xl border px-4 py-4 text-sm font-medium transition-all',
                      active
                        ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                        : 'border-border hover:bg-secondary',
                    )}
                  >
                    <opt.icon className="size-5" />
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>
          <Separator />
          <div>
            <p className="mb-2 text-sm font-medium">Language</p>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.value}
                  type="button"
                  onClick={() => setLanguage(lang.value)}
                  className={cn(
                    'rounded-lg border px-4 py-2 text-sm font-medium transition-all',
                    language === lang.value
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:bg-secondary',
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Decide what you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {NOTIFICATION_PREFS.map((pref) => (
            <div key={pref.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium">{pref.label}</p>
                <p className="text-xs text-muted-foreground">{pref.desc}</p>
              </div>
              <Switch defaultChecked />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
