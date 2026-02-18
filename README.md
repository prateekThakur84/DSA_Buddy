# DSA Buddy

**DSA Buddy** is a comprehensive platform designed to help users master Data Structures and Algorithms. It features a problem-solving environment similar to LeetCode, integrated with an AI tutor, video solutions, and a robust code execution engine.

## 🚀 Project Overview

This repository contains the full source code for the DSA Buddy platform, organized into two main components:

- **Frontend (`Org_frontend`)**: A modern, responsive React application built with Vite, Tailwind CSS, and Framer Motion. It provides an interactive user interface for solving problems, viewing solutions, and chatting with the AI.
- **Backend (`newBackend`)**: A scalable Node.js/Express backend that handles user authentication, problem management, code execution (via Judge0), and AI integration (Google Gemini).

## 📂 Repository Structure

```
dsaGit/
├── Org_frontend/       # React + Vite Frontend Application
├── newBackend/         # Node.js + Express Backend API
└── README.md           # This file
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: React (Vite)
- **Styling**: Tailwind CSS, DaisyUI
- **State Management**: Redux Toolkit
- **Animations**: Framer Motion
- **Editor**: Monaco Editor

### Backend
- **Runtime**: Node.js, Express.js
- **Database**: MongoDB
- **Caching**: Redis
- **Auth**: Passport.js, JWT
- **AI**: Google Gemini
- **Code Execution**: Judge0

## 🏁 Quick Start

To get the entire application running locally, you need to set up both the frontend and the backend.

### 1. Backend Setup
Navigate to the backend directory and follow the instructions in [newBackend/README.md](./newBackend/README.md).

```bash
cd newBackend
npm install
# Configure .env as per README
npm run dev
```

### 2. Frontend Setup
Navigate to the frontend directory and follow the instructions in [Org_frontend/README.md](./Org_frontend/README.md).

```bash
cd Org_frontend
npm install
npm run dev
```

## 📚 Documentation

- [Frontend Documentation](./Org_frontend/README.md)
- [Backend Documentation](./newBackend/README.md)

## 🤝 Contributing

Contributions are welcome! Please ensure you follow the coding standards and project structure defined in the respective directories.

## 📄 License

This project is licensed under the MIT License.
