import React, { useState } from 'react';

/**
 * AdminPage Component
 * Handles the creation of new events, QR Scanner Simulation, Event Management, and User Directory
 */
function AdminPage({ events, registeredUsers, onAddEvent, onDeleteEvent, onLogout }) {
  const initialFormState = {
    eventName: '',
    department: '',
    dateTime: '',
    venue: '',
    ticketPrice: '',
    availableTickets: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');
  
  const [activeTab, setActiveTab] = useState('manage'); // 'manage', 'create', or 'scanner'
  const [scanId, setScanId] = useState('');
  const [scanResult, setScanResult] = useState(null);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.eventName.trim()) tempErrors.eventName = "Event Name is required";
    if (!formData.department.trim()) tempErrors.department = "Department is required";
    if (!formData.dateTime.trim()) tempErrors.dateTime = "Date & Time is required";
    if (!formData.venue.trim()) tempErrors.venue = "Venue is required";
    
    if (!formData.ticketPrice) tempErrors.ticketPrice = "Ticket Price is required";
    else if (isNaN(formData.ticketPrice) || formData.ticketPrice < 0) tempErrors.ticketPrice = "Must be a valid number";
    
    if (!formData.availableTickets) tempErrors.availableTickets = "Available Tickets is required";
    else if (isNaN(formData.availableTickets) || formData.availableTickets <= 0) tempErrors.availableTickets = "Must be a positive number";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const newEvent = {
        eventName: formData.eventName,
        department: formData.department,
        dateTime: formData.dateTime,
        venue: formData.venue,
        ticketPrice: parseFloat(formData.ticketPrice),
        availableTickets: parseInt(formData.availableTickets, 10)
      };
      
      onAddEvent(newEvent);
      setSuccessMsg(`Successfully created event: ${newEvent.eventName}`);
      setFormData(initialFormState);
      
      setTimeout(() => setSuccessMsg(''), 3000);
    }
  };

  const handleScan = () => {
    if (scanId.trim()) {
      setScanResult({ success: true, msg: `Access Granted! Tickets verified for ID: ${scanId}` });
      setTimeout(() => {
        setScanResult(null);
        setScanId('');
      }, 4000);
    } else {
      setScanResult({ success: false, msg: `Please enter a valid Transaction ID` });
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: 'var(--text-color)', margin: 0 }}>Admin Portal</h2>
        <button className="btn btn-secondary btn-sm" onClick={onLogout} style={{ padding: '8px 16px' }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px', overflowX: 'auto', paddingBottom: '10px' }}>
        <button 
          className={`btn ${activeTab === 'manage' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('manage')}
          style={{ flex: 1, whiteSpace: 'nowrap' }}
        >
          📊 Manage Events
        </button>
        <button 
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('users')}
          style={{ flex: 1, whiteSpace: 'nowrap' }}
        >
          👥 Registered Users
        </button>
        <button 
          className={`btn ${activeTab === 'create' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('create')}
          style={{ flex: 1, whiteSpace: 'nowrap' }}
        >
          ➕ Create Event
        </button>
        <button 
          className={`btn ${activeTab === 'scanner' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('scanner')}
          style={{ flex: 1, whiteSpace: 'nowrap' }}
        >
          📷 QR Scanner
        </button>
      </div>

      {activeTab === 'manage' && (
        <div className="card admin-manage-card">
          <h2 style={{ marginBottom: '20px' }}>Events Dashboard</h2>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Date</th>
                  <th>Sales</th>
                  <th>Revenue</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No events found.</td>
                  </tr>
                ) : (
                  events.map(event => {
                    const ticketsSold = event.totalTickets - event.availableTickets;
                    const revenue = ticketsSold * event.ticketPrice;
                    
                    return (
                      <tr key={event.id}>
                        <td style={{ color: 'var(--text-color)', fontWeight: '500' }}>{event.eventName}</td>
                        <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{event.dateTime.split(',')[0]}</td>
                        <td>
                          <span style={{ color: ticketsSold > 0 ? '#38bdf8' : 'var(--text-muted)' }}>
                            {ticketsSold} / {event.totalTickets}
                          </span>
                        </td>
                        <td style={{ color: '#10b981', fontWeight: '600' }}>
                          ₹{revenue}
                        </td>
                        <td>
                          <button 
                            className="btn btn-sm" 
                            style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete ${event.eventName}?`)) {
                                onDeleteEvent(event.id);
                              }
                            }}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card admin-manage-card">
          <h2 style={{ marginBottom: '20px' }}>Registered Users Directory</h2>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                </tr>
              </thead>
              <tbody>
                {(!registeredUsers || registeredUsers.length === 0) ? (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No users registered yet.</td>
                  </tr>
                ) : (
                  registeredUsers.map(user => (
                    <tr key={user.id}>
                      <td style={{ color: 'var(--text-color)', fontWeight: '500' }}>{user.name}</td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</td>
                      <td style={{ color: '#38bdf8' }}>{user.department}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'create' && (
        <div className="card admin-form-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2>Create New Event</h2>
          
          {successMsg && (
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="eventName">Event Name</label>
              <input 
                type="text" 
                id="eventName"
                name="eventName" 
                value={formData.eventName} 
                onChange={handleChange} 
                placeholder="e.g. Science Fair 2026"
                className={errors.eventName ? "error-input" : ""}
              />
              {errors.eventName && <span className="error-text">{errors.eventName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input 
                type="text" 
                id="department"
                name="department" 
                value={formData.department} 
                onChange={handleChange} 
                placeholder="e.g. Physics"
                className={errors.department ? "error-input" : ""}
              />
              {errors.department && <span className="error-text">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="dateTime">Date & Time</label>
              <input 
                type="text" 
                id="dateTime"
                name="dateTime" 
                value={formData.dateTime} 
                onChange={handleChange} 
                placeholder="e.g. Oct 15, 2026, 09:00 AM"
                className={errors.dateTime ? "error-input" : ""}
              />
              {errors.dateTime && <span className="error-text">{errors.dateTime}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="venue">Venue</label>
              <input 
                type="text" 
                id="venue"
                name="venue" 
                value={formData.venue} 
                onChange={handleChange} 
                placeholder="e.g. Room 302"
                className={errors.venue ? "error-input" : ""}
              />
              {errors.venue && <span className="error-text">{errors.venue}</span>}
            </div>

            <div style={{ display: 'flex', gap: '20px' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="ticketPrice">Ticket Price (₹)</label>
                <input 
                  type="number" 
                  id="ticketPrice"
                  name="ticketPrice" 
                  value={formData.ticketPrice} 
                  onChange={handleChange} 
                  placeholder="e.g. 100"
                  min="0"
                  className={errors.ticketPrice ? "error-input" : ""}
                />
                {errors.ticketPrice && <span className="error-text">{errors.ticketPrice}</span>}
              </div>

              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="availableTickets">Total Tickets</label>
                <input 
                  type="number" 
                  id="availableTickets"
                  name="availableTickets" 
                  value={formData.availableTickets} 
                  onChange={handleChange} 
                  placeholder="e.g. 50"
                  min="1"
                  className={errors.availableTickets ? "error-input" : ""}
                />
                {errors.availableTickets && <span className="error-text">{errors.availableTickets}</span>}
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Event
              </button>
            </div>
          </form>
        </div>
      )}

      {activeTab === 'scanner' && (
        <div className="card admin-form-card" style={{ textAlign: 'center', maxWidth: '400px', margin: '40px auto' }}>
          <h2>📷 QR Scanner (Simulation)</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>Scan or Enter TRX ID to verify tickets</p>
          
          <div className="form-group" style={{ textAlign: 'left' }}>
            <input 
              type="text" 
              value={scanId} 
              onChange={(e) => setScanId(e.target.value)} 
              placeholder="TANFH8T32101"
              style={{ textAlign: 'center', letterSpacing: '2px' }}
            />
          </div>

          <button className="btn btn-primary" onClick={handleScan} style={{ width: '100%', marginBottom: '20px' }}>
            Scan Ticket
          </button>

          {scanResult && (
            <div style={{
              backgroundColor: scanResult.success ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${scanResult.success ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
              color: scanResult.success ? 'var(--success)' : 'var(--error)',
              padding: '15px',
              borderRadius: '8px'
            }}>
              {scanResult.success ? '✅ ' : '❌ '} {scanResult.msg}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminPage;
