import React, { useState } from 'react';
import axios from 'axios';
import './EditModal.css';

const TECHNOLOGIES = ['MERN Stack','MEAN Stack','React.js','Node.js','Flutter','WordPress','Data Analysis','Graphic Designing','Other'];
const STATUSES = ['Pending','Approved','Rejected'];

function EditModal({ record, onClose, onSaved, showToast }) {
  const [form, setForm] = useState({
    name:       record.name       || '',
    email:      record.email      || '',
    technology: record.technology || '',
    phone:      record.phone      || '',
    status:     record.status     || 'Pending',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.technology) e.technology = 'Please select a technology.';
    if (form.phone && !/^\+?[\d\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number.';
    return e;
  };

  const handleChange = e => {
    const {name, value} = e.target;
    setForm(p => ({...p, [name]: value}));
    setErrors(p => ({...p, [name]: ''}));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await axios.put(`/api/registrations/${record._id}`, form);
      onSaved();
    } catch (err) {
      showToast(err.response?.data?.message || 'Update failed.', 'error');
    } finally { setLoading(false); }
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box card">
        <div className="modal-header">
          <h3>Edit Registration</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className={`field ${errors.name ? 'error' : ''}`}>
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} />
              {errors.name && <span className="err-msg">{errors.name}</span>}
            </div>
            <div className={`field ${errors.email ? 'error' : ''}`}>
              <label>Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="err-msg">{errors.email}</span>}
            </div>
            <div className={`field ${errors.technology ? 'error' : ''}`}>
              <label>Technology *</label>
              <select name="technology" value={form.technology} onChange={handleChange}>
                <option value="">— Select —</option>
                {TECHNOLOGIES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.technology && <span className="err-msg">{errors.technology}</span>}
            </div>
            <div className={`field ${errors.phone ? 'error' : ''}`}>
              <label>Phone <span style={{color:'var(--text3)',fontWeight:400}}>(Optional)</span></label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+92 300 1234567" />
              {errors.phone && <span className="err-msg">{errors.phone}</span>}
            </div>
            <div className="field">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? <><span className="spinner" /> Saving...</> : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
