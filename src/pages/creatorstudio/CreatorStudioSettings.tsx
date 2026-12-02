import { motion } from 'framer-motion'
import { useAppStore } from '@/features/state/AppStore'
import { useAuth, auth, db } from '@/services/firebase'
import {
  GlassPanel,
  GlassCard,
  GlassButton,
  Progress,
  Badge
} from '@/components/ui'
import {
  Shield,
  Globe,
  Lock,
  Mail,
  Settings as SettingsIcon,
  Twitter,
  LinkedIn,
  Instagram,
  Facebook,
  Palette,
  Image,
  File,
} from 'lucide-react'

export function CreatorStudioSettings({ navigate }) {
  const { currentUser } = useAppStore()
  const [showPassword, setShowPassword] = React.useState(false)
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light')

  // Check current theme from html class
  React.useEffect(() => {
    const htmlClass = document.documentElement.className
    if (htmlClass.includes('dark')) {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }, [])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
    const html = document.documentElement
    if (theme === 'light') {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.remove('dark')
      html.classList.add('light')
    }
  }

  return (
    <GlassCard shadow="lg" elevation className="p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="grid grid-cols-1 gap-6"
      >

        {/* Account Information */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Account Information</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-aera-text-muted">Email</p>
              <p className="text-aera-text font-medium">{currentUser?.email || 'creator@aera.example'}</p>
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
        </GlassPanel>

        {/* Security Settings */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Security</h2>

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

            <div className="glass-strong rounded-lg p-4 border border-[var(--glass-border)]">
              <h3 className="font-medium text-aera-text mb-3">Two-Factor Authentication</h3>
              <p className="text-aera-text-faint text-sm">Add an extra layer of security to your account</p>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={true}
                  className="rounded-border w-5 h-5"
                />
                <span className="text-aera-text">Enable 2FA</span>
              </div>
              <p className="text-xs text-aera-text-faint mt-2">Requires authentication app</p>
            </div>
          </div>
        </GlassPanel>

        {/* Notification Preferences */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Notification Preferences</h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                className="rounded-border w-5 h-5"
                onChange={(e) => console.log('Email notifications:', e.target.checked)}
              />
              <span className="text-aera-text flex-1">Course enrollments</span>
              <GlassButton
                variant="ghost"
                size="sm"
                className="ml-3 text-aera-indigo-500 text-sm"
                onClick={() => navigate('/app/creator/studio/settings/notifications')}
              >
                Customize
              </GlassButton>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                className="rounded-border w-5 h-5"
              />
              <span className="text-aera-text flex-1">New student messages</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                className="rounded-border w-5 h-5"
              />
              <span className="text-aera-text flex-1">Weekly summary</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={true}
                className="rounded-border w-5 h-5"
              />
              <span className="text-aera-text flex-1">Payment alerts</span>
            </label>
          </div>
        </GlassPanel>

        {/* Connected Accounts */}
        <GlassPanel
          blur="md"
          className="p-5 border border-[var(--glass-border)]"
          style={{ border: '1px solid var(--glass-border)' }}
        >
          <h2 className="font-semibold text-aera-text mb-4">Connected Accounts</h2>

          <div className="grid grid-cols-3 gap-3">
            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => window.open('https://accounts.google.com', '_blank')}
              aria-label="Connect Google"
            >
              <Google size={18} className="mr-2 align-middle" /> Google
              <p className="text-xs text-aera-text-faint mt-1">Connect Google account</p>
            </GlassButton>

            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => window.open('https://appleid.apple.com', '_blank')}
              aria-label="Connect Apple"
            >
              <Globe size={18} className="mr-2 align-middle" /> Apple
              <p className="text-xs text-aera-text-faint mt-1">Connect Apple account</p>
            </GlassButton>

            <GlassButton
              variant="subtle"
              className="w-full rounded-lg p-3 text-left hover:bg-[var(--glass-bg)] transition-colors"
              onClick={() => navigate('/app/creator/studio/settings/integrations')}
              aria-label="Manage integrations"
            >
              <Link size={18} className="mr-2 align-middle" /> Integrations
              <p className="text-xs text-aera-text-faint mt-1">Manage connected services</p>
            </GlassButton>
          </div>
        </GlassPanel>

      </motion.div>
    </GlassCard>
  )
}