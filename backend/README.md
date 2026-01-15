# Todo Backend

Backend API for the Todo Management Application built with Node.js, Express, and TypeScript.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```
PORT=3000
HOST=localhost
NODE_ENV=development
```

## Development

Run the development server with hot reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the PORT specified in your `.env` file).

## Build

Compile TypeScript to JavaScript:
```bash
npm run build
```

## Production

Start the production server:
```bash
npm run build
npm start
```

## Project Structure

```
backend/
├── src/
│   ├── app.ts          # Express app configuration
│   └── server.ts       # Server entry point
├── dist/               # Compiled JavaScript (generated)
├── config/             # Configuration files
├── tests/              # Test files
└── package.json        # Dependencies and scripts
```

## Health Check

The server includes a health check endpoint:
- `GET /health` - Returns server status
