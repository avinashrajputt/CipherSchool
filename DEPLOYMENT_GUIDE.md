# 🔧 Git Setup & Deployment Guide

## 📝 Initial Git Setup

### 1. Initialize Git Repository

```bash
# Navigate to project root
cd cipher

# Initialize git
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: CipherSQLStudio project setup"
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New Repository"
3. Name: `ciphersqlstudio`
4. Description: "SQL Learning Platform with LLM-powered hints"
5. Choose Public or Private
6. **DO NOT** initialize with README (we already have one)
7. Click "Create Repository"

### 3. Connect Local to GitHub

```bash
# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/ciphersqlstudio.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🔒 Important: .gitignore Files

### Backend .gitignore ✅
```
node_modules/
.env
.DS_Store
*.log
npm-debug.log*
.vscode/
.idea/
dist/
build/
```

### Frontend .gitignore ✅
```
node_modules/
.DS_Store
.env
.env.local
build/
.vscode/
.idea/
```

**Never commit:**
- ❌ `.env` files (contains secrets)
- ❌ `node_modules/` (too large)
- ❌ API keys
- ❌ Database credentials

**Always commit:**
- ✅ `.env.example` files
- ✅ Source code
- ✅ README files
- ✅ Package.json

---

## 📂 Repository Structure on GitHub

```
ciphersqlstudio/
├── backend/
│   ├── src/
│   ├── package.json
│   ├── .env.example ✅
│   └── README.md
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── .env.example ✅
│   └── README.md
├── README.md
├── QUICK_START.md
├── PROJECT_SUMMARY.md
├── DATA_FLOW_DIAGRAM_GUIDE.md
└── .gitignore
```

---

## 🚀 Deployment Options

### Option 1: Backend on Railway + Frontend on Vercel

#### Backend (Railway)

1. **Sign up:** [Railway.app](https://railway.app)
2. **New Project** → Deploy from GitHub
3. **Select repository:** ciphersqlstudio
4. **Root directory:** `/backend`
5. **Add PostgreSQL plugin**
6. **Environment Variables:**
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   POSTGRES_HOST=provided_by_railway
   POSTGRES_PORT=provided_by_railway
   POSTGRES_USER=provided_by_railway
   POSTGRES_PASSWORD=provided_by_railway
   POSTGRES_DB=provided_by_railway
   LLM_PROVIDER=openai
   OPENAI_API_KEY=your_key
   FRONTEND_URL=https://your-app.vercel.app
   ```
7. **Deploy** → Copy backend URL

#### Frontend (Vercel)

1. **Sign up:** [Vercel.com](https://vercel.com)
2. **Import Git Repository**
3. **Root directory:** `/frontend`
4. **Environment Variables:**
   ```
   REACT_APP_API_URL=https://your-railway-backend.up.railway.app/api
   ```
5. **Deploy** → Your app is live!

---

### Option 2: Backend on Render + Frontend on Netlify

#### Backend (Render)

1. **Sign up:** [Render.com](https://render.com)
2. **New** → Web Service
3. **Connect GitHub repository**
4. **Settings:**
   - Name: ciphersqlstudio-backend
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. **Add PostgreSQL database** (Internal)
6. **Environment Variables:** (same as Railway)
7. **Create Web Service**

#### Frontend (Netlify)

1. **Sign up:** [Netlify.com](https://netlify.com)
2. **New site from Git**
3. **Connect GitHub repository**
4. **Settings:**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/build`
5. **Environment Variables:**
   ```
   REACT_APP_API_URL=https://your-render-backend.onrender.com/api
   ```
6. **Deploy**

---

### Option 3: Full Stack on Heroku

#### Backend

```bash
cd backend

# Create Heroku app
heroku create ciphersqlstudio-backend

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set LLM_PROVIDER=openai
heroku config:set OPENAI_API_KEY=your_key
heroku config:set FRONTEND_URL=https://ciphersqlstudio-frontend.herokuapp.com

# Deploy
git subtree push --prefix backend heroku main
```

#### Frontend

```bash
cd frontend

# Create Heroku app
heroku create ciphersqlstudio-frontend

# Set environment variable
heroku config:set REACT_APP_API_URL=https://ciphersqlstudio-backend.herokuapp.com/api

# Deploy
git subtree push --prefix frontend heroku main
```

---

## 🌐 Database Hosting

### MongoDB Atlas (Recommended - Already Setup)
- Free tier: 512MB
- Already configured in your backend
- No additional setup needed

### PostgreSQL Options

#### Option 1: Railway (Easiest)
- Free tier: 500MB
- Automatically configured
- Built-in backups

#### Option 2: Supabase
1. Sign up at [Supabase.com](https://supabase.com)
2. Create new project
3. Copy connection details
4. Update environment variables

#### Option 3: ElephantSQL
1. Sign up at [ElephantSQL.com](https://elephantsql.com)
2. Create new instance (Tiny Turtle - Free)
3. Copy connection URL
4. Update environment variables

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] All environment variables set
- [ ] MongoDB connection string is production URL
- [ ] PostgreSQL connection is configured
- [ ] LLM API key is valid
- [ ] CORS allows frontend URL
- [ ] `npm start` works locally
- [ ] Seed script has run

### Frontend
- [ ] REACT_APP_API_URL points to production backend
- [ ] `npm run build` completes successfully
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] All API calls work

### General
- [ ] .env files NOT committed
- [ ] .env.example files ARE committed
- [ ] README.md is complete
- [ ] No hardcoded secrets

---

## 🔧 Continuous Deployment

### GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          # Railway deployment commands
          
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: |
          # Vercel deployment commands
```

---

## 🐛 Common Deployment Issues

### Issue: Environment variables not working

**Solution:**
- Restart the service after adding variables
- Ensure variable names match exactly
- Check for typos in variable names

### Issue: MongoDB connection fails

**Solution:**
- Whitelist IP `0.0.0.0/0` in MongoDB Atlas
- Check username/password are correct
- Ensure connection string format is correct

### Issue: PostgreSQL connection fails

**Solution:**
- Verify DATABASE_URL is set correctly
- Check SSL settings (may need `?sslmode=require`)
- Ensure database exists

### Issue: CORS errors in production

**Solution:**
- Update `FRONTEND_URL` in backend environment
- Check CORS configuration in backend
- Ensure protocol (http/https) matches

### Issue: Build fails

**Solution:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📊 Monitoring & Logs

### Railway/Render
- Built-in logs viewer
- Real-time log streaming
- Error tracking

### Heroku
```bash
# View logs
heroku logs --tail --app ciphersqlstudio-backend

# View specific number of lines
heroku logs -n 200 --app ciphersqlstudio-backend
```

### Vercel/Netlify
- Built-in analytics
- Function logs
- Build logs

---

## 🔄 Update Workflow

### Making Changes

```bash
# Make changes to code
# Test locally

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push to GitHub
git push origin main

# Automatic deployment triggers
# (if CD is set up)
```

### Rollback

```bash
# View commits
git log

# Rollback to previous commit
git revert HEAD

# Push
git push origin main
```

---

## 📝 README Badge Ideas

Add these to your README.md:

```markdown
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
```

---

## 🎯 Final Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Backend deployed and running
- [ ] Frontend deployed and accessible
- [ ] MongoDB connected
- [ ] PostgreSQL connected
- [ ] LLM API working
- [ ] All features tested in production
- [ ] Mobile responsive verified
- [ ] Error handling works
- [ ] Performance is acceptable
- [ ] No console errors

---

## 🚀 You're Live!

Share your project:
- GitHub Repository: `github.com/yourusername/ciphersqlstudio`
- Live Demo: `your-app.vercel.app`
- Backend API: `your-backend.railway.app`

---

**Happy Deploying! 🎉**
