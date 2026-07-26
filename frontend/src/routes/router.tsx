import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/layouts/PublicLayout'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { ProtectedRoute } from './guards/ProtectedRoute'
import { PublicOnlyRoute } from './guards/PublicOnlyRoute'
import { ROUTES } from '@/constants/routes'

/* ---- Lazy pages (route-level code splitting) ---- */
const LandingPage = lazy(() => import('@/pages/public/LandingPage'))
const PublicPlaceholder = lazy(() => import('@/pages/public/PublicPlaceholder'))

const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'))

const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'))
const ProfilePage = lazy(() => import('@/pages/dashboard/ProfilePage'))
const SettingsPage = lazy(() => import('@/pages/dashboard/SettingsPage'))
const ModulePlaceholder = lazy(() => import('@/pages/dashboard/ModulePlaceholder'))

const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: ROUTES.home, element: <LandingPage /> },
      { path: ROUTES.features, element: <PublicPlaceholder /> },
      { path: ROUTES.pricing, element: <PublicPlaceholder /> },
      { path: ROUTES.marketplace, element: <PublicPlaceholder /> },
      { path: ROUTES.blog, element: <PublicPlaceholder /> },
      { path: ROUTES.contact, element: <PublicPlaceholder /> },
      { path: ROUTES.faqs, element: <PublicPlaceholder /> },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.login, element: <LoginPage /> },
          { path: ROUTES.register, element: <RegisterPage /> },
          { path: ROUTES.forgotPassword, element: <ForgotPasswordPage /> },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: ROUTES.app,
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Navigate to={ROUTES.dashboard} replace /> },
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'profile', element: <ProfilePage /> },
          { path: 'settings', element: <SettingsPage /> },
          // Every other feature route renders a titled placeholder until its
          // dedicated module is built. Keeps all sidebar links navigable.
          { path: '*', element: <ModulePlaceholder /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
