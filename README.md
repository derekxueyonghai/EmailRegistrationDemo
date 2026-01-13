# Email Registration Web App

A full-stack web application for email registration built with React, TypeScript, Tailwind CSS, Node.js, Express, and PostgreSQL.

## Tech Stack

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **PostgreSQL** database
- **TypeScript**
- **Validator** for email validation

## Project Structure

```
EmailRegistrationDemo/
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── server/              # Backend Express server
│   ├── src/
│   │   └── index.ts     # Main server file
│   ├── package.json
│   └── tsconfig.json
└── package.json         # Root package.json
```

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v14 or higher)

## Setup Instructions

### 1. Install Dependencies

```bash
# Install all dependencies (root, client, and server)
npm run install:all
```

### 2. Database Setup

1. **Install PostgreSQL** if you haven't already:
   ```bash
   # macOS
   brew install postgresql@14
   brew services start postgresql@14
   ```

2. **Create the database**:
   ```bash
   # Connect to PostgreSQL
   psql postgres
   
   # Create database
   CREATE DATABASE email_registration;
   
   # Exit psql
   \q
   ```

3. **Configure database connection**:
   ```bash
   # Copy the example env file
   cp server/.env.example server/.env
   
   # Edit server/.env and update with your PostgreSQL credentials
   ```

   Update the following values in `server/.env`:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=email_registration
   DB_USER=postgres
   DB_PASSWORD=your_password_here
   ```

### 3. Run the Application

**Option 1: Run both frontend and backend together**
```bash
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1 - Run backend
npm run dev:server

# Terminal 2 - Run frontend
npm run dev:client
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## API Endpoints

### POST `/api/register`
Register a new user with email.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Success Response (201):**
```json
{
  "message": "Registration successful! Welcome aboard.",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2026-01-12T10:30:00.000Z"
  }
}
```

**Error Responses:**
- `400`: Invalid email format or missing email
- `409`: Email already registered
- `500`: Internal server error

### GET `/api/users`
Get all registered users (for testing/admin purposes).

**Success Response (200):**
```json
{
  "count": 2,
  "users": [
    {
      "id": 1,
      "email": "user@example.com",
      "created_at": "2026-01-12T10:30:00.000Z"
    }
  ]
}
```

### GET `/api/health`
Check server health status.

**Success Response (200):**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

## Features

✅ **Modern Landing Page**
- Responsive design with Tailwind CSS
- Beautiful gradient background
- Feature highlights section
- Clean and professional UI

✅ **Email Registration**
- Client-side and server-side validation
- Email format validation
- Duplicate email prevention
- Loading states and error handling

✅ **Full-Stack Integration**
- React frontend with TypeScript
- Express backend with TypeScript
- PostgreSQL database
- RESTful API

✅ **Developer Experience**
- Hot module replacement (HMR)
- TypeScript for type safety
- Environment variables for configuration
- Structured error handling

## Development

### Frontend Development
```bash
cd client
npm run dev
```

### Backend Development
```bash
cd server
npm run dev
```

### Build for Production

**Frontend:**
```bash
cd client
npm run build
```

**Backend:**
```bash
cd server
npm run build
npm start
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running: `brew services list`
- Check database credentials in `server/.env`
- Verify database exists: `psql postgres -c "\l"`

### Port Already in Use
- Frontend (3000): Change port in `client/vite.config.ts`
- Backend (5000): Change PORT in `server/.env`

### TypeScript Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Rebuild: `npm run build`

## Next Steps

Consider adding these features:
- [ ] Email verification via verification codes
- [ ] User authentication (login/logout)
- [ ] Password management
- [ ] User profile pages
- [ ] Admin dashboard
- [ ] Email notifications (using services like SendGrid)
- [ ] Rate limiting for API endpoints
- [ ] Unit and integration tests

## License

MIT
