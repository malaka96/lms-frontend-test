import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Home: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #3b82f6, #1d4ed8)',
      color: 'white',
    }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', paddingTop: '5rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '1rem' }}>Learning Management System</h1>
          <p style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Register for courses and track your learning progress</p>

          {isAuthenticated ? (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              {user?.role === 'STUDENT' && (
                <Link
                  to="/student"
                  style={{
                    display: 'inline-block',
                    backgroundColor: 'white',
                    color: '#2563eb',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    fontWeight: 'bold',
                    transition: 'background-color 0.3s'
                  }}
                >
                  Go to Dashboard
                </Link>
              )}
              {user?.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  style={{
                    display: 'inline-block',
                    backgroundColor: 'white',
                    color: '#2563eb',
                    padding: '0.75rem 2rem',
                    borderRadius: '0.5rem',
                    fontWeight: 'bold',
                    transition: 'background-color 0.3s'
                  }}
                >
                  Go to Admin Panel
                </Link>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link
                to="/login"
                style={{
                  display: 'inline-block',
                  backgroundColor: 'white',
                  color: '#2563eb',
                  padding: '0.75rem 2rem',
                  borderRadius: '0.5rem',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s'
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                style={{
                  display: 'inline-block',
                  border: '2px solid white',
                  padding: '0.75rem 2rem',
                  borderRadius: '0.5rem',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s'
                }}
              >
                Register
              </Link>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '5rem' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            padding: '2rem',
            borderRadius: '0.5rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>📚 Browse Courses</h3>
            <p>Explore a wide range of courses offered by our institution</p>
          </div>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            padding: '2rem',
            borderRadius: '0.5rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>✅ Easy Registration</h3>
            <p>Register for courses with just a few clicks</p>
          </div>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            padding: '2rem',
            borderRadius: '0.5rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>📊 Track Progress</h3>
            <p>Monitor your application status and enrolled courses</p>
          </div>
        </div>
      </div>
    </div>
  );
};
