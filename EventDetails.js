import React from 'react';

/**
 * EventDetails Component
 * Displays the static and dynamic information about the event
 */
function EventDetails({ eventDetails, availableTickets }) {
  // Simple countdown logic simulation (Days, Hrs, Mins, Secs)
  const renderCountdown = () => {
    return (
      <div className="countdown-container">
        <div className="cd-box">
          <span className="cd-num">214</span>
          <span className="cd-label">DAYS</span>
        </div>
        <div className="cd-box">
          <span className="cd-num">16</span>
          <span className="cd-label">HRS</span>
        </div>
        <div className="cd-box">
          <span className="cd-num">56</span>
          <span className="cd-label">MINS</span>
        </div>
        <div className="cd-box">
          <span className="cd-num">25</span>
          <span className="cd-label">SECS</span>
        </div>
      </div>
    );
  };

  return (
    <div className="card event-details-card" style={{ flex: '1' }}>
      <h2>🎫 Event Details</h2>
      
      <div className="details-list">
        <div className="details-item">
          <span className="details-label">📅 Event Name</span>
          <span className="details-value">{eventDetails.eventName}</span>
        </div>
        
        <div className="details-item">
          <span className="details-label">🏢 Department</span>
          <span className="details-value">{eventDetails.department}</span>
        </div>
        
        <div className="details-item">
          <span className="details-label">🕒 Date & Time</span>
          <span className="details-value">{eventDetails.dateTime}</span>
        </div>
        
        <div className="details-item">
          <span className="details-label">📍 Venue</span>
          <span className="details-value">{eventDetails.venue}</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', padding: '15px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase', display: 'block', marginBottom: '5px' }}>TICKET PRICE</span>
            <span style={{ color: '#10b981', fontSize: '1.5rem', fontWeight: '700' }}>₹{eventDetails.ticketPrice}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase', display: 'block', marginBottom: '5px' }}>AVAILABILITY</span>
            <span style={{ color: availableTickets > 0 ? 'var(--text-color)' : 'var(--error)', fontSize: '1.2rem', fontWeight: '600' }}>
              {availableTickets} Tickets Left
            </span>
          </div>
        </div>

        {renderCountdown()}

        <div className="map-section">
          <span className="details-label" style={{ marginTop: '20px' }}>📍 Venue Location</span>
          <div className="map-placeholder"></div>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
