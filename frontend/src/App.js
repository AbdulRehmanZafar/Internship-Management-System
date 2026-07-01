import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import RegistrationForm from './components/RegistrationForm';
import ManagementTable from './components/ManagementTable';
import EditModal from './components/EditModal';
import Toast from './components/Toast';

function App() {
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editRecord, setEditRecord] = useState(null);
  const [toast, setToast] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const refresh = () => setRefreshKey(k => k + 1);

  return (
    <div className="app">
      <Header theme={theme} toggleTheme={toggleTheme} activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard refreshKey={refreshKey} onNavigate={setActiveTab} />
        )}
        {activeTab === 'register' && (
          <RegistrationForm
            onSuccess={() => { showToast('Registration submitted successfully!'); refresh(); setActiveTab('manage'); }}
          />
        )}
        {activeTab === 'manage' && (
          <ManagementTable
            refreshKey={refreshKey}
            onEdit={setEditRecord}
            onDeleted={() => { showToast('Registration deleted.', 'error'); refresh(); }}
            showToast={showToast}
          />
        )}
      </main>

      {editRecord && (
        <EditModal
          record={editRecord}
          onClose={() => setEditRecord(null)}
          onSaved={() => { setEditRecord(null); showToast('Registration updated successfully!'); refresh(); }}
          showToast={showToast}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

export default App;
