Base URL
http://localhost:8080/api

Copy
Authentication
All endpoints except Auth ones require a JWT token in the header:

Authorization: Bearer <token>

Copy
The token is received from login/register response.

1. Auth Endpoints — No token required
POST /api/auth/register
Registers a new student account.

Request body:

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "contactNumber": "0771234567",
  "address": "123 Main St"
}

Copy
json
Response:

{
  "token": "eyJhbGci...",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "STUDENT"
}

Copy
json
POST /api/auth/login
Logs in an existing user (student or admin).

Request body:

{
  "email": "john@example.com",
  "password": "secret123"
}

Copy
json
Response: same as register response above. Save the token and role in localStorage.

2. Course Endpoints
GET /api/courses — No token required
Returns all available courses.

No request body. No params.

Response:

[
  {
    "id": 1,
    "name": "Java Basics",
    "category": "Programming",
    "description": "Intro to Java",
    "capacity": 30,
    "enrolledCount": 12,
    "full": false
  }
]

Copy
json
GET /api/courses/{id} — No token required
Returns a single course by ID.

URL example: /api/courses/1

GET /api/courses/search?keyword=java — No token required
Search courses by name or category.

Query param: keyword (string)

URL example: /api/courses/search?keyword=java

POST /api/courses — Admin only
Creates a new course.

Request body:

{
  "name": "Java Basics",
  "category": "Programming",
  "description": "Intro to Java",
  "capacity": 30
}

Copy
json
PUT /api/courses/{id} — Admin only
Updates an existing course.

URL example: /api/courses/1

Request body: same as create above.

DELETE /api/courses/{id} — Admin only
Deletes a course.

URL example: /api/courses/1

No request body. Returns 204 No Content.

3. Registration Endpoints
POST /api/registrations/apply — Student only
Student applies for a course. Will fail if already registered or course is full.

Request body:

{
  "courseId": 1
}

Copy
json
Response:

{
  "id": 5,
  "courseId": 1,
  "courseName": "Java Basics",
  "courseCategory": "Programming",
  "status": "PENDING",
  "registeredAt": "2024-01-15T10:30:00"
}

Copy
json
GET /api/registrations/my — Student only
Returns all registrations for the currently logged-in student.

No request body. No params.

Response: array of registration objects (same shape as above).

DELETE /api/registrations/{id}/cancel — Student only
Student cancels their own PENDING registration. Cannot cancel APPROVED or REJECTED ones.

URL example: /api/registrations/5/cancel

No request body. Returns 204 No Content.

4. Student Endpoints — Student only
GET /api/student/profile
Returns the logged-in student's profile.

No request body.

Response:

{
  "userId": 1,
  "studentId": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "contactNumber": "0771234567",
  "address": "123 Main St"
}

Copy
json
PUT /api/student/profile
Updates the logged-in student's profile. Password field is optional — only send it if the student wants to change it.

Request body:

{
  "name": "John Updated",
  "email": "john@example.com",
  "contactNumber": "0779999999",
  "address": "456 New St",
  "password": "newpassword"
}

Copy
json
5. Admin Endpoints — Admin only
GET /api/admin/students
Returns all registered students.

No request body.

GET /api/admin/students/{id}
Returns a single student by their student ID.

URL example: /api/admin/students/1

GET /api/admin/registrations
Returns all registrations across all students and courses.

No request body.

GET /api/admin/registrations/course/{courseId}
Returns all registrations for a specific course. Useful for monitoring course capacity.

URL example: /api/admin/registrations/course/1

PUT /api/admin/registrations/{id}/status?status=APPROVED — Admin only
Approves or rejects a student's registration. Only works on PENDING registrations.

URL example: /api/admin/registrations/5/status?status=APPROVED

Valid values for status: APPROVED, REJECTED

Pass status as a query parameter, not in the body.

Response: updated registration object.

Error Response Format
All errors return this shape:

{
  "timestamp": "2024-01-15T10:30:00",
  "status": 404,
  "error": "Course not found"
}

Copy
json
Common status codes:

Code	Meaning
400	Bad request / invalid input
401	Not authenticated (no/invalid token)
403	Forbidden (wrong role)
404	Resource not found
409	Conflict (duplicate registration / email already exists)