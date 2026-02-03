# 📋 TaskFlow - Task Management System

A modern, scalable REST API with JWT authentication, role-based access control, and a beautiful React frontend.

![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🚀 Features

### Backend
- ✅ **JWT Authentication** - Secure token-based authentication with bcrypt password hashing
- ✅ **Role-Based Access Control** - User and Admin roles with granular permissions
- ✅ **RESTful API** - Clean, versioned API design (v1)
- ✅ **CRUD Operations** - Complete task management functionality
- ✅ **Input Validation** - Joi-based request validation and sanitization
- ✅ **Error Handling** - Centralized error handling with proper HTTP status codes
- ✅ **Rate Limiting** - Protection against API abuse
- ✅ **API Documentation** - Interactive Swagger/OpenAPI documentation
- ✅ **Security** - Helmet.js, CORS, input sanitization
- ✅ **Database** - PostgreSQL with connection pooling

### Frontend
- ✅ **Modern React** - Built with React 18 and hooks
- ✅ **Beautiful UI** - Glassmorphism design with smooth animations
- ✅ **Responsive** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Authentication Flow** - Login, register, and protected routes
- ✅ **Task Management** - Create, read, update, delete tasks
- ✅ **Filtering & Pagination** - Filter by status and paginate results
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Dark Mode** - Modern dark theme

## 📁 Project Structure

```
AnythingAI-backend-assignment/
├── backend/
│   ├── config/
│   │   └── database.js          # PostgreSQL configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── taskController.js    # Task CRUD logic
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── rbac.js              # Role-based access control
│   │   ├── validator.js         # Input validation
│   │   ├── errorHandler.js      # Error handling
│   │   └── rateLimiter.js       # Rate limiting
│   ├── models/
│   │   ├── User.js              # User model
│   │   └── Task.js              # Task model
│   ├── routes/
│   │   └── v1/
│   │       ├── authRoutes.js    # Auth endpoints
│   │       └── taskRoutes.js    # Task endpoints
│   ├── docs/
│   │   └── swagger.js           # API documentation
│   ├── .env                     # Environment variables
│   ├── .env.example             # Environment template
│   ├── server.js                # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.jsx     # Task list component
│   │   │   └── TaskModal.jsx    # Task create/edit modal
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx  # Landing page
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── Dashboard.jsx    # Main dashboard
│   │   ├── services/
│   │   │   └── api.js           # API client
│   │   ├── styles/
│   │   │   └── index.css        # Global styles
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── README.md
├── SCALABILITY.md
└── .gitignore
```

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT + bcrypt
- **Validation**: Joi
- **Documentation**: Swagger/OpenAPI
- **Security**: Helmet.js, CORS, express-rate-limit

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3 (Custom design system)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v15 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd AnythingAI-backend-assignment
```

### 2. Database Setup

#### Install PostgreSQL
- **Windows**: Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- **Mac**: `brew install postgresql`
- **Linux**: `sudo apt-get install postgresql`

#### Create Database
```bash
# Start PostgreSQL service
# Windows: Start from Services
# Mac/Linux: brew services start postgresql

# Access PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE backend_assignment;

# Exit
\q
```

### 3. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and update values
cp .env.example .env

# Update .env with your PostgreSQL credentials:
# DB_PASSWORD=your_postgres_password
# JWT_SECRET=your_secret_key

# Start the server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 4. Frontend Setup
```bash
# Open a new terminal
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🎯 Usage

### Access the Application
1. Open your browser and navigate to `http://localhost:3000`
2. Register a new account or use demo credentials:
   - **Admin**: admin@example.com / admin123 (create this account first)
   - **User**: user@example.com / user123 (create this account first)

### API Documentation
- Swagger UI: `http://localhost:5000/api-docs`
- API JSON: `http://localhost:5000/api-docs.json`

### API Endpoints

#### Authentication
```
POST   /api/v1/auth/register    # Register new user
POST   /api/v1/auth/login       # Login user
GET    /api/v1/auth/me          # Get current user (protected)
```

#### Tasks
```
GET    /api/v1/tasks            # Get all tasks (with pagination)
GET    /api/v1/tasks/:id        # Get single task
POST   /api/v1/tasks            # Create task (protected)
PUT    /api/v1/tasks/:id        # Update task (protected)
DELETE /api/v1/tasks/:id        # Delete task (protected)
```

### Example API Requests

#### Register
```bash
curl -X POST http://localhost:5000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

#### Create Task
```bash
curl -X POST http://localhost:5000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Complete assignment",
    "description": "Finish the backend developer assignment",
    "status": "in_progress"
  }'
```

## 🔒 Security Features

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **Input Validation**: Joi schema validation
4. **SQL Injection Protection**: Parameterized queries
5. **Rate Limiting**: Prevents brute force attacks
6. **CORS**: Configured for specific origins
7. **Helmet.js**: Security headers
8. **Input Sanitization**: Removes malicious input

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🚀 Scalability

See [SCALABILITY.md](./SCALABILITY.md) for detailed scalability considerations including:
- Microservices architecture
- Caching strategies (Redis)
- Load balancing
- Database optimization
- Horizontal scaling
- CDN integration

## 🧪 Testing

### Manual Testing
1. Register a new user
2. Login and verify JWT token
3. Create tasks
4. Update task status
5. Delete tasks
6. Test admin vs user permissions
7. Test pagination and filtering

### API Testing with Postman
Import the Postman collection from `backend/docs/postman_collection.json`

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=backend_assignment
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🎨 Design Features

- **Glassmorphism**: Modern frosted glass effect
- **Gradient Accents**: Beautiful color gradients
- **Smooth Animations**: CSS transitions and keyframes
- **Responsive Design**: Mobile-first approach
- **Dark Theme**: Easy on the eyes
- **Micro-interactions**: Hover effects and button animations

## 🐛 Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -U postgres -l`

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

### CORS Error
- Verify `CORS_ORIGIN` in backend `.env` matches frontend URL

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

Created for Backend Developer Intern Assignment

## 🙏 Acknowledgments

- Built with modern best practices
- Follows REST API design principles
- Implements security best practices
- Scalable architecture for production use

---

**Note**: This is a demonstration project for a backend developer assignment. For production use, additional features like email verification, password reset, comprehensive testing, and monitoring should be implemented.
