import { useState, useRef } from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ReferenceLine, ResponsiveContainer, Legend,
} from 'recharts';
import {
  FlaskConical, Upload, Brain, RadioTower, Wheat,
  TriangleAlert, Printer, SlidersHorizontal,
} from 'lucide-react';

/* ════════════════════════════════════════════
   DATA — Isotope scatter (δ18O vs δ2H)
   Grupo A: estaciones lacustres / superficiales
   Grupo B: estaciones subterráneas / profundas
   ════════════════════════════════════════════ */
const GROUP_A = [
  { x: -2.1, y: 1.8 }, { x: -1.4, y: 3.2 }, { x: -3.0, y: -5.1 },
  { x: -0.8, y: 5.4 }, { x: -1.9, y: 2.0 }, { x: -2.5, y: -1.3 },
  { x: -0.5, y: 6.8 }, { x: -3.5, y: -8.2 }, { x: -1.2, y: 4.1 },
  { x: -4.0, y: -12.0 }, { x: -2.8, y: -3.5 }, { x: -1.7, y: 1.0 },
  { x: -3.2, y: -6.4 }, { x: -0.3, y: 7.9 }, { x: -4.5, y: -15.1 },
  { x: -2.0, y: 2.5 }, { x: -1.1, y: 4.8 }, { x: -3.8, y: -10.3 },
];
const GROUP_B = [
  { x: -7.2, y: -48.5 }, { x: -8.5, y: -55.3 }, { x: -9.1, y: -60.2 },
  { x: -10.3, y: -68.7 }, { x: -11.2, y: -75.4 }, { x: -12.4, y: -85.2 },
  { x: -13.0, y: -89.6 }, { x: -14.1, y: -97.3 }, { x: -15.2, y: -104.8 },
  { x: -16.3, y: -112.1 }, { x: -9.8, y: -64.5 }, { x: -10.9, y: -72.3 },
  { x: -12.0, y: -81.0 }, { x: -13.5, y: -92.4 }, { x: -14.8, y: -100.7 },
  { x: -6.5, y: -43.2 }, { x: -7.8, y: -51.6 }, { x: -8.9, y: -58.9 },
  { x: -11.5, y: -77.8 }, { x: -15.8, y: -108.3 }, { x: -16.9, y: -116.5 },
  { x: -17.5, y: -120.8 }, { x: -6.9, y: -46.3 }, { x: -9.5, y: -63.0 },
];

/* ════════════════════════════════════════════
   DATA — Hydrochemistry NAA table
   ════════════════════════════════════════════ */
const HYDRO_DATA = [
  { param: 'Sodio',      symbol: 'Na⁺',  conc: 45.2,  unit: 'mg/L', status: 'normal',   ref: '< 200' },
  { param: 'Potasio',    symbol: 'K⁺',   conc: 12.8,  unit: 'mg/L', status: 'normal',   ref: '< 30'  },
  { param: 'Calcio',     symbol: 'Ca²⁺', conc: 98.4,  unit: 'mg/L', status: 'warning',  ref: '< 75'  },
  { param: 'Magnesio',   symbol: 'Mg²⁺', conc: 34.1,  unit: 'mg/L', status: 'normal',   ref: '< 50'  },
  { param: 'Cloruros',   symbol: 'Cl⁻',  conc: 187.6, unit: 'mg/L', status: 'warning',  ref: '< 250' },
  { param: 'Sulfatos',   symbol: 'SO₄²⁻',conc: 312.4, unit: 'mg/L', status: 'critical', ref: '< 250' },
  { param: 'Nitratos',   symbol: 'NO₃⁻', conc: 4.3,   unit: 'mg/L', status: 'normal',   ref: '< 50'  },
  { param: 'Arsénico',   symbol: 'As',   conc: 0.018, unit: 'mg/L', status: 'critical', ref: '< 0.01'},
  { param: 'Plomo',      symbol: 'Pb',   conc: 0.003, unit: 'mg/L', status: 'normal',   ref: '< 0.01'},
  { param: 'Mercurio',   symbol: 'Hg',   conc: 0.0004,unit: 'mg/L', status: 'normal',   ref: '< 0.001'},
];

/* ════════════════════════════════════════════
   STATUS helpers
   ════════════════════════════════════════════ */
const STATUS_BADGE = {
  normal:   { bg: '#dcfce7', color: '#15803d', label: 'Normal' },
  warning:  { bg: '#fef9c3', color: '#a16207', label: 'Elevado' },
  critical: { bg: '#fee2e2', color: '#b91c1c', label: 'Crítico' },
};

/* ════════════════════════════════════════════
   Custom scatter tooltip
   ════════════════════════════════════════════ */
function IsotopeTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { x, y } = payload[0].payload;
  return (
    <div className="card border-0 shadow-sm p-2" style={{ fontSize: '0.75rem', minWidth: 120 }}>
      <div><strong>δ18O:</strong> {x} ‰</div>
      <div><strong>δ2H:</strong> {y} ‰</div>
    </div>
  );
}

/* ════════════════════════════════════════════
   MAIN COMPONENT
   ════════════════════════════════════════════ */
export default function Laboratory() {
  const fileInputRef = useRef(null);

  // Panel isotópico — estado de valores cargados
  const [isotopeValues, setIsotopeValues] = useState({ d18o: -12.4, d2h: -85.2 });

  // Simulación carga CSV/JSON
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    // Simular parse y actualizar valores
    setIsotopeValues({ d18o: -13.1, d2h: -88.7 });
    e.target.value = '';
  };

  return (
    <div className="container-fluid px-0" style={{ maxWidth: 1200 }}>

      {/* ── Header ── */}
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
        <div>
          <h2 className="h5 fw-bold text-dark mb-1">Análisis de Laboratorio Isotópico</h2>
          <p className="text-secondary small mb-0">Módulo 3: Laboratorio y Tecnología Nuclear.</p>
        </div>
        <button
          className="btn btn-sm d-flex align-items-center gap-2 text-white"
          style={{ background: '#7c2d12', borderRadius: '0.5rem' }}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={15} />
          Cargar Resultados (CSV/JSON)
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.json"
          className="d-none"
          onChange={handleFileUpload}
        />
      </div>

      {/* ── Main 2-column layout ── */}
      <div className="row g-4">

        {/* ══ LEFT COLUMN ══ */}
        <div className="col-12 col-lg-8 d-flex flex-column gap-4">

          {/* ── Panel Isotópico PICARRO ── */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold d-flex align-items-center gap-2 mb-3" style={{ color: '#1e3a5f' }}>
                <FlaskConical size={17} style={{ color: '#2563eb' }} />
                Panel Isotópico: Isótopos Estables (PICARRO)
              </h6>

              {/* δ18O and δ2H values */}
              <div className="row g-3 mb-3">
                <div className="col-6">
                  <div className="lab-isotope-value">
                    <div className="lab-isotope-label">OXÍGENO-18</div>
                    <div className="lab-isotope-number">
                      {isotopeValues.d18o}
                      <span className="lab-isotope-unit">δ18O‰</span>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="lab-isotope-value">
                    <div className="lab-isotope-label">DEUTERIO</div>
                    <div className="lab-isotope-number">
                      {isotopeValues.d2h}
                      <span className="lab-isotope-unit">δ2H‰</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scatter chart */}
              <div style={{ width: '100%', height: 320 }}>
                <ResponsiveContainer>
                  <ScatterChart margin={{ top: 10, right: 20, bottom: 30, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="x" type="number" name="δ18O"
                      domain={[-20, 5]} tickCount={6}
                      label={{ value: 'δ18O ‰', position: 'insideBottom', offset: -15, fontSize: 11 }}
                      tick={{ fontSize: 10 }}
                    />
                    <YAxis
                      dataKey="y" type="number" name="δ2H"
                      domain={[-150, 50]}
                      label={{ value: 'δ2H ‰', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11 }}
                      tick={{ fontSize: 10 }}
                    />
                    {/* LMWL: δ2H = 8·δ18O + 10 */}
                    <ReferenceLine
                      segment={[{ x: -20, y: -150 }, { x: 5, y: 50 }]}
                      stroke="#3b82f6" strokeDasharray="5 3" strokeWidth={1.5}
                      label={{ value: 'LMWL', position: 'insideBottomLeft', fontSize: 10, fill: '#3b82f6' }}
                    />
                    <Tooltip content={<IsotopeTooltip />} />
                    <Legend
                      wrapperStyle={{ fontSize: '0.72rem' }}
                      formatter={(v) => v === 'groupA' ? 'Blue Dots: Sample Group A' : 'Brown Dots: Sample Group B'}
                    />
                    <Scatter name="groupA" data={GROUP_A} fill="#3b82f6" opacity={0.75} r={4} />
                    <Scatter name="groupB" data={GROUP_B} fill="#a16207" opacity={0.75} r={4} />
                  </ScatterChart>
                </ResponsiveContainer>
                <p className="text-center text-muted mb-0" style={{ fontSize: '0.75rem', marginTop: '-8px' }}>
                  Stable Isotope Analysis: δ18O vs. δ2H
                </p>
              </div>
            </div>
          </div>

          {/* ── Hidroquímica y Contaminantes (NAA) ── */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="fw-bold d-flex align-items-center gap-2 mb-0" style={{ color: '#1e3a5f' }}>
                  <SlidersHorizontal size={17} style={{ color: '#2563eb' }} />
                  Hidroquímica y Contaminantes (NAA)
                </h6>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-light border" title="Filtrar">
                    <SlidersHorizontal size={14} />
                  </button>
                  <button className="btn btn-sm btn-light border" title="Imprimir">
                    <Printer size={14} />
                  </button>
                </div>
              </div>

              <div className="table-responsive">
                <table className="table table-sm table-hover align-middle mb-0">
                  <thead>
                    <tr style={{ fontSize: '0.72rem', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      <th className="fw-bold border-0 pb-2">Parámetro</th>
                      <th className="fw-bold border-0 pb-2">Símbolo</th>
                      <th className="fw-bold border-0 pb-2">Conc. (mg/L)</th>
                      <th className="fw-bold border-0 pb-2">Ref. OMS</th>
                      <th className="fw-bold border-0 pb-2">Estado</th>
                    </tr>
                  </thead>
                  <tbody style={{ fontSize: '0.85rem' }}>
                    {HYDRO_DATA.map((row) => {
                      const s = STATUS_BADGE[row.status];
                      return (
                        <tr key={row.symbol}>
                          <td className="fw-medium text-dark">{row.param}</td>
                          <td className="font-monospace" style={{ color: '#2563eb', fontSize: '0.8rem' }}>{row.symbol}</td>
                          <td className="fw-semibold">{row.conc}</td>
                          <td className="text-muted" style={{ fontSize: '0.78rem' }}>{row.ref}</td>
                          <td>
                            <span
                              className="badge rounded-pill px-2"
                              style={{ background: s.bg, color: s.color, fontSize: '0.72rem', fontWeight: 600 }}
                            >
                              {s.label}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* ══ RIGHT COLUMN ══ */}
        <div className="col-12 col-lg-4 d-flex flex-column gap-4">

          {/* ── Predicción IA ── */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold d-flex align-items-center gap-2 mb-3" style={{ color: '#1e3a5f' }}>
                <Brain size={17} style={{ color: '#dc2626' }} />
                Predicción IA
              </h6>
              <div className="mb-3">
                <p className="mb-1" style={{ fontSize: '0.75rem', color: '#6b7280' }}>Origen del agua determinado:</p>
                <p className="fw-bold mb-0" style={{ fontSize: '0.9rem', color: '#1f2937' }}>Subterráneo antiguo</p>
              </div>
              <div>
                <p className="mb-2" style={{ fontSize: '0.75rem', color: '#6b7280' }}>Vulnerabilidad a drenaje ácido:</p>
                <span
                  className="badge d-inline-flex align-items-center gap-1 px-3 py-2"
                  style={{ background: '#dc2626', color: '#fff', fontSize: '0.85rem', fontWeight: 700, borderRadius: '0.375rem' }}
                >
                  <TriangleAlert size={14} />
                  ALTA
                </span>
              </div>
              <div className="mt-3 pt-3 border-top">
                <p className="mb-2" style={{ fontSize: '0.72rem', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 700 }}>
                  Confianza del modelo
                </p>
                <div className="d-flex align-items-center gap-2">
                  <div className="progress flex-grow-1" style={{ height: 6, borderRadius: 4 }}>
                    <div className="progress-bar" style={{ width: '87%', background: '#7c2d12' }} />
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7c2d12' }}>87%</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Radioisótopos ── */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold d-flex align-items-center gap-2 mb-3" style={{ color: '#1e3a5f' }}>
                <RadioTower size={17} style={{ color: '#7c3aed' }} />
                Radioisótopos
              </h6>
              <div className="d-flex flex-column gap-3">
                {/* Radón-222 */}
                <div className="lab-radio-item">
                  <div>
                    <div className="lab-radio-label">RADÓN-222</div>
                    <div className="lab-radio-value">45.2</div>
                  </div>
                  <span className="lab-radio-unit" style={{ color: '#f59e0b' }}>kBq/m³</span>
                </div>
                {/* Carbono-14 */}
                <div className="lab-radio-item">
                  <div>
                    <div className="lab-radio-label">CARBONO-14</div>
                    <div className="lab-radio-value" style={{ color: '#2563eb' }}>12.8</div>
                  </div>
                  <span className="lab-radio-unit" style={{ color: '#2563eb' }}>pMC</span>
                </div>
                {/* Tritio */}
                <div className="lab-radio-item">
                  <div>
                    <div className="lab-radio-label">TRITIO</div>
                    <div className="lab-radio-value">
                      {'< 0.5'}
                    </div>
                  </div>
                  <span className="lab-radio-unit" style={{ color: '#6b7280' }}>UT</span>
                </div>
              </div>
              <div className="mt-3 pt-2 border-top">
                <p style={{ fontSize: '0.72rem', color: '#6b7280', margin: 0 }}>
                  Tiempo de residencia estimado: <strong className="text-dark">&gt; 15,000 años</strong>
                </p>
              </div>
            </div>
          </div>

          {/* ── Trazador Agrícola ── */}
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h6 className="fw-bold d-flex align-items-center gap-2 mb-3" style={{ color: '#1e3a5f' }}>
                <Wheat size={17} style={{ color: '#16a34a' }} />
                Trazador Agrícola
              </h6>

              {/* N15 */}
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    NITRÓGENO-15 (15N)
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#374151' }}>68%</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 6 }}>
                  <div
                    className="progress-bar"
                    style={{ width: '68%', background: 'linear-gradient(90deg, #f59e0b, #c2410c)', borderRadius: 6 }}
                  />
                </div>
              </div>

              {/* Fósforo */}
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    FÓSFORO-32 (32P)
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#374151' }}>41%</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 6 }}>
                  <div
                    className="progress-bar"
                    style={{ width: '41%', background: 'linear-gradient(90deg, #34d399, #16a34a)', borderRadius: 6 }}
                  />
                </div>
              </div>

              <p style={{ fontSize: '0.78rem', color: '#6b7280', margin: 0, lineHeight: 1.5 }}>
                Niveles de absorción superiores al promedio regional, indicando alta eficiencia en fertilizantes.
              </p>
            </div>
          </div>
        </div>

      </div>{/* end row */}
    </div>
  );
}
