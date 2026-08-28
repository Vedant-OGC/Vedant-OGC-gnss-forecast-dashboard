import {
  Activity,
  BarChart3,
  Bell,
  Clock,
  LayoutDashboard,
  Settings,
  Satellite,
  TrendingUp,
  Upload,
} from 'lucide-react'

const items = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: TrendingUp, label: 'Forecast' },
  { icon: Upload, label: 'Upload Dataset' },
  { icon: Satellite, label: 'Satellites' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: Clock, label: 'History' },
  { icon: Bell, label: 'Alerts' },
  { icon: Settings, label: 'Settings' },
  { icon: Activity, label: 'Health' },
]

export default function Sidebar({
  active,
  onSelect,
}: {
  active: string
  onSelect: (label: string) => void
}) {
  return (
    <aside className="flex w-[142px] shrink-0 flex-col justify-between border-r border-line bg-[#070d18]">
      <nav className="flex flex-col gap-[2px] px-2 pt-3">
        {items.map(({ icon: Icon, label }) => {
          const isActive = label === active
          return (
            <button
              key={label}
              type="button"
              onClick={() => onSelect(label)}
              className={`group relative flex items-center gap-2 rounded px-2 py-[7px] text-left text-[11px] transition-colors ${
                isActive
                  ? 'bg-[#0f2337] text-cyan-300'
                  : 'text-slate-400 hover:bg-[#0c1a2b] hover:text-slate-200'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-cyan-400" />
              )}
              <Icon size={13} strokeWidth={1.8} />
              <span className="truncate">{label}</span>
            </button>
          )
        })}
      </nav>

      <div className="m-2 rounded border border-line bg-[#0a1220] p-2">
        <div className="text-[10px] font-semibold text-slate-200">PRESTO v1.0</div>
        <div className="mt-1 space-y-[2px] text-[8.5px] leading-tight text-muted">
          <div>Backend: FastAPI</div>
          <div>Models: PRESTO GEO, PRESTO MEO</div>
        </div>
        <div className="mt-1.5 flex items-center gap-1 text-[8.5px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
          Connected
        </div>
      </div>
    </aside>
  )
}
