import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'
import { useTheme } from '../context/ThemeContext'

// Keep in sync with the animate widths in Sidebar.tsx
const SIDEBAR_EXPANDED  = 220
const SIDEBAR_COLLAPSED =  72

// Shared spring so the content margin tracks the sidebar smoothly
const SPRING = { type: 'spring', stiffness: 300, damping: 30 } as const

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { isDark } = useTheme()
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [hoverExpanded, setHoverExpanded] = useState(false)

  // Effective width: expand when hovering over a collapsed sidebar
  const sidebarWidth = (sidebarCollapsed && !hoverExpanded) ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED

  return (
    <motion.div
      animate={{ backgroundColor: isDark ? '#1e1e2f' : '#f1f5f9' }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex"
    >
      {/* ── Sidebar ── */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        onHoverExpand={() => setHoverExpanded(true)}
        onHoverCollapse={() => setHoverExpanded(false)}
      />

      {/* ── Main content area ──
          On desktop: marginLeft is animated to match the sidebar spring exactly.
          On mobile:  sidebar is a fixed overlay, so no margin is applied. */}
      <motion.div
        animate={{ marginLeft: sidebarWidth }}
        transition={SPRING}
        style={{ marginLeft: sidebarWidth }}   /* initial value — avoids flash */
        className="hidden lg:flex flex-col flex-1 min-w-0"
      >
        <Navbar onMenuClick={() => setMobileSidebarOpen(true)} />
        <main
          className={`
            flex-1 overflow-auto
            px-4 py-4 md:px-6 md:py-6
            transition-colors duration-400
            ${isDark ? 'text-gray-200' : 'text-gray-800'}
          `}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>
      </motion.div>

      {/* Mobile layout: full width, sidebar slides over the top */}
      <div className="flex flex-col flex-1 min-w-0 lg:hidden">
        <Navbar onMenuClick={() => setMobileSidebarOpen(true)} />
        <main
          className={`
            flex-1 overflow-auto
            px-4 py-4 md:px-6 md:py-6
            transition-colors duration-400
            ${isDark ? 'text-gray-200' : 'text-gray-800'}
          `}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </motion.div>
  )
}
