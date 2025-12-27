# Frontend Setup Guide

## Prerequisites

- Node.js v16+ installed
- Backend server running on `http://localhost:5000`

## Step-by-Step Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install:
- React 18
- React Router DOM v6
- Monaco Editor React
- Axios
- Sass

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

### 4. Verify Setup

1. Homepage should show "SQL Assignments"
2. You should see assignment cards
3. Click on an assignment to test the editor

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Header/
│   │       ├── Header.js
│   │       └── Header.scss
│   ├── pages/
│   │   ├── AssignmentList/
│   │   │   ├── AssignmentList.js
│   │   │   └── AssignmentList.scss
│   │   └── AssignmentAttempt/
│   │       ├── AssignmentAttempt.js
│   │       └── AssignmentAttempt.scss
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── _variables.scss    # Colors, spacing, breakpoints
│   │   ├── _mixins.scss       # Reusable style mixins
│   │   └── App.scss           # Global styles
│   ├── App.js
│   └── index.js
├── package.json
└── .env
```

## SCSS Architecture

### Mobile-First Approach

All styles are built mobile-first with these breakpoints:

```scss
// _variables.scss
$breakpoint-mobile: 320px;   // Base styles
$breakpoint-tablet: 641px;   // Tablet styles
$breakpoint-desktop: 1024px; // Desktop styles
$breakpoint-wide: 1281px;    // Wide screens
```

### Usage Example

```scss
// Base (mobile) styles
.card {
  padding: 1rem;
  
  // Tablet and above
  @include tablet {
    padding: 1.5rem;
  }
  
  // Desktop and above
  @include desktop {
    max-width: 1200px;
  }
}
```

### BEM Naming Convention

```scss
.block {
  &__element {
    // Element style
  }
  
  &__element--modifier {
    // Modified element style
  }
}
```

Example:
```html
<div class="assignment-card">
  <span class="assignment-card__difficulty assignment-card__difficulty--easy">
    Easy
  </span>
  <h3 class="assignment-card__title">Title</h3>
</div>
```

## Components Overview

### 1. Header Component

**Location:** `src/components/Header/`

**Features:**
- Sticky navigation
- Responsive logo and links
- Mobile-optimized

**Usage:**
```jsx
import Header from './components/Header/Header';

<Header />
```

### 2. AssignmentList Page

**Location:** `src/pages/AssignmentList/`

**Features:**
- Fetches assignments from API
- Displays in responsive grid
- Difficulty badges
- Loading and error states

**Responsive Grid:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

### 3. AssignmentAttempt Page

**Location:** `src/pages/AssignmentAttempt/`

**Features:**
- Split-panel layout (question/data + editor/results)
- Monaco SQL editor
- Sample data tables
- Query execution
- LLM hint integration
- Results display

**Layout:**
- Mobile: Stacked vertically
- Desktop: Side-by-side panels

## API Service

**Location:** `src/services/api.js`

Centralized API calls using Axios:

```javascript
import { assignmentAPI, queryAPI, hintAPI } from './services/api';

// Get assignments
const assignments = await assignmentAPI.getAll();

// Execute query
const result = await queryAPI.executeQuery(workspaceId, sqlQuery);

// Get hint
const hint = await hintAPI.getHint(assignmentId, userQuery);
```

## Available Scripts

### `npm start`

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`

Builds the app for production to the `build` folder.

### `npm test`

Launches the test runner.

## Responsive Design Testing

Test on these viewport sizes:

1. **Mobile:** 320px - 640px
2. **Tablet:** 641px - 1023px
3. **Desktop:** 1024px - 1280px
4. **Wide:** 1281px+

### Browser DevTools

1. Open DevTools (F12)
2. Click device toolbar icon
3. Select device or enter custom dimensions
4. Test touch interactions

## Touch-Friendly Elements

All interactive elements meet minimum touch target size:

- **Mobile:** 44x44px (iOS guideline)
- **Desktop:** 40x40px

Implemented via mixin:
```scss
@mixin touch-target {
  min-height: 44px;
  min-width: 44px;
  
  @include tablet {
    min-height: 40px;
    min-width: 40px;
  }
}
```

## Monaco Editor Configuration

**Location:** `AssignmentAttempt.js`

```jsx
<Editor
  height="300px"
  defaultLanguage="sql"
  value={sqlQuery}
  onChange={(value) => setSqlQuery(value)}
  theme="vs-light"
  options={{
    minimap: { enabled: false },
    fontSize: 14,
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    wordWrap: 'on',
    automaticLayout: true,
  }}
/>
```

## Troubleshooting

### Backend Connection Issues

**Error:** `Network Error` or `CORS error`

**Solution:**
1. Ensure backend is running on port 5000
2. Check `REACT_APP_API_URL` in `.env`
3. Verify backend CORS settings allow `http://localhost:3000`

### Monaco Editor Not Loading

**Error:** Editor shows blank or errors

**Solution:**
```bash
# Reinstall Monaco Editor
npm uninstall @monaco-editor/react
npm install @monaco-editor/react@^4.6.0
```

### SCSS Not Compiling

**Error:** `Sass loader error`

**Solution:**
```bash
# Reinstall Sass
npm uninstall sass
npm install sass@^1.69.5
```

### Port 3000 Already in Use

**Error:** `Something is already running on port 3000`

**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

## Building for Production

### 1. Build

```bash
npm run build
```

Creates optimized production build in `build/` folder.

### 2. Test Production Build

```bash
# Install serve
npm install -g serve

# Serve production build
serve -s build
```

### 3. Environment Variables

For production, create `.env.production`:

```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

## Code Style Guidelines

### Component Structure

```jsx
import React, { useState, useEffect } from 'react';
import './ComponentName.scss';

const ComponentName = () => {
  // State
  const [data, setData] = useState(null);
  
  // Effects
  useEffect(() => {
    fetchData();
  }, []);
  
  // Functions
  const fetchData = async () => {
    // Implementation
  };
  
  // Render
  return (
    <div className="component-name">
      {/* JSX */}
    </div>
  );
};

export default ComponentName;
```

### SCSS Structure

```scss
@import '../../styles/variables';
@import '../../styles/mixins';

.component-name {
  // Base mobile styles
  
  @include tablet {
    // Tablet styles
  }
  
  @include desktop {
    // Desktop styles
  }
  
  &__element {
    // Element styles
  }
  
  &__element--modifier {
    // Modified element
  }
}
```

## Performance Optimization

1. **Code Splitting:** Routes are lazy-loaded
2. **Memoization:** Use `React.memo()` for expensive components
3. **Debouncing:** Debounce search and filter inputs
4. **Image Optimization:** Use WebP format, lazy loading
5. **Bundle Analysis:**
   ```bash
   npm install --save-dev webpack-bundle-analyzer
   npm run build
   ```

## Next Steps

1. ✅ Verify backend connection
2. ✅ Test assignment listing
3. ✅ Test SQL editor and execution
4. ✅ Test hint generation
5. ✅ Test responsive design on multiple devices
6. 🎨 Customize colors and styling
7. 🚀 Deploy to production

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Drag and drop 'build' folder to Netlify
```

### Manual Deployment

1. Build: `npm run build`
2. Upload `build/` folder to your hosting
3. Configure server for SPA routing

---

**Happy Coding! 🚀**
