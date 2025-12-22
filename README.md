# Smart Truck Optimization System 

A full-stack TypeScript-based web application designed to manage and optimize smart truck operations. The project follows a clean client–server architecture with a modern frontend and a scalable backend.

---

##  Project Description

The Smart Truck Optimization System provides a structured platform for managing truck-related operations using a robust backend API and an interactive frontend interface. The system is built with scalability and maintainability in mind, making it suitable for real-world logistics and optimization use cases.

---

## 🛠️ Tech Stack

### Frontend
* TypeScript
* React
* Vite
* CSS
* ESLint

### Backend
* TypeScript
* Node.js
* Express
* MongoDB
* JWT Authentication

---

## 📂 Project Structure

```text
smart-truck-optimization-system/
├── frontend/
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── App.css
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.app.json
│   ├── tsconfig.node.json
│   ├── vite.config.ts
│   └── eslint.config.js
│
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

##  Installation & Setup

###  Clone the Repository

```bash
git clone https://github.com/kartikeykashyap2006/smart-truck-optimization-system.git
cd smart-truck-optimization-system
```
## Environment Variables (Backend)

* Create a .env file inside the backend/ directory.
```
PORT=5050
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
MONGO_URI=your_mongodb_connection_string
```
* Do not commit .env files to GitHub.

## Running the Backend
```
cd backend
npm install
npm run dev
```
### Backend runs on:
```
http://localhost:5050
```
## Running the Frontend
```
cd frontend
npm install
npm run dev
```
## Features

* Full-stack TypeScript application
* Modular frontend and backend architecture
* JWT-based authentication
* MongoDB database integration
* Scalable and maintainable codebase
* Easy local development setup

## Security Notes

* Sensitive data is handled using environment variables
* .env files are excluded using .gitignore
* JWT is used for authentication and authorization
* Database credentials are never committed

## Acknowledgements

* Node.js
* Express
* React
* Vite
* MongoDB
* TypeScript


