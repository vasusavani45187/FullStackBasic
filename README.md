# FullStackBasic - Full Stack React Application

FullStackBasic is a foundational full-stack application built to demonstrate the integration between a React frontend and a Node/Express backend. It showcases how to handle API routing, state management, and resolving Cross-Origin Resource Sharing (CORS) using proxying.

## ✨ Features

- **Express Backend API:** A simple Node.js server serving an array of data (jokes) via RESTful endpoints.
- **React Frontend:** A responsive UI that consumes and renders backend data automatically using React Hooks (`useState` and `useEffect`).
- **Axios HTTP Client:** Clean and efficient HTTP requests without the boilerplate of standard `fetch`.
- **CORS Resolution:** Uses Vite's built-in proxy settings to securely communicate with the backend during development without CORS errors.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React.js, Vite
- **Styling:** CSS
- **HTTP Client:** Axios

### Backend
- **Environment:** Node.js
- **Framework:** Express.js

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your machine.

### Installation & Running Locally

Because this project is full stack, you need to run both the frontend and the backend simultaneously.

#### 1. Start the Backend Server
```bash
cd backend
npm install
npm run start
```
*The backend server will start on `http://localhost:3000`.*

#### 2. Start the Frontend React App
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
*Vite will launch your application on a local development port.*

## 📂 Project Structure Overview

- `/frontend`: Contains the Vite + React source code. Uses a proxy defined in `vite.config.js` to route `/api/*` requests cleanly to the Express server.
- `/backend`: Contains `server.js` and handles API requests at the `/api/jokes` endpoint.

## 📝 License
This project is open-source and available under the MIT License.
