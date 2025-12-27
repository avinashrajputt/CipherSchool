```
   _____ _       _               _____  ____  _       _____ _             _ _       
  / ____(_)     | |             / ____|/ __ \| |     / ____| |           | (_)      
 | |     _ _ __ | |__   ___ _ _| (___ | |  | | |    | (___ | |_ _   _  __| |_  ___  
 | |    | | '_ \| '_ \ / _ \ '__\___ \| |  | | |     \___ \| __| | | |/ _` | |/ _ \ 
 | |____| | |_) | | | |  __/ |  ____) | |__| | |____ ____) | |_| |_| | (_| | | (_) |
  \_____|_| .__/|_| |_|\___|_| |_____/ \____/|______|_____/ \__|\__,_|\__,_|_|\___/ 
          | |                                                                        
          |_|                                                                        
```

# CipherSQLStudio

> 🎓 A browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent LLM-powered hints.

[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue.svg)](https://www.postgresql.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 🎯 Project Overview

CipherSQLStudio provides an interactive environment for learning SQL through hands-on practice. Students can:
- View pre-configured SQL assignments with sample data
- Write and execute SQL queries in a browser-based Monaco editor
- Get intelligent hints (not complete solutions) from an integrated LLM
- See query results in real-time
- Track their progress across multiple assignments

## 🏗️ Architecture

### System Architecture

```
Frontend (React + SCSS)
    ↕️
Backend API (Express.js)
    ↕️
├── MongoDB (Assignment Storage & User Progress)
├── PostgreSQL (Query Execution Sandbox)
└── LLM API (OpenAI/Gemini - Hint Generation)
```

### Data Flow Diagram

```
1. User selects assignment
   └→ Frontend: GET /api/assignments/:id
      └→ Backend: Fetch from MongoDB
         └→ Return assignment data with sample tables

2. Initialize workspace
   └→ Frontend: POST /api/query/initialize
      └→ Backend: Create PostgreSQL schema (workspace_userId_assignmentId_timestamp)
         └→ Create tables with sample data
            └→ Return workspaceId

3. User writes SQL query
   └→ Monaco Editor stores query in state

4. User clicks "Execute"
   └→ Frontend: POST /api/query/execute
      └→ Backend: SET search_path TO workspace_schema
         └→ Execute query with security validation
            └→ Return results or error message
               └→ Frontend: Display results in table

5. User clicks "Get Hint"
   └→ Frontend: POST /api/hint
      └→ Backend: Call LLM API with prompt engineering
         └→ LLM returns hint (not solution)
            └→ Frontend: Display hint below editor

6. Save progress (optional)
   └→ Frontend: PUT /api/progress/user/:userId/assignment/:assignmentId
      └→ Backend: Update MongoDB UserProgress collection
```

## 📁 Project Structure

```
cipher/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js          # MongoDB connection
│   │   │   └── postgres.js          # PostgreSQL connection pool
│   │   ├── models/
│   │   │   ├── Assignment.js        # Assignment schema
│   │   │   └── UserProgress.js      # User progress tracking
│   │   ├── controllers/
│   │   │   ├── assignmentController.js
│   │   │   ├── queryController.js
│   │   │   ├── hintController.js
│   │   │   └── progressController.js
│   │   ├── routes/
│   │   │   ├── assignmentRoutes.js
│   │   │   ├── queryRoutes.js
│   │   │   ├── hintRoutes.js
│   │   │   └── progressRoutes.js
│   │   ├── services/
│   │   │   ├── sandboxService.js    # PostgreSQL sandbox management
│   │   │   └── llmService.js        # LLM integration
│   │   ├── utils/
│   │   │   └── seedAssignments.js   # Sample data seeder
│   │   └── server.js                # Express app entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Header/
│   │   │       ├── Header.js
│   │   │       └── Header.scss
│   │   ├── pages/
│   │   │   ├── AssignmentList/
│   │   │   │   ├── AssignmentList.js
│   │   │   │   └── AssignmentList.scss
│   │   │   └── AssignmentAttempt/
│   │   │       ├── AssignmentAttempt.js
│   │   │       └── AssignmentAttempt.scss
│   │   ├── services/
│   │   │   └── api.js               # API service
│   │   ├── styles/
│   │   │   ├── _variables.scss      # SCSS variables
│   │   │   ├── _mixins.scss         # SCSS mixins
│   │   │   └── App.scss             # Global styles
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React.js 18 |
| Styling | Vanilla SCSS (Mobile-first responsive) |
| Code Editor | Monaco Editor |
| Backend Runtime | Node.js + Express.js |
| Sandbox Database | PostgreSQL |
| Persistence Database | MongoDB Atlas |
| LLM Integration | OpenAI GPT-3.5 / Google Gemini |
| HTTP Client | Axios |

## 🚀 Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v13 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenAI API key OR Google Gemini API key

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   PORT=5000
   NODE_ENV=development
   
   # MongoDB (use MongoDB Atlas or local)
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ciphersqlstudio
   
   # PostgreSQL (local or cloud)
   POSTGRES_HOST=localhost
   POSTGRES_PORT=5432
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=yourpassword
   POSTGRES_DB=ciphersqlstudio_sandbox
   
   # LLM Provider (choose 'openai' or 'gemini')
   LLM_PROVIDER=openai
   OPENAI_API_KEY=your_openai_api_key_here
   # OR
   # GEMINI_API_KEY=your_gemini_api_key_here
   
   FRONTEND_URL=http://localhost:3000
   ```

5. **Setup PostgreSQL database:**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE ciphersqlstudio_sandbox;
   ```

6. **Seed sample assignments:**
   ```bash
   npm run seed
   ```

7. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. **Start the development server:**
   ```bash
   npm start
   ```
   
   Frontend will run on `http://localhost:3000`

### Verification

1. Open `http://localhost:3000` in your browser
2. You should see the assignment list page
3. Click on any assignment to start practicing SQL

## 🎨 Design Decisions

### 1. Mobile-First SCSS Architecture

- **Breakpoints:** 320px (mobile), 641px (tablet), 1024px (desktop), 1281px (wide)
- **BEM Naming Convention:** Block-Element-Modifier for class names
- **SCSS Features:**
  - Variables for colors, spacing, typography
  - Mixins for responsive breakpoints, buttons, cards
  - Nesting for cleaner code structure
  - Partials for modular organization

### 2. PostgreSQL Sandbox Isolation

- **Schema-based isolation:** Each user session gets a unique schema (`workspace_userId_assignmentId_timestamp`)
- **Benefits:**
  - Complete isolation between users
  - No data interference
  - Easy cleanup with `DROP SCHEMA CASCADE`
- **Security:** Query validation blocks DDL/DML operations (DROP, INSERT, UPDATE, DELETE)

### 3. LLM Integration Strategy

- **Prompt Engineering:** Carefully crafted prompts ensure hints, not solutions
- **Context-aware:** Sends assignment question, user's query attempt, and table structures
- **Flexible:** Supports both OpenAI and Google Gemini APIs
- **Token limit:** 150 tokens to keep hints concise

### 4. Component Structure

- **Header:** Sticky navigation with logo and links
- **AssignmentList:** Grid layout with difficulty badges and cards
- **AssignmentAttempt:** Split-panel layout (question/data + editor/results)
- **Monaco Editor:** Professional code editing experience with SQL syntax highlighting

## 🔒 Security Features

1. **Query Validation:** Blocks dangerous SQL operations (DROP, INSERT, UPDATE, DELETE)
2. **Schema Isolation:** Each workspace is completely isolated
3. **CORS Protection:** Only allows requests from configured frontend URL
4. **Helmet.js:** Security headers for Express app
5. **Connection Pooling:** Prevents connection exhaustion attacks

## 📊 Database Schemas

### MongoDB - Assignment Collection

```javascript
{
  _id: ObjectId,
  title: String,
  description: "Easy" | "Medium" | "Hard",
  question: String,
  sampleTables: [
    {
      tableName: String,
      columns: [
        { columnName: String, dataType: String }
      ],
      rows: [Array of row objects]
    }
  ],
  expectedOutput: {
    type: "table" | "single_value" | "column" | "count" | "row",
    value: Mixed
  },
  createdAt: Date,
  updatedAt: Date
}
```

### MongoDB - UserProgress Collection

```javascript
{
  _id: ObjectId,
  userId: String,
  assignmentId: ObjectId,
  sqlQuery: String,
  lastAttempt: Date,
  isCompleted: Boolean,
  attemptCount: Number
}
```

## 🎯 Core Features Implemented

### ✅ Required Features (90%)

1. **Assignment Listing Page**
   - ✅ Display all available SQL assignments
   - ✅ Show difficulty, title, and description
   - ✅ Allow users to select assignments

2. **Assignment Attempt Interface**
   - ✅ Question Panel with assignment requirements
   - ✅ Sample Data Viewer with table schemas and data
   - ✅ SQL Editor using Monaco Editor
   - ✅ Results Panel with formatted table display
   - ✅ LLM Hint Integration with "Get Hint" button

3. **Query Execution Engine**
   - ✅ Execute SQL queries against PostgreSQL
   - ✅ Return results or error messages
   - ✅ Query validation and sanitization

### ✅ Optional Features (10%)

- ✅ Save user's SQL query attempts
- ✅ Track attempt count per assignment

## 🎨 CSS Implementation

### Mobile-First Responsive Design

- **Base styles:** Designed for 320px mobile screens
- **Progressive enhancement:** Styles added for larger breakpoints
- **Touch-friendly:** Minimum 44x44px touch targets on mobile
- **Fluid typography:** Font sizes scale with viewport

### SCSS Features Used

- **Variables:** Colors, spacing, typography, breakpoints
- **Mixins:** Responsive breakpoints, buttons, cards, flex utilities
- **Nesting:** Organized component styles
- **BEM Methodology:** Clear, maintainable class naming

## 📝 API Endpoints

### Assignments
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/:id` - Get assignment by ID
- `POST /api/assignments` - Create assignment (Admin)

### Query Execution
- `POST /api/query/initialize` - Initialize workspace
- `POST /api/query/execute` - Execute SQL query
- `POST /api/query/verify` - Verify query result
- `DELETE /api/query/workspace/:workspaceId` - Cleanup workspace

### Hints
- `POST /api/hint` - Get LLM hint

### Progress (Optional)
- `GET /api/progress/user/:userId` - Get user progress
- `GET /api/progress/user/:userId/assignment/:assignmentId` - Get assignment progress
- `PUT /api/progress/user/:userId/assignment/:assignmentId` - Update progress

## 🧪 Testing the Application

1. **View Assignments:** Navigate to homepage
2. **Select Assignment:** Click on any assignment card
3. **View Sample Data:** Check the left panel for table structures
4. **Write Query:** Type SQL in Monaco Editor (e.g., `SELECT * FROM employees`)
5. **Execute:** Click "▶ Execute" button
6. **View Results:** See query results in the Results section
7. **Get Hint:** Click "💡 Get Hint" for guidance
8. **Reset:** Click "Reset" to clear editor and results

## 🚧 Future Enhancements

- User authentication system
- Assignment completion tracking with badges
- Query history and saved queries
- Leaderboard and achievements
- More advanced SQL challenges
- Multi-table JOIN exercises
- Query performance metrics

## 📄 License

This project is created as part of the CipherSchools assignment.

## 👨‍💻 Development Notes

This project demonstrates:
- Full-stack development with MERN + PostgreSQL
- RESTful API design
- PostgreSQL schema-based sandboxing
- Responsive mobile-first CSS
- LLM integration with prompt engineering
- Code editor integration (Monaco)
- Clean code architecture and separation of concerns

---

**Built with ❤️ for CipherSchools Assignment**
