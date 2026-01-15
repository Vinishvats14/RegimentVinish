# Todo Frontend

Frontend application for the Todo Management System built with React, TypeScript, and Tailwind CSS.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm run dev
```

The application will start on `http://localhost:3001`

## Build

Build for production:
```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── pages/          # Page components
│   ├── components/     # Reusable components
│   ├── api/            # API service functions
│   ├── routes/         # Route configuration
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── public/             # Static assets
└── package.json        # Dependencies
```

## Pages

- `/login` - Login page
- `/signup` - Signup page
- `/todos` - Todo Dashboard
- `/profile` - User Profile
- `/admin` - Admin Dashboard

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Vite** - Build tool
