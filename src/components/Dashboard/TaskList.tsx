import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { ACCENT_GREEN, ACCENT_PINK, type Task } from '../../types/dashboard'
import { INITIAL_TASKS } from '../../constants/dashboardData'

export function TaskList() {
  const { isDark } = useTheme()
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)

  const toggleTask = (id: number) =>
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))

  const doneCount = tasks.filter(t => t.done).length
  const progressPct = Math.round((doneCount / tasks.length) * 100)

  const cardBase = `rounded-2xl p-4 sm:p-5 shadow-lg border transition-colors duration-300
    ${isDark ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-100'}`

  return (
    <div className={cardBase}>
      <p className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-800'}`}>Tasks</p>

      <ul className="space-y-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex items-center gap-3 group cursor-pointer"
            onClick={() => toggleTask(task.id)}
          >
            {/* Checkbox */}
            <button
              role="checkbox"
              aria-checked={task.done}
              className={`w-5 h-5 rounded flex-shrink-0 border-2 flex items-center justify-center
                transition-all duration-200
                ${task.done
                  ? 'border-transparent'
                  : isDark
                    ? 'border-dark-muted group-hover:border-gray-400'
                    : 'border-gray-300 group-hover:border-gray-400'
                }`}
              style={task.done ? { background: `linear-gradient(135deg, ${ACCENT_GREEN}, #0052d4)` } : {}}
            >
              {task.done && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            {/* Label */}
            <span
              className={`text-sm transition-all duration-200
                ${isDark ? 'text-gray-300' : 'text-gray-600'}
                ${task.done ? 'line-through opacity-40' : 'group-hover:opacity-80'}`}
            >
              {task.label}
            </span>

            {/* Done pill */}
            {task.done && (
              <span
                className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0"
                style={{ background: ACCENT_PINK + '22', color: ACCENT_PINK }}
              >
                Done
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="flex justify-between text-xs mb-1.5">
          <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
            {doneCount} / {tasks.length} completed
          </span>
          <span style={{ color: ACCENT_GREEN }} className="font-semibold">
            {progressPct}%
          </span>
        </div>
        <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-dark-muted' : 'bg-gray-100'}`}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPct}%`,
              background: `linear-gradient(90deg, ${ACCENT_GREEN}, #0052d4)`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
