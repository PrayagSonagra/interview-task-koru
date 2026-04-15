import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, Sun, Moon, Menu, ChevronDown } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useClickOutside } from '../hooks/useClickOutside'

interface NavbarProps {
  onMenuClick: () => void
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme()
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifCount] = useState(3)

  // Refs that cover the toggle button + dropdown panel together
  const profileRef = useRef<HTMLDivElement>(null)
  const notifRef = useRef<HTMLDivElement>(null)

  useClickOutside(profileRef, useCallback(() => setProfileOpen(false), []), profileOpen)
  useClickOutside(notifRef, useCallback(() => setNotifOpen(false), []), notifOpen)

  return (
    <header
      className={`
        sticky top-0 z-10 h-16
        flex items-center gap-4 px-4 md:px-6
        border-b transition-colors duration-400
        ${isDark
          ? 'bg-dark-card border-dark-border'
          : 'bg-white border-gray-200 shadow-sm'
        }
      `}
    >
      {/* Hamburger – mobile only */}
      <button
        id="mobile-menu-btn"
        onClick={onMenuClick}
        className={`lg:hidden p-2 rounded-lg transition-colors ${isDark ? 'text-gray-400 hover:bg-dark-muted hover:text-white' : 'text-gray-500 hover:bg-gray-100'}`}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Page title */}
      <div className="hidden sm:block">
        <h1 className={`text-base font-semibold tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Dashboard
        </h1>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search bar */}
      <div className={`
        hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm
        w-56 transition-colors duration-200
        ${isDark
          ? 'bg-dark-bg border border-dark-border text-gray-400 focus-within:border-accent-green'
          : 'bg-gray-100 border border-gray-200 text-gray-400 focus-within:border-accent-green'
        }
      `}>
        <Search size={15} className="flex-shrink-0" />
        <input
          id="global-search"
          type="text"
          placeholder="Search…"
          className="bg-transparent outline-none w-full text-sm placeholder-gray-400"
        />
      </div>

      {/* Notification bell + dropdown */}
      <div ref={notifRef} className="relative">
        <button
          id="notification-btn"
          onClick={() => setNotifOpen(o => !o)}
          className={`relative p-2 rounded-xl transition-colors ${isDark ? 'text-gray-400 hover:bg-dark-muted hover:text-white' : 'text-gray-500 hover:bg-gray-100'}`}
          aria-label="Notifications"
          aria-expanded={notifOpen}
        >
          <Bell size={18} />
          {notifCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent-green text-white text-[9px] font-bold flex items-center justify-center">
              {notifCount}
            </span>
          )}
        </button>

        <AnimatePresence>
          {notifOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={`
                absolute right-0 top-full mt-2 w-72 rounded-2xl shadow-xl border py-2
                ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'}
              `}
            >
              <p className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                Notifications
              </p>
              {['New report available', 'Server usage at 90 %', 'Deployment succeeded'].map((msg, i) => (
                <a
                  key={i}
                  href="#"
                  className={`flex items-start gap-3 px-4 py-2.5 text-sm transition-colors ${isDark ? 'text-gray-300 hover:bg-dark-muted' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-accent-green flex-shrink-0" />
                  {msg}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Theme toggle */}
      <motion.button
        id="theme-toggle-btn"
        onClick={toggleTheme}
        whileTap={{ scale: 0.9 }}
        whileHover={{ rotate: 15 }}
        className={`p-2 rounded-xl transition-colors ${isDark ? 'text-yellow-400 hover:bg-dark-muted' : 'text-indigo-500 hover:bg-gray-100'}`}
        aria-label="Toggle theme"
      >
        <motion.div
          key={isDark ? 'moon' : 'sun'}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.div>
      </motion.button>

      {/* Profile dropdown */}
      <div ref={profileRef} className="relative">
        <button
          id="profile-toggle-btn"
          onClick={() => setProfileOpen(o => !o)}
          className={`flex items-center gap-2 p-1.5 rounded-xl transition-colors ${isDark ? 'hover:bg-dark-muted' : 'hover:bg-gray-100'}`}
          aria-label="Profile menu"
          aria-expanded={profileOpen}
        >
          <img
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=koru"
            alt="User avatar"
            className="w-7 h-7 rounded-full border-2 border-accent-green/50"
          />
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${isDark ? 'text-gray-400' : 'text-gray-500'} ${profileOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Dropdown panel */}
        <AnimatePresence>
          {profileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className={`
                absolute right-0 top-full mt-2 w-48 rounded-2xl shadow-xl border py-2
                ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'}
              `}
            >
              {['My Profile', 'Account Settings', 'Billing', 'Sign Out'].map(item => (
                <a
                  key={item}
                  href="#"
                  className={`block px-4 py-2 text-sm transition-colors ${isDark ? 'text-gray-300 hover:bg-dark-muted hover:text-white' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
