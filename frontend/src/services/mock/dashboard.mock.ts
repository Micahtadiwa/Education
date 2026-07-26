import {
  Users,
  CalendarCheck,
  BookOpen,
  FolderOpen,
  Wand2,
  Bookmark,
  FileText,
  Download,
  TrendingUp,
  Wallet,
  Baby,
  Store,
  BadgeDollarSign,
  Receipt,
  Star,
  Landmark,
  ShieldCheck,
} from 'lucide-react'
import { UserRole } from '@/types/user'
import type { StatCardProps } from '@/components/common/StatCard'

export type DashboardStat = Omit<StatCardProps, 'index'>

export const DASHBOARD_STATS: Record<UserRole, DashboardStat[]> = {
  [UserRole.TEACHER]: [
    { label: 'Resources Created', value: 128, icon: FolderOpen, delta: 8, accent: 'primary' },
    { label: 'AI Generations', value: 342, icon: Wand2, delta: 15, accent: 'accent' },
    { label: 'Marketplace Sales', value: '$1.2K', icon: BadgeDollarSign, delta: 11, accent: 'primary' },
    { label: 'Avg. Rating', value: '4.8', icon: Star, delta: 2, accent: 'amber' },
  ],
  [UserRole.STUDENT]: [
    { label: 'Subjects', value: 9, icon: BookOpen, accent: 'primary' },
    { label: 'Saved Resources', value: 46, icon: Bookmark, delta: 12, accent: 'accent' },
    { label: 'Past Papers', value: 210, icon: FileText, delta: 6, accent: 'primary' },
    { label: 'Downloads', value: 87, icon: Download, delta: 8, accent: 'amber' },
  ],
  [UserRole.PARENT]: [
    { label: 'Children', value: 2, icon: Baby, accent: 'primary' },
    { label: 'Avg. Performance', value: '78%', icon: TrendingUp, delta: 3, accent: 'accent' },
    { label: 'Attendance', value: '94%', icon: CalendarCheck, delta: 1, accent: 'primary' },
    { label: 'Fees Balance', value: '$120', icon: Wallet, delta: -40, accent: 'amber' },
  ],
  [UserRole.ADMIN]: [
    { label: 'Schools', value: 512, icon: Landmark, delta: 9, accent: 'primary' },
    { label: 'Total Users', value: '84.2K', icon: Users, delta: 12, accent: 'accent' },
    { label: 'GMV (30d)', value: '$46.8K', icon: BadgeDollarSign, delta: 15, accent: 'primary' },
    { label: 'Flagged Content', value: 7, icon: ShieldCheck, delta: -30, accent: 'amber' },
  ],
  [UserRole.SELLER]: [
    { label: 'Listings', value: 34, icon: Store, delta: 2, accent: 'primary' },
    { label: 'Orders (30d)', value: 218, icon: Receipt, delta: 18, accent: 'accent' },
    { label: 'Revenue (30d)', value: '$3.9K', icon: BadgeDollarSign, delta: 14, accent: 'primary' },
    { label: 'Avg. Rating', value: '4.9', icon: Star, delta: 0, accent: 'amber' },
  ],
}
