import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Telemetry from './pages/Telemetry';
import Laboratory from './pages/Laboratory';

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <Sidebar />

        <div className="app-shell__main">
          <div className="app-shell__content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/telemetry" element={<Telemetry />} />
              <Route path="/laboratory" element={<Laboratory />} />
              <Route path="/satellite" element={<PlaceholderPage title="Módulo Satelital" />} />
              <Route path="/alerts" element={<PlaceholderPage title="Configuración de Alertas" />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

function PlaceholderPage({ title }) {
  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body text-center py-5">
        <h4 className="text-muted">{title}</h4>
        <p className="text-secondary mb-0">Módulo en construcción…</p>
      </div>
    </div>
  );
}