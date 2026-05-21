import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseService, registrationService } from '../services/api';
import type { Course } from '../types';
import { toast } from 'react-toastify';

export const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCourse();
    }
  }, [id]);

  const fetchCourse = async () => {
    try {
      const data = await courseService.getCourseById(parseInt(id!));
      setCourse(data);
    } catch (error) {
      console.error('Failed to fetch course:', error);
      toast.error('Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!course) return;
    setApplying(true);
    try {
      await registrationService.applyForCourse(course.id);
      toast.success('Application submitted successfully!');
      navigate('/my-registrations');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to apply for course');
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!course) return <div className="min-h-screen flex items-center justify-center">Course not found</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{course.name}</h1>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <p className="text-gray-600 text-sm">Category</p>
              <p className="text-lg font-semibold">{course.category}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <p className={`text-lg font-semibold ${course.full ? 'text-red-600' : 'text-green-600'}`}>
                {course.full ? 'Full' : 'Available'}
              </p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Capacity</p>
              <p className="text-lg font-semibold">{course.capacity} seats</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Enrolled</p>
              <p className="text-lg font-semibold">{course.enrolledCount} students</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{course.description}</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleApply}
              disabled={applying || course.full}
              className="btn-primary disabled:bg-gray-400"
            >
              {applying ? 'Applying...' : 'Apply for Course'}
            </button>
            <button
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
