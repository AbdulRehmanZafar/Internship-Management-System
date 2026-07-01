import React, { useState } from 'react';
import axios from 'axios';
import './RegistrationForm.css';

const TECHNOLOGIES = ['MERN Stack','MEAN Stack','React.js','Node.js','Flutter','WordPress','Data Analysis','Graphic Designing','Other'];
const init = { name:'', email:'', technology:'', phone:'' };

function RegistrationForm({ onSuccess }) {
  const [form, setForm]     = useState(init);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverErr, setServerErr] = useState('');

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
    setLoading(true); setServerErr('');
    try {
      await axios.post('/api/registrations', form);
      setForm(init);
      onSuccess();
    } catch (err) {
      setServerErr(err.response?.data?.message || 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <div className="form-page">
      <div className="form-wrap card">
        <div className="form-top">
          <h2>Apply for Internship</h2>
          <p>Fill in your details to register for the Codiora internship program.</p>
        </div>

        {serverErr && <div className="alert-err">⚠ {serverErr}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className={`field ${errors.name ? 'error' : ''}`}>
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Ali Hassan" />
              {errors.name && <span className="err-msg">{errors.name}</span>}
            </div>
            <div className={`field ${errors.email ? 'error' : ''}`}>
              <label>Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="e.g. ali@gmail.com" />
              {errors.email && <span className="err-msg">{errors.email}</span>}
            </div>
            <div className={`field ${errors.technology ? 'error' : ''}`}>
              <label>Technology / Track *</label>
              <select name="technology" value={form.technology} onChange={handleChange}>
                <option value="">— Select a technology —</option>
                {TECHNOLOGIES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.technology && <span className="err-msg">{errors.technology}</span>}
            </div>
            <div className={`field ${errors.phone ? 'error' : ''}`}>
              <label>Phone Number <span className="optional">(Optional)</span></label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +92 300 1234567" />
              {errors.phone && <span className="err-msg">{errors.phone}</span>}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? <><span className="spinner" /> Submitting...</> : 'Submit Registration'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegistrationForm;
