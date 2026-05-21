import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiHome } from 'react-icons/fi';

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <FiHome />
          <span>LMS</span>
        </Link>

        <div className="navbar-menu">
          {isAuthenticated ? (
            <>
              <span style={{ fontSize: '0.875rem' }}>Welcome, {user?.name}</span>
              {user?.role === 'STUDENT' && (
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Link to="/student">Dashboard</Link>
                  <Link to="/courses">Courses</Link>
                  <Link to="/my-registrations">My Registrations</Link>
                  <Link to="/enrolled">Enrolled</Link>
                  <Link to="/profile">Profile</Link>
                </div>
              )}
              {user?.role === 'ADMIN' && (
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <Link to="/admin">Dashboard</Link>
                  <Link to="/admin/courses">Manage Courses</Link>
                  <Link to="/admin/registrations">Registrations</Link>
                </div>
              )}
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  padding: '0.5rem 0.75rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#dc2626')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#ef4444')}
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link
                to="/login"
                style={{
                  backgroundColor: 'white',
                  color: '#2563eb',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  border: '2px solid white',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  transition: 'background-color 0.3s'
                }}
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
