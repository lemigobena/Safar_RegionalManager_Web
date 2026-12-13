import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Regional Overview' },
  { to: '/stations', label: 'Stations & Managers' },
  { to: '/routes', label: 'Corridors & Routes' },
  { to: '/approvals', label: 'Compliance Flags' },
  { to: '/reports', label: 'Regional Reports' },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="brand">
        <div className="brand-mark">S</div>
        <div>
          <div className="brand-name">SAFAR</div>
          <div className="brand-role">Regional Manager</div>
        </div>
      </div>
      {NAV_ITEMS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}
