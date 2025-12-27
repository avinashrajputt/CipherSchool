# ⚡ Quick Reference - What You Need

## 🔑 Required Credentials (2 items)

### 1️⃣ MongoDB Atlas Password
- **File:** `backend\.env`
- **Line:** `MONGODB_URI=mongodb+srv://avinashsinghrathore1206_db_user:<db_password>@...`
- **Replace:** `<db_password>` with your actual password
- **Get it from:** https://cloud.mongodb.com → Database Access → Edit User

### 2️⃣ LLM API Key (Choose ONE)
- **File:** `backend\.env`
- **Option A - OpenAI:**
  - Get from: https://platform.openai.com/api-keys
  - Add: `OPENAI_API_KEY=sk-your-key-here`
  - Set: `LLM_PROVIDER=openai`
  
- **Option B - Gemini (Free):**
  - Get from: https://makersuite.google.com/app/apikey
  - Add: `GEMINI_API_KEY=your-key-here`
  - Set: `LLM_PROVIDER=gemini`

---

## 🚀 Commands to Run (After adding credentials)

```bash
# 1. Seed database
cd c:\Users\hp\Desktop\cipher\backend
npm run seed

# 2. Start backend (keep running)
npm run dev

# 3. Start frontend (new terminal)
cd c:\Users\hp\Desktop\cipher\frontend
npm start
```

---

## ✅ What's Already Done

- ✅ PostgreSQL (Neon) connected
- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed
- ✅ Environment files configured
- ✅ SSL enabled for Neon

---

## 🎯 What You See When It Works

**Backend Terminal:**
```
MongoDB Connected: cluster0...
PostgreSQL Connected
Server running on port 5000
```

**Frontend:**
- Browser opens at http://localhost:3000
- You see 5 SQL assignments
- Click one → Write SQL → Execute → See results!

---

**Open:** `SETUP_INSTRUCTIONS.md` for detailed guide
