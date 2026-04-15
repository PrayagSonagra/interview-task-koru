import { useTheme } from '../../context/ThemeContext'
import { AreaChart } from '../AreaChart'
import type { StatCardProps } from '../../types/dashboard'

export function StatCard({ label, value, sub, color, sparkValues, sparkColor }: StatCardProps) {
  const { isDark } = useTheme()

  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 flex flex-col gap-2 shadow-lg border transition-colors duration-300
        ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`}
    >
      <span
        className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest
          ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
      >
        {label}
      </span>

      <span className={`text-2xl sm:text-3xl font-bold ${color}`}>{value}</span>

      <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{sub}</span>

      {sparkValues && sparkColor && (
        <div className="mt-1">
          <AreaChart values={sparkValues} color={sparkColor} height={48} />
        </div>
      )}
    </div>
  )
}
