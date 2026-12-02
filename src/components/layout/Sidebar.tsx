import { useState, type ElementType } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'
import { Dropdown } from '@/components/ui/Dropdown'
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  Users,
  PlayCircle,
  PenTool,
  Settings,
  Menu as MenuIcon,
  Moon,
  Sun,
  Bell,
  Search,
  User,
  LogOut,
} from 'lucide-react'
import { useAppStore } from '@/features/state/AppStore'
import { useTheme } from '@/hooks/useTheme'
import { useMediaQuery } from '@/hooks/useMediaQuery'

type NavItem = {
  href: string
  label: string
  icon: ElementType
  creator?: boolean
}

const NAV: NavItem[] = [
  { href: '/app/overview', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/app/skills', label: 'My Skills', icon: BookOpen },
  { href: '/app/xp', label: 'XP & Leaderboard', icon: Trophy },
  { href: '/app/community', label: 'Community', icon: Users },
  { href: '/app/tutorials', label: 'Tutorials', icon: PlayCircle },
  { href: '/app/creator', label: 'Creator Studio', icon: PenTool, creator: true },
  { href: '/app/creator/studio', label: 'Creator Studio', icon: PenTool, creator: true, subItems: [
    { href: '/app/creator/studio/dashboard', label: 'Dashboard' },
    { href: '/app/creator/studio/earnings', label: 'Earnings' },
    { href: '/app/creator/studio/audience', label: 'Audience' },
  ]},
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { currentUser } = useAppStore()
  const isMobile = useMediaQuery('(max-width: 768px)')
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: isMobile ? -300 : 0 }}
        animate={{ x: open || !isMobile ? 0 : -300 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          'fixed lg:relative z-50 h-screen lg:h-auto flex flex-col glass border-r border-[var(--glass-border)]',
          'w-72 lg:w-72 flex-shrink-0'
        )}
        style={{ height: isMobile ? '100dvh' : '100vh' }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--glass-border)]">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600" />
            <span className="relative text-white font-bold text-lg tracking-tight">A</span>
          </div>
          <span className="font-semibold text-[var(--text)]">Aera Learning</span>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="p-4 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[var(--text-faint)]" />
            <input
              type="search"
              placeholder="Search skills, tutorials, creators…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] text-sm"
              aria-label="Global search"
            />
          </div>
        </form>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {NAV.map((item) => {
            const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/')
            const hasSubItems = item.subItems && item.subItems.length > 0
            return (
              <details className="group" open={false} key={item.href}>
                <Tooltip key={item.href} content={item.label} side="right">
                  <NavLink
                    to={item.href}
                    onClick={onClose}
                    className={cn(
                      'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--glass-bg)] hover:text-[var(--text)]'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <item.icon size={20} aria-hidden="true" />
                    {item.creator && <Badge variant="default" className="ml-auto">Studio</Badge>}
                  </NavLink>
                </Tooltip>
                {hasSubItems && (
                  <div className="mt-2 pl-2 text-sm text-[var(--text-muted)]">
                    {item.subItems.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        onClick={onClose}
                        className="block py-1 px-2 rounded hover:bg-[var(--glass-bg)] transition-colors"
                        style={{ color: 'var(--text-muted)' }}
                        aria-label={sub.label}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </details>
            )
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-[var(--glass-border)] p-3">
          <div className="flex items-center gap-3">
            <Avatar name={currentUser.displayName} size={36} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text)] truncate">{currentUser.displayName}</p>
              <p className="text-xs text-[var(--text-faint)] truncate">@{currentUser.username}</p>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg p-2 glass">
              <p className="text-lg font-semibold text-[var(--text)]">{currentUser.level}</p>
              <p className="text-xs text-[var(--text-faint)]">Level</p>
            </div>
            <div className="rounded-lg p-2 glass">
              <p className="text-lg font-semibold text-[var(--text)]">{currentUser.totalXp.toLocaleString()}</p>
              <p className="text-xs text-[var(--text-faint)]">XP</p>
            </div>
            <div className="rounded-lg p-2 glass">
              <p className="text-lg font-semibold text-[var(--text)]">{currentUser.streak}</p>
              <p className="text-xs text-[var(--text-faint)]">Streak</p>
            </div>
          </div>

          <Dropdown
            trigger={
              <Button variant="ghost" size="sm" className="w-full justify-start mt-3 rounded-lg">
                <User size={16} />
                <span className="flex-1 text-left">Profile & Settings</span>
              </Button>
            }
            items={[
              { label: 'Profile', icon: <User size={16} />, onClick: () => navigate('/skills') },
              { label: 'Settings', icon: <Settings size={16} />, onClick: () => navigate('/overview') },
              { label: 'Sign out', icon: <LogOut size={16} />, onClick: () => navigate('/'), danger: true },
            ]}
            align="start"
          />
        </div>
      </motion.aside>

      {/* Desktop top bar user menu (simplified for now) */}
    </>
  )
}

export function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const location = useLocation()
  const { notifications, markNotificationRead, markAllNotificationsRead, currentUser } = useAppStore()
  const { theme, toggleTheme } = useTheme()
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <header className="sticky top-0 z-30 glass border-b border-[var(--glass-border)]">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--glass-bg)] hover:text-[var(--text)]"
            aria-label="Open menu"
          >
            <MenuIcon size={22} />
          </button>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl glass text-sm font-medium text-[var(--text)]">
            <span className="uppercase tracking-wider text-[var(--text-faint)]">
              {location.pathname === '/' ? 'Overview' : location.pathname.split('/')[1]?.replace('-', ' ')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Dropdown
            trigger={
              <Tooltip content="Notifications" side="bottom">
                <button
                  className="relative rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--glass-bg)] hover:text-[var(--text)]"
                  aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ''}`}
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-medium px-1.5">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
              </Tooltip>
            }
            items={[
              ...notifications.slice(0, 5).map((n) => ({
                label: n.title,
                onClick: () => {
                  markNotificationRead(n.id)
                  if (n.link) window.location.href = n.link
                },
                icon: <span className={cn('flex-shrink-0 w-5', n.read ? 'opacity-40' : 'text-[var(--accent)]')}>{n.read ? '✓' : '●'}</span>,
              })),
              { label: unreadCount ? 'Mark all as read' : 'No new notifications', onClick: markAllNotificationsRead, disabled: !unreadCount },
            ]}
            align="end"
          />

          {/* Theme toggle */}
          <Tooltip content={theme === 'dark' ? 'Light mode' : 'Dark mode'} side="bottom">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--glass-bg)] hover:text-[var(--text)]"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </Tooltip>

          {/* User avatar dropdown */}
          <Dropdown
            trigger={
              <Tooltip content="Account" side="bottom">
                <button
                  className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-[var(--glass-bg)]"
                  aria-label="Account menu"
                >
                  <Avatar name={currentUser.displayName} size={32} ring />
                </button>
              </Tooltip>
            }
            items={[
              { label: 'Profile', icon: <User size={16} />, onClick: () => (window.location.href = '/skills') },
              { label: 'Settings', icon: <Settings size={16} />, onClick: () => (window.location.href = '/overview') },
              { label: 'Sign out', icon: <LogOut size={16} />, onClick: () => (window.location.href = '/'), danger: true },
            ]}
            align="end"
          />
        </div>
      </div>
    </header>
  )
}