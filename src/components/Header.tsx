import { Bell, ChevronDown } from 'lucide-react'

function IsroMark() {
  return (
    <div className="flex flex-col items-center justify-center px-1">
      <svg width="34" height="30" viewBox="0 0 34 30" fill="none">
        <path
          d="M17 2c2.6 3.6 4.1 7.4 4.4 11.5-1.4-1.3-2.9-2.2-4.4-2.7-1.5.5-3 1.4-4.4 2.7C12.9 9.4 14.4 5.6 17 2Z"
          fill="#ff6a3d"
        />
        <path
          d="M6 24c3.2-6.4 8.1-10.2 14.7-11.4-3 2.3-5.2 5-6.6 8.2C12.1 21.9 9.4 22.9 6 24Z"
          fill="#ff6a3d"
        />
        <circle cx="24.6" cy="9.4" r="1.9" fill="#2f8ff5" />
        <path
          d="M4 26.5h26"
          stroke="#2f8ff5"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="mt-[2px] text-[7px] font-semibold tracking-[0.08em] text-orange-400">
        इसरो <span className="text-blue-400">ISRO</span>
      </span>
    </div>
  )
}

export default function Header({ clock }: { clock: string }) {
  return (
    <header className="flex items-center justify-between border-b border-line bg-[#070d18] px-3 py-2">
      <div className="flex items-center gap-3">
        <IsroMark />
        <div>
          <h1 className="text-[19px] font-semibold leading-none tracking-[0.02em] text-slate-100">
            GNSS FORECAST
          </h1>
          <p className="mt-1 text-[8.5px] uppercase tracking-[0.22em] text-muted">
            Predictive Residual Error Spatio-Temporal Orchestrator
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="label">UTC Time</div>
          <div className="font-mono text-[17px] font-semibold leading-tight text-slate-100">
            {clock}
          </div>
          <div className="text-[9px] text-muted">28 May 2025</div>
        </div>

        <div className="text-right">
          <div className="label">System Status</div>
          <div className="flex items-center justify-end gap-1.5 text-[13px] font-semibold text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 pulse-dot" />
            HEALTHY
          </div>
          <div className="text-[9px] text-muted">All Systems Operational</div>
        </div>

        <button type="button" className="relative text-slate-300 hover:text-white">
          <Bell size={17} strokeWidth={1.8} />
          <span className="absolute -right-1.5 -top-1.5 flex h-[13px] min-w-[13px] items-center justify-center rounded-full bg-red-500 px-[3px] text-[8px] font-semibold text-white">
            3
          </span>
        </button>

        <button type="button" className="flex items-center gap-2 text-left">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16304d] text-[11px] font-semibold text-cyan-300">
            SK
          </span>
          <span>
            <span className="block text-[11px] font-medium text-slate-200">Shashankh</span>
            <span className="block text-[9px] text-muted">Administrator</span>
          </span>
          <ChevronDown size={14} className="text-muted" />
        </button>
      </div>
    </header>
  )
}
