import React, { useState, useEffect } from 'react';
import { registrationService } from '../services/api';
import type { Course } from '../types';

export const EnrolledCourses: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnrolledCourses();
  }, []);

  const fetchEnrolledCourses = async () => {
    setLoading(true);
    try {
      const data = await registrationService.getEnrolledCourses();
      setCourses(data);
    } catch (error) {
      console.error('Failed to fetch enrolled courses:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Enrolled Courses</h1>

        {loading ? (
          <div className="text-center py-8">Loading enrolled courses...</div>
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-600">
            You are not enrolled in any courses yet.
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="card">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{course.name}</h3>
                <p className="text-gray-600 text-sm mb-2">{course.category}</p>
                <p className="text-gray-700 mb-4">{course.description}</p>
                <div className="text-sm text-gray-600">
                  <p>Capacity: {course.capacity} seats</p>
                  <p>Enrolled: {course.enrolledCount} students</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
