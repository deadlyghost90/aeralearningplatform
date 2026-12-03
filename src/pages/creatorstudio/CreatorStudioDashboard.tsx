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
  Settings
} from 'lucide-react'

export function CreatorStudioDashboard({ navigate, user, creator }) {
  const { currentUser } = useAppStore()

  // Simulated real-time data
  const [enrollments, setEnrollments] = React.useState(creator.totalStudents)
  const [revenue, setRevenue] = React.useState(creator.totalEarnings)
  const [activeCourses, setActiveCourses] = React.useState(creator.coursesCount)

  // Handle real-time database updates
  React.useEffect(() => {
    if (!currentUser?.uid) return

    const unsub = db.ref(`creators/${currentUser.uid}`).on('value', (snapshot) => {
      const data = snapshot.val()
      if (data) {
        setEnrollments(data.totalStudents || enrollments)
        setRevenue(data.totalEarnings || revenue)
        setActiveCourses(data.coursesCount || activeCourses)
      }
    })

    return () => unsub()
  }, [currentUser?.uid, enrollments, revenue, activeCourses])

  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="space-y-6"
      >

        {/* Header Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Total Students */}
          <GlassCard
            shadow="md"
            elevation
            className="p-5 border border-[var(--glass-border)]"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <LayoutDashboard className="h-6 w-6 text-indigo-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Total Students</h3>
                <p className="text-4xl font-bold text-emerald-500">{enrollments.toLocaleString()}</p>
                <p className="text-aera-text-faint text-sm">Enrolled across all courses</p>
              </div>
            </div>
          </GlassCard>

          {/* Revenue */}
          <GlassCard
            shadow="md"
            elevation
            className="p-5 border border-[var(--glass-border)]"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-emerald-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Total Revenue</h3>
                <p className="text-4xl font-bold text-emerald-500">${revenue}</p>
                <p className="text-aera-text-faint text-sm">Lifetime earnings</p>
              </div>
            </div>
          </GlassCard>

          {/* Active Courses */}
          <GlassCard
            shadow="md"
            elevation
            className="p-5 border border-[var(--glass-border)]"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <Folder className="h-6 w-6 text-violet-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-aera-text">Active Courses</h3>
                <p className="text-4xl font-bold text-violet-500">{activeCourses}</p>
                <p className="text-aera-text-faint text-sm">Currently publishing</p>
              </div>
            </div>
          </GlassCard>

        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Monthly Revenue */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-4">This Month</h3>
            <div className="flex items-center justify-between">
              <p className="text-3xl font-bold text-emerald-500">${creator.monthlyRevenue}</p>
              <GlassButton variant="ghost" size="sm" className="flex items-center gap-1">
                <ArrowRight size={12} /> View
              </GlassButton>
            </div>
            <Progress value={creator.monthlyRevenue} max={5000} size={6} className="mt-3" />
            <p className="text-xs text-aera-text-muted">of $5,000 monthly target</p>
          </GlassCard>

          {/* Average Rating */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-4">Rating</h3>
            <div className="flex items-center gap-3">
              <p className="text-4xl font-bold text-indigo-500">{creator.rating}+</p>
              <div className="flex text-aera-text-faint">
                <Star size={16} /> 4.8 (287 reviews)
              </div>
            </div>
            <Progress value={creator.avgRating * 2} max={10} size={6} className="mt-3" />
            <p className="text-xs text-aera-text-muted mt-2">Average course rating</p>
          </GlassCard>

        </div>

        {/* Recent Activity & Published Courses */}
        <div>
          <h2 className="font-semibold text-aera-text mb-4">Recent Activity</h2>

          {/* Recent Enrollments */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-3">Recent Enrollments</h3>
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {[
                { student: 'Sarah J.', course: 'JavaScript Fundamentals', time: '2h ago' },
                { student: 'Mike T.', course: 'React Masterclass', time: '5h ago' },
                { student: 'Lisa K.', course: 'Python Basics', time: '1d ago' },
                { student: 'Tom R.', course: 'TypeScript Deep Dive', time: '2d ago' },
              ].map((item, i) => (
                <div
                  key={i}
                  className="glass-strong rounded-lg p-3 border border-[var(--glass-border)] flex items-center gap-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)] text-xs">
                    {item.student.split(' ').map((s, idx) => s[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-aera-text">{item.student}</p>
                    <p className="text-xs text-aera-text-faint">in {item.course}</p>
                  </div>
                  <p className="text-xs text-aera-text-faint">{item.time}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Published Courses */}
          <GlassCard shadow="md" elevation className="p-5 border border-[var(--glass-border)]">
            <h3 className="font-medium text-aera-text mb-3">Published Courses</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { title: 'JavaScript Fundamentals', students: 245, rating: 4.9, revenue: 3200 },
                { title: 'React Masterclass', students: 189, rating: 4.7, revenue: 2800 },
                { title: 'Python for Beginners', students: 156, rating: 4.8, revenue: 2100 },
                { title: 'TypeScript Deep Dive', students: 123, rating: 4.6, revenue: 1600 },
              ].map((course, i) => (
                <div
                  key={i}
                  className="glass-strong rounded-lg p-4 border border-[var(--glass-border)] hover:bg-[var(--glass-bg)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)] text-sm font-medium">
                      {course.title.split(' ').map((s, idx) => s[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-aera-text">{course.title}</p>
                      <p className="text-xs text-aera-text-muted">{course.students} students • {course.rating}+ rating</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-emerald-500">${course.revenue}</p>
                      <p className="text-xs text-aera-text-faint">revenue</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* CTA Section */}
        <div className="pt-6 border-t border-[var(--glass-border)]">
          <GlassPanel
            blur="lg"
            className="p-6 text-center"
            style={{ border: '1px solid var(--glass-border)' }}
          >
            <h3 className="text-2xl font-bold text-aera-text mb-3">
              Start Your Next Course
            </h3>
            <p className="text-aera-text-muted mb-6 max-w-md mx-auto">
              Share your knowledge with thousands of eager learners. Join the 200+ creators building courses on Aera Learning.
            </p>
            <GlassButton
              variant="primary"
              size="lg"
              onClick={() => navigate('/app/creator/studio/earnings')}
              className="mx-auto"
            >
              <PlayCircle size={20} /> Create Your First Course
            </GlassButton>
          </GlassPanel>
        </div>

      </motion.div>
    </GlassCard>
  )
}