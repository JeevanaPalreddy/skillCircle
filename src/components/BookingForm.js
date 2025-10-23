import React, { useState } from 'react';
import './BookingForm.css';

const BookingForm = ({ service, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    preferredDate: '',
    preferredTime: '',
    message: '',
    specialRequirements: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="booking-form">
      <h3 className="booking-form-title">
        Book This Service
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="booking-form-group">
          <label htmlFor="preferredDate" className="booking-form-label">
            Preferred Date
          </label>
          <div className="booking-form-input-group">
            <svg className="booking-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <input
              type="date"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="booking-form-input booking-form-input-with-icon"
            />
          </div>
        </div>

        <div className="booking-form-group">
          <label htmlFor="preferredTime" className="booking-form-label">
            Preferred Time
          </label>
          <div className="booking-form-input-group">
            <svg className="booking-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              required
              className="booking-form-select booking-form-input-with-icon"
            >
              <option value="">Select a time</option>
              <option value="09:00">9:00 AM</option>
              <option value="10:00">10:00 AM</option>
              <option value="11:00">11:00 AM</option>
              <option value="12:00">12:00 PM</option>
              <option value="13:00">1:00 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="15:00">3:00 PM</option>
              <option value="16:00">4:00 PM</option>
              <option value="17:00">5:00 PM</option>
              <option value="18:00">6:00 PM</option>
            </select>
          </div>
        </div>

        <div className="booking-form-group">
          <label htmlFor="message" className="booking-form-label">
            Message to Provider
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            placeholder="Tell the provider about your specific needs..."
            className="booking-form-textarea"
          />
        </div>

        <div className="booking-form-group">
          <label htmlFor="specialRequirements" className="booking-form-label">
            Special Requirements (Optional)
          </label>
          <textarea
            id="specialRequirements"
            name="specialRequirements"
            value={formData.specialRequirements}
            onChange={handleChange}
            rows={2}
            placeholder="Any special requirements or notes..."
            className="booking-form-textarea"
          />
        </div>

        <div className="booking-form-price-summary">
          <div className="booking-form-price-row">
            <span className="booking-form-price-label">Total Price:</span>
            <span className="booking-form-price-value">
              ${service.price}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="booking-form-submit"
        >
          {isLoading ? 'Creating Booking...' : 'Book Service'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
