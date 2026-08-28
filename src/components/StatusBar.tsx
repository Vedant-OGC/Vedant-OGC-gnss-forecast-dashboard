import { RefreshCw } from 'lucide-react'

export default function StatusBar({ updated }: { updated: string }) {
  return (
    <footer className="flex items-center gap-6 border-t border-line bg-[#070d18] px-3 py-2 text-[9px]">
      <div className="min-w-[170px]">
        <div className="label">GPU Status</div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-slate-300">NVIDIA RTX 3060</span>
          <span className="h-1 w-16 overflow-hidden rounded-full bg-[#16233a]">
            <span className="block h-full w-[42%] rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-slate-400">42%</span>
        </div>
      </div>

      <div>
        <div className="label">Loaded Models</div>
        <div className="flex items-center gap-3 text-[10px] text-slate-300">
          <span className="flex items-center gap-1">
            PRESTO GEO <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-emerald-400">Loaded</span>
          </span>
          <span className="flex items-center gap-1">
            PRESTO MEO <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-emerald-400">Loaded</span>
          </span>
        </div>
      </div>

      <div>
        <div className="label">Uptime</div>
        <div className="font-mono text-[10px] text-slate-300">3d 14h 22m</div>
      </div>

      <div>
        <div className="label">API Status</div>
        <div className="flex items-center gap-1 text-[10px] text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
          Online
        </div>
      </div>

      <div>
        <div className="label">Inference Queue</div>
        <div className="text-[10px] text-slate-300">
          <span className="font-mono">0</span>{' '}
          <span className="text-muted">No pending requests</span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="text-right">
          <div className="label">Data Last Updated</div>
          <div className="font-mono text-[10px] text-slate-300">{updated} UTC</div>
        </div>
        <button
          type="button"
          className="flex h-6 w-6 items-center justify-center rounded border border-line text-slate-400 hover:border-cyan-500/60 hover:text-cyan-300"
        >
          <RefreshCw size={12} />
        </button>
      </div>
    </footer>
  )
}
