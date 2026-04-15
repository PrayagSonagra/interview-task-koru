import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { AreaChart } from '../components/AreaChart'
import { StatCard } from '../components/Dashboard/StatCard'
import { TaskList } from '../components/Dashboard/TaskList'
import { ManagementTable } from '../components/Dashboard/ManagementTable'
import { GlobalSalesCard } from '../components/Dashboard/GlobalSalesCard'
import { ACCENT_GREEN } from '../types/dashboard'
import type { Tab } from '../types/dashboard'
import { TAB_DATA, MONTH_LABELS, STATS_CONFIG, MINI_CHARTS_CONFIG } from '../constants/dashboardData'

// ── Tabs ──────────────────────────────────────────────────────────────────────
const TABS: Tab[] = ['Accounts', 'Purchases', 'Sessions']

// ── Main Page ─────────────────────────────────────────────────────────────────
export function DashboardPage() {
  const { isDark } = useTheme()
  const [activeTab, setActiveTab] = useState<Tab>('Accounts')

  const card = `rounded-2xl p-4 sm:p-5 shadow-lg border transition-colors duration-300
    ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`

  return (
    <div className="space-y-4 sm:space-y-6 max-w-screen-xl mx-auto">

      {/* ── Page header + tabs ── */}
      <div className="flex flex-wrap items-start justify-between gap-y-3 gap-x-4">
        <div>
          <p className={`text-[10px] sm:text-xs uppercase tracking-widest font-semibold mb-0.5
            ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
          >
            Total Shipments
          </p>
          <h2 className={`text-xl sm:text-2xl md:text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Performance
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {TABS.map(tab => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200
                  ${isActive
                    ? 'text-white shadow-md scale-105'
                    : isDark
                      ? 'bg-dark-muted text-gray-400 hover:text-white hover:bg-dark-border'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                style={isActive ? {
                  background: `linear-gradient(135deg, ${ACCENT_GREEN}, #0052d4)`,
                  boxShadow: `0 4px 15px ${ACCENT_GREEN}40`,
                } : {}}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Main performance chart ── */}
      <div className={`${card} w-full`}>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xs font-semibold" style={{ color: ACCENT_GREEN }}>{activeTab}</span>
            <p className={`text-[10px] mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
              12-month overview
            </p>
          </div>
          <span
            className="text-[10px] font-semibold px-2 py-1 rounded-full"
            style={{ background: ACCENT_GREEN + '22', color: ACCENT_GREEN }}
          >
            ↑ Live
          </span>
        </div>

        <div className="h-[180px] sm:h-[240px] md:h-[300px] w-full">
          {/* key prop forces remount → fresh entrance animation on tab switch */}
          <AreaChart key={activeTab} values={TAB_DATA[activeTab]} color={ACCENT_GREEN} labels={MONTH_LABELS} />
        </div>

        <div className={`flex justify-between text-[9px] sm:text-xs mt-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          {MONTH_LABELS.map((m, i) => (
            <span key={m} className={i % 2 !== 0 ? 'hidden sm:inline' : ''}>{m}</span>
          ))}
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {STATS_CONFIG.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* ── Secondary mini-charts ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {MINI_CHARTS_CONFIG.map(c => (
          <div key={c.title} className={card}>
            <p className={`text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-1
              ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
            >
              {c.title}
            </p>
            <p className="text-lg sm:text-xl font-bold" style={{ color: c.color }}>{c.value}</p>
            <AreaChart values={c.values} color={c.color} height={56} />
          </div>
        ))}
      </div>

      {/* ── Tasks + Management table ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        <TaskList />
        <ManagementTable />
      </div>

      {/* ── Global Sales ── */}
      <GlobalSalesCard />

    </div>
  )
}
