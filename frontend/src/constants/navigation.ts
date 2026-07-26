import {
  LayoutDashboard,
  Sparkles,
  Wand2,
  BookOpen,
  Users,
  CalendarCheck,
  FileText,
  NotebookPen,
  ScrollText,
  FileCheck2,
  BarChart3,
  Store,
  MessagesSquare,
  Users2,
  Calendar,
  Settings,
  Bell,
  Bookmark,
  Download,
  TrendingUp,
  ClipboardCheck,
  Wallet,
  Baby,
  FolderOpen,
  Upload,
  Boxes,
  Receipt,
  BadgeDollarSign,
  Star,
  ShieldCheck,
  Landmark,
  BookMarked,
} from 'lucide-react'
import { ROUTES } from './routes'
import { UserRole } from '@/types/user'
import type { RoleNavigation } from '@/types/navigation'

const A = ROUTES.app

/**
 * Sidebar navigation per role. Only the entries for the signed-in user's role
 * are ever rendered, enforcing feature isolation in the UI (guards enforce it
 * at the route level).
 */
export const ROLE_NAVIGATION: RoleNavigation = {
  [UserRole.TEACHER]: [
    {
      items: [
        { label: 'Overview', to: ROUTES.dashboard, icon: LayoutDashboard, end: true },
        { label: 'AI Assistant', to: ROUTES.aiAssistant, icon: Sparkles },
        { label: 'AI Generator', to: ROUTES.aiGenerator, icon: Wand2 },
      ],
    },
    {
      title: 'My Resources',
      items: [
        { label: 'My Library', to: ROUTES.library, icon: FolderOpen },
        { label: 'Lesson Plans', to: `${A}/lesson-plans`, icon: NotebookPen },
        { label: 'Schemes of Work', to: `${A}/schemes-of-work`, icon: ScrollText },
        { label: 'Worksheets', to: `${A}/worksheets`, icon: FileText },
        { label: 'Tests & Exams', to: `${A}/tests`, icon: FileCheck2 },
        { label: 'Marking Schemes', to: `${A}/marking-schemes`, icon: ClipboardCheck },
        { label: 'Uploads', to: `${A}/uploads`, icon: Upload },
      ],
    },
    {
      title: 'Marketplace',
      items: [
        { label: 'Browse Marketplace', to: ROUTES.appMarketplace, icon: Store },
        { label: 'My Store', to: `${A}/store`, icon: BadgeDollarSign },
        { label: 'Sales & Earnings', to: `${A}/earnings`, icon: Wallet },
      ],
    },
    {
      title: 'Community & Tools',
      items: [
        { label: 'Communities', to: ROUTES.social, icon: Users2 },
        { label: 'Messages', to: ROUTES.messages, icon: MessagesSquare, badge: 3 },
        { label: 'Analytics', to: ROUTES.analytics, icon: BarChart3 },
        { label: 'Settings', to: ROUTES.settings, icon: Settings },
      ],
    },
  ],

  [UserRole.STUDENT]: [
    {
      items: [
        { label: 'Dashboard', to: ROUTES.dashboard, icon: LayoutDashboard, end: true },
        { label: 'AI Tutor', to: ROUTES.aiAssistant, icon: Sparkles },
      ],
    },
    {
      title: 'Resources',
      items: [
        { label: 'Browse Library', to: ROUTES.library, icon: FolderOpen },
        { label: 'Subjects', to: `${A}/subjects`, icon: BookOpen },
        { label: 'Textbooks & Notes', to: `${A}/textbooks`, icon: BookMarked },
        { label: 'Past Papers', to: `${A}/past-papers`, icon: FileText },
        { label: 'Revision Packs', to: `${A}/revision`, icon: ScrollText },
        { label: 'Marketplace', to: ROUTES.appMarketplace, icon: Store },
      ],
    },
    {
      title: 'My Space',
      items: [
        { label: 'Downloads', to: `${A}/downloads`, icon: Download },
        { label: 'Bookmarks', to: `${A}/bookmarks`, icon: Bookmark },
        { label: 'Communities', to: ROUTES.social, icon: Users2 },
        { label: 'Messages', to: ROUTES.messages, icon: MessagesSquare, badge: 2 },
        { label: 'Settings', to: ROUTES.settings, icon: Settings },
      ],
    },
  ],

  [UserRole.PARENT]: [
    {
      items: [
        { label: 'Overview', to: ROUTES.dashboard, icon: LayoutDashboard, end: true },
        { label: 'AI Assistant', to: ROUTES.aiAssistant, icon: Sparkles },
      ],
    },
    {
      title: 'My Children',
      items: [
        { label: 'Children', to: `${A}/children`, icon: Baby },
        { label: 'Performance', to: `${A}/performance`, icon: TrendingUp },
        { label: 'Attendance', to: `${A}/attendance`, icon: CalendarCheck },
        { label: 'Homework', to: `${A}/homework`, icon: FileText },
        { label: 'Reports', to: `${A}/reports`, icon: ClipboardCheck },
      ],
    },
    {
      title: 'School',
      items: [
        { label: 'Teacher Messages', to: ROUTES.messages, icon: MessagesSquare, badge: 1 },
        { label: 'Payments', to: `${A}/payments`, icon: Wallet },
        { label: 'School Calendar', to: ROUTES.calendar, icon: Calendar },
        { label: 'Notifications', to: ROUTES.notifications, icon: Bell },
        { label: 'Settings', to: ROUTES.settings, icon: Settings },
      ],
    },
  ],

  [UserRole.ADMIN]: [
    {
      items: [
        { label: 'Overview', to: ROUTES.dashboard, icon: LayoutDashboard, end: true },
        { label: 'Analytics', to: ROUTES.analytics, icon: BarChart3 },
      ],
    },
    {
      title: 'Platform',
      items: [
        { label: 'Schools', to: `${A}/schools`, icon: Landmark },
        { label: 'Users', to: `${A}/users`, icon: Users },
        { label: 'Content Moderation', to: `${A}/moderation`, icon: ShieldCheck },
        { label: 'Marketplace', to: ROUTES.appMarketplace, icon: Store },
        { label: 'Subscriptions', to: `${A}/subscriptions`, icon: BadgeDollarSign },
      ],
    },
    {
      title: 'System',
      items: [
        { label: 'Messages', to: ROUTES.messages, icon: MessagesSquare },
        { label: 'Notifications', to: ROUTES.notifications, icon: Bell },
        { label: 'Settings', to: ROUTES.settings, icon: Settings },
      ],
    },
  ],

  [UserRole.SELLER]: [
    {
      items: [
        { label: 'Dashboard', to: ROUTES.dashboard, icon: LayoutDashboard, end: true },
        { label: 'AI Generator', to: ROUTES.aiGenerator, icon: Wand2 },
        { label: 'Storefront', to: `${A}/storefront`, icon: Store },
      ],
    },
    {
      title: 'Catalog & Selling',
      items: [
        { label: 'My Listings', to: `${A}/listings`, icon: Boxes },
        { label: 'Titles', to: `${A}/titles`, icon: BookMarked },
        { label: 'Orders', to: `${A}/orders`, icon: Receipt },
        { label: 'Reviews', to: `${A}/reviews`, icon: Star },
      ],
    },
    {
      title: 'Business',
      items: [
        { label: 'Sales Analytics', to: ROUTES.analytics, icon: BarChart3 },
        { label: 'Revenue', to: `${A}/revenue`, icon: BadgeDollarSign },
        { label: 'Payouts', to: `${A}/payouts`, icon: Wallet },
        { label: 'Messages', to: ROUTES.messages, icon: MessagesSquare },
        { label: 'Settings', to: ROUTES.settings, icon: Settings },
      ],
    },
  ],
}
