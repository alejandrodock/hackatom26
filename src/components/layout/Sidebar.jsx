import { LayoutDashboard, Radio, FlaskConical, Satellite, Settings, Download, LifeBuoy, Activity } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Telemetry', path: '/telemetry', icon: Radio },
  { name: 'Laboratory', path: '/laboratory', icon: FlaskConical },
  { name: 'Satellite', path: '/satellite', icon: Satellite },
  { name: 'Alert Settings', path: '/alerts', icon: Settings },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="rg-sidebar">
      {/* Brand */}
      <div className="rg-sidebar__brand">
        <h1 className="d-flex align-items-center gap-2">
          <Activity size={22} style={{ color: 'var(--rg-accent)' }} />
          RadGuard
        </h1>
        <p>Altiplano Monitoring</p>
      </div>

      {/* Nav */}
      <nav className="rg-sidebar__nav">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`rg-sidebar__link ${pathname === item.path ? 'rg-sidebar__link--active' : ''}`}
          >
            <item.icon size={18} />
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="rg-sidebar__bottom d-flex flex-column gap-2">
        <button className="rg-sidebar__btn-primary">
          <Download size={16} />
          Export Report
        </button>
        <button className="rg-sidebar__btn-ghost">
          <LifeBuoy size={16} /> Support
        </button>
        <button className="rg-sidebar__btn-ghost">
          <Activity size={16} /> System Health
        </button>
      </div>
    </aside>
  );
}