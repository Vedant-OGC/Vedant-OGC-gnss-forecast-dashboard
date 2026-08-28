import { ArrowRight } from 'lucide-react'
import { recentForecasts } from '../data'

export default function RecentForecasts() {
  return (
    <section className="panel flex min-w-0 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <h2 className="panel-title">Recent Forecasts</h2>
        <button type="button" className="text-[9px] text-cyan-400 hover:text-cyan-300">
          View All
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pt-1">
        <table className="w-full table-fixed border-collapse whitespace-nowrap text-[8.5px]">
          <colgroup>
            <col className="w-[22%]" />
            <col className="w-[16%]" />
            <col className="w-[26%]" />
            <col className="w-[15%]" />
            <col className="w-[21%]" />
          </colgroup>
          <thead>
            <tr className="text-left text-muted">
              {['Time (UTC)', 'Sat Type', 'Model', 'Rows', 'Status'].map((h) => (
                <th
                  key={h}
                  className="border-b border-line px-[3px] py-1.5 font-medium uppercase tracking-[0.04em]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentForecasts.map((f) => (
              <tr key={f.time} className="border-b border-line/50 last:border-b-0">
                <td className="px-[3px] py-[7px] font-mono text-slate-300">{f.time}</td>
                <td className="px-[3px] py-[7px] text-slate-300">{f.satType}</td>
                <td className="px-[3px] py-[7px] text-slate-300">{f.model}</td>
                <td className="px-[3px] py-[7px] font-mono text-slate-300">{f.rows}</td>
                <td className="px-[3px] py-[7px]">
                  <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-1 py-[2px] text-[8px] text-emerald-400">
                    {f.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-2">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded border border-cyan-500/30 bg-cyan-500/10 py-[6px] text-[10px] text-cyan-300 hover:bg-cyan-500/20"
        >
          Go to History
          <ArrowRight size={12} />
        </button>
      </div>
    </section>
  )
}
