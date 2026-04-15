import {
  ACCENT_GREEN,
  ACCENT_PINK,
  type Tab,
  type Task,
  type StatCardProps,
  type MiniChartConfig,
  type EmployeeRow,
  type SalesRow,
} from "../types/dashboard";

// ── Month axis labels ──────────────────────────────────────────────────────────
export const MONTH_LABELS: string[] = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

// ── Main performance chart data (one series per tab) ──────────────────────────
export const TAB_DATA: Record<Tab, number[]> = {
  Accounts: [40, 120, 80, 200, 150, 280, 210, 350, 290, 420, 380, 500],
  Purchases: [100, 20, 140, 40, 180, 60, 220, 80, 260, 100, 300, 120],
  Sessions: [40, 45, 42, 50, 48, 55, 52, 60, 58, 65, 62, 70],
};
// ── Stat cards (top row) ───────────────────────────────────────────────────────
export const STATS_CONFIG: StatCardProps[] = [
  {
    label: "Total Shipments",
    value: "763,215",
    sub: "↑ 12.4% vs last month",
    color: "text-accent-green",
    sparkValues: TAB_DATA.Accounts,
    sparkColor: ACCENT_GREEN,
  },
  {
    label: "Followers",
    value: "+45K",
    sub: "Last research",
    color: "text-blue-400",
    sparkValues: TAB_DATA.Purchases,
    sparkColor: "#4dabf7",
  },
  {
    label: "Users",
    value: "150,000",
    sub: "Customer feedback",
    color: "text-purple-400",
    sparkValues: TAB_DATA.Sessions,
    sparkColor: "#a78bfa",
  },
  {
    label: "Errors",
    value: "23",
    sub: "In the last hour",
    color: "text-pink-400",
    sparkValues: [9, 2, 7, 4, 11, 6, 13, 2],
    sparkColor: ACCENT_PINK,
  },
];

// ── Secondary mini-chart cards (middle row) ────────────────────────────────────
export const MINI_CHARTS_CONFIG: MiniChartConfig[] = [
  {
    title: "Total Shipments",
    value: "763,215",
    color: ACCENT_GREEN,
    values: TAB_DATA.Accounts,
  },
  {
    title: "Daily Sales",
    value: "€ 3,500",
    color: "#4dabf7",
    values: TAB_DATA.Purchases,
  },
  {
    title: "Completed Sales",
    value: "12,100K",
    color: ACCENT_PINK,
    values: TAB_DATA.Sessions,
  },
];

// ── Default task list ──────────────────────────────────────────────────────────
export const INITIAL_TASKS: Task[] = [
  { id: 1, label: "Update the Documentation", done: false },
  { id: 2, label: "GDPR Compliance", done: true },
  { id: 3, label: "Solve the issues", done: false },
  { id: 4, label: "Release v2.0.0", done: false },
  { id: 5, label: "Export the processed files", done: false },
];

// ── Management table rows ──────────────────────────────────────────────────────
export const EMPLOYEE_ROWS: EmployeeRow[] = [
  { name: "Tania Mike", role: "Develop", salary: "€ 30,225", pct: 70 },
  { name: "John Doe", role: "CEO", salary: "€ 98,225", pct: 30 },
  { name: "Alexa Mike", role: "Design", salary: "€ 36,225", pct: 45 },
  { name: "Jane Monday", role: "Marketing", salary: "€ 36,225", pct: 55 },
  { name: "Paul Sirkins", role: "Develop", salary: "€ 36,225", pct: 60 },
];

// ── Global sales rows ──────────────────────────────────────────────────────────
export const SALES_ROWS: SalesRow[] = [
  { flag: "🇺🇸", name: "USA", sales: "2,920", pct: "53.23%", bar: 53 },
  { flag: "🇩🇪", name: "Germany", sales: "1,900", pct: "20.43%", bar: 20 },
  { flag: "🇦🇺", name: "Australia", sales: "740", pct: "10.35%", bar: 10 },
  { flag: "🇬🇧", name: "United Kingdom", sales: "690", pct: "7.87%", bar: 8 },
  { flag: "🇷🇴", name: "Romania", sales: "600", pct: "5.54%", bar: 6 },
  { flag: "🇧🇷", name: "Brazil", sales: "550", pct: "4.34%", bar: 4 },
];
