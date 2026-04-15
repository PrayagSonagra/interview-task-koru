import { useTheme } from '../../context/ThemeContext'
import { ACCENT_GREEN, ACCENT_PINK } from '../../types/dashboard'
import { EMPLOYEE_ROWS } from '../../constants/dashboardData'

export function ManagementTable() {
  const { isDark } = useTheme()

  const cardBase = `rounded-2xl p-4 sm:p-5 shadow-lg border transition-colors duration-300
    ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`

  return (
    <div className={cardBase}>
      <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        Management Table
      </p>

      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-xs min-w-[420px]">
          <thead>
            <tr className={isDark ? 'text-gray-500' : 'text-gray-400'}>
              {['#', 'Name', 'Job Position', 'Salary', 'Milestone'].map(h => (
                <th key={h} className="text-left pb-3 font-medium pr-3 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {EMPLOYEE_ROWS.map((row, i) => (
              <tr key={row.name} className={`border-t ${isDark ? 'border-dark-border' : 'border-gray-50'}`}>
                <td className={`py-2.5 pr-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{i + 1}</td>

                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.name}`}
                      alt=""
                      className="w-6 h-6 rounded-full flex-shrink-0"
                    />
                    <span className={`whitespace-nowrap ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {row.name}
                    </span>
                  </div>
                </td>

                <td className={`py-2.5 pr-3 whitespace-nowrap ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {row.role}
                </td>

                <td className={`py-2.5 pr-3 font-medium whitespace-nowrap ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {row.salary}
                </td>

                <td className="py-2.5 w-24">
                  <div className="flex items-center gap-2">
                    <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-dark-muted' : 'bg-gray-100'}`}>
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${row.pct}%`,
                          background: row.pct > 70
                            ? `linear-gradient(90deg, ${ACCENT_GREEN}, #0052d4)`
                            : `linear-gradient(90deg, ${ACCENT_PINK}, #b91d73)`,
                        }}
                      />
                    </div>
                    <span className={`text-[10px] w-6 text-right flex-shrink-0 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {row.pct}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
