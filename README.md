# Sentient LifeOS - MERN Stack Application

A full-stack web application built with MongoDB, Express.js, React, and Node.js.

## Project Structure

```
Sentient-LifeOS/
├── backend/           # Node.js + Express backend
│   ├── controllers/   # Route controllers
│   ├── models/        # Mongoose models
│   ├── routes/        # API routes
│   ├── middleware/    # Custom middleware
│   ├── .env           # Environment variables
│   ├── .env.example   # Environment variables template
│   ├── package.json   # Backend dependencies
│   └── server.js      # Express server entry point
│
└── frontend/          # React frontend
    ├── public/        # Static files
    ├── src/           # React source files
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   ├── App.js       # Main App component
    │   └── index.js     # React entry point
    └── package.json   # Frontend dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas)

## Installation

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update MongoDB URI and other settings

4. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open at http://localhost:3000

## Running Both Servers

You can run both servers simultaneously in separate terminals:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start
```

## Available Scripts

### Backend
- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with nodemon

### Frontend
- `npm start` - Start the development server
- `npm run build` - Build for production
- `npm test` - Run tests

## API Endpoints

- `GET /` - Welcome message

Add your custom endpoints in the `backend/routes` folder.

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- dotenv - Environment variables
- cors - Cross-origin resource sharing

### Frontend
- React - UI library
- React Router - Navigation
- Axios - HTTP client

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

ISC
