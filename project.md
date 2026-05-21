# Student Course Registration System - Project Scenario

## Project Overview

A private education institute wants to digitize its course registration process. Students currently register manually, causing delays, duplication, and poor tracking. The goal is to build a simple web-based system using **Spring Boot** for backend and **React** for frontend.

## System Users

1. **Student**
2. **Admin**

## Student Features

- Create account and login
- View and search courses
- Apply for courses
- View registration status (Pending, Approved, Rejected)
- View enrolled courses
- Profile management (update name, email, password, contact details)

## Admin Features

- Manage courses (add, update, remove)
- View student registrations
- Approve or reject registrations
- Monitor course capacity and registrations
- View student details

## Main Business Scenario

A student logs into the system, searches for available courses, and selects a course. The student submits a registration request. The request is stored as **Pending**. The admin reviews and either approves or rejects the request. The student can later log in and track the status of their application.

## Important Scenarios

1. **Course Search**: Students can search courses by name or category.
2. **Duplicate Prevention**: A student cannot apply for the same course twice.
3. **Course Capacity**: If a course is full, registration is restricted.
4. **Profile Update**: Students can update their personal information anytime.
5. **Status Tracking**: Students can view real-time registration status.
6. **Admin Control**: Only admin can approve or reject registrations.

## Business Rules

- Only logged-in users can apply for courses
- Only admin can approve/reject registrations
- Approved registrations cannot be modified
- Course capacity must be respected
- Search must return relevant course results

---

**Project Tech Stack (as mentioned):**
- **Backend**: Spring Boot
- **Frontend**: React