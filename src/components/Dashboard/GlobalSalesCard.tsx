import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  type ChartOptions,
  type TooltipItem,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useTheme } from '../../context/ThemeContext'
import { ACCENT_GREEN, ACCENT_PINK } from '../../types/dashboard'
import { SALES_ROWS } from '../../constants/dashboardData'

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip)

// ── Gradient colours per bar, cycling through palette ──────────────────────────
const BAR_COLORS = [
  ACCENT_GREEN,
  '#4dabf7',
  ACCENT_PINK,
  '#a78bfa',
  '#f59e0b',
  '#34d399',
]

export function GlobalSalesCard() {
  const { isDark } = useTheme()

  const cardBase = `rounded-2xl p-4 sm:p-5 shadow-lg border transition-colors duration-300
    ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`

  // ── Chart data ──────────────────────────────────────────────────────────────
  const chartData = {
    labels: SALES_ROWS.map(r => `${r.flag} ${r.name}`),
    datasets: [
      {
        data: SALES_ROWS.map(r => r.bar),
        backgroundColor: BAR_COLORS.map(c => c + '99'),   // 60% opacity fill
        borderColor:     BAR_COLORS,
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  }

  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'
  const tickColor = isDark ? '#6b7280' : '#9ca3af'

  const options: ChartOptions<'bar'> = {
    indexAxis: 'y',                // horizontal bars
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 700, easing: 'easeInOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: isDark ? '#1e1e2f' : '#ffffff',
        titleColor:      isDark ? '#a0aec0' : '#6b7280',
        bodyColor:       ACCENT_GREEN,
        borderColor:     isDark ? '#2e3052' : '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (item: TooltipItem<'bar'>) => ` ${item.formattedValue}%`,
        },
      },
    },
    scales: {
      x: {
        min: 0,
        max: 60,
        grid: { color: gridColor },
        ticks: {
          color: tickColor,
          font: { size: 10 },
          callback: (v) => `${v}%`,
        },
        border: { display: false },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: tickColor,
          font: { size: 11 },
        },
        border: { display: false },
      },
    },
  }

  return (
    <div className={cardBase}>
      <p className={`text-sm font-semibold mb-0.5 ${isDark ? 'text-white' : 'text-gray-800'}`}>
        Global Sales by Top Locations
      </p>
      <p className={`text-xs mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
        All locations, last 6 phases
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">

        {/* ── Country list with inline progress bars ── */}
        <ul className="space-y-3">
          {SALES_ROWS.map((row, i) => (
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
                  style={{ color: BAR_COLORS[i % BAR_COLORS.length] }}
                >
                  {row.pct}
                </span>
              </div>

              <div className={`h-1 rounded-full overflow-hidden ${isDark ? 'bg-dark-muted' : 'bg-gray-100'}`}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${row.bar}%`,
                    background: `linear-gradient(90deg, ${BAR_COLORS[i % BAR_COLORS.length]}, ${BAR_COLORS[(i + 1) % BAR_COLORS.length]})`,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>

        {/* ── Horizontal bar chart — replaces the old map placeholder ── */}
        <div className="hidden md:block h-52">
          <Bar data={chartData} options={options} />
        </div>
      </div>
    </div>
  )
}
