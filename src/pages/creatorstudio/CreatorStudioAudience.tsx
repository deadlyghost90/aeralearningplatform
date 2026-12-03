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
  Users,
  Target,
  Star,
  Clock,
  TrendingUp,
  Shield,
  Mail,
  LayoutGrid,
  PieChart,
} from 'lucide-react'

export function CreatorStudioAudience({ navigate, creator }) {
  const { currentUser } = useAppStore()

  // Simulated audience data
  const [engagementRate, setEngagementRate] = React.useState(creator.completionRate || 89)
  const [growthRate, setGrowthRate] = React.useState(12)
  const [activeStudents, setActiveStudents] = React.useState(creator.totalStudents)

  // Handle real-time audience data
  React.useEffect(() => {
    if (!currentUser?.uid) return

    const unsub = db.ref(`creators/${currentUser.uid}/audience`).on('value', (snapshot) => {
      const data = snapshot.val()
      if (data) {
        setEngagementRate(data.engagementRate || engagementRate)
        setGrowthRate(data.growthRate || growthRate)
        setActiveStudents(data.activeStudents || activeStudents)
      }
    })

    return () => unsub()
  }, [currentUser?.uid, engagementRate, growthRate, activeStudents])

  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="space-y-6"
      >

        {/* Audience Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Total Learners */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Users className="h-6 w-6 text-indigo-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Total Learners</h3>
                <p className="text-4xl font-bold text-indigo-500">{activeStudents.toLocaleString()}</p>
                <p className="text-aera-text-faint text-sm">All-time enrollments</p>
              </div>
            </div>
          </GlassCard>

          {/* Completion Rate */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Target className="h-6 w-6 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Completion Rate</h3>
                <p className="text-4xl font-bold text-emerald-500">{engagementRate}%</p>
                <p className="text-aera-text-faint text-sm">of students complete courses</p>
              </div>
            </div>
            <Progress value={engagementRate} max={100} size={10} className="mt-3" />
          </GlassCard>

          {/* Growth Rate */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Growth Rate</h3>
                <p className="text-4xl font-bold text-emerald-500">{growthRate}%</p>
                <p className="text-aera-text-faint text-sm">Month-over-month</p>
              </div>
            </div>
          </GlassCard>

        </div>

        {/* Student Engagement & Demographics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Engagement Metrics */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-4">Student Engagement</h3>
            <div className="grid grid-cols-2 gap-3">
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
                <p className="text-sm text-aera-text-muted">Avg Course Completion</p>
              </div>
            </div>
            <Progress value={89} max={100} size={10} className="mt-3" />
            <p className="text-xs text-aera-text-muted">of students complete your courses</p>
          </GlassCard>

          {/* Demographics */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-4">Learner Demographics</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-aera-text">Age 18-24</p>
                <p className="text-xs text-aera-text-faint">42%</p>
              </div>
              <div>
                <p className="text-sm text-aera-text">Age 25-34</p>
                <p className="text-xs text-aera-text-faint">35%</p>
              </div>
              <div>
                <p className="text-sm text-aera-text">Age 35-44</p>
                <p className="text-xs text-aera-text-faint">18%</p>
              </div>
              <div>
                <p className="text-sm text-aera-text">Age 45+</p>
                <p className="text-xs text-aera-text-faint">5%</p>
              </div>
            </div>
          </GlassCard>

        </div>

        {/* Course Completion Rates */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Course Completion Rates</h2>

          <div className="grid grid-cols-2 gap-3">
            {[
              { title: 'JavaScript Fundamentals', completed: 92, enrolled: 245 },
              { title: 'React Masterclass', completed: 87, enrolled: 189 },
              { title: 'Python Basics', completed: 95, enrolled: 156 },
              { title: 'TypeScript Deep Dive', completed: 83, enrolled: 123 },
            ].map((course, i) => (
              <div
                key={i}
                className="glass-strong rounded-lg p-4 border border-[var(--glass-border)] flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)] text-sm font-medium">
                  {course.title.split(' ').map((s, idx) => s[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-aera-text">{course.title}</p>
                  <p className="text-xs text-aera-text-muted">{course.completed}/{course.enrolled} completed</p>
                </div>
                <div className="text-right">
                  <Progress value={course.completed} max={course.enrolled} size={6} />
                  <p className="text-xs text-aera-text-faint mt-1">
                    {Math.round((course.completed / course.enrolled) * 100)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

      </motion.div>
    </GlassCard>
  )
}