import {
  Activity,
  CalendarClock,
  CheckCircle2,
  Clock,
  Satellite,
  Waves,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Kpi = {
  icon: LucideIcon
  iconColor: string
  label: string
  value: string
  valueColor: string
  sub: string
}

const kpis: Kpi[] = [
  {
    icon: Satellite,
    iconColor: 'text-cyan-400',
    label: 'Total Satellites',
    value: '31',
    valueColor: 'text-slate-100',
    sub: 'Active in Constellation',
  },
  {
    icon: Activity,
    iconColor: 'text-violet-400',
    label: 'Active Forecasts',
    value: '12',
    valueColor: 'text-slate-100',
    sub: 'Running Predictions',
  },
  {
    icon: Waves,
    iconColor: 'text-emerald-400',
    label: 'Avg Orbit Error',
    value: '0.42 m',
    valueColor: 'text-emerald-400',
    sub: 'Across Constellation',
  },
  {
    icon: Clock,
    iconColor: 'text-sky-400',
    label: 'Avg Clock Error',
    value: '0.18 ns',
    valueColor: 'text-sky-400',
    sub: 'Across Constellation',
  },
  {
    icon: CalendarClock,
    iconColor: 'text-amber-400',
    label: 'Last Prediction',
    value: '14:03 UTC',
    valueColor: 'text-slate-100',
    sub: '28 May 2025',
  },
  {
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
    label: 'System Status',
    value: 'Healthy',
    valueColor: 'text-emerald-400',
    sub: 'All Systems Operational',
  },
]

export default function KpiStrip() {
  return (
    <div className="grid grid-cols-6 gap-2">
      {kpis.map((k) => (
        <div key={k.label} className="panel flex items-center gap-2.5 px-3 py-2.5">
          <k.icon size={20} strokeWidth={1.6} className={k.iconColor} />
          <div className="min-w-0">
            <div className="label truncate">{k.label}</div>
            <div className={`font-mono text-[18px] font-semibold leading-tight ${k.valueColor}`}>
              {k.value}
            </div>
            <div className="truncate text-[9px] text-muted">{k.sub}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
