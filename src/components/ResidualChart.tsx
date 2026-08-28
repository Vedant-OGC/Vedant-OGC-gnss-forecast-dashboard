import { ChevronDown } from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { buildResidualSeries, residualColors, residualSats } from '../data'

const data = buildResidualSeries()

export default function ResidualChart() {
  return (
    <section className="panel flex min-w-0 flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <h2 className="panel-title">Orbit Residual (All Satellites)</h2>
        <div className="flex items-center gap-1 rounded border border-line bg-[#0c1728] px-2 py-[3px] text-[9px] text-slate-300">
          24 Hours
          <ChevronDown size={11} className="text-muted" />
        </div>
      </div>

      <div className="min-h-0 flex-1 px-2 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
            <CartesianGrid stroke="#152741" strokeDasharray="2 3" />
            <XAxis
              dataKey="t"
              type="number"
              domain={[-24, 0]}
              ticks={[-24, -18, -12, -6, 0]}
              tickFormatter={(v: number) => (v === 0 ? 'Now' : `${v}h`)}
              tick={{ fill: '#7d90ad', fontSize: 8 }}
              axisLine={{ stroke: '#152741' }}
              tickLine={false}
            />
            <YAxis
              domain={[-1.5, 1.5]}
              ticks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5]}
              tick={{ fill: '#7d90ad', fontSize: 8 }}
              axisLine={false}
              tickLine={false}
            />
            {residualSats.map((s) => (
              <Line
                key={s}
                type="monotone"
                dataKey={s}
                stroke={residualColors[s]}
                strokeWidth={1}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-2 pb-2 pt-1 text-[8.5px] text-muted">
        {residualSats.map((s) => (
          <span key={s} className="flex items-center gap-1">
            <span className="h-[2px] w-3.5" style={{ background: residualColors[s] }} />
            {s}
          </span>
        ))}
      </div>
    </section>
  )
}
