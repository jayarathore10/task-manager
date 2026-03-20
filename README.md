Task Manager
Project Overview

Task Manager is a full-stack web application that allows users to manage their daily tasks easily. Users can create tasks, view them, mark them as completed, and delete them.

The project includes a React frontend connected to a REST API backend built with Node.js and Express, with data stored in MongoDB.

Live Deployment

Frontend
https://task-manager-eight-brown-46.vercel.app/

Backend API
https://task-manager-8eml.onrender.com

GitHub Repository
https://github.com/jayarathore10/task-manager

Tech Stack
Frontend

React.js

Tailwind CSS

Axios

Vite

Backend

Node.js

Express.js

Database

MongoDB

Mongoose

Deployment

Frontend → Vercel

Backend → Render

Features

Add new tasks

View all tasks

Delete tasks

Toggle task status (Pending ↔ Completed)

Display task creation date

Input validation (Title is required)

Task Schema
title: {
 type: String,
 required: true
}

description: {
 type: String
}

status: {
 type: String,
 enum: ["pending", "completed"],
 default: "pending"
}

created_at: {
 type: Date,
 default: Date.now
}
API Base URL
https://task-manager-8eml.onrender.com/api/tasks
API Endpoints
Create Task

POST /api/tasks

Example Request

{
 "title": "Complete assignment",
 "description": "Finish task manager project"
}
Get All Tasks

GET /api/tasks

Example Response

[
 {
  "_id": "task_id",
  "title": "Complete assignment",
  "description": "Finish project",
  "status": "pending",
  "created_at": "2026-03-20"
 }
]
Update Task Status

PUT /api/tasks/:id

Example

{
 "status": "completed"
}
Delete Task

DELETE /api/tasks/:id

Backend
cd backend
npm install

Frontend
cd frontend
npm install

Run the Project

Start Backend
cd backend
npm run dev

Start Frontend
cd frontend
npm run dev

Local URLs
Frontend
http://localhost:5173

Backend
http://localhost:5000/api/tasks

Validation
Basic validation implemented:

if (!title.trim()) {
 alert("Title is required");
}
Author

Jaya Rathore
Medicaps University

GitHub
https://github.com/jayarathore10


