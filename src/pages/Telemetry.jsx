import { useState } from 'react';
import {
  MapPin, Thermometer, Droplets, Zap, FlaskConical, Waves, Gauge, Mountain, Compass, ChevronDown,
} from 'lucide-react';

/* ─── Puntos de monitoreo ─── */
const MONITORING_POINTS = [
  {
    id: 'p1', name: 'Pozo P3-1 — Agricultura Quinua',
    coords: { x: '645210 m E', y: '8123450 m S (UTM)' },
    altitude: '3,850 m s.n.m.', sourceType: 'Subterránea',
    sensors: {
      soilMoisture: { value: 14, unit: '%', status: 'critical' },
      temperature: { value: 14.8, unit: '°C', status: 'normal' },
      ph: { value: 7.5, unit: '', status: 'normal' },
      conductivity: { value: 1080, unit: 'μS/cm', status: 'warning' },
      tds: { value: 540, unit: 'mg/L', status: 'warning' },
      redox: { value: 175.7, unit: 'mV', status: 'normal' },
    },
  },
  {
    id: 'p2', name: 'Pozo P7-2 — Cuenca Río Katari',
    coords: { x: '591340 m E', y: '8145200 m S (UTM)' },
    altitude: '3,810 m s.n.m.', sourceType: 'Superficial',
    sensors: {
      soilMoisture: { value: 42, unit: '%', status: 'normal' },
      temperature: { value: 12.3, unit: '°C', status: 'normal' },
      ph: { value: 6.8, unit: '', status: 'warning' },
      conductivity: { value: 2340, unit: 'μS/cm', status: 'critical' },
      tds: { value: 1170, unit: 'mg/L', status: 'critical' },
      redox: { value: 120.4, unit: 'mV', status: 'warning' },
    },
  },
  {
    id: 'p3', name: 'Pozo P1-5 — Lago Titicaca Sur',
    coords: { x: '504780 m E', y: '8192100 m S (UTM)' },
    altitude: '3,812 m s.n.m.', sourceType: 'Lacustre',
    sensors: {
      soilMoisture: { value: 78, unit: '%', status: 'normal' },
      temperature: { value: 10.5, unit: '°C', status: 'normal' },
      ph: { value: 8.2, unit: '', status: 'normal' },
      conductivity: { value: 620, unit: 'μS/cm', status: 'normal' },
      tds: { value: 310, unit: 'mg/L', status: 'normal' },
      redox: { value: 210.0, unit: 'mV', status: 'normal' },
    },
  },
  {
    id: 'p4', name: 'Pozo P9-3 — El Alto Norte',
    coords: { x: '587900 m E', y: '8171300 m S (UTM)' },
    altitude: '4,050 m s.n.m.', sourceType: 'Subterránea',
    sensors: {
      soilMoisture: { value: 8, unit: '%', status: 'critical' },
      temperature: { value: 8.1, unit: '°C', status: 'warning' },
      ph: { value: 5.9, unit: '', status: 'critical' },
      conductivity: { value: 3200, unit: 'μS/cm', status: 'critical' },
      tds: { value: 1600, unit: 'mg/L', status: 'critical' },
      redox: { value: 85.2, unit: 'mV', status: 'critical' },
    },
  },
  {
    id: 'p5', name: 'Pozo P4-7 — Desaguadero',
    coords: { x: '498620 m E', y: '8168750 m S (UTM)' },
    altitude: '3,800 m s.n.m.', sourceType: 'Fluvial',
    sensors: {
      soilMoisture: { value: 55, unit: '%', status: 'normal' },
      temperature: { value: 11.3, unit: '°C', status: 'normal' },
      ph: { value: 7.1, unit: '', status: 'normal' },
      conductivity: { value: 890, unit: 'μS/cm', status: 'normal' },
      tds: { value: 445, unit: 'mg/L', status: 'normal' },
      redox: { value: 195.6, unit: 'mV', status: 'normal' },
    },
  },
  {
    id: 'p6', name: 'Pozo P2-8 — Tiwanaku',
    coords: { x: '530450 m E', y: '8150600 m S (UTM)' },
    altitude: '3,870 m s.n.m.', sourceType: 'Subterránea',
    sensors: {
      soilMoisture: { value: 19, unit: '%', status: 'warning' },
      temperature: { value: 13.0, unit: '°C', status: 'normal' },
      ph: { value: 6.5, unit: '', status: 'warning' },
      conductivity: { value: 1750, unit: 'μS/cm', status: 'warning' },
      tds: { value: 875, unit: 'mg/L', status: 'warning' },
      redox: { value: 145.3, unit: 'mV', status: 'warning' },
    },
  },
];

/* ─── Definición de tarjetas ─── */
const SENSOR_CARDS = [
  { key: 'soilMoisture', title: 'Humedad del Suelo', subtitle: 'Sonda de Neutrones', icon: Droplets, highlight: true },
  { key: 'temperature', title: 'Temperatura', subtitle: 'Sensor Térmico', icon: Thermometer },
  { key: 'ph', title: 'pH', subtitle: 'Acidez/Alcalinidad', icon: FlaskConical },
  { key: 'conductivity', title: 'Conductividad (EC)', subtitle: 'Eléctrica', icon: Zap },
  { key: 'tds', title: 'Sólidos Disueltos', subtitle: 'Totales (TDS)', icon: Waves },
  { key: 'redox', title: 'Potencial Redox', subtitle: '(Eh)', icon: Gauge },
];

/* ─── Componente principal ─── */
export default function Telemetry() {
  const [selectedId, setSelectedId] = useState(MONITORING_POINTS[0].id);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const point = MONITORING_POINTS.find((p) => p.id === selectedId);

  return (
    <div className="container-fluid px-0" style={{ maxWidth: 1200 }}>

      {/* Header + selector */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Telemetría In-Situ</h2>
          <p className="text-secondary small mb-0">Datos en tiempo real de rovers y drones desplegados.</p>
        </div>

        {/* Dropdown selector */}
        <div className="telemetry-selector">
          <button
            className="telemetry-selector__btn"
            onClick={() => setDropdownOpen((o) => !o)}
          >
            <span className="d-flex align-items-center gap-2">
              <MapPin size={16} style={{ color: 'var(--rg-accent)' }} />
              <span className="text-truncate">{point.name}</span>
            </span>
            <ChevronDown
              size={16}
              className="text-muted"
              style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : 'none' }}
            />
          </button>

          {dropdownOpen && (
            <div className="telemetry-selector__menu">
              {MONITORING_POINTS.map((p) => (
                <button
                  key={p.id}
                  className={`telemetry-selector__item ${p.id === selectedId ? 'telemetry-selector__item--active' : ''}`}
                  onClick={() => { setSelectedId(p.id); setDropdownOpen(false); }}
                >
                  <MapPin size={14} style={{ color: p.id === selectedId ? 'var(--rg-accent)' : '#9ca3af' }} />
                  {p.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Metadata bar */}
      <div className="meta-bar d-flex flex-wrap mb-4">
        <div className="meta-bar__item d-flex align-items-center gap-3 flex-fill border-end">
          <Compass size={18} className="text-muted flex-shrink-0" />
          <div>
            <div className="meta-bar__label">Coordenadas</div>
            <div className="font-monospace" style={{ fontSize: '0.75rem', color: '#374151' }}>X: {point.coords.x}</div>
            <div className="font-monospace" style={{ fontSize: '0.75rem', color: '#374151' }}>Y: {point.coords.y}</div>
          </div>
        </div>
        <div className="meta-bar__item d-flex align-items-center gap-3 flex-fill border-end">
          <Mountain size={18} className="text-muted flex-shrink-0" />
          <div>
            <div className="meta-bar__label">Altitud</div>
            <div className="fw-semibold" style={{ fontSize: '0.875rem', color: '#1f2937' }}>{point.altitude}</div>
          </div>
        </div>
        <div className="meta-bar__item d-flex align-items-center gap-3 flex-fill">
          <Waves size={18} className="text-muted flex-shrink-0" />
          <div>
            <div className="meta-bar__label">Tipo de Fuente</div>
            <div className="fw-semibold" style={{ fontSize: '0.875rem', color: '#1f2937' }}>{point.sourceType}</div>
          </div>
        </div>
      </div>

      {/* Sensor cards grid */}
      <div className="row g-3">
        {SENSOR_CARDS.map((card) => {
          const data = point.sensors[card.key];
          const Icon = card.icon;
          const isHighlight = card.highlight && data.status === 'critical';

          return (
            <div className="col-12 col-md-6 col-lg-4" key={card.key}>
              <div className={`sensor-card ${isHighlight ? 'sensor-card--highlight' : ''}`}>
                <span className={`sensor-card__dot dot--${data.status}`} />

                <div className="d-flex align-items-center gap-2 mb-1">
                  <Icon size={18} style={{ color: isHighlight ? 'var(--rg-accent)' : '#64748b' }} />
                  <h6
                    className="fw-bold mb-0"
                    style={{ fontSize: '0.875rem', color: isHighlight ? '#7c2d12' : '#1f2937' }}
                  >
                    {card.title}
                  </h6>
                </div>

                <p className="mb-3" style={{ fontSize: '0.75rem', color: isHighlight ? 'var(--rg-accent)' : '#9ca3af' }}>
                  {card.subtitle}
                </p>

                <div className="d-flex align-items-baseline gap-2">
                  <span className="sensor-card__value">{data.value}</span>
                  <span className="sensor-card__unit">{data.unit}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
