// ── Accent palette (Black Dashboard spec) ─────────────────────────────────────
export const ACCENT_GREEN = '#00f2c3'
export const ACCENT_PINK  = '#e14eca'

// ── Tab ───────────────────────────────────────────────────────────────────────
export type Tab = 'Accounts' | 'Purchases' | 'Sessions'

// ── Task ──────────────────────────────────────────────────────────────────────
export interface Task {
  id: number
  label: string
  done: boolean
}

// ── StatCard ──────────────────────────────────────────────────────────────────
export interface StatCardProps {
  label: string
  value: string
  sub: string
  color: string
  sparkValues?: number[]
  sparkColor?: string
}

// ── Secondary mini-chart card ─────────────────────────────────────────────────
export interface MiniChartConfig {
  title: string
  value: string
  color: string
  values: number[]
}

// ── Management table row ──────────────────────────────────────────────────────
export interface EmployeeRow {
  name: string
  role: string
  salary: string
  pct: number
}

// ── Global sales row ──────────────────────────────────────────────────────────
export interface SalesRow {
  flag: string
  name: string
  sales: string
  pct: string
  bar: number
}
