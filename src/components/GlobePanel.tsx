import { Crosshair, Globe2 } from 'lucide-react'
import { healthColor, satellites } from '../data'
import type { Satellite } from '../data'
import SatelliteGlyph from './SatelliteGlyph'

const legend: { label: string; color: string }[] = [
  { label: 'Healthy', color: healthColor.healthy },
  { label: 'Warning', color: healthColor.warning },
  { label: 'Critical', color: healthColor.critical },
  { label: 'Unknown', color: healthColor.unknown },
]

const orbits = [
  { w: 128, h: 44, rot: -18 },
  { w: 120, h: 78, rot: 14 },
  { w: 112, h: 112, rot: 0 },
  { w: 62, h: 128, rot: -8 },
]

export default function GlobePanel({
  selected,
  onSelect,
}: {
  selected: string
  onSelect: (sat: Satellite) => void
}) {
  return (
    <section className="panel relative flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <h2 className="panel-title">Satellite Constellation View</h2>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#04070e]">
        {/* starfield */}
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'radial-gradient(1px 1px at 12% 22%, #94a3b8 50%, transparent 51%), radial-gradient(1px 1px at 78% 14%, #cbd5e1 50%, transparent 51%), radial-gradient(1px 1px at 34% 78%, #94a3b8 50%, transparent 51%), radial-gradient(1.4px 1.4px at 62% 62%, #e2e8f0 50%, transparent 51%), radial-gradient(1px 1px at 88% 84%, #94a3b8 50%, transparent 51%), radial-gradient(1px 1px at 8% 62%, #cbd5e1 50%, transparent 51%), radial-gradient(1px 1px at 46% 32%, #94a3b8 50%, transparent 51%)',
          }}
        />

        {/* globe + orbits */}
        <div className="absolute left-1/2 top-1/2 h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative h-full w-full">
            {orbits.map((o, i) => (
              <div
                key={i}
                className="absolute left-1/2 top-1/2 rounded-[50%] border border-cyan-400/20"
                style={{
                  width: `${o.w}%`,
                  height: `${o.h}%`,
                  transform: `translate(-50%,-50%) rotate(${o.rot}deg)`,
                  maxWidth: '640px',
                  maxHeight: '520px',
                }}
              />
            ))}

            <div className="absolute left-1/2 top-1/2 h-[62%] w-[62%] max-h-[330px] max-w-[330px] -translate-x-1/2 -translate-y-1/2">
              {/* atmosphere */}
              <div
                className="absolute -inset-[7%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, transparent 60%, rgba(56,189,248,0.16) 68%, rgba(56,189,248,0.05) 74%, transparent 80%)',
                }}
              />
              {/* earth */}
              <div
                className="absolute inset-0 rounded-full bg-[#04101f]"
                style={{
                  backgroundImage: 'url(/earth-night.jpg)',
                  backgroundSize: '200% 100%',
                  backgroundPositionX: '94%',
                  backgroundPositionY: 'center',
                  boxShadow:
                    'inset -26px -18px 70px rgba(0,0,0,0.9), inset 14px 10px 40px rgba(56,140,220,0.25), 0 0 70px rgba(37,120,200,0.3)',
                  animation: 'spin-globe 240s linear infinite',
                }}
              />
              {/* terminator shading */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 34% 28%, rgba(150,210,255,0.14), transparent 52%), radial-gradient(circle at 76% 80%, rgba(0,0,0,0.55), transparent 60%)',
                }}
              />
              {/* graticule */}
              <div
                className="pointer-events-none absolute inset-0 rounded-full opacity-25"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, rgba(56,189,248,0.35) 0 1px, transparent 1px 26px)',
                  maskImage: 'radial-gradient(circle at 50% 50%, #000 62%, transparent 72%)',
                  WebkitMaskImage:
                    'radial-gradient(circle at 50% 50%, #000 62%, transparent 72%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* satellites */}
        {satellites.map((s) => {
          const color = healthColor[s.health]
          const isSelected = s.id === selected
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s)}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[2px]"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              <SatelliteGlyph color={color} size={isSelected ? 36 : 30} />
              <span
                className="font-mono text-[9px] font-semibold"
                style={{ color, textShadow: '0 0 6px rgba(0,0,0,0.9)' }}
              >
                {s.id}
              </span>
            </button>
          )
        })}

        {/* legend */}
        <div className="absolute left-3 top-3 rounded border border-line bg-[#0a1220]/90 px-2.5 py-2">
          <div className="label mb-1.5">Health Status</div>
          <div className="space-y-[3px]">
            {legend.map((l) => (
              <div key={l.label} className="flex items-center gap-1.5 text-[9px] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
        </div>

        {/* controls */}
        <div className="absolute bottom-3 left-3 flex flex-col gap-1.5">
          {[
            <Crosshair key="c" size={14} strokeWidth={1.8} />,
            <Globe2 key="g" size={14} strokeWidth={1.8} />,
            <span key="3d" className="text-[10px] font-semibold">
              3D
            </span>,
          ].map((child, i) => (
            <button
              key={i}
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded border border-line bg-[#0a1220]/90 text-slate-300 hover:border-cyan-500/60 hover:text-cyan-300"
            >
              {child}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
