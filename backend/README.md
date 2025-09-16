# Runway AI Backend

Express.js backend API with TypeScript for the Runway AI application.

## Features

- **Express.js** with TypeScript
- **CORS** enabled for frontend communication
- **Environment variables** with dotenv
- **File upload** support with multer
- **CSV parsing** capabilities
- Clean folder structure (routes, controllers, middleware, models)
- Health check endpoint

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   └── healthController.ts
│   ├── routes/
│   │   └── health.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── models/
│   │   └── User.ts
│   └── server.ts
├── dist/                     # Compiled JavaScript
├── package.json
├── tsconfig.json
└── .env
```

## Getting Started

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

### Health Check
- **GET** `/api/health` - Server health status

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
```

## Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server
- `npm run clean` - Remove compiled files

## Dependencies

### Production
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables
- `multer` - File upload handling
- `csv-parser` - CSV file processing

### Development
- `typescript` - TypeScript compiler
- `tsx` - TypeScript execution for development
- `@types/*` - Type definitions