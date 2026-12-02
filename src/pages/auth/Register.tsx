import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle2 } from 'lucide-react'

export function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<'form' | 'success'>('form')

  const validate = (): boolean => {
    const errs: Record<string, string> = {}
    if (!displayName.trim()) errs.displayName = 'Display name is required'
    if (!username.trim()) errs.username = 'Username is required'
    else if (username.length < 3) errs.username = 'Username must be at least 3 characters'
    else if (!/^[a-zA-Z0-9_.]+$/.test(username)) errs.username = 'Only letters, numbers, dots & underscores'
    if (!password.trim()) errs.password = 'Password is required'
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const ok = await register(displayName, username, password)
    setLoading(false)
    if (ok) setStep('success')
    else setErrors({ form: 'Username already taken' })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="flex justify-center mb-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600" />
              <span className="relative text-white font-bold text-xl tracking-tight">A</span>
            </div>
            <span className="text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
              Aera Learning
            </span>
          </Link>
        </div>

        <div className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] shadow-2xl">
          {step === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                <CheckCircle2 size={32} className="text-emerald-500" />
              </div>
              <h2 className="text-2xl font-bold text-[var(--text)] mb-2">Welcome, {displayName}!</h2>
              <p className="text-[var(--text-muted)] mb-6">Your account is ready. Let's get you set up.</p>
              <Button variant="primary" size="lg" className="w-full" onClick={() => navigate('/onboarding')}>
                Continue Setup
              </Button>
              <p className="mt-4 text-sm text-[var(--text-faint)]">
                Already have an account?{' '}
                <Link to="/login" className="text-[var(--accent)] hover:underline">Sign in</Link>
              </p>
            </motion.div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-[var(--text)] mb-1">Create account</h1>
              <p className="text-[var(--text-muted)] mb-6">Start your learning journey today — it's free</p>

              {errors.form && (
                <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                  <AlertCircle size={16} className="flex-shrink-0" />
                  {errors.form}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Display Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="How should we call you?"
                      className={cn(
                        'w-full h-11 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border',
                        errors.displayName ? 'border-red-500/50' : 'border-[var(--glass-border)]',
                        'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30',
                        'text-sm transition-colors'
                      )}
                      autoFocus
                    />
                  </div>
                  {errors.displayName && <p className="mt-1 text-xs text-red-500">{errors.displayName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Username</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Choose a unique username"
                      className={cn(
                        'w-full h-11 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border',
                        errors.username ? 'border-red-500/50' : 'border-[var(--glass-border)]',
                        'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30',
                        'text-sm transition-colors'
                      )}
                    />
                  </div>
                  {errors.username && <p className="mt-1 text-xs text-red-500">{errors.username}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 6 characters"
                      className={cn(
                        'w-full h-11 pl-10 pr-10 rounded-xl bg-[var(--glass-bg)] border',
                        errors.password ? 'border-red-500/50' : 'border-[var(--glass-border)]',
                        'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30',
                        'text-sm transition-colors'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] hover:text-[var(--text)] transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Confirm Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat your password"
                      className={cn(
                        'w-full h-11 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border',
                        errors.confirmPassword ? 'border-red-500/50' : 'border-[var(--glass-border)]',
                        'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30',
                        'text-sm transition-colors'
                      )}
                    />
                  </div>
                  {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword}</p>}
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
                      Creating account…
                    </span>
                  ) : (
                    'Create Account'
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-[var(--text-muted)]">
                Already have an account?{' '}
                <Link to="/login" className="text-[var(--accent)] hover:underline font-medium">
                  Sign in
                </Link>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
