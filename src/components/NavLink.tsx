import { motion } from 'framer-motion'

interface NavLinkProps {
  href: string
  icon: React.ElementType
  label: string
  collapsed: boolean
}

export function NavLink({ href, icon: Icon, label, collapsed }: NavLinkProps) {
  const isActive = window.location.hash === href

  return (
    <a
      href={href}
      title={collapsed ? label : undefined}
      className={`
        flex items-center gap-3 px-3 py-2.5 rounded-xl
        text-white/75 hover:text-white hover:bg-white/15
        transition-all duration-200 group relative
        ${isActive ? 'bg-white/20 text-white shadow-inner' : ''}
      `}
    >
      <span className="flex-shrink-0">
        <Icon size={18} />
      </span>

      {!collapsed && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="text-sm font-medium whitespace-nowrap"
        >
          {label}
        </motion.span>
      )}

      {/* Tooltip when collapsed */}
      {collapsed && (
        <span className="
          absolute left-full ml-3 px-2 py-1 rounded-md bg-gray-900 text-white text-xs
          whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100
          transition-opacity z-50 shadow-lg
        ">
          {label}
        </span>
      )}
    </a>
  )
}
