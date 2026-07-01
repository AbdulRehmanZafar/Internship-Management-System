import React from 'react';
import './Toast.css';

function Toast({ message, type = 'success' }) {
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">{icon}</span>
      <span>{message}</span>
    </div>
  );
}

export default Toast;
