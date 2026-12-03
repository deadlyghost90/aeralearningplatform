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
  TrendingUp,
  DollarSign,
  Calendar,
  BarChart2,
  Users,
  Star,
  Shield,
  Mail,
  LogOut
} from 'lucide-react'

export function CreatorStudioEarnings({ navigate, creator }) {
  const { currentUser } = useAppStore()

  // Simulated real-time earnings data
  const [monthlyRevenue, setMonthlyRevenue] = React.useState(creator.monthlyRevenue)
  const [recentPurchases, setRecentPurchases] = React.useState([])

  // Handle real-time database updates for earnings
  React.useEffect(() => {
    if (!currentUser?.uid) return

    const unsub = db.ref(`creators/${currentUser.uid}/earnings`).on('value', (snapshot) => {
      const data = snapshot.val()
      if (data) {
        setMonthlyRevenue(data.monthlyRevenue || monthlyRevenue)
      }
    })

    return () => unsub()
  }, [currentUser?.uid, monthlyRevenue])

  // Simulate recent purchases
  const simulatedPurchases = [
    { id: '1', student: 'Sarah J.', course: 'JavaScript Fundamentals', amount: 29.99, date: '2 hours ago' },
    { id: '2', student: 'Mike T.', course: 'React Masterclass', amount: 49.99, date: '5 hours ago' },
    { id: '3', student: 'Lisa K.', course: 'Python Basics', amount: 19.99, date: '1 day ago' },
    { id: '4', student: 'Tom R.', course: 'TypeScript Deep Dive', amount: 39.99, date: '2 days ago' },
  ]

  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="space-y-6"
      >

        {/* Revenue Overview */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Revenue Overview</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

            {/* Total Lifetime */}
            <div className="glass-strong rounded-xl p-4 border border-[var(--glass-border)]">
              <p className="text-2xl font-bold text-emerald-500">${creator.totalEarnings}</p>
              <p className="text-sm text-aera-text-muted">Lifetime Revenue</p>
            </div>

            {/* This Month */}
            <div className="glass-strong rounded-xl p-4 border border-[var(--glass-border)]">
              <p className="text-2xl font-bold text-emerald-500">${creator.monthlyRevenue}</p>
              <p className="text-sm text-aera-text-muted">This Month</p>
            </div>

          </div>

          {/* Revenue Target Progress */}
          <Progress value={creator.monthlyRevenue} max={5000} size={8} className="mt-4" />
          <p className="text-xs text-aera-text-muted mt-2">of $5,000 monthly target</p>
        </GlassPanel>

        {/* Revenue Streams */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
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
                  <Badge variant="subtle" className="text-sm w-12 text-center">
                    {stream.value}
                  </Badge>
                </div>
                <div className="mt-3">
                  <Progress value={parseInt(stream.value)} max={100} size={4} />
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Recent Purchases */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Recent Purchases</h2>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {simulatedPurchases.map((purchase, i) => (
              <div
                key={i}
                className="glass-strong rounded-lg p-3 border border-[var(--glass-border)] flex items-center gap-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)] text-xs">
                  {purchase.student.split(' ').map((s, idx) => s[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-aera-text">{purchase.student}</p>
                  <p className="text-xs text-aera-text-muted">bought {purchase.course}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-emerald-500">${purchase.amount}</p>
                  <p className="text-xs text-aera-text-faint">{purchase.date}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Earnings by Course */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Earnings by Course</h2>

          <div className="grid grid-cols-2 gap-3">
            {[
              { title: 'JavaScript Fundamentals', earnings: 3200, students: 245 },
              { title: 'React Masterclass', earnings: 2800, students: 189 },
              { title: 'Python Basics', earnings: 2100, students: 156 },
              { title: 'TypeScript Deep Dive', earnings: 1600, students: 123 },
            ].map((course, i) => (
              <div
                key={i}
                className="glass-strong rounded-lg p-4 border border-[var(--glass-border)] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--glass-bg)] text-[var(--text)] text-sm font-medium">
                    {course.title.split(' ').map((s, idx) => s[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-aera-text">{course.title}</p>
                    <p className="text-xs text-aera-text-muted">{course.students} students</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-500">${course.earnings}</p>
                  <p className="text-xs text-aera-text-faint">revenue</p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

      </motion.div>
    </GlassCard>
  )
}