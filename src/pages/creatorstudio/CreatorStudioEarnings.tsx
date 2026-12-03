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
  const verifiedPurchases: { id: string; student: string; course: string; amount: number; date: string }[] = []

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

          <p className="text-xs text-aera-text-muted mt-3">Amounts show verified creator records only.</p>
        </GlassPanel>

        {/* Revenue Streams */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Revenue Streams</h2>

          <p className="text-sm text-aera-text-muted">Revenue breakdowns will appear when verified transaction records are connected.</p>
        </GlassPanel>

        {/* Recent Purchases */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Recent Purchases</h2>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {verifiedPurchases.length === 0 ? <p className="text-sm text-aera-text-muted">No verified purchase activity is available yet.</p> : verifiedPurchases.map((purchase, i) => (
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

          <p className="text-sm text-aera-text-muted">Course revenue will appear when verified transaction records are connected.</p>

        </GlassPanel>

      </motion.div>
    </GlassCard>
  )
}