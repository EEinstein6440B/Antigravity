import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

const navItems = [
  { to: '/', icon: '📊', label: 'Dashboard' },
  { to: '/estimates', icon: '💰', label: 'Estimates' },
  { to: '/contacts', icon: '👥', label: 'Contacts' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data } = useAppStore();
  const location = useLocation();

  const pendingCalls = data.tasks.filter(
    (t) => t.type === 'call' && !t.completed
  ).length;

  const pendingBids = data.estimates.filter(
    (e) => e.status === 'pending' || e.status === 'not-started'
  ).length;

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-layout">
      {/* Mobile Header */}
      <header className="mobile-header">
        <button className="hamburger-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? '✕' : '☰'}
        </button>
        <span className="mobile-header-title">{data.project.name}</span>
        <div style={{ width: 40 }} />
      </header>

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'visible' : ''}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <nav className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">B</div>
          <div className="sidebar-brand-text">
            <h2>BuilderHub</h2>
            <span>Project Manager</span>
          </div>
        </div>

        <div className="sidebar-nav">
          <div className="sidebar-section-label">Project</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
              onClick={closeSidebar}
            >
              <span className="nav-link-icon">{item.icon}</span>
              {item.label}
              {item.label === 'Estimates' && pendingBids > 0 && (
                <span className="nav-link-badge">{pendingBids}</span>
              )}
            </NavLink>
          ))}

          <div className="sidebar-section-label" style={{ marginTop: '8px' }}>Quick Stats</div>
          <div style={{ padding: '0 12px', fontSize: 'var(--fs-xs)', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span>📞 Calls Pending</span>
              <span style={{ color: pendingCalls > 0 ? 'var(--accent-yellow)' : 'var(--accent-green)', fontWeight: 600 }}>
                {pendingCalls}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span>📋 Open Tasks</span>
              <span style={{ fontWeight: 600 }}>
                {data.tasks.filter((t) => !t.completed).length}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span>🏗️ Phase</span>
              <span style={{ fontWeight: 600, color: 'var(--accent-blue)' }}>
                {data.project.phase}
              </span>
            </div>
          </div>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-user-avatar">
            {data.currentUser.initials}
          </div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{data.currentUser.name}</div>
            <div className="sidebar-user-role">{data.currentUser.role}</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        <div className="page-content">
          <Outlet />
        </div>
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="bottom-nav">
        <div className="bottom-nav-inner">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `bottom-nav-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="bottom-nav-item-icon">{item.icon}</span>
              {item.label}
              {item.label === 'Estimates' && pendingBids > 0 && (
                <span className="bottom-nav-badge" />
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
