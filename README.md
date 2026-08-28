# GNSS Forecast — PRESTO Dashboard UI

Pixel-faithful recreation of the ISRO GNSS Forecast (Predictive Residual Error Spatio-Temporal
Orchestrator) mission-control dashboard.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS (dark mission-control theme)
- Recharts (prediction + residual time series)
- lucide-react icons

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint     # tsc --noEmit
```

## Layout

- `src/components/Sidebar.tsx` — nav rail + PRESTO build/connection card
- `src/components/Header.tsx` — ISRO mark, UTC clock, system status, user menu
- `src/components/KpiStrip.tsx` — six KPI tiles
- `src/components/GlobePanel.tsx` — constellation view: night-lights globe, orbit rings,
  clickable satellites, health legend, view controls
- `src/components/SelectedSatellite.tsx` — selected satellite details + 24 hr prediction chart
- `src/components/RecentForecasts.tsx`, `ResidualChart.tsx`, `AlertsPanel.tsx`
- `src/components/StatusBar.tsx` — GPU, models, uptime, API, queue
- `src/data.ts` — mock constellation, forecast, alert, and time-series data

Clicking a satellite in the constellation view drives the Selected Satellite panel.
All data is mock/static; wiring to the FastAPI backend is a drop-in replacement of `src/data.ts`.
