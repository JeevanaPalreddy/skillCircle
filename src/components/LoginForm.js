import React, { useState } from 'react';
import './LoginForm.css';

const LoginForm = ({ onSubmit, isLoading, error }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="login-form">
      <div className="login-form-header">
        <h2 className="login-form-title">Welcome Back</h2>
        <p className="login-form-subtitle">Sign in to your account</p>
      </div>

      {error && (
        <div className="login-form-error">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="login-form-group">
          <label htmlFor="email" className="login-form-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="login-form-input"
            placeholder="Enter your email"
          />
        </div>

        <div className="login-form-group">
          <label htmlFor="password" className="login-form-label">
            Password
          </label>
          <div className="login-form-input-group">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="login-form-input login-form-input-with-icon"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="login-form-icon-button"
            >
              {showPassword ? (
                <svg className="login-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                </svg>
              ) : (
                <svg className="login-form-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="login-form-options">
          <div className="login-form-checkbox-group">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="login-form-checkbox"
            />
            <label htmlFor="remember-me" className="login-form-checkbox-label">
              Remember me
            </label>
          </div>

          <a href="#" className="login-form-forgot-link">
            Forgot your password?
          </a>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="login-form-submit"
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      <div className="login-form-footer">
        <p className="login-form-footer-text">
          Don't have an account?{' '}
          <a href="/register" className="login-form-footer-link">
            Sign up here
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
