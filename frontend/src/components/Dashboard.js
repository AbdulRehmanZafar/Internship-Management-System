import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css';

const TECH_COLORS = {
  'MERN Stack':       '#0ea5e9',
  'MEAN Stack':       '#0d9488',
  'React.js':         '#61dafb',
  'Node.js':          '#68a063',
  'Flutter':          '#54c5f8',
  'WordPress':        '#21759b',
  'Data Analysis':    '#f59e0b',
  'Graphic Designing':'#a855f7',
  'Other':            '#94a3b8',
};

function Dashboard({ refreshKey, onNavigate }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/registrations').then(r => { setData(r.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [refreshKey]);

  const total    = data.length;
  const approved = data.filter(d => d.status === 'Approved').length;
  const pending  = data.filter(d => d.status === 'Pending').length;
  const rejected = data.filter(d => d.status === 'Rejected').length;

  // Technology breakdown
  const techMap = {};
  data.forEach(d => { techMap[d.technology] = (techMap[d.technology] || 0) + 1; });
  const techList = Object.entries(techMap).sort((a,b) => b[1]-a[1]);
  const maxTech = techList[0]?.[1] || 1;

  // Recent 5
  const recent = [...data].slice(0, 5);

  if (loading) return (
    <div className="dash-loading">
      <div className="big-spin" />
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Internship Management System</p>
        </div>
        <button className="btn btn-primary" onClick={() => onNavigate('register')}>
          + New Registration
        </button>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">👥</div>
          <div className="stat-val">{total}</div>
          <div className="stat-label">Total Registrations</div>
        </div>
        <div className="stat-card approved">
          <div className="stat-icon">✅</div>
          <div className="stat-val">{approved}</div>
          <div className="stat-label">Approved</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-val">{pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card rejected">
          <div className="stat-icon">❌</div>
          <div className="stat-val">{rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
      </div>

      <div className="dash-row">
        {/* Tech breakdown */}
        <div className="card dash-card">
          <div className="card-title">Technology Distribution</div>
          {techList.length === 0 ? (
            <p className="no-data">No data yet.</p>
          ) : (
            techList.map(([tech, count]) => (
              <div key={tech} className="tech-row">
                <span className="tech-name">{tech}</span>
                <div className="tech-bar-wrap">
                  <div
                    className="tech-bar"
                    style={{ width: `${(count / maxTech) * 100}%`, background: TECH_COLORS[tech] || '#0ea5e9' }}
                  />
                </div>
                <span className="tech-count">{count}</span>
              </div>
            ))
          )}
        </div>

        {/* Status pie-like */}
        <div className="card dash-card">
          <div className="card-title">Status Breakdown</div>
          <div className="status-visual">
            <div className="donut-wrap">
              <svg viewBox="0 0 120 120" className="donut">
                <DonutChart total={total} approved={approved} pending={pending} rejected={rejected} />
              </svg>
              <div className="donut-center">
                <span className="donut-num">{total}</span>
                <span className="donut-lbl">Total</span>
              </div>
            </div>
            <div className="status-legend">
              <div className="legend-item"><span className="leg-dot" style={{background:'#10b981'}}/>Approved <b>{approved}</b></div>
              <div className="legend-item"><span className="leg-dot" style={{background:'#f59e0b'}}/>Pending <b>{pending}</b></div>
              <div className="legend-item"><span className="leg-dot" style={{background:'#ef4444'}}/>Rejected <b>{rejected}</b></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent registrations */}
      <div className="card">
        <div className="card-title" style={{padding:'20px 24px 0'}}>Recent Registrations</div>
        {recent.length === 0 ? (
          <p className="no-data" style={{padding:'24px'}}>No registrations yet. <button className="link-btn" onClick={() => onNavigate('register')}>Add one</button></p>
        ) : (
          <div className="recent-table-wrap">
            <table className="recent-table">
              <thead><tr><th>Name</th><th>Email</th><th>Technology</th><th>Status</th></tr></thead>
              <tbody>
                {recent.map(r => (
                  <tr key={r._id}>
                    <td className="td-name">{r.name}</td>
                    <td className="td-email">{r.email}</td>
                    <td><span className="badge badge-tech">{r.technology}</span></td>
                    <td><span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data.length > 5 && (
          <div style={{padding:'12px 24px 20px'}}>
            <button className="link-btn" onClick={() => onNavigate('manage')}>View all {data.length} registrations →</button>
          </div>
        )}
      </div>
    </div>
  );
}

function DonutChart({ total, approved, pending, rejected }) {
  if (total === 0) {
    return <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="16" />;
  }
  const r = 50, cx = 60, cy = 60, circ = 2 * Math.PI * r;
  const slices = [
    { val: approved, color: '#10b981' },
    { val: pending,  color: '#f59e0b' },
    { val: rejected, color: '#ef4444' },
  ];
  let offset = 0;
  return (
    <>
      {slices.map((s, i) => {
        const dash = (s.val / total) * circ;
        const el = (
          <circle
            key={i} cx={cx} cy={cy} r={r}
            fill="none" stroke={s.color} strokeWidth="16"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
        offset += dash;
        return el;
      })}
    </>
  );
}

export default Dashboard;
