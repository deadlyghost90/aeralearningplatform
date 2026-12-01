import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Outlet } from 'react-router-dom'
import { Sidebar, TopBar } from './Sidebar'
import { Ambient } from '@/components/ui/Ambient'
import { ToastProvider } from '@/components/ui/Toast'
import { ThemeProvider } from '@/hooks/useTheme'
import { AppProvider } from '@/features/state/AppStore'

export function AppLayout({ children }: { children?: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ThemeProvider>
      <AppProvider>
        <ToastProvider>
          <div className="relative min-h-screen flex">
            <Ambient />
            <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
              <TopBar onMenuClick={() => setSidebarOpen(true)} />
              <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full"
                >
                  {children ?? <Outlet />}
                </motion.div>
              </main>
            </div>
          </div>
        </ToastProvider>
      </AppProvider>
    </ThemeProvider>
  )
}