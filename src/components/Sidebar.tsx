import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Activity,
  BarChart2,
  Shuffle,
  FileText,
  ShoppingCart,
  Star,
  Wrench,
  BarChart,
  Trash2,
  Menu,
  Leaf,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { NavLink } from './NavLink'
import { useTheme } from '../context/ThemeContext'

// ── Constants ─────────────────────────────────────────────────────────────────
const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#dashboard' },
  { icon: Activity, label: 'Performance', href: '#performance' },
  { icon: BarChart2, label: 'Analytics', href: '#analytics' },
  { icon: Shuffle, label: 'Integrations', href: '#integrations' },
  { icon: FileText, label: 'Reports', href: '#reports' },
  { icon: ShoppingCart, label: 'Orders', href: '#orders' },
  { icon: Star, label: 'Favourites', href: '#favourites' },
  { icon: Wrench, label: 'Settings', href: '#settings' },
  { icon: BarChart, label: 'Statistics', href: '#statistics' },
  { icon: Trash2, label: 'Trash', href: '#trash' },
]

const sidebarVariants = {
  open: { x: 0, opacity: 1, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
  closed: { x: '-100%', opacity: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 30 } },
}

const SPRING = { type: 'spring', stiffness: 300, damping: 30 } as const

// ── Types ─────────────────────────────────────────────────────────────────────
interface SidebarProps {
  mobileOpen: boolean
  onMobileClose: () => void
  collapsed: boolean
  onCollapsedChange: (value: boolean) => void
  onHoverExpand: () => void
  onHoverCollapse: () => void
}

interface SidebarContentProps {
  /** Visual/effective collapsed state (accounts for hover) */
  collapsed: boolean
  /** True pinned state — needed so hamburger shows correct icon */
  isPinCollapsed: boolean
  onClose: () => void
  onTogglePin: () => void
  onNavMouseEnter: () => void
  onNavMouseLeave: () => void
}

// ── Sidebar root ──────────────────────────────────────────────────────────────
export function Sidebar({
  mobileOpen,
  onMobileClose,
  collapsed,
  onCollapsedChange,
  onHoverExpand,
  onHoverCollapse,
}: SidebarProps) {
  const { isDark } = useTheme()
  const [isHovering, setIsHovering] = useState(false)
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const effectiveCollapsed = collapsed && !isHovering

  // ── Hover handlers — attached to the NAV only, not the whole aside ──────────
  // This way moving the cursor to the hamburger at the top does NOT
  // trigger hover-expansion (the button is outside the nav zone).
  const handleNavMouseEnter = () => {
    if (!collapsed) return
    hoverTimer.current = setTimeout(() => {
      setIsHovering(true)
      onHoverExpand()
    }, 150)
  }

  const handleNavMouseLeave = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
    if (!collapsed) return
    setIsHovering(false)
    onHoverCollapse()
  }

  // ── Toggle with toast ───────────────────────────────────────────────────────
  const handleTogglePin = () => {
    // Cancel any pending hover-expand before toggling
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current)
      hoverTimer.current = null
    }
    if (isHovering) {
      setIsHovering(false)
      onHoverCollapse()
    }

    const next = !collapsed
    onCollapsedChange(next)

    toast(next ? 'Sidebar collapsed' : 'Sidebar expanded', {
      icon: next ? '◀' : '▶',
      style: {
        background: isDark ? '#1a1a2e' : '#ffffff',
        color: isDark ? '#ffffff' : '#1a1a2e',
        border: '1px solid #e14eca',
        borderRadius: '8px',
        fontSize: '12px',
        fontWeight: 600,
        padding: '10px',
        boxShadow: isDark
          ? '0 4px 20px 0 rgba(0,0,0,0.5)'
          : '0 4px 20px 0 rgba(0,0,0,0.15)',
      },
      duration: 2000,
    })
  }

  return (
    <>
      {/* ── Mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      {/* ── Mobile sidebar ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            key="mobile-sidebar"
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className="fixed inset-y-0 left-0 z-40 w-64 sidebar-gradient flex flex-col shadow-2xl lg:hidden"
          >
            <SidebarContent
              collapsed={false}
              isPinCollapsed={false}
              onClose={onMobileClose}
              onTogglePin={onMobileClose}
              onNavMouseEnter={() => { }}
              onNavMouseLeave={() => { }}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Desktop sidebar ── */}
      <motion.aside
        animate={{ width: effectiveCollapsed ? 72 : 220 }}
        transition={SPRING}
        className="hidden lg:flex flex-col fixed inset-y-0 left-0 z-20 sidebar-gradient shadow-2xl overflow-hidden"
      >
        <SidebarContent
          collapsed={effectiveCollapsed}
          isPinCollapsed={collapsed}
          onClose={() => { }}
          onTogglePin={handleTogglePin}
          onNavMouseEnter={handleNavMouseEnter}
          onNavMouseLeave={handleNavMouseLeave}
        />
      </motion.aside>
    </>
  )
}

// ── Sidebar content (shared mobile + desktop) ─────────────────────────────────
function SidebarContent({
  collapsed,
  isPinCollapsed,
  onClose: _onClose,
  onTogglePin,
  onNavMouseEnter,
  onNavMouseLeave,
}: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">

      {/* ── Header: hamburger + logo ── */}
      <div className="flex items-center gap-3 px-3 py-4 border-b border-white/10">
        {/* Hamburger / menu toggle — lives OUTSIDE the hover-expand nav zone */}
        <button
          onClick={onTogglePin}
          className="flex-shrink-0 w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          aria-label={isPinCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Menu size={18} className="text-white" />
        </button>

        {/* Brand name — only shown when not collapsed */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              key="brand"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              className="flex items-center gap-2 min-w-0"
            >
              <Leaf size={16} className="text-white/80 flex-shrink-0" />
              <span className="font-bold text-white text-base tracking-tight truncate">Koru</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Navigation — hover handlers live HERE only ── */}
      <nav
        className="flex-1 overflow-y-auto scrollbar-thin py-4 px-2"
        onMouseEnter={onNavMouseEnter}
        onMouseLeave={onNavMouseLeave}
      >
        <ul className="space-y-1">
          {navItems.map(item => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                icon={item.icon}
                label={item.label}
                collapsed={collapsed}
              />
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Footer user chip ── */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            key="user-chip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="p-4 border-t border-white/10"
          >
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=koru"
                alt="User avatar"
                className="w-8 h-8 rounded-full border-2 border-white/30 flex-shrink-0"
              />
              <div className="min-w-0">
                <p className="text-white text-sm font-medium truncate">Admin User</p>
                <p className="text-white/60 text-xs truncate">admin@koru.io</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
