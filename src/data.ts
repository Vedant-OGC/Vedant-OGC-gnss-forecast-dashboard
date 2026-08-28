export type Health = 'healthy' | 'warning' | 'critical' | 'unknown'

export type Satellite = {
  id: string
  type: 'GEO' | 'MEO' | 'GSO'
  health: Health
  inclination: string
  eccentricity: string
  orbitResidual: number
  clockResidual: number
  horizon: number
  confidence: number
  /** position in percent of the constellation viewport */
  x: number
  y: number
}

export const satellites: Satellite[] = [
  { id: 'G01', type: 'GEO', health: 'healthy', inclination: '0.00°', eccentricity: '0.0001', orbitResidual: 0.23, clockResidual: 0.18, horizon: 24, confidence: 96, x: 27, y: 26 },
  { id: 'G03', type: 'GSO', health: 'healthy', inclination: '5.00°', eccentricity: '0.0012', orbitResidual: 0.31, clockResidual: 0.21, horizon: 24, confidence: 94, x: 21, y: 62 },
  { id: 'G05', type: 'MEO', health: 'healthy', inclination: '55.0°', eccentricity: '0.0008', orbitResidual: 0.38, clockResidual: 0.24, horizon: 24, confidence: 92, x: 83, y: 32 },
  { id: 'G07', type: 'GEO', health: 'warning', inclination: '0.02°', eccentricity: '0.0003', orbitResidual: 0.52, clockResidual: 0.41, horizon: 24, confidence: 88, x: 63, y: 12 },
  { id: 'G08', type: 'GSO', health: 'warning', inclination: '4.80°', eccentricity: '0.0015', orbitResidual: 0.49, clockResidual: 0.33, horizon: 24, confidence: 90, x: 39, y: 86 },
  { id: 'G10', type: 'MEO', health: 'healthy', inclination: '54.7°', eccentricity: '0.0009', orbitResidual: 0.29, clockResidual: 0.19, horizon: 24, confidence: 95, x: 66, y: 88 },
  { id: 'G11', type: 'MEO', health: 'critical', inclination: '55.2°', eccentricity: '0.0021', orbitResidual: 0.75, clockResidual: 0.52, horizon: 24, confidence: 81, x: 87, y: 66 },
  { id: 'G12', type: 'GEO', health: 'healthy', inclination: '0.01°', eccentricity: '0.0002', orbitResidual: 0.26, clockResidual: 0.17, horizon: 24, confidence: 97, x: 51, y: 5 },
]

export const healthColor: Record<Health, string> = {
  healthy: '#22c55e',
  warning: '#f59e0b',
  critical: '#ef4444',
  unknown: '#64748b',
}

export type Forecast = {
  time: string
  satType: 'GEO' | 'MEO'
  model: string
  rows: string
  status: 'Completed' | 'Running' | 'Queued'
}

export const recentForecasts: Forecast[] = [
  { time: '14:03:10', satType: 'GEO', model: 'PRESTO GEO', rows: '8,640', status: 'Completed' },
  { time: '13:58:47', satType: 'MEO', model: 'PRESTO MEO', rows: '7,200', status: 'Completed' },
  { time: '13:40:12', satType: 'GEO', model: 'PRESTO GEO', rows: '8,640', status: 'Completed' },
  { time: '13:22:33', satType: 'MEO', model: 'PRESTO MEO', rows: '7,200', status: 'Completed' },
  { time: '13:10:05', satType: 'GEO', model: 'PRESTO GEO', rows: '8,640', status: 'Completed' },
]

export type Alert = {
  level: 'critical' | 'warning' | 'info' | 'success'
  title: string
  detail: string
  ago: string
}

export const alerts: Alert[] = [
  {
    level: 'critical',
    title: 'High Orbit Residual Predicted',
    detail: 'Satellite G11 | Residual may exceed 0.75 m in next 6 hours',
    ago: '2m ago',
  },
  {
    level: 'warning',
    title: 'Clock Drift Increasing',
    detail: 'Satellite G07 | Clock residual above threshold',
    ago: '15m ago',
  },
  {
    level: 'info',
    title: 'New Forecast Completed',
    detail: 'PRESTO GEO forecast completed successfully',
    ago: '18m ago',
  },
  {
    level: 'success',
    title: 'System Update',
    detail: 'All models loaded and system operational',
    ago: '1h ago',
  },
]

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}

export type PredictionPoint = { t: string; orbit: number; clock: number }

export function buildPrediction(): PredictionPoint[] {
  const rand = seeded(42)
  const out: PredictionPoint[] = []
  for (let h = 0; h <= 24; h += 1) {
    out.push({
      t: h === 0 ? 'Now' : `+${h}h`,
      orbit: Number((0.23 + Math.sin(h / 3.5) * 0.06 + (rand() - 0.5) * 0.03).toFixed(3)),
      clock: Number((-0.05 + Math.cos(h / 4) * 0.05 + (rand() - 0.5) * 0.02).toFixed(3)),
    })
  }
  return out
}

export const residualSats = ['G01', 'G03', 'G05', 'G07', 'G08', 'G10', 'G11', 'G12'] as const

export const residualColors: Record<string, string> = {
  G01: '#38bdf8',
  G03: '#22c55e',
  G05: '#a78bfa',
  G07: '#f59e0b',
  G08: '#f472b6',
  G10: '#2dd4bf',
  G11: '#ef4444',
  G12: '#eab308',
}

export type ResidualPoint = { t: number; label: string } & Record<string, number | string>

export function buildResidualSeries(): ResidualPoint[] {
  const rand = seeded(7)
  const points: ResidualPoint[] = []
  for (let i = 0; i <= 96; i += 1) {
    const hour = -24 + (i * 24) / 96
    const p: ResidualPoint = {
      t: Number(hour.toFixed(2)),
      label: hour === 0 ? 'Now' : `${hour.toFixed(0)}h`,
    }
    residualSats.forEach((s, idx) => {
      const base = Math.sin((i / 9) + idx) * (0.35 + idx * 0.05)
      p[s] = Number((base + (rand() - 0.5) * 0.45).toFixed(3))
    })
    points.push(p)
  }
  return points
}
