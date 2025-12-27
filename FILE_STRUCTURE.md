# 📁 Complete Project Structure

```
cipher/
│
├── 📄 README.md                          # Main project documentation
├── 📄 QUICK_START.md                     # Fast setup guide
├── 📄 PROJECT_SUMMARY.md                 # Assignment completion summary
├── 📄 DATA_FLOW_DIAGRAM_GUIDE.md         # Hand-drawing instructions
├── 📄 DEPLOYMENT_GUIDE.md                # Deployment instructions
├── 📄 .gitignore                         # Git ignore rules
│
├── 📁 backend/                           # Backend API Server
│   │
│   ├── 📁 src/                          # Source code
│   │   │
│   │   ├── 📁 config/                   # Configuration files
│   │   │   ├── database.js             # MongoDB connection
│   │   │   └── postgres.js             # PostgreSQL connection pool
│   │   │
│   │   ├── 📁 models/                   # MongoDB schemas
│   │   │   ├── Assignment.js           # Assignment model
│   │   │   └── UserProgress.js         # User progress model
│   │   │
│   │   ├── 📁 controllers/              # Request handlers
│   │   │   ├── assignmentController.js # Assignment CRUD
│   │   │   ├── queryController.js      # Query execution
│   │   │   ├── hintController.js       # Hint generation
│   │   │   └── progressController.js   # Progress tracking
│   │   │
│   │   ├── 📁 routes/                   # API routes
│   │   │   ├── assignmentRoutes.js     # /api/assignments
│   │   │   ├── queryRoutes.js          # /api/query
│   │   │   ├── hintRoutes.js           # /api/hint
│   │   │   └── progressRoutes.js       # /api/progress
│   │   │
│   │   ├── 📁 services/                 # Business logic
│   │   │   ├── sandboxService.js       # PostgreSQL sandbox management
│   │   │   └── llmService.js           # LLM integration (OpenAI/Gemini)
│   │   │
│   │   ├── 📁 utils/                    # Utility functions
│   │   │   └── seedAssignments.js      # Sample data seeder
│   │   │
│   │   └── 📄 server.js                 # Express app entry point
│   │
│   ├── 📄 package.json                  # Dependencies & scripts
│   ├── 📄 .env.example                  # Environment variables template
│   ├── 📄 .gitignore                    # Git ignore rules
│   ├── 📄 README.md                     # Backend setup guide
│   ├── 📄 setup.sh                      # Unix setup script
│   └── 📄 setup.bat                     # Windows setup script
│
└── 📁 frontend/                         # React Frontend
    │
    ├── 📁 public/                       # Static files
    │   └── index.html                  # HTML template
    │
    ├── 📁 src/                          # Source code
    │   │
    │   ├── 📁 components/               # Reusable components
    │   │   └── 📁 Header/
    │   │       ├── Header.js           # Header component
    │   │       └── Header.scss         # Header styles
    │   │
    │   ├── 📁 pages/                    # Page components
    │   │   ├── 📁 AssignmentList/
    │   │   │   ├── AssignmentList.js   # Assignment listing page
    │   │   │   └── AssignmentList.scss # Page styles
    │   │   └── 📁 AssignmentAttempt/
    │   │       ├── AssignmentAttempt.js # Assignment attempt page
    │   │       └── AssignmentAttempt.scss # Page styles
    │   │
    │   ├── 📁 services/                 # API integration
    │   │   └── api.js                  # Axios API service
    │   │
    │   ├── 📁 styles/                   # Global styles
    │   │   ├── _variables.scss         # SCSS variables
    │   │   ├── _mixins.scss            # SCSS mixins
    │   │   └── App.scss                # Global styles
    │   │
    │   ├── 📄 App.js                    # Main App component
    │   └── 📄 index.js                  # React entry point
    │
    ├── 📄 package.json                  # Dependencies & scripts
    ├── 📄 .env.example                  # Environment variables template
    ├── 📄 .gitignore                    # Git ignore rules
    ├── 📄 README.md                     # Frontend setup guide
    ├── 📄 setup.sh                      # Unix setup script
    └── 📄 setup.bat                     # Windows setup script
```

---

## 📊 File Count Summary

### Backend (17 files)
- Configuration: 2 files
- Models: 2 files
- Controllers: 4 files
- Routes: 4 files
- Services: 2 files
- Utils: 1 file
- Config files: 2 files

### Frontend (13 files)
- Components: 2 files
- Pages: 4 files
- Services: 1 file
- Styles: 3 files
- Root files: 3 files

### Documentation (6 files)
- README files: 5 files
- Guides: 5 files

**Total: 36+ files**

---

## 🔑 Key Files Explained

### Backend Core Files

| File | Purpose | Lines of Code |
|------|---------|--------------|
| `server.js` | Express app setup, middleware, routes | ~70 |
| `sandboxService.js` | PostgreSQL workspace management | ~200 |
| `llmService.js` | LLM API integration | ~100 |
| `Assignment.js` | MongoDB schema for assignments | ~50 |
| `queryController.js` | Query execution logic | ~150 |

### Frontend Core Files

| File | Purpose | Lines of Code |
|------|---------|--------------|
| `App.js` | Main React component, routing | ~20 |
| `AssignmentList.js` | Display assignment cards | ~80 |
| `AssignmentAttempt.js` | SQL editor and execution | ~250 |
| `api.js` | Centralized API calls | ~70 |
| `App.scss` | Global styles and utilities | ~100 |

### SCSS Files

| File | Purpose | Lines of Code |
|------|---------|--------------|
| `_variables.scss` | Colors, spacing, breakpoints | ~60 |
| `_mixins.scss` | Reusable style mixins | ~100 |
| `Header.scss` | Header component styles | ~40 |
| `AssignmentList.scss` | List page styles | ~100 |
| `AssignmentAttempt.scss` | Attempt page styles | ~200 |

---

## 🎯 Files You Need to Edit

### Before Running:

1. **`backend/.env`** (Copy from .env.example)
   - Add MongoDB URI
   - Add PostgreSQL credentials
   - Add LLM API key

2. **`frontend/.env`** (Copy from .env.example)
   - Set REACT_APP_API_URL

### Optional Customization:

1. **`backend/src/utils/seedAssignments.js`**
   - Add more sample assignments
   - Modify existing assignments

2. **`frontend/src/styles/_variables.scss`**
   - Change color scheme
   - Adjust spacing

3. **`frontend/src/components/Header/Header.js`**
   - Add more navigation links
   - Customize branding

---

## 📦 Dependencies Overview

### Backend Dependencies (8 packages)
```json
{
  "express": "REST API framework",
  "mongoose": "MongoDB ODM",
  "pg": "PostgreSQL client",
  "axios": "HTTP client for LLM APIs",
  "cors": "CORS middleware",
  "dotenv": "Environment variables",
  "helmet": "Security headers",
  "morgan": "HTTP logger"
}
```

### Frontend Dependencies (5 packages)
```json
{
  "react": "UI library",
  "react-router-dom": "Routing",
  "@monaco-editor/react": "Code editor",
  "axios": "HTTP client",
  "sass": "SCSS compiler"
}
```

---

## 🔄 Data Flow Through Files

### Query Execution Flow:

```
1. User clicks "Execute" button
   📄 AssignmentAttempt.js
   
2. Call API service
   📄 api.js → queryAPI.executeQuery()
   
3. HTTP request to backend
   📄 queryRoutes.js → POST /api/query/execute
   
4. Controller handles request
   📄 queryController.js → executeQuery()
   
5. Service executes query
   📄 sandboxService.js → executeQuery()
   
6. PostgreSQL connection
   📄 postgres.js → pool.query()
   
7. Results return through stack
   PostgreSQL → sandboxService → queryController → API response
   
8. Frontend displays results
   📄 AssignmentAttempt.js → Update state → Render table
```

---

## 🎨 Style Architecture

### SCSS Import Chain:

```
AssignmentAttempt.scss
  ↓ @import
_variables.scss (colors, spacing, breakpoints)
  ↓ used by
_mixins.scss (responsive, buttons, cards)
  ↓ used by
AssignmentAttempt.scss (component styles)
```

---

## 🔐 Security Considerations

### Files with Security Measures:

1. **`sandboxService.js`**
   - Query validation
   - SQL injection prevention
   - Schema isolation

2. **`server.js`**
   - CORS configuration
   - Helmet.js security headers
   - Error handling middleware

3. **`.gitignore` files**
   - Prevent committing .env files
   - Exclude node_modules

4. **`.env.example` files**
   - Safe templates without secrets
   - Documentation of required variables

---

## 📝 Documentation Files Hierarchy

```
Root Level:
├── README.md                   ← Start here
├── QUICK_START.md              ← Fast setup
├── PROJECT_SUMMARY.md          ← Assignment checklist
├── DATA_FLOW_DIAGRAM_GUIDE.md  ← Diagram help
└── DEPLOYMENT_GUIDE.md         ← Deployment help

Backend:
└── README.md                   ← Backend-specific setup

Frontend:
└── README.md                   ← Frontend-specific setup
```

**Read in this order:**
1. Root `README.md` - Overview
2. `QUICK_START.md` - Fast setup
3. `backend/README.md` - Backend details
4. `frontend/README.md` - Frontend details
5. `PROJECT_SUMMARY.md` - Before submission
6. `DATA_FLOW_DIAGRAM_GUIDE.md` - For hand-drawing
7. `DEPLOYMENT_GUIDE.md` - For deployment

---

## 🎯 Assignment Submission Files

### Must Include:
✅ All source code files
✅ README.md with setup instructions
✅ .env.example files (NOT .env)
✅ package.json files
✅ Hand-drawn data flow diagram (photo/scan)

### Must NOT Include:
❌ node_modules/ folders
❌ .env files with secrets
❌ Build artifacts
❌ IDE configuration files

---

**This structure demonstrates professional organization and clean architecture! 🏗️**
