import { AlertTriangle, ArrowUp, CheckCircle2, Info } from 'lucide-react'
import { alerts } from '../data'
import type { Alert } from '../data'

const styles: Record<
  Alert['level'],
  { color: string; ring: string; icon: typeof Info }
> = {
  critical: { color: 'text-red-400', ring: 'border-red-500/50 bg-red-500/10', icon: ArrowUp },
  warning: {
    color: 'text-amber-400',
    ring: 'border-amber-500/50 bg-amber-500/10',
    icon: AlertTriangle,
  },
  info: { color: 'text-sky-400', ring: 'border-sky-500/50 bg-sky-500/10', icon: Info },
  success: {
    color: 'text-emerald-400',
    ring: 'border-emerald-500/50 bg-emerald-500/10',
    icon: CheckCircle2,
  },
}

export default function AlertsPanel() {
  return (
    <section className="panel flex w-[290px] shrink-0 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <h2 className="panel-title">Alerts &amp; Notifications</h2>
        <button type="button" className="text-[9px] text-cyan-400 hover:text-cyan-300">
          View All
        </button>
      </div>

      <div className="flex-1 space-y-[2px] overflow-auto px-2 py-1.5">
        {alerts.map((a) => {
          const s = styles[a.level]
          const Icon = s.icon
          return (
            <div key={a.title} className="flex items-start gap-2 rounded px-1 py-[7px]">
              <span
                className={`mt-[1px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${s.ring} ${s.color}`}
              >
                <Icon size={11} strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <div className={`text-[10px] font-semibold ${s.color}`}>{a.title}</div>
                <div className="truncate text-[9px] text-muted">{a.detail}</div>
              </div>
              <span className="shrink-0 pt-[1px] text-[8.5px] text-muted">{a.ago}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
