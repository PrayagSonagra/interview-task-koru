import { useTheme } from '../../context/ThemeContext'
import { ACCENT_GREEN } from '../../types/dashboard'
import { SALES_ROWS } from '../../constants/dashboardData'

export function GlobalSalesCard() {
  const { isDark } = useTheme()

  const cardBase = `rounded-2xl p-4 sm:p-5 shadow-lg border transition-colors duration-300
    ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`

  return (
    <div className={cardBase}>
      <p className={`text-sm font-semibold mb-0.5 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        Global Sales by Top Locations
      </p>
      <p className={`text-xs mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
        All locations, last 6 phases
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
        <ul className="space-y-3">
          {SALES_ROWS.map(row => (
            <li key={row.name} className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-lg flex-shrink-0">{row.flag}</span>
                <span className={`flex-1 min-w-0 truncate ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {row.name}
                </span>
                <span className={`flex-shrink-0 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {row.sales}
                </span>
                <span
                  className="font-semibold text-xs w-12 text-right flex-shrink-0"
                  style={{ color: ACCENT_GREEN }}
                >
                  {row.pct}
                </span>
              </div>

              <div className={`h-1 rounded-full overflow-hidden ${isDark ? 'bg-dark-muted' : 'bg-gray-100'}`}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${row.bar}%`,
                    background: `linear-gradient(90deg, ${ACCENT_GREEN}, #4dabf7)`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>

        {/* Map placeholder — visible md+ */}
        <div className={`hidden md:flex rounded-xl items-center justify-center h-36 sm:h-44 ${isDark ? 'bg-dark-bg' : 'bg-gray-50'}`}>
          <span className={`text-sm ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>🌍 Map Visualization</span>
        </div>
      </div>
    </div>
  )
}
