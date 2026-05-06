import React, { useState } from 'react';

/**
 * BookingForm Component
 * Handles the ticket booking form, payment simulation, and confirmation screen with QR Code
 */
function BookingForm({ ticketPrice, availableTickets, onBook, eventName, currentUser }) {
  const initialFormState = {
    name: currentUser ? currentUser.name : '',
    email: currentUser ? currentUser.email : '',
    department: currentUser ? currentUser.department : '',
    tickets: ''
  };

  const initialPaymentState = {
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  };

  const [step, setStep] = useState(1); // 1: Details, 2: Payment, 3: Confirmation
  const [formData, setFormData] = useState(initialFormState);
  const [paymentData, setPaymentData] = useState(initialPaymentState);
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const validateForm = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.department.trim()) tempErrors.department = "Department is required";
    
    const numTickets = parseInt(formData.tickets, 10);
    if (!formData.tickets) {
      tempErrors.tickets = "Number of tickets is required";
    } else if (isNaN(numTickets) || numTickets <= 0) {
      tempErrors.tickets = "Tickets must be a positive number";
    } else if (numTickets > availableTickets) {
      tempErrors.tickets = `Only ${availableTickets} ticket(s) are available`;
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const validatePayment = () => {
    let tempErrors = {};
    if (!paymentData.cardNumber.trim() || paymentData.cardNumber.length < 16) {
      tempErrors.cardNumber = "Valid 16-digit card number is required";
    }
    if (!paymentData.expiry.trim()) tempErrors.expiry = "Expiry date is required";
    if (!paymentData.cvv.trim() || paymentData.cvv.length < 3) tempErrors.cvv = "Valid CVV is required";
    if (!paymentData.nameOnCard.trim()) tempErrors.nameOnCard = "Name on card is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentData({ ...paymentData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: null });
  };

  const generateTransactionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'TRX-';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setStep(2);
      setErrors({});
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      setIsProcessing(true);
      
      // Simulate payment processing
      setTimeout(() => {
        const numTickets = parseInt(formData.tickets, 10);
        const totalAmount = numTickets * ticketPrice;
        const trxId = generateTransactionId();
        
        onBook(numTickets);
        
        setIsProcessing(false);
        setConfirmation({
          name: formData.name,
          eventName: eventName,
          ticketsBooked: numTickets,
          totalAmount: totalAmount,
          email: formData.email,
          transactionId: trxId
        });
        setStep(3);
      }, 2000);
    }
  };

  const handleReset = () => {
    setStep(1);
    setFormData(initialFormState);
    setPaymentData(initialPaymentState);
    setErrors({});
    setIsProcessing(false);
    setConfirmation(null);
  };

  if (step === 3 && confirmation) {
    return (
      <div className="card confirmation-card" style={{ flex: '1' }}>
        <div className="success-icon">🎉</div>
        <h2>Booking Successful!</h2>
        <p>Thank you, {confirmation.name}. Your payment was successful and tickets are booked.</p>
        
        <div className="verification-code-box">
          <div className="qr-code-placeholder">
            <div className="qr-inner">
              <div className="qr-corner top-left"></div>
              <div className="qr-corner top-right"></div>
              <div className="qr-corner bottom-left"></div>
              <div className="qr-center"></div>
            </div>
          </div>
          <p className="scan-instruction">Show this Verification Code at the venue</p>
          <div className="trx-code">{confirmation.transactionId}</div>
        </div>
        
        <div className="confirmation-details">
          <p>
            <strong>Event:</strong> 
            <span>{confirmation.eventName}</span>
          </p>
          <p>
            <strong>Tickets Booked:</strong> 
            <span>{confirmation.ticketsBooked}</span>
          </p>
          <p>
            <strong>Total Amount Paid:</strong> 
            <span>₹{confirmation.totalAmount}</span>
          </p>
        </div>
        
        <div style={{ padding: '15px', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '8px', color: 'var(--text-color)', marginBottom: '20px', fontSize: '0.9rem', textAlign: 'left' }}>
          📧 A confirmation email with your ticket details has been sent to <strong>{confirmation.email}</strong>.
        </div>
        
        <button className="btn btn-primary" onClick={handleReset} style={{marginTop: '10px', width: '100%'}}>
          Book Another Ticket
        </button>
      </div>
    );
  }

  if (step === 2) {
    const totalAmount = parseInt(formData.tickets, 10) * ticketPrice;
    
    return (
      <div className="card booking-form-card" style={{ flex: '1' }}>
        <button className="back-btn" style={{ marginBottom: '15px' }} onClick={() => setStep(1)}>← Back to Details</button>
        <h2>💳 Payment Details</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>Secure payment gateway simulation.</p>
        
        <div className="payment-summary">
          <span>Amount to Pay:</span>
          <span className="payment-amount">₹{totalAmount}</span>
        </div>

        <form onSubmit={handlePaymentSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="nameOnCard">Name on Card *</label>
            <input 
              type="text" 
              id="nameOnCard"
              name="nameOnCard" 
              value={paymentData.nameOnCard} 
              onChange={handlePaymentChange} 
              placeholder="AKSHAY REDDY"
              className={errors.nameOnCard ? "error-input" : ""}
            />
            {errors.nameOnCard && <span className="error-text">{errors.nameOnCard}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="cardNumber">Card Number *</label>
            <input 
              type="text" 
              id="cardNumber"
              name="cardNumber" 
              value={paymentData.cardNumber} 
              onChange={handlePaymentChange} 
              placeholder="XXXX XXXX XXXX XXXX"
              maxLength="16"
              className={errors.cardNumber ? "error-input" : ""}
            />
            {errors.cardNumber && <span className="error-text">{errors.cardNumber}</span>}
          </div>

          <div style={{ display: 'flex', gap: '15px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label htmlFor="expiry">Expiry (MM/YY) *</label>
              <input 
                type="text" 
                id="expiry"
                name="expiry" 
                value={paymentData.expiry} 
                onChange={handlePaymentChange} 
                placeholder="12/26"
                maxLength="5"
                className={errors.expiry ? "error-input" : ""}
              />
              {errors.expiry && <span className="error-text">{errors.expiry}</span>}
            </div>
            
            <div className="form-group" style={{ flex: 1 }}>
              <label htmlFor="cvv">CVV *</label>
              <input 
                type="password" 
                id="cvv"
                name="cvv" 
                value={paymentData.cvv} 
                onChange={handlePaymentChange} 
                placeholder="XXX"
                maxLength="3"
                className={errors.cvv ? "error-input" : ""}
              />
              {errors.cvv && <span className="error-text">{errors.cvv}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={isProcessing}
              style={{ width: '100%', marginTop: '10px' }}
            >
              {isProcessing ? "Processing Payment..." : `Pay ₹${totalAmount}`}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Step 1: Details
  return (
    <div className="card booking-form-card" style={{ flex: '1' }}>
      <h2>📝 Book Your Tickets</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.9rem' }}>Please fill out the form below carefully to secure your spot.</p>
      
      <form onSubmit={handleProceedToPayment} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input 
            type="text" 
            id="name"
            name="name" 
            value={formData.name} 
            onChange={handleFormChange} 
            placeholder="AKSHAY REDDY"
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email ID *</label>
          <input 
            type="email" 
            id="email"
            name="email" 
            value={formData.email} 
            onChange={handleFormChange} 
            placeholder="reddygari11@gmail.com"
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="department">Department *</label>
          <input 
            type="text" 
            id="department"
            name="department" 
            value={formData.department} 
            onChange={handleFormChange} 
            placeholder="Information Technology"
            className={errors.department ? "error-input" : ""}
          />
          {errors.department && <span className="error-text">{errors.department}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="tickets">Number of Tickets *</label>
          <input 
            type="number" 
            id="tickets"
            name="tickets" 
            value={formData.tickets} 
            onChange={handleFormChange} 
            placeholder="1"
            min="1"
            className={errors.tickets ? "error-input" : ""}
          />
          {errors.tickets && <span className="error-text">{errors.tickets}</span>}
        </div>

        {formData.tickets && !errors.tickets && (
          <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', border: '1px dashed var(--primary-color)', padding: '15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <span style={{ color: 'var(--text-muted)' }}>Total Order Value:</span>
            <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>₹{parseInt(formData.tickets, 10) * ticketPrice}</span>
          </div>
        )}
        
        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={availableTickets === 0}
          >
            {availableTickets === 0 ? "Sold Out" : "Proceed to Payment"}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={handleReset}
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingForm;
