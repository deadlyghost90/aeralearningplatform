import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react'

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    const ok = await login(username, password)
    setLoading(false)
    if (ok) {
      navigate('/app/overview', { replace: true })
    } else {
      setError('Invalid credentials. Try "demo" / any password.')
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-500 to-purple-600" />
              <span className="relative text-white font-bold text-xl tracking-tight">A</span>
            </div>
            <span className="text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
              Aera Learning
            </span>
          </Link>
        </div>

        <div className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] shadow-lg max-w-md w-full">
          <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Welcome back</h1>
          <p className="text-[var(--text-muted)] mb-8">Sign in to continue your learning journey</p>

          {error && (
            <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-[var(--bg-accent-1)]/30 border border-red-500/20 text-red-400 text-sm">
              <AlertCircle size={16} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Username</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                <input
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={cn(
                    'w-full h-12 pl-10 pr-10 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]',
                    'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30',
                    'text-sm transition-colors'
                  )}
                  autoFocus
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text)] mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={cn(
                    'w-full h-12 pl-10 pr-10 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]',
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
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-[var(--glass-border)]" />
                <span className="text-[var(--text-muted)]">Remember me</span>
              </label>
              <button type="button" className="text-[var(--accent)] hover:underline text-sm">
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent" />
                  Signing in…
                </span>
              ) : (
                'Sign In'
              )}
            </Button>

            <div className="mt-5 text-center text-sm text-[var(--text-muted)]">
              Don't have an account?{' '}
              <Link to="/register" className="text-[var(--accent)] hover:underline font-medium">
                Sign up free
              </Link>
            </div>

            <div className="mt-5 pt-5 border-t border-[var(--glass-border)] text-center text-xs text-[var(--text-faint)]">
              Demo: username <span className="font-mono text-[var(--text-muted)]">demo</span>, any password
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}