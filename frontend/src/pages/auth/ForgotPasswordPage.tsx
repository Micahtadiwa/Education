import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Loader2, MailCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/common/FormField'
import { authService } from '@/services/auth.service'
import { forgotPasswordSchema, type ForgotPasswordValues } from '@/lib/validations'
import { ROUTES } from '@/constants/routes'

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) })

  const onSubmit = async (values: ForgotPasswordValues) => {
    setLoading(true)
    try {
      const res = await authService.forgotPassword(values.email)
      toast.success(res.message)
      setSent(true)
    } catch {
      toast.error('Could not send reset link. Try again.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="text-center animate-[slide-up_0.4s_ease-out]">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-accent/10 text-accent">
          <MailCheck className="size-7" />
        </div>
        <h1 className="text-2xl font-bold">Check your inbox</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We&apos;ve sent a password reset link to <strong>{getValues('email')}</strong>.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to={ROUTES.login}>
            <ArrowLeft /> Back to sign in
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="animate-[slide-up_0.4s_ease-out]">
      <h1 className="text-2xl font-bold tracking-tight">Forgot password?</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Enter your email and we&apos;ll send you a reset link.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@school.co.zw" {...register('email')} />
        </Field>
        <Button type="submit" size="lg" variant="gradient" className="w-full" disabled={loading}>
          {loading && <Loader2 className="animate-spin" />}
          Send reset link
        </Button>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">
        <Link to={ROUTES.login} className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
          <ArrowLeft className="size-4" /> Back to sign in
        </Link>
      </p>
    </div>
  )
}
