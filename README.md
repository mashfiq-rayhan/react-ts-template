# React-TS Template

A modern React starter template powered by [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/), and [ESLint](https://eslint.org/). This setup provides a fast development environment with sensible defaults for building scalable React applications.

## Features

- ⚡️ Vite for fast development and build
- 🟦 TypeScript for type safety
- 💨 Tailwind CSS for utility-first styling
- 🧹 ESLint and Prettier for code quality and formatting
- 📁 Organized file structure (`src/components`, `src/assets`)
- 📝 Ready-to-use workflow documentation

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser: Visit http://localhost:5173 to view the app.**

## Project Structure
react-template/
├── public/           # Static assets
├── src/
│   ├── assets/       # Images and icons
│   ├── components/   # React components
│   ├── App.tsx       # Main App component
│   ├── main.tsx      # Entry point
│   └── ...           # Styles and types
├── package.json      # Project metadata and scripts
├── vite.config.ts    # Vite configuration
├── tailwind.config.js# Tailwind CSS configuration
├── tsconfig*.json    # TypeScript configuration
├── eslint.config.js  # ESLint configuration
└── README.md         # Project info

## Scripts
* npm run dev – Start development server
* npm run build – Build for production
* npm run preview – Preview production build
* npm run lint – Run ESLint