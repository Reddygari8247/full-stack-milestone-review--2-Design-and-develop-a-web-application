import React, { useState } from 'react';

/**
 * AdminLogin Component
 * Handles authentication for the Admin Portal
 */
function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'reddygari11@gmail.com' && password === 'admin123') {
      onLogin(true);
      setError('');
    } else {
      setError('Invalid email or pass key. Please try again.');
    }
  };

  return (
    <div className="card admin-form-card" style={{ maxWidth: '400px', margin: '40px auto', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🔐</div>
      <h2>Admin Login</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>
        Please sign in to access the Admin Portal.
      </p>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(239, 68, 68, 0.3)', fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'left' }}>
        <div className="form-group">
          <label htmlFor="adminEmail">Email Address</label>
          <input 
            type="email" 
            id="adminEmail"
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="admin@veltech.edu.in"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="adminPassword">Pass Key</label>
          <input 
            type="password" 
            id="adminPassword"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
          Sign In
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
