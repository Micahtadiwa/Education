import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/common/FormField'
import { useAuth } from '@/hooks/use-auth'
import { loginSchema, type LoginValues } from '@/lib/validations'
import { ROUTES } from '@/constants/routes'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoggingIn } = useAuth()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  return (
    <div className="animate-[slide-up_0.4s_ease-out]">
      <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sign in to continue to your EduSphere dashboard.
      </p>

      <form onSubmit={handleSubmit((v) => login(v))} className="mt-8 space-y-4">
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@school.co.zw" {...register('email')} />
        </Field>

        <Field label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
        </Field>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="size-4 rounded border-input" {...register('remember')} />
            Remember me
          </label>
          <Link to={ROUTES.forgotPassword} className="font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" variant="gradient" className="w-full" disabled={isLoggingIn}>
          {isLoggingIn && <Loader2 className="animate-spin" />}
          Sign in
        </Button>
      </form>

      <div className="mt-4 rounded-lg border border-dashed border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
        <p className="font-medium text-foreground">Demo accounts</p>
        <p className="mt-1">
          Use any of{' '}
          <button
            type="button"
            className="font-medium text-primary hover:underline"
            onClick={() => {
              setValue('email', 'teacher@edusphere.co.zw')
              setValue('password', 'password')
            }}
          >
            teacher@edusphere.co.zw
          </button>{' '}
          · student@ · parent@ · seller@ · admin@ — any password works.
        </p>
      </div>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link to={ROUTES.register} className="font-medium text-primary hover:underline">
          Create one
        </Link>
      </p>
    </div>
  )
}
