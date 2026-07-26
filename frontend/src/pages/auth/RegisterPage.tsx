import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field } from '@/components/common/FormField'
import { useAuth } from '@/hooks/use-auth'
import { registerSchema, type RegisterValues } from '@/lib/validations'
import { REGISTERABLE_ROLES, ROLE_META } from '@/constants/roles'
import { ROUTES } from '@/constants/routes'
import { UserRole } from '@/types/user'

export default function RegisterPage() {
  const { register: signUp, isRegistering } = useAuth()
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: UserRole.TEACHER, acceptTerms: false },
  })

  const selectedRole = watch('role')

  return (
    <div className="animate-[slide-up_0.4s_ease-out]">
      <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-1 text-sm text-muted-foreground">Join EduSphere in a few quick steps.</p>

      <form
        onSubmit={handleSubmit((v) =>
          signUp({
            firstName: v.firstName,
            lastName: v.lastName,
            email: v.email,
            password: v.password,
            role: v.role,
          }),
        )}
        className="mt-8 space-y-4"
      >
        <div className="space-y-1.5">
          <p className="text-sm font-medium">I am a…</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {REGISTERABLE_ROLES.map((role) => {
              const meta = ROLE_META[role]
              const active = selectedRole === role
              return (
                <button
                  type="button"
                  key={role}
                  onClick={() => setValue('role', role, { shouldValidate: true })}
                  className={cn(
                    'rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-all',
                    active
                      ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                      : 'border-border hover:border-primary/40 hover:bg-secondary',
                  )}
                >
                  {meta.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" htmlFor="firstName" error={errors.firstName?.message}>
            <Input id="firstName" {...register('firstName')} />
          </Field>
          <Field label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
            <Input id="lastName" {...register('lastName')} />
          </Field>
        </div>

        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@school.co.zw" {...register('email')} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Password" htmlFor="password" error={errors.password?.message}>
            <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
          </Field>
          <Field
            label="Confirm"
            htmlFor="confirmPassword"
            error={errors.confirmPassword?.message}
          >
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword')}
            />
          </Field>
        </div>

        <div>
          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="mt-0.5 size-4 rounded border-input" {...register('acceptTerms')} />
            <span>
              I agree to the{' '}
              <Link to={ROUTES.home} className="font-medium text-primary hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to={ROUTES.home} className="font-medium text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="mt-1 text-xs font-medium text-destructive">{errors.acceptTerms.message}</p>
          )}
        </div>

        <Button type="submit" size="lg" variant="gradient" className="w-full" disabled={isRegistering}>
          {isRegistering && <Loader2 className="animate-spin" />}
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link to={ROUTES.login} className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  )
}
