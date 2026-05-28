import { Droplet, Activity, AlertTriangle } from 'lucide-react';
import MapWidget from '../components/dashboard/MapWidget';

const stats = [
  {
    title: 'Muestras Activas',
    value: '124',
    icon: Droplet,
    iconColor: '#2563eb',
    color: 'kpi-card--blue',
    delta: '+12',
    deltaColor: '#2563eb',
  },
  {
    title: 'Nivel de Sequía Promedio',
    value: 'Alto',
    icon: Activity,
    iconColor: 'var(--rg-accent)',
    color: 'kpi-card--orange',
    delta: '85% Índice ALDI',
    deltaColor: 'var(--rg-accent)',
  },
  {
    title: 'Alertas Críticas Hoy',
    value: '3',
    icon: AlertTriangle,
    iconColor: '#dc2626',
    color: 'kpi-card--red',
    delta: 'Requiere Acción',
    deltaColor: '#dc2626',
  },
];

export default function Dashboard() {
  return (
    <div className="container-fluid px-0" style={{ maxWidth: 1200 }}>

      {/* Header */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body d-flex justify-content-between align-items-center flex-wrap gap-3 py-3">
          <div>
            <h2 className="h5 fw-bold text-dark mb-1">Resumen Operativo</h2>
            <p className="text-secondary small mb-0">Monitoreo en tiempo real de la cuenca altiplánica.</p>
          </div>

          <div className="d-flex align-items-center gap-3">
            {/* Search */}
            <div className="position-relative">
              <input
                type="search"
                placeholder="Buscar telemetría..."
                className="form-control form-control-sm rounded-pill ps-4"
                style={{ width: 240 }}
              />
            </div>

            {/* Sync badge */}
            <span className="badge bg-light text-secondary border d-flex align-items-center gap-2">
              <span className="rounded-circle d-inline-block" style={{ width: 8, height: 8, background: '#3b82f6' }} />
              Sincronizado: Hace 2 min
            </span>

            {/* Avatar */}
            <span
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 34, height: 34, background: '#dbeafe', color: '#2563eb', fontWeight: 700 }}
            >
              👤
            </span>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="row g-3 mb-4">
        {stats.map((s) => (
          <div className="col-12 col-md-4" key={s.title}>
            <div className={`kpi-card ${s.color}`}>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="kpi-card__label">{s.title}</span>
                <div className="kpi-card__icon" style={{ color: s.iconColor }}>
                  <s.icon size={18} />
                </div>
              </div>
              <div className="d-flex align-items-baseline gap-2">
                <span className="kpi-card__value">{s.value}</span>
                <span className="kpi-card__delta" style={{ color: s.deltaColor }}>{s.delta}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map */}
      <MapWidget />
    </div>
  );
}