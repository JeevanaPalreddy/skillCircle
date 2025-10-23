import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  const getDashboardLink = () => {
    if (user?.role === 'provider') {
      return '/provider-dashboard';
    } else if (user?.role === 'customer') {
      return '/customer-dashboard';
    }
    return '/';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="navbar-logo">
            ServiceMarket
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-nav">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to={getDashboardLink()} className="navbar-link">
                Dashboard
              </Link>
              
              {/* Profile Dropdown */}
              <div className="navbar-profile">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="navbar-profile-button"
                >
                  <svg className="navbar-profile-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  {user?.name}
                </button>
                
                {isProfileOpen && (
                  <div className="navbar-dropdown">
                    <Link
                      to="/profile"
                      className="navbar-dropdown-item"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="navbar-dropdown-item"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Sign In
              </Link>
              <Link to="/register" className="navbar-link-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="navbar-mobile-button">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="navbar-mobile-button"
          >
            {isMenuOpen ? (
              <svg className="navbar-mobile-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="navbar-mobile-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="navbar-mobile-menu open">
          <Link
            to="/"
            className="navbar-mobile-item"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link
                to={getDashboardLink()}
                className="navbar-mobile-item"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/profile"
                className="navbar-mobile-item"
                onClick={() => setIsMenuOpen(false)}
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="navbar-mobile-item"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="navbar-mobile-item"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="navbar-mobile-item"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
