import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { AlertCircle, Eye, EyeOff, Lock, Mail } from 'lucide-react'

function readableAuthError(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : ''
  if (code.includes('invalid-credential') || code.includes('user-not-found') || code.includes('wrong-password')) return 'That email and password do not match. Please try again.'
  if (code.includes('too-many-requests')) return 'Too many attempts. Please wait a moment and try again.'
  if (code.includes('network-request-failed')) return 'Unable to connect. Check your internet connection and try again.'
  if (code.includes('operation-not-allowed')) return 'This sign-in method is not enabled in Firebase Authentication yet.'
  if (code.includes('unauthorized-domain')) return 'This domain is not authorized for sign-in in Firebase Authentication.'
  return 'We could not sign you in. Please check your details and try again.'
}

export function Login() {
  const { login, loginWithGoogle, sendPasswordReset } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)
    try {
      await login(email, password)
      const destination = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname
      navigate(destination || '/app/overview', { replace: true })
    } catch (authError) {
      setError(readableAuthError(authError))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setLoading(true)
    try {
      await loginWithGoogle()
      navigate('/app/overview', { replace: true })
    } catch (authError) {
      const code = typeof authError === 'object' && authError && 'code' in authError ? String(authError.code) : ''
      if (!code.includes('popup-closed-by-user')) setError(readableAuthError(authError))
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async () => {
    setError('')
    setNotice('')
    if (!email.trim()) {
      setError('Enter your email address above and we will send you a reset link.')
      return
    }
    try {
      await sendPasswordReset(email)
      setNotice('If an account exists for that email, a password reset link is on its way.')
    } catch (authError) {
      setError(readableAuthError(authError))
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 25 }} className="relative w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden shadow-lg"><span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-500 to-purple-600" /><span className="relative text-white font-bold text-xl">A</span></span>
            <span className="text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">Aera Learning</span>
          </Link>
        </div>
        <div className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] shadow-lg">
          <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Welcome back</h1>
          <p className="text-[var(--text-muted)] mb-8">Sign in to continue your learning journey</p>
          {error && <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-[var(--bg-accent-1)]/30 border border-red-500/20 text-red-400 text-sm" role="alert"><AlertCircle size={16} className="flex-shrink-0" />{error}</div>}
          {notice && <div className="mb-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-600" role="status">{notice}</div>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-[var(--text)] mb-1.5">Email address</label>
              <div className="relative"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" /><input id="login-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className={cn('w-full h-12 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30', 'text-sm transition-colors')} autoFocus /></div>
            </div>
            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-[var(--text)] mb-1.5">Password</label>
              <div className="relative"><Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" /><input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className={cn('w-full h-12 pl-10 pr-11 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30', 'text-sm transition-colors')} /><button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)] hover:text-[var(--text)]" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}</button></div>
            </div>
            <div className="flex justify-end"><button type="button" onClick={handleReset} className="text-[var(--accent)] hover:underline text-sm">Forgot password?</button></div>
            <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in with email'}</Button>
            <div className="relative py-1"><div className="absolute inset-0 flex items-center"><span className="w-full border-t border-[var(--glass-border)]" /></div><div className="relative flex justify-center"><span className="bg-[var(--bg)] px-3 text-xs text-[var(--text-faint)]">OR</span></div></div>
            <Button type="button" variant="secondary" size="lg" className="w-full" disabled={loading} onClick={handleGoogle}>Continue with Google</Button>
            <p className="text-center text-sm text-[var(--text-muted)]">New to Aera? <Link to="/register" className="text-[var(--accent)] hover:underline font-medium">Create an account</Link></p>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
