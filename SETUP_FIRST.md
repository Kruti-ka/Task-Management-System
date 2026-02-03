# 🎯 IMPORTANT: Database Setup Required

Before running the application, you need to set up PostgreSQL:

## Quick Setup Steps

### 1. Ensure PostgreSQL is Running
- Check if PostgreSQL service is running on your system
- Default port should be 5432

### 2. Create the Database
Open PostgreSQL command line (psql) or pgAdmin and run:

```sql
CREATE DATABASE backend_assignment;
```

### 3. Verify Database Credentials
The `.env` file in the backend folder has been configured with:
- **DB_USER**: postgres
- **DB_PASSWORD**: Admin123
- **DB_NAME**: backend_assignment

**IMPORTANT**: If your PostgreSQL password is different, update the `DB_PASSWORD` in `backend/.env`

### 4. Start the Backend Server
```bash
cd backend
npm run dev
```

The database tables will be created automatically on first run!

### 5. Start the Frontend
In a new terminal:
```bash
cd frontend
npm run dev
```

## Troubleshooting

### If you see "password authentication failed":
1. Open `backend/.env`
2. Update `DB_PASSWORD` to match your PostgreSQL password
3. Save and restart the backend server

### If database doesn't exist:
```sql
-- In psql or pgAdmin
CREATE DATABASE backend_assignment;
```

### If PostgreSQL isn't installed:
- Windows: https://www.postgresql.org/download/windows/
- Mac: `brew install postgresql@15`
- Linux: `sudo apt install postgresql`

## Quick Test

Once both servers are running:
1. Open http://localhost:3000
2. Click "Get Started"
3. Register a new account
4. Start creating tasks!

---

**Everything else is ready to go!** 🚀
