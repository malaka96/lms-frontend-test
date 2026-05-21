import React from 'react';
import { Link } from 'react-router-dom';
import { FiBook, FiClipboard, FiUsers } from 'react-icons/fi';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          <Link
            to="/admin/courses"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiBook className="text-4xl text-blue-600" />
            <div>
              <h3 className="font-bold text-lg">Manage Courses</h3>
              <p className="text-gray-600 text-sm">Add, edit, or remove courses</p>
            </div>
          </Link>

          <Link
            to="/admin/registrations"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiClipboard className="text-4xl text-orange-600" />
            <div>
              <h3 className="font-bold text-lg">Registrations</h3>
              <p className="text-gray-600 text-sm">Approve or reject applications</p>
            </div>
          </Link>

          <Link
            to="/admin/students"
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition flex items-center gap-4"
          >
            <FiUsers className="text-4xl text-green-600" />
            <div>
              <h3 className="font-bold text-lg">Students</h3>
              <p className="text-gray-600 text-sm">View student details</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
