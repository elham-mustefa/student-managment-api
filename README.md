# Student Management REST API
A RESTful API built with Node.js and Express.js implementing full CRUD operations for managing students, including JSON responses, proper HTTP status codes, and error handling.

## Features
- Create a new student (`POST /api/students`)
- Read all students (`GET /api/students`)
- Read a single student by ID (`GET /api/students/:id`)
- Update a student by ID (`PUT /api/students/:id`)
- Delete a student by ID (`DELETE /api/students/:id`)
- Proper HTTP status codes (`200`, `201`, `400`, `404`) and error handling

## Project Structure
student-management-api/
├── server.js
├── package.json
├── .gitignore
└── README.md

## Setup & Installation
1. Clone the repository:
   git clone https://github.com/elham-mustefa/student-management-api.git
   cd student-management-api
2. Install dependencies:
   npm install
3. Start the server:
   npm start

The server runs on http://localhost:3000.

## API Endpoints
- GET `/` — Health check (returns `200 OK`)
- GET `/api/students` — Get all students (returns `200 OK`)
- GET `/api/students/:id` — Get a single student by ID (`404` if not found)
- POST `/api/students` — Create a new student (body: `name`, `department`, `year`; returns `201 Created` or `400 Bad Request`)
- PUT `/api/students/:id` — Update a student by ID (`200 OK` or `404`)
- DELETE `/api/students/:id` — Delete a student by ID (`200 OK` or `404`)

## Author
- Elham Mustefa Abdellah
