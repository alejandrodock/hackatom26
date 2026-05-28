# RadGuard Altiplano — Environmental Monitoring System

**Module 3 · HackAtom 2026 · Isotopic Laboratory and Nuclear Technology**

RadGuard is a web-based environmental monitoring platform designed for the Bolivian Altiplano basin. It integrates real-time telemetry from in-situ sensors, isotopic laboratory analysis, and GIS-based spatial visualization to support decision-making in water resource management and drought risk assessment.

---

## Overview

The platform is structured around three operational modules:

1. **Dashboard** — Real-time overview of active monitoring points with a spatial map, sensor status indicators, and summary KPI cards.
2. **Telemetry In-Situ** — Detailed sensor readings per monitoring station, including soil moisture, temperature, pH, electrical conductivity, total dissolved solids, and redox potential.
3. **Isotopic Laboratory** — Analytical results from PICARRO spectrometry (stable isotopes δ18O, δ2H), radioisotope measurements (Radon-222, Carbon-14, Tritium), hydrochemical and contaminant data (NAA), and AI-based water origin classification.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Routing | React Router DOM v7 |
| Styling | Bootstrap 5 + custom CSS |
| Map Engine | MapLibre GL JS via react-map-gl |
| Map Tiles | OpenFreeMap (no API key required) |
| Charts | Recharts |
| Icons | Lucide React |

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Sidebar.jsx          Navigation sidebar with route links
│   └── dashboard/
│       └── MapWidget.jsx        Interactive map with sensor markers,
│                                heatmap layer, and GIS control panel
├── pages/
│   ├── Dashboard.jsx            Main overview: KPI cards + map
│   ├── Telemetry.jsx            Per-station sensor detail view
│   └── Laboratory.jsx           Isotopic analysis, hydrochemistry,
│                                radioisotopes, and AI prediction
├── App.jsx                      Router shell and layout
├── index.css                    Bootstrap import + custom component styles
└── main.jsx                     Application entry point
```

---

## Features

### Dashboard
- Three KPI summary cards: active samples, average drought level, and critical alerts.
- Full-screen interactive map centered on the Bolivian Altiplano (El Alto, La Paz).
- Sensor markers color-coded by status: normal (green), warning (amber), critical (red).
- Native heatmap layer for drought intensity visualization.
- Switchable map styles: Standard, Bright, Light, and Dark (all free, no registration).
- Clickable markers with popup showing temperature, humidity, and NDVI values.
- GIS control panel for toggling data layers independently.

### Telemetry In-Situ
- Dropdown selector for six monitoring stations across the Altiplano basin.
- Metadata bar showing UTM coordinates, altitude above sea level, and water source type.
- Six sensor cards per station: Soil Moisture, Temperature, pH, Electrical Conductivity (EC), Total Dissolved Solids (TDS), and Redox Potential (Eh).
- Visual status indicator (dot) per sensor: normal, warning, or critical.
- Highlight styling for critical soil moisture readings.

### Isotopic Laboratory
- PICARRO panel displaying delta-18O and delta-2H stable isotope values.
- Scatter plot (delta-18O vs. delta-2H) with two sample groups and the Local Meteoric Water Line (LMWL) as reference.
- Interactive tooltip on data points showing exact isotopic coordinates.
- Hydrochemistry table (NAA) with ten parameters, OMS reference values, and color-coded status badges.
- AI Prediction panel: water origin classification and acid drainage vulnerability assessment with model confidence bar.
- Radioisotope panel: Radon-222, Carbon-14, and Tritium with estimated groundwater residence time.
- Agricultural tracer panel: Nitrogen-15 and Phosphorus-32 absorption levels with progress bars.
- CSV/JSON file upload button for loading external laboratory results.

---

## Monitoring Stations

| Station | Coordinates (UTM) | Altitude | Source Type |
|---|---|---|---|
| Pozo P3-1 — Agricultura Quinua | 645210 E / 8123450 S | 3,850 m | Groundwater |
| Pozo P7-2 — Cuenca Río Katari | 591340 E / 8145200 S | 3,810 m | Surface |
| Pozo P1-5 — Lago Titicaca Sur | 504780 E / 8192100 S | 3,812 m | Lacustrine |
| Pozo P9-3 — El Alto Norte | 587900 E / 8171300 S | 4,050 m | Groundwater |
| Pozo P4-7 — Desaguadero | 498620 E / 8168750 S | 3,800 m | Fluvial |
| Pozo P2-8 — Tiwanaku | 530450 E / 8150600 S | 3,870 m | Groundwater |

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm 9 or later

### Installation

```bash
# Clone the repository
git clone https://github.com/alejandrodock/hackatom26.git
cd hackatom26

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` directory.

---

## Data Model

Each monitoring station exposes the following sensor schema:

```json
{
  "id": "p1",
  "name": "Station name",
  "coords": { "x": "645210 m E", "y": "8123450 m S (UTM)" },
  "altitude": "3,850 m s.n.m.",
  "sourceType": "Groundwater",
  "sensors": {
    "soilMoisture": { "value": 14,    "unit": "%",     "status": "critical" },
    "temperature":  { "value": 14.8,  "unit": "°C",    "status": "normal"   },
    "ph":           { "value": 7.5,   "unit": "",      "status": "normal"   },
    "conductivity": { "value": 1080,  "unit": "uS/cm", "status": "warning"  },
    "tds":          { "value": 540,   "unit": "mg/L",  "status": "warning"  },
    "redox":        { "value": 175.7, "unit": "mV",    "status": "normal"   }
  }
}
```

Status values are `"normal"`, `"warning"`, or `"critical"`. All data arrays in the source files are designed to be replaced with live API responses.

---

## Roadmap

- Satellite imagery integration (Module 4)
- Alert configuration and notification system
- Historical time-series charts per sensor
- CSV/JSON data ingestion pipeline for laboratory results
- Authentication and role-based access control

---

## License

This project was developed as part of the HackAtom 2026 competition. All rights reserved by the authors.
