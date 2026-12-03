import { motion } from 'framer-motion'
import { useAppStore } from '@/features/state/AppStore'
import { useAuth } from '@/features/auth/AuthContext'
import { db } from '@/services/firebase'
import {
  GlassPanel,
  GlassCard,
  GlassButton,
  Progress,
  Badge
} from '@/components/ui'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  LayoutDashboard,
  Folder,
  File,
  PlayCircle,
  Users,
  Target,
  Star,
  Clock,
  TrendingUp,
  Shield,
  Mail,
  Settings,
  Twitter,
  LinkedIn,
  Globe,
} from 'lucide-react'

export function CreatorStudioProfile({ navigate, creator }) {
  const { currentUser } = useAppStore()

  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >

        {/* Creator Profile Card */}
        <GlassPanel
          blur="lg"
          className="p-6 text-center border-2 border-[var(--glass-border)]"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div className="relative flex h-24 w-24 items-center justify-center mx-auto mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-full" />
            <img
              src={creator.avatar}
              alt={creator.name}
              className="relative z-10 rounded-full object-cover w-full h-full border-4 border-[var(--glass-bg)]"
            />
          </div>

          <h3 className="text-2xl font-bold text-aera-text">{creator.name}</h3>
          <p className="text-aera-text-muted mb-2">{creator.expertise[0]} • {creator.expertise.length} expertise areas</p>
          <p className="text-aera-text-faint text-sm">Creator since {timeAgo(new Date())}</p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div>
              <p className="text-3xl font-bold text-emerald-500">{creator.totalStudents}</p>
              <p className="text-xs text-aera-text-muted">Students</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-500">${creator.totalEarnings}</p>
              <p className="text-xs text-aera-text-muted">Earned</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-violet-500">{creator.rating}+</p>
              <p className="text-xs text-aera-text-muted">Rating</p>
            </div>
          </div>
        </GlassPanel>

        {/* Stats & Metrics */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Creator Stats</h2>

          <div className="grid grid-cols-2 gap-3">
            <GlassCard shadow="md" elevation className="p-4 border border-[var(--glass-border)]">
              <p className="text-sm text-aera-text-muted">Total Courses</p>
              <p className="text-2xl font-bold text-aera-text">{creator.coursesCount}</p>
            </GlassCard>
            <GlassCard shadow="md" elevation className="p-4 border border-[var(--glass-border)]">
              <p className="text-sm text-aera-text-muted">Monthly Revenue</p>
              <p className="text-2xl font-bold text-emerald-500">${creator.monthlyRevenue}</p>
            </GlassCard>
            <GlassCard shadow="md" elevation className="p-4 border border-[var(--glass-border)]">
              <p className="text-sm text-aera-text-muted">Avg Rating</p>
              <p className="text-2xl font-bold text-indigo-500">{creator.avgRating}+</p>
            </GlassCard>
            <GlassCard shadow="md" elevation className="p-4 border border-[var(--glass-border)]">
              <p className="text-sm text-aera-text-muted">Current Streak</p>
              <p className="text-2xl font-bold text-emerald-500">{creator.streak}</p>
            </GlassCard>
          </div>
        </div>

        {/* Social Links & Actions */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-medium text-aera-text mb-4">Connect Your Audience</h2>

          <div className="grid grid-cols-3 gap-3">
            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => window.open('https://twitter.com', '_blank')}
              aria-label="Twitter"
            >
              <Twitter size={18} className="mr-2 align-middle" /> Twitter
            </GlassButton>
            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => window.open('https://linkedin.com', '_blank')}
              aria-label="LinkedIn"
            >
              <LinkedIn size={18} className="mr-2 align-middle" /> LinkedIn
            </GlassButton>
            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => navigate('/app/creator/studio/settings')}
              aria-label="Settings"
            >
              <Settings size={18} className="mr-2 align-middle" /> Settings
            </GlassButton>
          </div>
        </GlassPanel>

      </motion.div>
    </GlassCard>
  )
}