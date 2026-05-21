import React, { useState, useEffect } from 'react';
import { registrationService } from '../services/api';
import type { Registration } from '../types';
import { toast } from 'react-toastify';
import { FiCheck, FiX } from 'react-icons/fi';

export const ManageRegistrations: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const data = await registrationService.getAllRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Failed to fetch registrations:', error);
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await registrationService.approveRegistration(id);
      toast.success('Registration approved!');
      fetchRegistrations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to approve registration');
    }
  };

  const handleReject = async (id: number) => {
    try {
      await registrationService.rejectRegistration(id);
      toast.success('Registration rejected!');
      fetchRegistrations();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to reject registration');
    }
  };

  const filteredRegistrations =
    filter === 'ALL'
      ? registrations
      : registrations.filter((reg) => reg.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'APPROVED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Manage Registrations</h1>

        <div className="flex gap-2 mb-8">
          {(['ALL', 'PENDING', 'APPROVED', 'REJECTED'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-8">Loading registrations...</div>
        ) : filteredRegistrations.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-600">
            No registrations found with the selected filter.
          </div>
        ) : (
          <div className="overflow-x-auto bg-white rounded-lg shadow-lg">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">Course</th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">Student ID</th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">Applied Date</th>
                  <th className="px-6 py-3 text-left text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((registration) => (
                  <tr key={registration.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-800">{registration.courseName}</td>
                    <td className="px-6 py-4 text-gray-600">{registration.studentId}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(registration.status)}`}>
                        {registration.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(registration.appliedDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleApprove(registration.id)}
                        disabled={registration.status !== 'PENDING'}
                        className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <FiCheck /> Approve
                      </button>
                      <button
                        onClick={() => handleReject(registration.id)}
                        disabled={registration.status !== 'PENDING'}
                        className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        <FiX /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
