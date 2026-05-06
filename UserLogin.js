import React, { useState } from 'react';

function UserLogin({ onLogin, onRegister }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isRegistering) {
      if (!formData.name || !formData.email || !formData.department || !formData.password) {
        setError('Please fill in all fields to register.');
        return;
      }
      onRegister(formData);
    } else {
      if (!formData.email || !formData.password) {
        setError('Please enter both email and password.');
        return;
      }
      const success = onLogin(formData.email, formData.password);
      if (!success) {
        setError('Invalid email or password. Please try again or create an account.');
      }
    }
  };

  return (
    <div className="card admin-form-card" style={{ maxWidth: '400px', margin: '60px auto', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', marginBottom: '10px' }}>👨‍🎓</div>
      <h2>{isRegistering ? 'Create Account' : 'Student Login'}</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>
        {isRegistering 
          ? 'Join the portal to book events and seminars.' 
          : 'Sign in to book tickets and manage your events.'}
      </p>

      {error && (
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(239, 68, 68, 0.3)', fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ textAlign: 'left' }}>
        {isRegistering && (
          <>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                type="text" 
                id="name"
                name="name"
                value={formData.name} 
                onChange={handleChange} 
                placeholder="e.g. John Doe"
              />
            </div>
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input 
                type="text" 
                id="department"
                name="department"
                value={formData.department} 
                onChange={handleChange} 
                placeholder="e.g. Computer Science"
              />
            </div>
          </>
        )}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email"
            name="email"
            value={formData.email} 
            onChange={handleChange} 
            placeholder="student@veltech.edu.in"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input 
            type="password" 
            id="password"
            name="password"
            value={formData.password} 
            onChange={handleChange} 
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
          {isRegistering ? 'Register' : 'Sign In'}
        </button>
      </form>

      <div style={{ marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
        <button 
          onClick={() => {
            setIsRegistering(!isRegistering);
            setError('');
            setFormData({ name: '', email: '', department: '', password: '' });
          }}
          style={{ background: 'none', border: 'none', color: '#38bdf8', cursor: 'pointer', textDecoration: 'underline', padding: 0 }}
        >
          {isRegistering ? 'Sign in' : 'Create one'}
        </button>
      </div>
    </div>
  );
}

export default UserLogin;
