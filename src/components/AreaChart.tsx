import { useRef, useEffect } from 'react'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Filler,
  Tooltip,
  type ChartOptions,
  type TooltipItem,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

// ── Types ─────────────────────────────────────────────────────────────────────
interface AreaChartProps {
  values: number[]
  color: string
  labels?: string[]
  height?: number
}

// ── Gradient plugin helper ─────────────────────────────────────────────────
function buildGradient(ctx: CanvasRenderingContext2D, chartArea: { top: number; bottom: number }, color: string) {
  const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
  gradient.addColorStop(0, color + '55')   // ~33% opacity
  gradient.addColorStop(0.6, color + '22') // ~13% opacity
  gradient.addColorStop(1, color + '00')   // transparent
  return gradient
}

// ── Component ─────────────────────────────────────────────────────────────────
export function AreaChart({ values, color, labels, height = 200 }: AreaChartProps) {
  const chartRef = useRef<ChartJS<'line'> | null>(null)

  // Rebuild gradient on resize / data change
  useEffect(() => {
    const chart = chartRef.current
    if (!chart) return
    const { ctx, chartArea } = chart
    if (!chartArea) return
    const gradient = buildGradient(ctx, chartArea, color)
    chart.data.datasets[0].backgroundColor = gradient
    chart.update('none')
  }, [values, color])

  const chartLabels = labels ?? values.map((_, i) => String(i))

  const data = {
    labels: chartLabels,
    datasets: [
      {
        data: values,
        borderColor: color,
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        // Make the dots visible but small by default
        pointRadius: 4,
        pointBackgroundColor: color,
        pointBorderColor: "transparent",
        // Make them "glow" on hover
        pointHoverRadius: 6,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 2,
      }
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 600,
      easing: 'easeInOutQuart',
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        enabled: true,
        backgroundColor: '#1e1e2f',
        titleColor: '#a0aec0',
        bodyColor: color,
        borderColor: '#2e3052',
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          title: (items: TooltipItem<'line'>[]) => items[0]?.label ?? '',
          label: (item: TooltipItem<'line'>) => ` ${item.formattedValue}`,
        },
      },
    },
    scales: {
      x: {
        display: false,
        grid: { display: false },
      },
      y: {
        display: false,
        grid: { display: false },
      },
    },
  }

  return (
    <div style={{ height }} className="w-full relative">
      <Line ref={chartRef} data={data} options={options} />
    </div>
  )
}
