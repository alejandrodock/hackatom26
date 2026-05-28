import { useState, useMemo, useCallback } from 'react';
import Map, { Marker, Popup, Source, Layer, NavigationControl, ScaleControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, Flame, Factory, Thermometer, Droplets, Leaf } from 'lucide-react';

/* ─── Datos de sensores ─── */
const SENSOR_DATA = [
  { id: 's1', name: 'Estación Río Katari', lat: -16.51, lng: -68.15, temp: 14.2, humidity: 38, ndvi: 0.21, status: 'critical' },
  { id: 's2', name: 'Estación Viacha', lat: -16.65, lng: -68.29, temp: 12.8, humidity: 45, ndvi: 0.54, status: 'warning' },
  { id: 's3', name: 'Estación Lago Titicaca Sur', lat: -16.33, lng: -68.68, temp: 10.5, humidity: 72, ndvi: 0.78, status: 'normal' },
  { id: 's4', name: 'Estación El Alto Norte', lat: -16.47, lng: -68.18, temp: 8.1, humidity: 55, ndvi: 0.43, status: 'normal' },
  { id: 's5', name: 'Estación Desaguadero', lat: -16.57, lng: -69.04, temp: 11.3, humidity: 61, ndvi: 0.35, status: 'warning' },
  { id: 's6', name: 'Estación Tiwanaku', lat: -16.555, lng: -68.675, temp: 13.0, humidity: 42, ndvi: 0.29, status: 'critical' },
];

const STATUS_COLORS = { critical: '#dc2626', warning: '#f59e0b', normal: '#22c55e' };
const STATUS_LABELS = { critical: 'Crítico', warning: 'Advertencia', normal: 'Normal' };

const MAP_STYLES = {
  liberty: { label: 'Estándar', url: 'https://tiles.openfreemap.org/styles/liberty' },
  bright: { label: 'Brillante', url: 'https://tiles.openfreemap.org/styles/bright' },
  positron: { label: 'Claro', url: 'https://tiles.openfreemap.org/styles/positron' },
  dark: { label: 'Oscuro', url: 'https://tiles.openfreemap.org/styles/dark' },
};

function buildHeatmapGeoJSON(sensors) {
  return {
    type: 'FeatureCollection',
    features: sensors.map((s) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
      properties: { intensity: s.status === 'critical' ? 1 : s.status === 'warning' ? 0.6 : 0.2 },
    })),
  };
}

const heatmapLayerStyle = {
  id: 'drought-heatmap',
  type: 'heatmap',
  paint: {
    'heatmap-weight': ['get', 'intensity'],
    'heatmap-intensity': 1.2,
    'heatmap-radius': 60,
    'heatmap-opacity': 0.5,
    'heatmap-color': [
      'interpolate', ['linear'], ['heatmap-density'],
      0, 'rgba(0,0,0,0)', 0.2, 'rgba(254,240,217,0.6)',
      0.4, 'rgba(253,204,138,0.7)', 0.6, 'rgba(252,141,89,0.8)',
      0.8, 'rgba(227,74,51,0.85)', 1, 'rgba(179,0,0,0.9)',
    ],
  },
};

export default function MapWidget() {
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [layers, setLayers] = useState({ puntos: true, sequia: true, contaminacion: false });
  const [mapStyle, setMapStyle] = useState('liberty');
  const heatmapData = useMemo(() => buildHeatmapGeoJSON(SENSOR_DATA), []);

  const toggleLayer = useCallback((key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <div className="map-container">

      {/* ─── GIS Panel ─── */}
      <div className="map-gis-panel">
        <h6 className="fw-bold text-secondary d-flex align-items-center gap-2 mb-3" style={{ fontSize: '0.85rem' }}>
          <MapPin size={16} className="text-muted" /> Capas de Análisis GIS
        </h6>

        {/* Layer toggles */}
        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center justify-content-between">
            <span className="d-flex align-items-center gap-2 small text-secondary">
              <MapPin size={14} style={{ color: '#3b82f6' }} /> Puntos de Monitoreo
            </span>
            <Toggle active={layers.puntos} onClick={() => toggleLayer('puntos')} color="rg-toggle--blue" />
          </div>
          <div className="d-flex align-items-center justify-content-between">
            <span className="d-flex align-items-center gap-2 small text-secondary">
              <Flame size={14} style={{ color: '#c2410c' }} /> Mapa de Calor de Sequía
            </span>
            <Toggle active={layers.sequia} onClick={() => toggleLayer('sequia')} color="rg-toggle--orange" />
          </div>
          <div className="d-flex align-items-center justify-content-between">
            <span className="d-flex align-items-center gap-2 small" style={{ color: '#9ca3af' }}>
              <Factory size={14} /> Plumas de Contaminación
            </span>
            <Toggle active={layers.contaminacion} onClick={() => toggleLayer('contaminacion')} color="rg-toggle--gray" />
          </div>
        </div>

        {/* Map style picker */}
        <div className="mt-3 pt-3 border-top">
          <span className="d-block mb-2" style={{ fontSize: '0.65rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Estilo de Mapa
          </span>
          <div className="d-flex flex-wrap gap-1">
            {Object.entries(MAP_STYLES).map(([key, { label }]) => (
              <button
                key={key}
                onClick={() => setMapStyle(key)}
                className={`map-style-btn ${mapStyle === key ? 'map-style-btn--active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Resolution */}
        <div className="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">
          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Resolución de Malla
          </span>
          <span className="badge bg-light text-secondary border font-monospace" style={{ fontSize: '0.7rem' }}>50m / px</span>
        </div>
      </div>

      {/* ─── Legend ─── */}
      <div className="map-legend">
        <span className="d-block mb-2" style={{ fontSize: '0.65rem', fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Estado de Sensores
        </span>
        <div className="d-flex gap-3">
          {Object.entries(STATUS_LABELS).map(([key, label]) => (
            <div key={key} className="d-flex align-items-center gap-1">
              <span className="rounded-circle d-inline-block" style={{ width: 10, height: 10, background: STATUS_COLORS[key] }} />
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Map ─── */}
      <Map
        initialViewState={{ longitude: -68.5, latitude: -16.5, zoom: 9 }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={MAP_STYLES[mapStyle].url}
      >
        <NavigationControl position="top-right" />
        <ScaleControl position="bottom-right" />

        {layers.sequia && (
          <Source id="heatmap-source" type="geojson" data={heatmapData}>
            <Layer {...heatmapLayerStyle} />
          </Source>
        )}

        {layers.puntos && SENSOR_DATA.map((sensor) => (
          <Marker
            key={sensor.id}
            longitude={sensor.lng}
            latitude={sensor.lat}
            anchor="center"
            onClick={(e) => { e.originalEvent.stopPropagation(); setSelectedSensor(sensor); }}
          >
            <div className="sensor-dot" style={{ background: STATUS_COLORS[sensor.status] }} title={sensor.name} />
          </Marker>
        ))}

        {selectedSensor && (
          <Popup
            longitude={selectedSensor.lng}
            latitude={selectedSensor.lat}
            anchor="bottom"
            onClose={() => setSelectedSensor(null)}
            closeOnClick={false}
            maxWidth="280px"
          >
            <div className="p-1">
              <h6 className="fw-bold mb-1" style={{ fontSize: '0.85rem' }}>{selectedSensor.name}</h6>
              <span
                className="badge rounded-pill mb-2"
                style={{ background: STATUS_COLORS[selectedSensor.status] + '20', color: STATUS_COLORS[selectedSensor.status], fontSize: '0.7rem' }}
              >
                {STATUS_LABELS[selectedSensor.status]}
              </span>
              <div className="row g-2 mt-1">
                <div className="col-4 text-center">
                  <div className="rounded p-2" style={{ background: '#f8fafc' }}>
                    <Thermometer size={14} style={{ color: '#ef4444' }} className="d-block mx-auto mb-1" />
                    <div style={{ fontSize: '0.6rem', color: '#94a3b8' }}>Temp</div>
                    <div className="fw-bold" style={{ fontSize: '0.8rem' }}>{selectedSensor.temp}°C</div>
                  </div>
                </div>
                <div className="col-4 text-center">
                  <div className="rounded p-2" style={{ background: '#f8fafc' }}>
                    <Droplets size={14} style={{ color: '#3b82f6' }} className="d-block mx-auto mb-1" />
                    <div style={{ fontSize: '0.6rem', color: '#94a3b8' }}>Hum</div>
                    <div className="fw-bold" style={{ fontSize: '0.8rem' }}>{selectedSensor.humidity}%</div>
                  </div>
                </div>
                <div className="col-4 text-center">
                  <div className="rounded p-2" style={{ background: '#f8fafc' }}>
                    <Leaf size={14} style={{ color: '#22c55e' }} className="d-block mx-auto mb-1" />
                    <div style={{ fontSize: '0.6rem', color: '#94a3b8' }}>NDVI</div>
                    <div className="fw-bold" style={{ fontSize: '0.8rem' }}>{selectedSensor.ndvi}</div>
                  </div>
                </div>
              </div>
              <div className="mt-2" style={{ fontSize: '0.6rem', color: '#94a3b8' }}>
                📍 {selectedSensor.lat.toFixed(4)}, {selectedSensor.lng.toFixed(4)}
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
}

/* ─── Toggle ─── */
function Toggle({ active, onClick, color }) {
  return (
    <button onClick={onClick} className={`rg-toggle ${active ? `${color} rg-toggle--on` : 'rg-toggle--off'}`}>
      <div className="rg-toggle__knob" />
    </button>
  );
}