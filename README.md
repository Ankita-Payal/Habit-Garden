# 🌱 Habit Garden

Habit Garden is a full-stack habit tracking web application built with the MERN stack. It helps users create and manage daily habits while demonstrating modern web development practices such as REST APIs, database integration, and responsive frontend design.

## 📌 Project Overview

Habit Garden is designed to encourage healthy routines by allowing users to store and manage habits in a simple and intuitive interface. The project combines a React frontend, an Express.js backend, and a MongoDB database to create a complete full-stack application.

## 🎯 Objectives

- Build a full-stack web application
- Learn REST API development
- Connect a React frontend with an Express backend
- Store and retrieve habit data from MongoDB
- Practice CRUD operations
- Demonstrate client-server architecture in a real project

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript (ES6)

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Tools
- Postman
- Git & GitHub
- npm

## 📁 Project Structure

```text
HABIT_GARDEN/
├── backend/
│   ├── models/
│   │   └── Habit.js
│   ├── routes/
│   │   └── habitRoutes.js
│   ├── package.json
│   └── server.js
├── habit-garden/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## ✨ Current Features

- Create a new habit
- View all stored habits
- Store habit data in MongoDB
- Communicate through REST API endpoints
- Separate frontend and backend architecture
- Simple and responsive user interface

## 🔮 Future Enhancements

- User signup and login
- JWT authentication
- Edit and delete habits
- Mark habits as completed
- Daily streak tracking
- Calendar and progress analytics
- Dark mode
- Search and filter habits

## 🧩 Backend API

### Get all habits
```http
GET /api/habits
```

### Create a habit
```http
POST /api/habits
```

Request body:
```json
{
  "title": "Drink Water"
}
```

## 🗄️ Database Model

The application uses a simple habit schema with the following fields:

- title: String
- completed: Boolean (default: false)

## 🚀 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
```

### 2. Setup the backend
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

Start the backend server:
```bash
node server.js
```

### 3. Setup the frontend
```bash
cd ../habit-garden
npm install
npm run dev
```

The frontend will run on the Vite development server, and the backend will run on port 5000.

## 🧪 Testing the API

You can test the backend using Postman or any REST client.

### Example requests

Get all habits:
```http
http://localhost:5000/api/habits
```

Create a habit:
```http
http://localhost:5000/api/habits
```

Body:
```json
{
  "title": "Exercise"
}
```

## 📈 Learning Outcomes

This project demonstrates knowledge of:

- MERN stack development
- React and Vite basics
- Node.js and Express.js
- MongoDB and Mongoose
- RESTful API design
- CRUD operations
- Environment variables
- Full-stack project structure

## 👩‍💻 Developer

Ankita Roy

B.Tech in Computer Science & Engineering  
Haldia Institute of Technology

---

## ⭐ Project Summary

Habit Garden is a practical full-stack MERN application that showcases habit management, database integration, and API communication. It is a strong portfolio project for demonstrating skills in frontend development, backend development, and database handling.
