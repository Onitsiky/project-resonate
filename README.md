# Project Resonate

Industrial acoustic monitoring dashboard for factory environments.

## Quick Start

```bash
cd project-resonate
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
```

Outputs to the `build/` folder, ready to serve with any static host.

## File Structure

```
project-resonate/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AlertItem.jsx       # Alert queue rows with validate/dismiss
│   │   ├── MachineCard.jsx     # Grid tiles with hover tooltips + beam animation
│   │   ├── MetricCard.jsx      # KPI cards for Zone 4
│   │   ├── Toast.jsx           # Notification pop-up
│   │   └── WaveCanvas.jsx      # Live animated waveforms (raw + isolated)
│   ├── App.jsx                 # Root layout + all state management
│   ├── index.css               # Tailwind + CSS animations
│   ├── index.js                # React entry point
│   └── mockData.js             # Seed data (machines, alerts, metrics)
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Features

- **Zone 1 — Spatial Filtering**: 24-machine grid with live status coloring, beamforming pulse on Machine [14], and per-card hover tooltips showing vibration, dB, temp, and uptime.
- **Zone 2 — Acoustic Analysis**: Two real-time canvas waveforms — chaotic raw input and clean isolated bearing frequency with animated peak.
- **Zone 3 — Alert Queue**: Validate or dismiss flagged machines. Validation transitions the machine to "Awaiting Repair" and fires a toast notification.
- **Zone 4 — Performance Metrics**: ROI, downtime, and false positive rate KPIs. Manager view expands this zone and adds fleet-wide metrics.
- **Persona Toggle**: Technician vs. Manager view adjusts layout proportions and highlights relevant data.
- **Notification Bell**: Tracks defective/repair state with color-coded status.

## Tech Stack

- React 18
- Tailwind CSS
- Lucide React (icons)
- HTML5 Canvas (waveforms, no chart library needed)
