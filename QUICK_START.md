# 🚀 Quick Start Guide - CipherSQLStudio

## ⚡ Fast Setup (5 Minutes)

### Prerequisites Check
- [ ] Node.js installed? → `node --version` (need v16+)
- [ ] PostgreSQL installed? → `psql --version` (need v13+)
- [ ] MongoDB Atlas account? → Or local MongoDB
- [ ] LLM API key? → OpenAI or Gemini

---

## 📦 Installation Steps

### 1️⃣ Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your credentials (IMPORTANT!)
# - Add MongoDB URI
# - Add PostgreSQL credentials
# - Add OpenAI or Gemini API key

# Create PostgreSQL database
psql -U postgres -c "CREATE DATABASE ciphersqlstudio_sandbox;"

# Seed sample data
npm run seed

# Start backend
npm run dev
```

✅ **Backend running on http://localhost:5000**

---

### 2️⃣ Frontend Setup (1 minute)

```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start frontend
npm start
```

✅ **Frontend running on http://localhost:3000**

---

## 🧪 Test It Works

1. Open browser: `http://localhost:3000`
2. You should see assignment cards
3. Click any assignment
4. Type SQL: `SELECT * FROM employees`
5. Click "Execute" → See results! ✨
6. Click "Get Hint" → See LLM hint! 🤖

---

## 🔧 Environment Variables Quick Reference

### Backend `.env`
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ciphersqlstudio
POSTGRES_PASSWORD=your_postgres_password
LLM_PROVIDER=openai
OPENAI_API_KEY=sk-your-key-here
```

### Frontend `.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🐛 Common Issues & Fixes

### Issue: MongoDB connection failed
**Fix:** 
- Check MongoDB Atlas IP whitelist
- Use `0.0.0.0/0` for development
- Verify username/password

### Issue: PostgreSQL connection refused
**Fix:**
```bash
# Check if PostgreSQL is running
# Windows: services.msc → PostgreSQL
# Mac: brew services start postgresql
# Linux: sudo service postgresql start
```

### Issue: LLM API error
**Fix:**
- Verify API key is correct
- Check you have credits
- Ensure `LLM_PROVIDER` matches your key type

### Issue: Port 3000/5000 already in use
**Fix:**
```bash
# Find and kill process
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -ti:3000 | xargs kill -9
```

---

## 📁 File Structure Overview

```
cipher/
├── backend/          ← API server
│   ├── src/
│   │   ├── server.js          # Start here
│   │   ├── config/            # DB connections
│   │   ├── models/            # MongoDB schemas
│   │   ├── controllers/       # Request handlers
│   │   ├── routes/            # API endpoints
│   │   └── services/          # Business logic
│   └── .env                   # Your secrets
│
├── frontend/         ← React app
│   ├── src/
│   │   ├── App.js             # Main component
│   │   ├── pages/             # Page components
│   │   ├── components/        # Reusable components
│   │   ├── services/api.js    # API calls
│   │   └── styles/            # SCSS files
│   └── .env                   # API URL
│
└── README.md         ← Full documentation
```

---

## 🎯 Key Features Checklist

- [x] Assignment listing with difficulty badges
- [x] Monaco SQL editor
- [x] Real-time query execution
- [x] Sample data viewer
- [x] Results table display
- [x] LLM hint generation
- [x] PostgreSQL sandbox isolation
- [x] Mobile-responsive design
- [x] Error handling
- [x] Query validation

---

## 🎨 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + SCSS |
| Editor | Monaco Editor |
| Backend | Node.js + Express |
| Query DB | PostgreSQL |
| Storage | MongoDB Atlas |
| AI | OpenAI / Gemini |

---

## 📊 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/assignments` | List all assignments |
| GET | `/api/assignments/:id` | Get assignment details |
| POST | `/api/query/initialize` | Create workspace |
| POST | `/api/query/execute` | Run SQL query |
| POST | `/api/hint` | Get LLM hint |
| PUT | `/api/progress/user/:userId/assignment/:assignmentId` | Save progress |

---

## 🎓 How to Use

### For Students:
1. Browse assignments
2. Pick one based on difficulty
3. Read the question
4. Check sample data tables
5. Write SQL query in editor
6. Click Execute to see results
7. Stuck? Click "Get Hint"
8. Iterate until correct!

### For Admins:
```bash
# Add new assignment
POST /api/assignments
{
  "title": "Find Top Earners",
  "description": "Medium",
  "question": "Write a query to find top 5 earners",
  "sampleTables": [...],
  "expectedOutput": {...}
}
```

---

## 🔐 Security Features

✅ Query validation (blocks DROP, INSERT, UPDATE, DELETE)
✅ Schema-based isolation per workspace
✅ CORS protection
✅ Helmet.js security headers
✅ Connection pooling limits

---

## 📱 Responsive Design

Tested on:
- ✅ Mobile (320px - 640px)
- ✅ Tablet (641px - 1023px)
- ✅ Desktop (1024px - 1280px)
- ✅ Wide (1281px+)

---

## 🚀 Deployment Quick Tips

### Backend → Heroku/Railway
```bash
# Add environment variables
# Deploy from GitHub
```

### Frontend → Vercel/Netlify
```bash
npm run build
# Connect GitHub repo
# Auto-deploy on push
```

### Database
- MongoDB: Already on Atlas ✅
- PostgreSQL: Use Railway, Supabase, or ElephantSQL

---

## 📝 Assignment Submission Checklist

- [ ] Both backend and frontend running
- [ ] All 5 sample assignments working
- [ ] Query execution works
- [ ] Hints generation works
- [ ] Mobile responsive (test on phone)
- [ ] Hand-drawn data flow diagram completed
- [ ] README.md with setup instructions
- [ ] .env.example files included
- [ ] Code pushed to GitHub
- [ ] Demo video recorded (optional)

---

## 🎥 Demo Video Script (Optional)

1. **Intro (10s):** "Hi, this is CipherSQLStudio"
2. **Homepage (15s):** Show assignment list, explain difficulty levels
3. **Select Assignment (20s):** Click assignment, show question and sample data
4. **Write Query (30s):** Type SQL query in editor, show syntax highlighting
5. **Execute (15s):** Click execute, show results table
6. **Get Hint (20s):** Click hint, show LLM response
7. **Mobile View (15s):** Switch to mobile view, show responsive design
8. **Outro (10s):** "Thanks for watching!"

**Total: ~2 minutes**

---

## 💡 Pro Tips

1. **Use MongoDB Atlas free tier** - No local setup needed
2. **Use Railway for PostgreSQL** - Free tier available
3. **Test on real mobile device** - Not just DevTools
4. **Keep LLM prompt concise** - Saves tokens
5. **Use Monaco's SQL autocomplete** - Better UX
6. **Add error boundaries** - Catch React errors
7. **Log everything** - Easier debugging

---

## 🆘 Need Help?

1. Check `backend/README.md` for detailed backend setup
2. Check `frontend/README.md` for frontend details
3. See `DATA_FLOW_DIAGRAM_GUIDE.md` for diagram help
4. Review main `README.md` for architecture overview

---

## ✨ What Makes This Project Good?

1. **Clean Architecture:** Separation of concerns
2. **Security:** Query validation, schema isolation
3. **UX:** Real-time execution, helpful hints
4. **Responsive:** Works on all devices
5. **Scalable:** Sandbox per user, connection pooling
6. **Modern Stack:** Latest React, PostgreSQL, MongoDB
7. **Documentation:** Comprehensive README files

---

**Ready to impress? Go build! 🚀**

---

## 🎯 Next Steps After Setup

1. ✅ Test all features manually
2. 📝 Draw data flow diagram by hand
3. 🎥 Record demo video (optional)
4. 📄 Review all README files
5. 🔍 Check for any console errors
6. 📱 Test on mobile browser
7. 🚀 Push to GitHub
8. 📤 Submit assignment form

**Deadline: 3 days from assignment start**

Good luck! 🍀
