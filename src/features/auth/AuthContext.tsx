import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

export interface AuthUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
}

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
}

interface AuthContextValue extends AuthState {
  login: (username: string, _password: string) => Promise<boolean>
  register: (displayName: string, username: string, _password: string) => Promise<boolean>
  logout: () => void
}

const AUTH_KEY = 'aera.auth.user'

function loadAuth(): AuthState {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { user: null, isAuthenticated: false }
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(loadAuth)

  const persist = useCallback((s: AuthState) => {
    setState(s)
    if (s.isAuthenticated && s.user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(s))
    } else {
      localStorage.removeItem(AUTH_KEY)
    }
  }, [])

  const login = useCallback(async (username: string, _password: string): Promise<boolean> => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 600))
    const stored = localStorage.getItem('aera.users')
    let registered: Array<{ id: string; username: string; displayName: string; avatarUrl: string }> = []
    try { registered = stored ? JSON.parse(stored) : [] } catch {}
    const found = registered.find((u) => u.username.toLowerCase() === username.toLowerCase())
    if (found) {
      persist({ user: found, isAuthenticated: true })
      return true
    }
    // Also accept the mock demo account for convenience
    if (username.toLowerCase() === 'demo') {
      const demoUser: AuthUser = { id: 'u-demo', username: 'demo', displayName: 'Demo User', avatarUrl: '' }
      persist({ user: demoUser, isAuthenticated: true })
      return true
    }
    return false
  }, [persist])

  const register = useCallback(async (displayName: string, username: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600))
    const stored = localStorage.getItem('aera.users')
    let registered: Array<{ id: string; username: string; displayName: string; avatarUrl: string }> = []
    try { registered = stored ? JSON.parse(stored) : [] } catch {}
    if (registered.some((u) => u.username.toLowerCase() === username.toLowerCase())) return false
    const newUser: AuthUser = {
      id: `u-${Date.now()}`,
      username: username.trim(),
      displayName: displayName.trim(),
      avatarUrl: '',
    }
    registered.push(newUser)
    localStorage.setItem('aera.users', JSON.stringify(registered))
    persist({ user: newUser, isAuthenticated: true })
    return true
  }, [persist])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY)
    setState({ user: null, isAuthenticated: false })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
