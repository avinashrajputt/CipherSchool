# Data Flow Diagram - Hand Drawing Guide

## Instructions for Hand-Drawing the Data Flow Diagram

Draw this diagram by hand to demonstrate your understanding of the system architecture. This is **COMPULSORY** as per the assignment requirements.

---

## Diagram Title
**CipherSQLStudio - User Query Execution Flow**

---

## Components to Draw (Use Rectangles)

1. **User Browser** (Frontend)
2. **React Components** (AssignmentAttempt)
3. **API Service** (axios)
4. **Express Backend Server**
5. **MongoDB Database**
6. **PostgreSQL Sandbox**
7. **LLM API** (OpenAI/Gemini)

---

## Complete Flow to Draw

### Step 1: User Selects Assignment
```
[User Browser]
    ↓ (clicks assignment)
[AssignmentList Component]
    ↓ GET /api/assignments/:id
[API Service (Axios)]
    ↓ HTTP Request
[Express Backend]
    ↓ Query MongoDB
[MongoDB - Assignment Collection]
    ↓ Returns: { title, question, sampleTables, expectedOutput }
[Express Backend]
    ↓ JSON Response
[React Component]
    ↓ Update State
[User Browser] - Displays assignment details
```

**Label:** "1. Fetch Assignment Details"

---

### Step 2: Initialize Workspace
```
[User Browser]
    ↓ (assignment loads)
[AssignmentAttempt Component]
    ↓ POST /api/query/initialize { assignmentId, userId }
[Express Backend]
    ↓ Call sandboxService
[PostgreSQL Sandbox]
    ↓ CREATE SCHEMA workspace_userId_assignmentId_timestamp
[PostgreSQL Sandbox]
    ↓ CREATE TABLE tableName (columns...)
[PostgreSQL Sandbox]
    ↓ INSERT INTO tableName VALUES (...)
[Express Backend]
    ↓ Returns: { workspaceId }
[React Component]
    ↓ Store workspaceId in state
[User Browser] - Workspace ready
```

**Label:** "2. Initialize PostgreSQL Workspace"

---

### Step 3: User Writes Query
```
[User Browser]
    ↓ (types SQL query)
[Monaco Editor]
    ↓ onChange event
[React State]
    ↓ setSqlQuery(value)
[Component State] - Stores: "SELECT * FROM employees"
```

**Label:** "3. Store SQL Query in State"

---

### Step 4: Execute Query
```
[User Browser]
    ↓ (clicks Execute button)
[AssignmentAttempt Component]
    ↓ POST /api/query/execute
    ↓ { workspaceId, sqlQuery, userId, assignmentId }
[Express Backend]
    ↓ queryController.executeQuery()
[sandboxService]
    ↓ SET search_path TO workspace_schema
[PostgreSQL Sandbox]
    ↓ Validate query (check for DROP, INSERT, etc.)
[PostgreSQL Sandbox]
    ↓ Execute: SELECT * FROM employees
[PostgreSQL Sandbox]
    ↓ Returns: { rows: [...], fields: [...], rowCount: 4 }
[Express Backend]
    ↓ Save to MongoDB UserProgress
[MongoDB - UserProgress Collection]
    ↓ Update: { sqlQuery, lastAttempt, attemptCount++ }
[Express Backend]
    ↓ JSON Response
[React Component]
    ↓ setQueryResult(data)
[User Browser] - Displays results table
```

**Label:** "4. Execute SQL Query"

---

### Step 5: Get Hint (Optional)
```
[User Browser]
    ↓ (clicks Get Hint button)
[AssignmentAttempt Component]
    ↓ POST /api/hint
    ↓ { assignmentId, userQuery }
[Express Backend]
    ↓ hintController.getHint()
[llmService]
    ↓ Build prompt with:
    ↓ - Assignment question
    ↓ - User's SQL query
    ↓ - Table structures
[LLM API (OpenAI/Gemini)]
    ↓ Process prompt with instructions:
    ↓ "Provide hints, not solutions"
[LLM API]
    ↓ Returns: "Have you considered using a WHERE clause?"
[Express Backend]
    ↓ JSON Response
[React Component]
    ↓ setHint(response)
[User Browser] - Displays hint below editor
```

**Label:** "5. Generate Hint via LLM"

---

## Visual Elements to Include

### Symbols
- **Rectangle:** Components/Services
- **Cylinder:** Databases
- **Arrow:** Data flow direction
- **Cloud:** External APIs (LLM)

### Colors (If using colored pens)
- **Blue:** Frontend components
- **Green:** Backend components
- **Orange:** Databases
- **Purple:** External services

### Annotations
- Label each arrow with what data is being sent
- Number each major step (1, 2, 3, 4, 5)
- Show HTTP methods (GET, POST, PUT, DELETE)
- Show database operations (SELECT, INSERT, CREATE)

---

## Key Points to Highlight

1. **Sandbox Isolation**
   - Draw a box around PostgreSQL showing multiple schemas
   - Label: "workspace_user1_assign1_timestamp"
   - Label: "workspace_user2_assign1_timestamp"
   - Show they are isolated

2. **State Management**
   - Show React state flowing between components
   - Highlight: sqlQuery, queryResult, workspaceId

3. **Security Validation**
   - Draw a diamond decision box for query validation
   - "Contains DROP/INSERT?" → Yes → Return error
   - "Contains DROP/INSERT?" → No → Execute query

4. **LLM Prompt Engineering**
   - Show the prompt structure in a text box:
     ```
     Input: Question + UserQuery + TableStructures
     Output: Hint (not solution)
     ```

---

## Simplified Version (Minimum Required)

If time is limited, draw this simplified version:

```
USER
  ↓
FRONTEND (React)
  ↓ [API Calls]
BACKEND (Express)
  ↓ ↓ ↓
  │ │ └─→ LLM API (Hints)
  │ └───→ MongoDB (Assignments, Progress)
  └─────→ PostgreSQL (Query Execution)
```

Then expand each arrow showing:
- What API endpoint is called
- What data is sent
- What data is returned

---

## Tips for Hand Drawing

1. **Use a ruler** for straight lines
2. **Write clearly** - this shows your understanding
3. **Use different colors** if possible
4. **Add legends** explaining symbols
5. **Number the steps** in sequence
6. **Show data formats** (JSON examples)
7. **Include error paths** (what happens when query fails)

---

## What to Submit

1. Clear photo or scan of the hand-drawn diagram
2. Ensure all text is readable
3. Include your name and date
4. Label it: "CipherSQLStudio - Data Flow Diagram"

---

## Evaluation Criteria (What Examiners Look For)

✅ **Clear flow from user action to result**
✅ **All components are labeled**
✅ **Database operations are shown**
✅ **API endpoints are mentioned**
✅ **State updates are indicated**
✅ **Error handling paths are included**
✅ **Sandbox isolation is explained**
✅ **LLM integration is shown**

---

**Remember:** This diagram proves you understand the system architecture, not just copied code. Take your time and make it clear!
