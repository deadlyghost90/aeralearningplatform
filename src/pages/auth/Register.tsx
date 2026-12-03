import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { AlertCircle, CheckCircle2, Lock, Mail, User } from 'lucide-react'

function readableAuthError(error: unknown) {
  const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : ''
  if (code.includes('email-already-in-use')) return 'An account already exists with this email. Sign in instead.'
  if (code.includes('weak-password')) return 'Choose a stronger password with at least 6 characters.'
  if (code.includes('invalid-email')) return 'Enter a valid email address.'
  if (code.includes('operation-not-allowed')) return 'This account method is not enabled in Firebase Authentication yet.'
  if (code.includes('popup-closed-by-user')) return 'The Google sign-in window was closed before finishing.'
  return 'We could not create your account. Please try again.'
}

export function Register() {
  const { register, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (displayName.trim().length < 2) return setError('Please enter your name (at least 2 characters).')
    if (password.length < 8) return setError('Use a password with at least 8 characters.')
    if (password !== confirmPassword) return setError('Your passwords do not match.')
    setLoading(true)
    try {
      await register(displayName, email, password)
      setCreated(true)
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
      navigate('/onboarding', { replace: true })
    } catch (authError) {
      setError(readableAuthError(authError))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center px-4 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200, damping: 25 }} className="relative w-full max-w-md">
        <div className="flex justify-center mb-8"><Link to="/" className="flex items-center gap-3 group"><span className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden shadow-lg"><span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-500 to-purple-600" /><span className="relative text-white font-bold text-xl">A</span></span><span className="text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">Aera Learning</span></Link></div>
        <div className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] shadow-lg">
          {created ? (
            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4"><CheckCircle2 size={32} className="text-emerald-500" /></div>
              <h1 className="text-2xl font-bold mb-2">Welcome, {displayName}!</h1><p className="text-[var(--text-muted)] mb-6">Your secure account is ready. Let’s personalize your learning space.</p>
              <Button variant="primary" size="lg" className="w-full" onClick={() => navigate('/onboarding', { replace: true })}>Continue setup</Button>
            </motion.div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-[var(--text)] mb-1">Create your account</h1><p className="text-[var(--text-muted)] mb-6">Start learning with a secure Aera account.</p>
              {error && <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-[var(--bg-accent-1)]/30 border border-red-500/20 text-red-400 text-sm" role="alert"><AlertCircle size={16} className="flex-shrink-0" />{error}</div>}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label htmlFor="register-name" className="block text-sm font-medium mb-1.5">Your name</label><div className="relative"><User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" /><input id="register-name" required autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Sania Mughal" className={cn('w-full h-12 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 text-sm transition-colors')} /></div></div>
                <div><label htmlFor="register-email" className="block text-sm font-medium mb-1.5">Email address</label><div className="relative"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" /><input id="register-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className={cn('w-full h-12 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 text-sm transition-colors')} /></div></div>
                <div><label htmlFor="register-password" className="block text-sm font-medium mb-1.5">Password</label><div className="relative"><Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" /><input id="register-password" type={showPassword ? 'text' : 'password'} required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters" className={cn('w-full h-12 pl-10 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 text-sm transition-colors')} /></div><button type="button" onClick={() => setShowPassword((value) => !value)} className="mt-1 text-xs text-[var(--text-faint)] hover:text-[var(--text)]">{showPassword ? 'Hide password' : 'Show password'}</button></div>
                <div><label htmlFor="register-confirm" className="block text-sm font-medium mb-1.5">Confirm password</label><input id="register-confirm" type="password" required autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Enter the same password again" className={cn('w-full h-12 px-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]', 'text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/30 text-sm transition-colors')} /></div>
                <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>{loading ? 'Creating secure account…' : 'Create account'}</Button>
              </form>
              <div className="relative my-4"><div className="absolute inset-0 flex items-center"><span className="w-full border-t border-[var(--glass-border)]" /></div><div className="relative flex justify-center"><span className="bg-[var(--bg)] px-3 text-xs text-[var(--text-faint)]">OR</span></div></div>
              <Button type="button" variant="secondary" size="lg" className="w-full" disabled={loading} onClick={handleGoogle}>Sign up with Google</Button>
              <p className="mt-5 text-center text-sm text-[var(--text-muted)]">Already have an account? <Link to="/login" className="text-[var(--accent)] hover:underline font-medium">Sign in</Link></p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
