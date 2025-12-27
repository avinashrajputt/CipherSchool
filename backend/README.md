# Backend Setup Guide

## Prerequisites

- Node.js v16+ installed
- PostgreSQL v13+ installed
- MongoDB Atlas account or local MongoDB
- OpenAI or Gemini API key

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB Atlas (Get from MongoDB Atlas Dashboard)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ciphersqlstudio?retryWrites=true&w=majority

# PostgreSQL (Local or Cloud)
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_DB=ciphersqlstudio_sandbox

# LLM Configuration
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-your-openai-api-key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup

#### PostgreSQL Setup

**Option A: Local PostgreSQL**

```bash
# Install PostgreSQL (if not installed)
# Windows: Download from postgresql.org
# Mac: brew install postgresql
# Linux: sudo apt-get install postgresql

# Start PostgreSQL service
# Windows: It should start automatically
# Mac: brew services start postgresql
# Linux: sudo service postgresql start

# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE ciphersqlstudio_sandbox;

# Exit
\q
```

**Option B: Cloud PostgreSQL (e.g., ElephantSQL, Supabase)**

1. Create a free account
2. Create a new PostgreSQL instance
3. Copy connection details to `.env`

#### MongoDB Setup

**Option A: MongoDB Atlas (Recommended)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (Free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` and `<dbname>` in the string
7. Paste into `.env` as `MONGODB_URI`

**Option B: Local MongoDB**

```bash
# Install MongoDB Community Edition
# Then update .env:
MONGODB_URI=mongodb://localhost:27017/ciphersqlstudio
```

### 4. LLM API Key Setup

**Option A: OpenAI**

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy and paste into `.env`:
   ```
   LLM_PROVIDER=openai
   OPENAI_API_KEY=sk-your-key-here
   ```

**Option B: Google Gemini**

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Create API key
4. Copy and paste into `.env`:
   ```
   LLM_PROVIDER=gemini
   GEMINI_API_KEY=your-gemini-key-here
   ```

### 5. Seed Sample Data

```bash
npm run seed
```

This will populate MongoDB with 5 sample SQL assignments.

### 6. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 7. Verify Setup

Test the health endpoint:

```bash
curl http://localhost:5000/api/health
```

Should return:
```json
{
  "success": true,
  "message": "CipherSQLStudio API is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── postgres.js       # PostgreSQL pool
│   ├── models/
│   │   ├── Assignment.js     # Assignment schema
│   │   └── UserProgress.js   # Progress tracking
│   ├── controllers/          # Request handlers
│   ├── routes/               # API routes
│   ├── services/
│   │   ├── sandboxService.js # PostgreSQL sandbox
│   │   └── llmService.js     # LLM integration
│   ├── utils/
│   │   └── seedAssignments.js
│   └── server.js             # Entry point
├── package.json
└── .env
```

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed sample assignments

## Troubleshooting

### MongoDB Connection Issues

**Error:** `MongoServerError: bad auth`

**Solution:** 
- Check username and password in connection string
- Ensure network access is allowed in MongoDB Atlas (IP Whitelist)
- Try `0.0.0.0/0` to allow all IPs (development only)

### PostgreSQL Connection Issues

**Error:** `Connection refused`

**Solution:**
- Ensure PostgreSQL service is running
- Check `POSTGRES_HOST` and `POSTGRES_PORT` in `.env`
- Verify database exists: `psql -U postgres -l`

### LLM API Issues

**Error:** `401 Unauthorized`

**Solution:**
- Verify API key is correct
- Check if you have available credits
- Ensure `LLM_PROVIDER` matches your API key type

### Port Already in Use

**Error:** `EADDRINUSE: address already in use`

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `POSTGRES_HOST` | PostgreSQL host | `localhost` |
| `POSTGRES_PORT` | PostgreSQL port | `5432` |
| `POSTGRES_USER` | PostgreSQL username | `postgres` |
| `POSTGRES_PASSWORD` | PostgreSQL password | `yourpassword` |
| `POSTGRES_DB` | PostgreSQL database name | `ciphersqlstudio_sandbox` |
| `LLM_PROVIDER` | LLM provider | `openai` or `gemini` |
| `OPENAI_API_KEY` | OpenAI API key | `sk-...` |
| `GEMINI_API_KEY` | Gemini API key | `AI...` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |

## Next Steps

After backend is running:
1. Set up the frontend (see `frontend/README.md`)
2. Test API endpoints with Postman or curl
3. Start building and testing features
