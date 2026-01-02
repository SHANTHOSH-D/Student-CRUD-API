# Student CRUD API (Day 3 KT)

This small Express app demonstrates CRUD operations (Create, Read, Update, Delete) on an in-memory students array.

## Structure

student-crud-api
│
├── controllers
│   └── studentController.js
├── routes
│   └── studentRoutes.js
├── data
│   └── students.js
├── server.js
├── package.json

## Available routes

- GET  /api/students        — list all students
- GET  /api/students/:id    — get a student by id
- POST /api/students        — add a new student (JSON body: { name, age, course })
- PUT  /api/students/:id    — update a student (JSON body: fields to update)
- DELETE /api/students/:id  — delete a student

## Run

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev` (uses nodemon)

## Notes
- Data is stored in-memory in `data/students.js` and will reset when server restarts.
- Use Postman or curl to test the endpoints.
