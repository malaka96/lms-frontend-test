import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiBook, FiClipboard, FiCheckCircle, FiUser } from 'react-icons/fi';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome, {user?.name}!</h1>

        <div className="grid grid-cols-4 gap-6 mb-8">
          <Link
            to="/courses"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiBook className="text-4xl text-blue-600" />
            <div>
              <h3 className="font-bold text-lg">Browse Courses</h3>
              <p className="text-gray-600 text-sm">Search and view available courses</p>
            </div>
          </Link>

          <Link
            to="/my-registrations"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiClipboard className="text-4xl text-orange-600" />
            <div>
              <h3 className="font-bold text-lg">My Registrations</h3>
              <p className="text-gray-600 text-sm">Check application status</p>
            </div>
          </Link>

          <Link
            to="/enrolled"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiCheckCircle className="text-4xl text-green-600" />
            <div>
              <h3 className="font-bold text-lg">Enrolled Courses</h3>
              <p className="text-gray-600 text-sm">View approved courses</p>
            </div>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiUser className="text-4xl text-purple-600" />
            <div>
              <h3 className="font-bold text-lg">My Profile</h3>
              <p className="text-gray-600 text-sm">Update your information</p>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Start</h2>
          <p className="text-gray-700 mb-4">
            Welcome to the Learning Management System! Here you can:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Browse and search through available courses</li>
            <li>Apply for courses that interest you</li>
            <li>Track the status of your applications (Pending, Approved, or Rejected)</li>
            <li>View your enrolled courses</li>
            <li>Update your profile information</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
