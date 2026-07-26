import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  Wand2,
  Store,
  Users2,
  Video,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { APP } from '@/constants/app'
import { ROUTES } from '@/constants/routes'

const FEATURES = [
  { icon: Sparkles, title: 'AI Assistant', desc: 'A ChatGPT-class tutor and teaching aide, tuned for the Zimbabwean curriculum.' },
  { icon: Wand2, title: 'Resource Generator', desc: 'Lesson plans, schemes of work, tests and marking schemes in seconds.' },
  { icon: Store, title: 'Marketplace', desc: 'Buy and sell past papers, notes and revision packs from trusted sellers.' },
  { icon: Video, title: 'Online Classroom', desc: 'Live lessons with whiteboard, recording, polls and attendance.' },
  { icon: Users2, title: 'Communities', desc: 'A social network for teachers, students, publishers and schools.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Actionable insight into performance, attendance and engagement.' },
]

const STATS = [
  ['50K+', 'Active learners'],
  ['3,000+', 'Teachers'],
  ['500+', 'Schools'],
  ['120K+', 'Resources'],
]

const AUDIENCE = ['Teachers', 'Students', 'Parents', 'Schools', 'Publishers', 'Sellers']

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* Hero */}
      <section className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="accent" className="mb-4">
            <Sparkles className="size-3.5" /> Powered by AI
          </Badge>
          <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            The AI-powered <span className="text-primary">education</span> ecosystem for{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Zimbabwe
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            {APP.name} brings teaching, learning, collaboration and commerce into one beautiful
            platform. {APP.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="xl" variant="gradient">
              <Link to={ROUTES.register}>
                Get started free <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link to={ROUTES.features}>Explore features</Link>
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-accent" /> No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="size-4 fill-amber-400 text-amber-400" /> Rated 4.9 by educators
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative"
        >
          <div className="glass rounded-3xl p-6">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-5 text-white">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Sparkles className="size-4" /> EduSphere AI
              </div>
              <p className="mt-3 text-sm text-white/90">
                “Generate a Form 3 scheme of work for Mathematics, term 1, covering algebra and
                geometry.”
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {STATS.slice(0, 4).map(([value, label]) => (
                <div key={label} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-2xl font-bold text-primary">{value}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Audience */}
      <section className="border-y border-border py-8">
        <p className="text-center text-sm font-medium text-muted-foreground">
          Built for every role in education
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          {AUDIENCE.map((a) => (
            <Badge key={a} variant="secondary" className="px-4 py-1.5 text-sm">
              {a}
            </Badge>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need, in one place
          </h2>
          <p className="mt-3 text-muted-foreground">
            A complete toolkit for modern teaching and learning.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Card className="h-full transition-shadow hover:shadow-lg">
                <CardContent className="p-6">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <feature.icon className="size-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-10 text-center text-white sm:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(30rem_30rem_at_50%_-20%,rgba(255,255,255,0.25),transparent)]" />
          <div className="relative">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to transform education?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Join thousands of teachers, students and schools already growing with EduSphere.
            </p>
            <Button asChild size="xl" className="mt-8 bg-white text-primary hover:bg-white/90">
              <Link to={ROUTES.register}>
                Create your free account <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
