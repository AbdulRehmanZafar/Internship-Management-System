import React from 'react';
import './Header.css';

const TABS = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'register',  label: '✏️ Register' },
  { id: 'manage',    label: '⚙️ Manage' },
];

function Header({ theme, toggleTheme, activeTab, setActiveTab }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">C</div>
          <div>
            <span className="logo-name">CODIORA</span>
            <span className="logo-tag">Internship Management System</span>
          </div>
        </div>

        <nav className="nav">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`nav-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <button className="theme-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
}

export default Header;
