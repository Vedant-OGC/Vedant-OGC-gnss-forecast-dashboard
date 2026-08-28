import { useEffect, useState } from 'react'
import AlertsPanel from './components/AlertsPanel'
import GlobePanel from './components/GlobePanel'
import Header from './components/Header'
import KpiStrip from './components/KpiStrip'
import RecentForecasts from './components/RecentForecasts'
import ResidualChart from './components/ResidualChart'
import SelectedSatellite from './components/SelectedSatellite'
import Sidebar from './components/Sidebar'
import StatusBar from './components/StatusBar'
import { satellites } from './data'
import type { Satellite } from './data'

function utcClock(offsetSeconds: number) {
  const base = new Date(Date.UTC(2025, 4, 28, 14, 3, 22))
  const d = new Date(base.getTime() + offsetSeconds * 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`
}

export default function App() {
  const [tick, setTick] = useState(0)
  const [nav, setNav] = useState('Dashboard')
  const [selected, setSelected] = useState<Satellite>(satellites[0])

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex h-screen min-h-[720px] w-full overflow-hidden bg-base">
      <Sidebar active={nav} onSelect={setNav} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header clock={utcClock(tick)} />

        <main className="flex min-h-0 flex-1 flex-col gap-2 p-2">
          <KpiStrip />

          <div className="flex min-h-0 flex-[1.35] gap-2">
            <GlobePanel selected={selected.id} onSelect={setSelected} />
            <SelectedSatellite satellite={selected} />
          </div>

          <div className="flex min-h-0 flex-1 gap-2">
            <div className="flex w-[300px] shrink-0">
              <div className="flex min-w-0 flex-1">
                <RecentForecasts />
              </div>
            </div>
            <ResidualChart />
            <AlertsPanel />
          </div>
        </main>

        <StatusBar updated={utcClock(tick - 4)} />
      </div>
    </div>
  )
}
