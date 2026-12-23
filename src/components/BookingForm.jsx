
import { useState } from 'react';
import API_BASE_URL from '../config/api';

function BookingForm() {
  const [formData, setFormData] = useState({
    guestName: '',
    phone: '',
    email: '',
    room: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  
const handleSubmit = async (event) => {
  event.preventDefault();

  if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
    setError('Check-out date must be after check-in date.');
    return;
  }

  setError('');
  setSubmitting(true);

  try {
    const response = await fetch(`${API_BASE_URL}/api/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...formData,
        guests: Number(formData.guests)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to submit your enquiry.');
    }

    setSubmitted(true);

  } catch (error) {
    setError(error.message || 'Unable to connect to the server.');
  } finally {
    setSubmitting(false);
  }
};


  if (submitted) {
    return (
      <div className="success-message">
        <h3>Thank you for your enquiry!</h3>
        <p>Our team will contact you to discuss your stay.</p>
        <button onClick={() => {
          setSubmitted(false);
          setFormData({
            guestName: '',
            phone: '',
            email: '',
            room: '',
            checkIn: '',
            checkOut: '',
            guests: '1',
            message: ''
          });
        }}>
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      {error && <p className="error-message">{error}</p>}
      <div className="form-group">
        <label>Guest Name</label>
        <input
          type="text"
          name="guestName"
          value={formData.guestName}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Email (Optional)</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Select Suite</label>
        <select
          name="room"
          value={formData.room}
          onChange={handleChange}
          required
        >
          <option value="">Choose a suite</option>
          <option value="Suite 1">Suite 1</option>
          <option value="Suite 2">Suite 2</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Check-in Date</label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>Check-out Date</label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            min={formData.checkIn || new Date().toISOString().split('T')[0]}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>Number of Guests</label>
        <select
          name="guests"
          value={formData.guests}
          onChange={handleChange}
        >
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
        </select>
      </div>

      <div className="form-group">
        <label>Additional Message (Optional)</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Any additional requirements?"
          rows="4"
        />
      </div>

      <button
  type="submit"
  className="submit-button"
  disabled={submitting}
>
  {submitting ? 'Sending...' : 'Send Enquiry'}
</button>
    </form>
  );
}

export default BookingForm;
