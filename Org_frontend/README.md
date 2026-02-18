# DSA Buddy - Frontend

The frontend for **DSA Buddy** is a modern, high-performance single-page application built with **React** and **Vite**. It provides an immersive environment for coding, learning, and tracking progress in Data Structures and Algorithms.

## 🚀 Features

- **Interactive Coding Environment**: Integrated Monaco Editor for a seamless coding experience.
- **Problem Solving Interface**: Clean UI for reading problem descriptions, writing code, and viewing test results.
- **AI Tutor Integration**: Chat with an AI assistant (powered by Google Gemini) for hints and explanations.
- **Dashboard**: Track your progress, solved problems, and recent activity.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS and DaisyUI.
- **Dark Mode**: Native dark mode support for comfortable coding at night.
- **Authentication**: Secure login and registration flows.

## 🛠️ Tech Stack

- **Core**: React 19, Vite
- **Styling**: Tailwind CSS v4, DaisyUI, Framer Motion (animations)
- **State Management**: Redux Toolkit, React Redux
- **Form Handling**: React Hook Form, Zod (validation)
- **Routing**: React Router v7
- **Code Editor**: @monaco-editor/react
- **Icons**: React Icons, Lucide React
- **HTTP Client**: Axios
- **Utilities**: Lodash, Plyr (video player)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Steps

1. **Navigate to the frontend directory**
   ```bash
   cd Org_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the `Org_frontend` directory. You can use `.env.example` as a reference if available, or add the following:
   ```env
   VITE_API_URL=http://localhost:3000
   # Add other necessary variables here
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🏗️ Project Structure

```
Org_frontend/
├── src/
│   ├── assets/          # Static assets (images, fonts)
│   ├── components/      # Reusable UI components
│   ├── pages/           # Application pages (routes)
│   ├── redux/           # Redux slices and store configuration
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Helper functions
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
├── public/              # Public static files
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 📜 Scripts

- `npm run dev`: Start the development server.
- `npm run build`: Build the application for production.
- `npm run lint`: Run ESLint to check for code quality issues.
- `npm run preview`: Preview the production build locally.

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.
