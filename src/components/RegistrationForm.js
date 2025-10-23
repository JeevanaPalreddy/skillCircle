import React, { useState } from 'react';
import './RegistrationForm.css';

const RegistrationForm = ({ onSubmit, isLoading, error }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    onSubmit(formData);
  };

  return (
    <div className="registration-form">
      <div className="registration-form-header">
        <h2 className="registration-form-title">Create Account</h2>
        <p className="registration-form-subtitle">Join our service marketplace</p>
      </div>

      {error && (
        <div className="registration-form-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="registration-form-group">
          <label htmlFor="name" className="registration-form-label">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="registration-form-input"
            placeholder="Enter your full name"
          />
        </div>

        <div className="registration-form-group">
          <label htmlFor="email" className="registration-form-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="registration-form-input"
            placeholder="Enter your email"
          />
        </div>

        <div className="registration-form-group">
          <label htmlFor="phone" className="registration-form-label">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="registration-form-input"
            placeholder="Enter your phone number"
          />
        </div>

        <div className="registration-form-group">
          <label htmlFor="role" className="registration-form-label">
            Account Type
          </label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className="registration-form-select"
          >
            <option value="customer">Customer - I want to book services</option>
            <option value="provider">Provider - I want to offer services</option>
          </select>
        </div>

        <div className="registration-form-group">
          <label htmlFor="password" className="registration-form-label">
            Password
          </label>
          <div className="registration-form-input-group">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              className="registration-form-input registration-form-input-with-icon"
              placeholder="Create a password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="registration-form-icon-button"
            >
              {showPassword ? (
                <svg className="registration-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="registration-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="registration-form-group">
          <label htmlFor="confirmPassword" className="registration-form-label">
            Confirm Password
          </label>
          <div className="registration-form-input-group">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength={6}
              className="registration-form-input registration-form-input-with-icon"
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="registration-form-icon-button"
            >
              {showConfirmPassword ? (
                <svg className="registration-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="registration-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="registration-form-checkbox-group">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            required
            className="registration-form-checkbox"
          />
          <label htmlFor="terms" className="registration-form-checkbox-label">
            I agree to the{' '}
            <a href="#">Terms of Service</a>{' '}
            and{' '}
            <a href="#">Privacy Policy</a>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="registration-form-submit"
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <div className="registration-form-footer">
        <p className="registration-form-footer-text">
          Already have an account?{' '}
          <a href="/login" className="registration-form-footer-link">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default RegistrationForm;
