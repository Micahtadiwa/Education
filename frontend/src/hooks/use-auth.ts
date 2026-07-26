import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { authService, type LoginPayload, type RegisterPayload } from '@/services/auth.service'
import { useAuthStore } from '@/store/auth.store'
import { ROUTES } from '@/constants/routes'

/** Auth actions bound to the store, query cache and router. */
export function useAuth() {
  const navigate = useNavigate()
  const { user, isAuthenticated, setSession, logout } = useAuthStore()

  const loginMutation = useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (session) => {
      setSession(session)
      toast.success(`Welcome back, ${session.user.firstName}!`)
      navigate(ROUTES.dashboard)
    },
    onError: (error: { message?: string }) => {
      toast.error(error.message ?? 'Unable to sign in.')
    },
  })

  const registerMutation = useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (session) => {
      setSession(session)
      toast.success('Account created. Welcome to EduSphere!')
      navigate(ROUTES.dashboard)
    },
    onError: (error: { message?: string }) => {
      toast.error(error.message ?? 'Unable to create account.')
    },
  })

  const signOut = async () => {
    await authService.logout().catch(() => undefined)
    logout()
    navigate(ROUTES.home)
  }

  return {
    user,
    isAuthenticated,
    login: loginMutation.mutate,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutate,
    isRegistering: registerMutation.isPending,
    signOut,
  }
}
