import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { buildPrediction, healthColor } from '../data'
import type { Satellite } from '../data'
import SatelliteGlyph from './SatelliteGlyph'

const prediction = buildPrediction()

function Row({ label, value, valueClass = 'text-slate-200' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line/60 py-[5px] text-[10px] last:border-b-0">
      <span className="text-muted">{label}</span>
      <span className={`font-mono ${valueClass}`}>{value}</span>
    </div>
  )
}

export default function SelectedSatellite({ satellite }: { satellite: Satellite }) {
  const color = healthColor[satellite.health]
  const statusLabel =
    satellite.health.charAt(0).toUpperCase() + satellite.health.slice(1)

  return (
    <section className="panel flex w-[290px] shrink-0 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <h2 className="panel-title">Selected Satellite</h2>
        <span className="flex items-center gap-1.5 text-[9px] font-semibold text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 pulse-dot" />
          LIVE
        </span>
      </div>

      <div className="flex items-start justify-between px-3 pt-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[30px] font-semibold leading-none text-slate-100">
            {satellite.id}
          </span>
          <span
            className="rounded px-2 py-[3px] text-[9px] font-semibold"
            style={{ color, background: `${color}1f`, border: `1px solid ${color}55` }}
          >
            {statusLabel}
          </span>
        </div>
        <div className="pr-1 pt-1 opacity-90">
          <SatelliteGlyph color="#7dd3fc" size={54} />
        </div>
      </div>

      <div className="px-3 pt-2">
        <Row label="Type" value={satellite.type} />
        <Row label="Inclination" value={satellite.inclination} />
        <Row label="Eccentricity" value={satellite.eccentricity} />
        <Row
          label="Current Orbit Residual"
          value={`${satellite.orbitResidual.toFixed(2)} m`}
          valueClass="text-emerald-400"
        />
        <Row
          label="Current Clock Residual"
          value={`${satellite.clockResidual.toFixed(2)} ns`}
          valueClass="text-sky-400"
        />
        <Row label="Prediction Horizon" value={`${satellite.horizon} hrs`} />
        <Row
          label="Confidence Level"
          value={`${satellite.confidence}%`}
          valueClass="text-emerald-400"
        />
      </div>

      <div className="mt-2 flex min-h-0 flex-1 flex-col border-t border-line px-3 pb-2 pt-2">
        <div className="label mb-1">24 Hr Prediction Summary</div>
        <div className="min-h-[110px] flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={prediction} margin={{ top: 4, right: 4, bottom: 0, left: -22 }}>
              <CartesianGrid stroke="#152741" strokeDasharray="2 3" vertical={false} />
              <XAxis
                dataKey="t"
                ticks={['Now', '+6h', '+12h', '+18h', '+24h']}
                tick={{ fill: '#7d90ad', fontSize: 8 }}
                axisLine={{ stroke: '#152741' }}
                tickLine={false}
              />
              <YAxis
                domain={[-1, 1]}
                ticks={[-1, -0.5, 0, 0.5, 1]}
                tick={{ fill: '#7d90ad', fontSize: 8 }}
                axisLine={false}
                tickLine={false}
              />
              <ReferenceLine y={0} stroke="#1d3557" />
              <Line type="monotone" dataKey="orbit" stroke="#22c55e" strokeWidth={1.4} dot={false} />
              <Line type="monotone" dataKey="clock" stroke="#38bdf8" strokeWidth={1.4} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-1 flex items-center justify-center gap-4 text-[8.5px] text-muted">
          <span className="flex items-center gap-1">
            <span className="h-[2px] w-4 bg-emerald-500" /> Orbit Residual (m)
          </span>
          <span className="flex items-center gap-1">
            <span className="h-[2px] w-4 bg-sky-400" /> Clock Residual (ns)
          </span>
        </div>
      </div>
    </section>
  )
}
