import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import './ManagementTable.css';

const TECHNOLOGIES = ['All','MERN Stack','MEAN Stack','React.js','Node.js','Flutter','WordPress','Data Analysis','Graphic Designing','Other'];
const STATUSES = ['All','Pending','Approved','Rejected'];

function ManagementTable({ refreshKey, onEdit, onDeleted, showToast }) {
  const [records, setRecords]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [techFilter, setTechFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search)               params.search = search;
      if (techFilter !== 'All') params.technology = techFilter;
      if (statusFilter !== 'All') params.status = statusFilter;
      const res = await axios.get('/api/registrations', { params });
      setRecords(res.data.data);
    } catch { /* silent */ }
    finally { setLoading(false); }
  }, [search, techFilter, statusFilter, refreshKey]);

  useEffect(() => {
    const t = setTimeout(fetchData, 300);
    return () => clearTimeout(t);
  }, [fetchData]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this registration? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await axios.delete(`/api/registrations/${id}`);
      setRecords(prev => prev.filter(r => r._id !== id));
      onDeleted();
    } catch { showToast('Delete failed. Please try again.', 'error'); }
    finally { setDeletingId(null); }
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id + newStatus);
    try {
      const record = records.find(r => r._id === id);
      await axios.put(`/api/registrations/${id}`, { ...record, status: newStatus });
      setRecords(prev => prev.map(r => r._id === id ? { ...r, status: newStatus } : r));
      showToast(`Registration ${newStatus.toLowerCase()} successfully!`);
    } catch { showToast('Status update failed.', 'error'); }
    finally { setUpdatingId(null); }
  };

  const fmt = iso => new Date(iso).toLocaleDateString('en-PK', { day:'numeric', month:'short', year:'numeric' });

  return (
    <div className="mgmt-section">
      <div className="mgmt-header">
        <div>
          <h2>Manage Registrations</h2>
          <p>{records.length} record{records.length !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filters card">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="clear-btn" onClick={() => setSearch('')}>✕</button>}
        </div>
        <div className="filter-selects">
          <select value={techFilter} onChange={e => setTechFilter(e.target.value)} className="filter-select">
            {TECHNOLOGIES.map(t => <option key={t} value={t}>{t === 'All' ? 'All Technologies' : t}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="filter-select">
            {STATUSES.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card table-card">
        {loading ? (
          <div className="state-box"><div className="t-spin" /><p>Loading...</p></div>
        ) : records.length === 0 ? (
          <div className="state-box">
            <div style={{fontSize:'40px',marginBottom:'12px'}}>🔍</div>
            <p>No registrations found.</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="reg-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Technology</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={r._id}>
                    <td className="td-num">{i + 1}</td>
                    <td className="td-name">{r.name}</td>
                    <td className="td-email">{r.email}</td>
                    <td className="td-phone">{r.phone || '—'}</td>
                    <td><span className="badge badge-tech">{r.technology}</span></td>
                    <td>
                      <span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span>
                    </td>
                    <td className="td-date">{fmt(r.createdAt)}</td>
                    <td>
                      <div className="action-btns">
                        {/* Approve button — hide if already approved */}
                        {r.status !== 'Approved' && (
                          <button
                            className="btn btn-approve btn-sm"
                            onClick={() => handleStatusChange(r._id, 'Approved')}
                            disabled={updatingId === r._id + 'Approved'}
                            title="Approve"
                          >
                            {updatingId === r._id + 'Approved' ? '...' : '✓ Approve'}
                          </button>
                        )}
                        {/* Reject button — hide if already rejected */}
                        {r.status !== 'Rejected' && (
                          <button
                            className="btn btn-reject btn-sm"
                            onClick={() => handleStatusChange(r._id, 'Rejected')}
                            disabled={updatingId === r._id + 'Rejected'}
                            title="Reject"
                          >
                            {updatingId === r._id + 'Rejected' ? '...' : '✕ Reject'}
                          </button>
                        )}
                        <button className="btn btn-edit btn-sm" onClick={() => onEdit(r)}>✎ Edit</button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(r._id)}
                          disabled={deletingId === r._id}
                        >
                          {deletingId === r._id ? '...' : '🗑 Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ManagementTable;
