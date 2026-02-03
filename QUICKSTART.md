# 🚀 Quick Start Guide

This guide will help you get the Task Management System up and running in minutes.

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js v18+ installed (`node --version`)
- ✅ PostgreSQL v15+ installed
- ✅ npm or yarn package manager

## Step-by-Step Setup

### 1. Install PostgreSQL (if not installed)

#### Windows
1. Download from: https://www.postgresql.org/download/windows/
2. Run the installer
3. Remember the password you set for the `postgres` user
4. Default port: 5432

#### Mac
```bash
brew install postgresql@15
brew services start postgresql@15
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create Database

```bash
# Access PostgreSQL (Windows: use pgAdmin or psql from Start Menu)
psql -U postgres

# In psql prompt:
CREATE DATABASE backend_assignment;

# Verify database was created
\l

# Exit psql
\q
```

### 3. Clone and Setup Backend

```bash
# Navigate to project
cd d:\AnythingAI-backend-assignment\backend

# Dependencies are already installed!
# If needed: npm install

# Configure environment
# The .env file is already created with default values
# Update DB_PASSWORD in .env if your PostgreSQL password is different

# Start the backend server
npm run dev
```

You should see:
```
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 Server is running on port 5000                      ║
║   📚 API Documentation: http://localhost:5000/api-docs   ║
║   🏥 Health Check: http://localhost:5000/health          ║
║   🌍 Environment: development                            ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### 4. Setup Frontend (New Terminal)

```bash
# Open a new terminal/command prompt
cd d:\AnythingAI-backend-assignment\frontend

# Dependencies are already installed!
# If needed: npm install

# Start the frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

### 5. Access the Application

1. Open your browser
2. Go to: http://localhost:3000
3. You'll see the landing page

### 6. Create Your First Account

1. Click "Get Started" or "Sign Up"
2. Fill in the registration form:
   - Email: your@email.com
   - Password: (at least 6 characters)
   - Role: Choose "Admin" for full access
3. Click "Create Account"
4. You'll be automatically logged in and redirected to the dashboard

### 7. Create Your First Task

1. On the dashboard, click "+ New Task"
2. Fill in the task details:
   - Title: "My First Task"
   - Description: "Testing the task management system"
   - Status: "In Progress"
3. Click "Create Task"
4. Your task will appear in the list!

## Quick Test Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access landing page
- [ ] Can register a new account
- [ ] Can login successfully
- [ ] Can create a task
- [ ] Can update task status
- [ ] Can delete a task
- [ ] Can filter tasks by status
- [ ] API documentation accessible at http://localhost:5000/api-docs

## Common Issues & Solutions

### Issue: "Database connection failed"
**Solution**: 
- Check if PostgreSQL is running
- Verify database name and credentials in `.env`
- Ensure database `backend_assignment` exists

### Issue: "Port 5000 already in use"
**Solution**: 
- Change `PORT=5001` in `backend/.env`
- Update frontend API URL in `frontend/src/services/api.js`

### Issue: "CORS error in browser"
**Solution**: 
- Ensure backend is running
- Check `CORS_ORIGIN` in `backend/.env` matches frontend URL

### Issue: "Module not found"
**Solution**: 
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## Testing the API with Postman

1. Open Postman
2. Import collection: `backend/docs/postman_collection.json`
3. Create an environment with:
   - `base_url`: http://localhost:5000/api/v1
   - `jwt_token`: (will be auto-filled after login)
4. Run the requests in order:
   - Register User
   - Login
   - Create Task
   - Get All Tasks
   - Update Task
   - Delete Task

## Next Steps

1. **Explore the API Documentation**: http://localhost:5000/api-docs
2. **Test Different User Roles**: Create both admin and user accounts
3. **Try the Filters**: Filter tasks by status (pending, in_progress, completed)
4. **Check Pagination**: Create multiple tasks and test pagination
5. **Review the Code**: Explore the well-organized codebase

## Development Commands

### Backend
```bash
npm run dev      # Start development server with nodemon
npm start        # Start production server
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Production Deployment

For production deployment, see the main README.md for:
- Environment variable configuration
- Database migration
- Security best practices
- Scaling strategies

## Need Help?

- Check the main [README.md](../README.md)
- Review [SCALABILITY.md](../SCALABILITY.md)
- Explore the API docs at http://localhost:5000/api-docs
- Check the code comments for detailed explanations

---

**Congratulations! 🎉** You now have a fully functional task management system with authentication, role-based access, and a beautiful UI!
