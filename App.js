import React, { useState, useEffect } from 'react';
import EventDetails from './EventDetails';
import BookingForm from './BookingForm';
import AdminPage from './AdminPage';
import AdminLogin from './AdminLogin';
import UserLogin from './UserLogin';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('user'); // 'user' or 'admin'
  const [selectedEventId, setSelectedEventId] = useState(null);
  
  // Admin State
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  // User State
  const [currentUser, setCurrentUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Fetch database link for events
    fetch('http://localhost:5000/events')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error("Error fetching events:", err));

    // Fetch database link for users
    fetch('http://localhost:5000/users')
      .then(res => res.json())
      .then(data => setRegisteredUsers(data))
      .catch(err => console.error("Error fetching users:", err));
  }, []);

  const handleUserRegister = (userData) => {
    if (registeredUsers.some(u => u.email === userData.email)) {
      alert("Email already registered!");
      return;
    }
    const newUser = { ...userData, id: Date.now().toString() };
    
    // Save to database
    fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(savedUser => {
      setRegisteredUsers([...registeredUsers, savedUser]);
      setCurrentUser(savedUser);
    })
    .catch(err => console.error("Error saving user:", err));
  };

  const handleUserLogin = (email, password) => {
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const handleUserLogout = () => {
    setCurrentUser(null);
    setSelectedEventId(null);
  };

  const handleBooking = (eventId, numTickets) => {
    const eventToUpdate = events.find(e => e.id === eventId);
    if (!eventToUpdate) return;
    
    const updatedEvent = { ...eventToUpdate, availableTickets: eventToUpdate.availableTickets - numTickets };

    // Update database
    fetch(`http://localhost:5000/events/${eventId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedEvent)
    })
    .then(res => res.json())
    .then(savedEvent => {
      setEvents(events.map(event => event.id === eventId ? savedEvent : event));
      setSelectedEventId(null);
    })
    .catch(err => console.error("Error updating event:", err));
  };

  const handleAddEvent = (newEvent) => {
    const eventWithId = { ...newEvent, id: Date.now().toString(), totalTickets: newEvent.availableTickets };
    
    // Save to database
    fetch('http://localhost:5000/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(eventWithId)
    })
    .then(res => res.json())
    .then(savedEvent => {
      setEvents([...events, savedEvent]);
    })
    .catch(err => console.error("Error adding event:", err));
  };

  const handleDeleteEvent = (eventId) => {
    fetch(`http://localhost:5000/events/${eventId}`, {
      method: 'DELETE'
    })
    .then(() => {
      setEvents(events.filter(event => event.id !== eventId));
    })
    .catch(err => console.error("Error deleting event:", err));
  };

  const totalEvents = events.length;
  const totalTicketsSold = events.reduce((acc, event) => acc + (event.totalTickets - event.availableTickets), 0);

  const selectedEvent = events.find(e => e.id === selectedEventId);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-logo">
          <span className="logo-icon">⬡</span>
          <span>VEL Tech University</span>
        </div>
        <nav className="nav-bar">
          <button className={`nav-btn ${currentView === 'user' ? 'active' : ''}`} onClick={() => { setCurrentView('user'); setSelectedEventId(null); }}>Home</button>
          <button className={`nav-btn ${currentView === 'admin' ? 'active' : ''}`} onClick={() => setCurrentView('admin')}>Admin Panel</button>
          {currentView === 'user' && currentUser && (
            <button className="nav-btn" onClick={handleUserLogout} style={{ color: '#fca5a5' }}>Sign Out</button>
          )}
        </nav>
      </header>
      
      <main className="app-main">
        {currentView === 'user' ? (
          !currentUser ? (
            <UserLogin onLogin={handleUserLogin} onRegister={handleUserRegister} />
          ) : selectedEvent ? (
            <div className="event-booking-view">
              <button className="back-btn" onClick={() => setSelectedEventId(null)}>← Back to Events</button>
              <div className="event-split-layout">
                <EventDetails eventDetails={selectedEvent} availableTickets={selectedEvent.availableTickets} />
                <BookingForm 
                  ticketPrice={selectedEvent.ticketPrice} 
                  availableTickets={selectedEvent.availableTickets} 
                  onBook={(numTickets) => handleBooking(selectedEvent.id, numTickets)} 
                  eventName={selectedEvent.eventName}
                  currentUser={currentUser}
                />
              </div>
            </div>
          ) : (
            <>
              <section className="hero-section">
                <h1>Welcome, {currentUser.name}!</h1>
                <p>Book your seats for exciting internal events, technical fests, and expert workshops organized by VEL Tech University departments.</p>
                <div className="hero-stats">
                  <div className="stat">
                    <span className="stat-value">{totalEvents}</span>
                    <span className="stat-label">EVENTS HOSTED</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{totalTicketsSold}</span>
                    <span className="stat-label">TICKETS SOLD</span>
                  </div>
                </div>
                <button className="btn btn-primary hero-btn" onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })}>Explore Events</button>
              </section>

              <section className="featured-events">
                <h2>Featured Events</h2>
                <div className="events-grid">
                  {events.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)' }}>No events available.</p>
                  ) : (
                    events.map(event => (
                      <div key={event.id} className="event-card-mini">
                        <h3>{event.eventName}</h3>
                        <p className="dept">{event.department}</p>
                        <div className="mini-details">
                          <p>📅 {event.dateTime}</p>
                          <p>📍 {event.venue}</p>
                          <p>🎟️ {event.availableTickets} seats available</p>
                        </div>
                        <div className="card-footer">
                          <span className="price">₹{event.ticketPrice}</span>
                          <button className="btn btn-primary btn-sm" onClick={() => setSelectedEventId(event.id)}>Book Now</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </>
          )
        ) : (
          !adminLoggedIn ? (
            <AdminLogin onLogin={setAdminLoggedIn} />
          ) : (
            <AdminPage 
              events={events} 
              registeredUsers={registeredUsers}
              onAddEvent={handleAddEvent} 
              onDeleteEvent={handleDeleteEvent} 
              onLogout={() => setAdminLoggedIn(false)}
            />
          )
        )}
      </main>
    </div>
  );
}

export default App;
