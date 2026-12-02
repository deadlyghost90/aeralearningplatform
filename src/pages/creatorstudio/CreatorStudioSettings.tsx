import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Select, SelectItem } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

export function CreatorStudioSettings() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState({
    displayName: '',
    username: '',
    email: '',
    bio: '',
    avatar: '',
  })

  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: 'system',
    twoFactor: false,
    newsletter: true,
  })

  const handleSave = () => {
    // Save profile settings
    console.log('Profile saved:', profile)
  }

  const handlePasswordChange = () => {
    // Open password change modal
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      {/* Header */}
      <header className="py-8 lg:py-12 border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Settings
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">
                Adjust your account and preferences
              </p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', delay: 0.05 }}
              className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
              onClick={() => navigate('/creator/overview')}
            >
              Back to Overview
            </motion.button>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          className="grid gap-6 lg:grid-cols-[1fr_360px]"
        >

          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Profile</h2>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5">
                  Display Name
                </label>
                <Input
                  value={profile.displayName}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, displayName: e.target.value }))
                  }
                  placeholder="Your full name"
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors',
                    'text-sm'
                  )}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5">
                  Username
                </label>
                <Input
                  value={profile.username}
                  onChange={(e =>
                    setProfile((p) => ({ ...p, username: e.target.value }))
                  )}
                  placeholder="@your-username"
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors',
                    'text-sm'
                  )}
                />
                <p className="text-xs text-[var(--text-muted)]">
                  Used for your profile URL and mentions
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-1.5">
                  Bio
                </label>
                <Input
                  value={profile.bio}
                  onChange={(e =>
                    setProfile((p) => ({ ...p, bio: e.target.value }))
                  )}
                  placeholder="Tell people who you are and what you do"
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors resize-y',
                    'text-sm'
                  )}
                />
              </div>

              <motion.button
                variant="primary"
                className="w-full glass-strong rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300"
                onClick={handleSave}
              >
                Save Profile Changes
              </motion.button>
            </form>
          </motion.div>

          {/* Preferences Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Preferences</h2>

            <form className="space-y-5">
              <div>
                <label className="flex items-center gap-3 text-[var(--text)]">
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e =>
                      setSettings((s) => ({ ...s, notifications: e.target.checked }))
                    )}
                    className="rounded border-[var(--glass-border)] focus:ring-[var(--accent)]"
                  />
                  <span>Email notifications</span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 text-[var(--text)]">
                  <input
                    type="checkbox"
                    checked={settings.newsletter}
                    onChange={(e =>
                      setSettings((s) => ({ ...s, newsletter: e.target }))
                    )}
                    className="rounded border-[var(--glass-border)] focus:ring-[var(--accent)]"
                  />
                  <span>Newsletter subscription</span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 text-[var(--text)]">
                  <input
                    type="checkbox"
                    disabled
                    className="rounded border-[var(--glass-border)] focus:ring-[var(--accent)]"
                  />
                  <span>Two-factor authentication</span>
                </label>
                <p className="text-xs text-[var(--text-muted)]">
                  Currently disabled on this plan
                </p>
              </div>

              <div>
                <label className="flex items-center gap-3 text-[var(--text)]">
                  <select
                    value={settings.darkMode}
                    onChange={(e =>
                      setSettings((s) => ({ ...s, darkMode: e.target.value as any }))
                    )}
                    className={cn(
                      'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] py-2 px-4 focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30',
                      'text-sm'
                    )}
                  >
                    <option value="system">System default</option>
                    <option value="light">Light mode</option>
                    <option value="dark">Dark mode</option>
                  </select>
                </label>
              </div>

              <motion.button
                variant="secondary"
                className="w-full glass-strong rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/creator/overview')}
              >
                Back to Overview
              </motion.button>
            </form>
          </motion.div>

          {/* Account Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Account</h2>

            <div className="space-y-4">
              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                onClick={() => navigate('/creator/overview')}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <ArrowLeft size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Delete Account
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Permanently remove your account and data
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <ArrowRight size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Merge with Organization
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Connect your account to a team or organization
                  </p>
                </div>
              </motion.button>

              <motion.button
                variant="subtle"
                className="w-full flex items-center gap-3 rounded-lg p-3 text-left hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <HelpCircle size={18} />
                </span>
                <div>
                  <p className="font-medium text-[var(--text)]">
                    Help & Support
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Get assistance with your account
                  </p>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  )
}