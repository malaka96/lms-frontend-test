import axios from 'axios';
import type { AuthResponse, Course, Registration, User } from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  register: async (data: {
    name: string;
    email: string;
    password: string;
    contactNumber: string;
    address: string;
  }): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
};

// Course Services
export const courseService = {
  getAllCourses: async (): Promise<Course[]> => {
    const response = await api.get('/courses');
    return response.data;
  },

  getCourseById: async (id: number): Promise<Course> => {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  },

  searchCourses: async (keyword: string): Promise<Course[]> => {
    const response = await api.get('/courses/search', { params: { keyword } });
    return response.data;
  },

  createCourse: async (data: {
    name: string;
    category: string;
    description: string;
    capacity: number;
  }): Promise<Course> => {
    const response = await api.post('/courses', data);
    return response.data;
  },

  updateCourse: async (id: number, data: Partial<Course>): Promise<Course> => {
    const response = await api.put(`/courses/${id}`, data);
    return response.data;
  },

  deleteCourse: async (id: number): Promise<void> => {
    await api.delete(`/courses/${id}`);
  },
};

// Registration Services
export const registrationService = {
  getMyRegistrations: async (): Promise<Registration[]> => {
    const response = await api.get('/registrations/my-registrations');
    return response.data;
  },

  getEnrolledCourses: async (): Promise<Course[]> => {
    const response = await api.get('/registrations/enrolled-courses');
    return response.data;
  },

  applyForCourse: async (courseId: number): Promise<Registration> => {
    const response = await api.post('/registrations/apply', { courseId });
    return response.data;
  },

  getAllRegistrations: async (): Promise<Registration[]> => {
    const response = await api.get('/registrations');
    return response.data;
  },

  approveRegistration: async (id: number): Promise<Registration> => {
    const response = await api.put(`/registrations/${id}/approve`);
    return response.data;
  },

  rejectRegistration: async (id: number): Promise<Registration> => {
    const response = await api.put(`/registrations/${id}/reject`);
    return response.data;
  },
};

// Student Services
export const studentService = {
  getProfile: async (): Promise<User> => {
    const response = await api.get('/students/profile');
    return response.data;
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    const response = await api.put('/students/profile', data);
    return response.data;
  },

  getAllStudents: async (): Promise<User[]> => {
    const response = await api.get('/admin/students');
    return response.data;
  },
};

export default api;
