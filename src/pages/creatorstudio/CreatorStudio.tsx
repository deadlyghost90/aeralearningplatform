import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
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
  PenTool,
  TrendingUp,
  Shield,
  Mail,
  LogOut
} from 'lucide-react'

export function CreatorStudio() {
  const { user, xp, lessonProgress, watchedTutorials, creators } = useAppStore()
  const navigate = useNavigate()
  const { isAuthenticated, currentUser, logout } = useAuth()
  const { uid } = currentUser || {}

  // Nav params
  const location = useLocation()
  const routeLeaf = location.pathname.split('/').filter(Boolean).at(-1)
  const section = routeLeaf === 'studio' ? 'dashboard' : routeLeaf || 'dashboard'

  // Creator-specific data
  const creatorId = currentUser?.uid || 'demo-creator-1'
  const myCreator = creators.find((c: any) => c.uid === creatorId) || {
    uid: creatorId,
    name: currentUser?.displayName || 'Your Name',
    expertise: ['Education', 'Technology'],
    avatar: 'https://ui-avatars.com/api/?name=' + (currentUser?.displayName || 'Creator') + '&background=1e293b&color=fff&size=256',
    totalStudents: 1240,
    totalEarnings: 28500,
    coursesCount: 8,
    rating: 4.8,
    streak: 67,
    recentEarnings: 320,
    monthlyRevenue: 2450,
    completionRate: 94,
    avgRating: 4.8,
  }

  // Section rendering
  const renderSection = () => {
    switch (section) {
      case 'dashboard':
        return <CreatorStudioDashboard navigate={navigate} user={currentUser} creator={myCreator} />
      case 'earnings':
        return <CreatorStudioEarnings navigate={navigate} creator={myCreator} />
      case 'audience':
        return <CreatorStudioAudience navigate={navigate} creator={myCreator} />
      case 'profile':
        return <CreatorStudioProfile navigate={navigate} creator={myCreator} />
      case 'settings':
        return <CreatorStudioSettings navigate={navigate} />
      default:
        return <CreatorStudioDashboard navigate={navigate} user={currentUser} creator={myCreator} />
    }
  }

  // If not authenticated, show landing
  if (!isAuthenticated) {
    return null // Will render public landing instead
  }

  return (
    <main className="min-h-screen bg-aera-surface-dark text-aera-text antialiased">
      <Ambient />

      {/* Header */}
      <header className="py-8 lg:py-12 border-b border-aera-indigo-300/30">
        <GlassPanel
          blur="md"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Welcome, {currentUser?.displayName || 'Creator'}
              </h1>
              <p className="mt-2 text-aera-text-muted">
                {myCreator.totalStudents} students • {formatNumber(myCreator.totalEarnings)} earned
              </p>
            </div>

            <div className="flex items-center gap-3">
              <GlassButton variant="secondary" size="sm" onClick={() => navigate('/app/creator/studio/dashboard')}>
                <LayoutDashboard size={16} /> Back to Dashboard
              </GlassButton>
              <GlassButton size="sm" onClick={() => { void logout().then(() => navigate('/login', { replace: true })) }}>
                <LogOut size={16} /> Sign Out
              </GlassButton>
            </div>
          </motion.div>
        </GlassPanel>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {renderSection()}
      </div>
    </main>
  )
}

// ==================== DASHBOARD COMPONENT ====================
function CreatorStudioDashboard({ navigate, user, creator }) {
  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Overview Stats */}
        <div>
          <h2 className="font-semibold text-aera-text">Creator Overview</h2>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-emerald-500">{creator.totalStudents}</p>
              <p className="text-sm text-aera-text-muted">Total Students</p>
            </div>
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-blue-500">{formatNumber(creator.totalEarnings)}</p>
              <p className="text-sm text-aera-text-muted">Total Earnings</p>
            </div>
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-violet-500">{creator.rating}+</p>
              <p className="text-sm text-aera-text-muted">Average Rating</p>
            </div>
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-indigo-500">{creator.coursesCount}</p>
              <p className="text-sm text-aera-text-muted">Courses Published</p>
            </div>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]">
          <h3 className="font-medium text-aera-text mb-4">This Month</h3>
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-emerald-500">${creator.monthlyRevenue}</p>
            <GlassButton variant="ghost" size="sm">
              <ArrowRight size={14} /> View Details
            </GlassButton>
          </div>
          <div className="mt-3">
            <Progress value={creator.monthlyRevenue} max={5000} size={6} />
            <p className="text-sm text-aera-text-muted mt-2">of ${5000} monthly target</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="font-semibold text-aera-text mt-6">Recent Activity</h2>
          <div className="space-y-3 mt-4">
            {[
              { type: 'enrollment', label: 'New student enrolled', time: '2h ago', avatar: 'User' },
              { type: 'course_completed', label: 'Course completed', time: '5h ago', avatar: 'Target' },
              { type: 'review', label: 'New 5-star review', time: '1d ago', avatar: 'Star' },
              { type: 'message', label: 'Student message', time: '2d ago', avatar: 'Mail' },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-strong rounded-lg p-4 border border-[var(--glass-border)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)]">
                    {item.avatar === 'User' ? <Users size={20} /> : item.avatar === 'Target' ? <Target size={20} /> : item.avatar === 'Star' ? <Star size={20} /> : <Mail size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-aera-text">{item.label}</p>
                    <p className="text-xs text-aera-text-faint">{item.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </GlassCard>
  )
}

// ==================== EARNINGS COMPONENT ====================
function CreatorStudioEarnings({ navigate, creator }) {
  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Earnings Overview */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Earnings Summary</h2>
          <div className="glass-strong rounded-2xl p-5 border border-[var(--glass-border)]">
            <div className="flex items-center gap-3">
              <p className="text-3xl font-bold text-emerald-500">${creator.totalEarnings}</p>
              <div>
                <p className="text-sm text-aera-text-muted">Total Lifetime</p>
                <p className="text-emerald-500/60">+{creator.recentEarnings} this month</p>
              </div>
            </div>
            <Progress value={creator.totalEarnings} max={100000} size={8} className="mt-4" />
            <p className="text-sm text-aera-text-muted mt-2">of $100k lifetime target</p>
          </div>
        </div>

        {/* Revenue Streams */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Revenue Streams</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'Course Sales', value: '65%', color: 'emerald' },
              { name: 'Subscriptions', value: '25%', color: 'blue' },
              { name: 'Affiliate', value: '10%', color: 'violet' },
            ].map((stream, i) => (
              <div
                key={i}
                className="glass-strong rounded-lg p-4 border border-[var(--glass-border)]"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-aera-text">{stream.name}</span>
                  <Badge variant="subtle" className="text-sm">
                    {stream.value}
                  </Badge>
                </div>
                <div className="mt-2">
                  <Progress value={parseInt(stream.value)} max={100} size={4} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </GlassCard>
  )
}

// ==================== AUDIENCE COMPONENT ====================
function CreatorStudioAudience({ navigate, creator }) {
  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Audience Stats */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Audience Overview</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-indigo-500">{creator.totalStudents}</p>
              <p className="text-sm text-aera-text-muted">Total Learners</p>
            </div>
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-emerald-500">94%</p>
              <p className="text-sm text-aera-text-muted">Completion Rate</p>
            </div>
            <div className="glass-strong rounded-xl p-5 border border-[var(--glass-border)]">
              <p className="text-3xl font-bold text-violet-500">{creator.avgRating}+</p>
              <p className="text-sm text-aera-text-muted">Avg Rating</p>
            </div>
          </div>
        </div>

        {/* Student Engagement */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Student Engagement</h2>
          <div className="glass-strong rounded-2xl p-5 border border-[var(--glass-border)]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xl font-bold text-aera-text">1,240</p>
                <p className="text-sm text-aera-text-muted">Active Students</p>
              </div>
              <div>
                <p className="text-xl font-bold text-aera-text">67</p>
                <p className="text-sm text-aera-text-muted">Current Streak</p>
              </div>
              <div>
                <p className="text-xl font-bold text-aera-text">89%</p>
                <p className="text-sm text-aera-text-muted">Completion Rate</p>
              </div>
            </div>
            <Progress value={89} max={100} size={10} className="mt-3" />
            <p className="text-sm text-aera-text-muted">of students complete your courses</p>
          </div>
        </div>

      </div>
    </GlassCard>
  )
}

// ==================== PROFILE COMPONENT ====================
function CreatorStudioProfile({ navigate, creator }) {
  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Creator Profile */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Creator Profile</h2>

          <div className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)] text-center">
            <div className="relative flex h-24 w-24 items-center justify-center mx-auto mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600" />
              <img
                src={creator.avatar}
                alt={creator.name}
                className="relative z-10 rounded-full object-cover w-full h-full border-4 border-[var(--glass-bg)]"
              />
            </div>
            <h3 className="text-2xl font-bold text-aera-text">{creator.name}</h3>
            <p className="text-aera-text-muted mb-2">{creator.expertise[0]} • {creator.expertise.length} expertise areas</p>
            <p className="text-aera-text-faint text-sm">Creator since {timeAgo(new Date())}</p>
          </div>

          {/* Social Links */}
          <div className="mt-6 glass-strong rounded-lg p-5 border border-[var(--glass-border)]">
            <h4 className="font-medium text-aera-text mb-3">Connect</h4>
            <div className="grid grid-cols-3 gap-3">
              <a
                href="#"
                className="glass-strong rounded-lg p-3 border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] transition-colors"
                aria-label="Twitter"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="glass-strong rounded-lg p-3 border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.02-3.037-1.852-3.037-1.853 0-2.136 1.41-2.136 2.879v5.727H9.164V9.5h3.407v1.563h.046c.476-.903 1.641-1.86 3.388-1.86 3.622 0 4.291 2.385 4.291 5.488v5.772zM5.337 7.434a2.113 2.113 0 1 1 0 4.227 2.113 2.113 0 0 1 0-4.228zm-1.77 7.135h3.541v-7.135H3.566v7.135zM21.44 2H2.56C1.7 2 1 2.7 1 3.587v16.826C1 21.3 1.7 22 2.56 22h18.88c.86 0 1.56-.7 1.56-1.587V3.587C23 2.7 22.3 2 21.44 2z" />
                </svg>
              </a>
              <a
                href="#"
                className="glass-strong rounded-lg p-3 border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] transition-colors"
                aria-label="Website"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <GlassButton
              variant="subtle"
              className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-aera-indigo-50/20 hover:text-aera-indigo-500 transition-colors"
              onClick={() => navigate('/app/creator/studio/earnings')}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-indigo-100 text-aera-indigo-500">
                <TrendingUp size={18} />
              </span>
              <div>
                <p className="font-medium text-aera-text">Earnings</p>
                <p className="text-xs text-aera-text-faint">View revenue details</p>
              </div>
            </GlassButton>

            <GlassButton
              variant="subtle"
              className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-aera-indigo-50/20 hover:text-aera-indigo-500 transition-colors"
              onClick={() => navigate('/app/creator/studio/audience')}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-indigo-100 text-aera-indigo-500">
                <Users size={18} />
              </span>
              <div>
                <p className="font-medium text-aera-text">Audience</p>
                <p className="text-xs text-aera-text-faint">View student insights</p>
              </div>
            </GlassButton>

            <GlassButton
              variant="subtle"
              className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-aera-indigo-50/20 hover:text-aera-indigo-500 transition-colors"
              onClick={() => navigate('/app/creator/studio/profile')}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-indigo-100 text-aera-indigo-500">
                <PenTool size={18} />
              </span>
              <div>
                <p className="font-medium text-aera-text">Profile</p>
                <p className="text-xs text-aera-text-faint">Update creator settings</p>
              </div>
            </GlassButton>

            <GlassButton
              variant="subtle"
              className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-aera-indigo-50/20 hover:text-aera-indigo-500 transition-colors"
              onClick={() => navigate('/app/creator/studio/settings')}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-indigo-100 text-aera-indigo-500">
                <Settings size={18} />
              </span>
              <div>
                <p className="font-medium text-aera-text">Settings</p>
                <p className="text-xs text-aera-text-faint">Account preferences</p>
              </div>
            </GlassButton>
          </div>
        </div>

      </div>
    </GlassCard>
  )
}

// ==================== SETTINGS COMPONENT ====================
function CreatorStudioSettings({ navigate }) {
  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <h2 className="font-semibold text-aera-text mb-6">Account Settings</h2>

      <div className="grid grid-cols-1 gap-4">
        {/* Account Information */}
        <div>
          <h3 className="font-medium text-aera-text mb-4">Account Information</h3>
          <div className="glass-strong rounded-lg p-5 border border-[var(--glass-border)]">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-aera-text-muted">Email</p>
                <p className="text-aera-text font-medium">creator@aera.example</p>
              </div>
              <div>
                <p className="text-sm text-aera-text-muted">Member Since</p>
                <p className="text-aera-text font-medium">January 2024</p>
              </div>
              <div>
                <p className="text-sm text-aera-text-muted">Account Status</p>
                <p className="text-emerald-500 font-medium">Active</p>
              </div>
            </div>
          </div>
        </div>

        {/* Password & Security */}
        <div>
          <h3 className="font-medium text-aera-text mb-4">Security</h3>
          <div className="glass-strong rounded-lg p-5 border border-[var(--glass-border)]">
            <div className="space-y-4">
              <button
                className="w-full justify-start text-left text-aera-text-muted hover:text-aera-text transition-colors rounded-lg p-3 glass"
                onClick={() => navigate('/app/creator/studio/settings/security')}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-surface-light-2 text-aera-indigo-500">
                    <Shield size={18} />
                  </div>
                  <div>
                    <p className="font-medium">Change Password</p>
                    <p className="text-xs text-aera-text-faint">Update your account password</p>
                  </div>
                  <ArrowRight size={16} className="text-aera-indigo-500/60 ml-2" />
                </div>
              </button>

              <button
                className="w-full justify-start text-left text-aera-text-muted hover:text-aera-text transition-colors rounded-lg p-3 glass"
                onClick={() => navigate('/app/creator/studio/settings/connections')}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-aera-surface-light-2 text-aera-indigo-500">
                    <Globe size={18} />
                  </div>
                  <div>
                    <p className="font-medium">Connected Accounts</p>
                    <p className="text-xs text-aera-text-faint">Google, Apple, Email</p>
                  </div>
                  <ArrowRight size={16} className="text-aera-indigo-500/60 ml-2" />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div>
          <h3 className="font-medium text-aera-text mb-4">Notifications</h3>
          <div className="glass-strong rounded-lg p-5 border border-[var(--glass-border)]">
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded-border" checked />
                <span className="text-aera-text">Course enrollments</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded-border" checked />
                <span className="text-aera-text">New student messages</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded-border" checked />
                <span className="text-aera-text">Weekly summary</span>
              </label>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="rounded-border" checked />
                <span className="text-aera-text">Payment alerts</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}