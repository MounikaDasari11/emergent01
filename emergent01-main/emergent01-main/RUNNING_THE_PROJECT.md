# Running the Project - Complete Guide

## Project Overview
This is a full-stack application with:
- **Frontend**: React with CRACO, Tailwind CSS, and Radix UI components
- **Backend**: FastAPI with MongoDB integration
- **Package Manager**: Supports both Yarn and npm

## Prerequisites
- Node.js (v16 or higher)
- Python (3.8 or higher)
- pip (Python package manager)
- MongoDB connection (configured in `.env` files)

## Quick Start Commands

### Option 1: Using Yarn (Recommended)
```bash
# Backend
cd emergent01/backend
pip install -r requirements.txt
uvicorn server:app --reload

# Frontend (in new terminal)
cd emergent01/frontend
yarn install
yarn start
```

### Option 2: Using npm
```bash
# Backend
cd emergent01/backend
pip install -r requirements.txt
uvicorn server:app --reload

# Frontend (in new terminal)
cd emergent01/frontend
npm install --legacy-peer-deps
npm start
```

## Detailed Step-by-Step Instructions

### 1. Backend Setup (FastAPI)

#### Step 1: Navigate to Backend Directory
```bash
cd emergent01/backend
```

#### Step 2: Install Python Dependencies
```bash
pip install -r requirements.txt
```

#### Step 3: Verify Environment Variables
Ensure you have a `.env` file in the backend directory with:
```
MONGO_URL=your_mongodb_connection_string
DB_NAME=your_database_name
```

#### Step 4: Start the Backend Server
```bash
uvicorn server:app --reload
```

**Expected Output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process [xxxx] using StatReload
INFO:     Started server process [xxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Backend URLs:**
- API Base: http://127.0.0.1:8000/api/
- API Documentation: http://127.0.0.1:8000/docs
- Interactive API Docs: http://127.0.0.1:8000/redoc

### 2. Frontend Setup (React)

#### Step 1: Navigate to Frontend Directory
```bash
cd emergent01/frontend
```

#### Step 2A: Using Yarn (Recommended)
```bash
# Install dependencies
yarn install

# Start development server
yarn start
```

#### Step 2B: Using npm (Alternative)
```bash
# Install dependencies with legacy peer deps
npm install --legacy-peer-deps

# Start development server
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
To create a production build, use yarn build.
```

**Frontend URL:** http://localhost:3000

## Troubleshooting Guide

### Common Issues and Solutions

#### 1. PowerShell Execution Policy Error
**Error:** `npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled`

**Solution:** Use Command Prompt (cmd) instead of PowerShell, or run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### 2. Yarn Not Recognized
**Error:** `yarn : The term 'yarn' is not recognized`

**Solutions:**
- Install Yarn globally: `npm install -g yarn`
- Or use npm instead: `npm install --legacy-peer-deps`

#### 3. Dependency Resolution Conflicts
**Error:** `npm error ERESOLVE unable to resolve dependency tree`

**Solution:** Use the legacy peer deps flag:
```bash
npm install --legacy-peer-deps
```

#### 4. CRACO Not Found
**Error:** `'craco' is not recognized as an internal or external command`

**Solution:** Install CRACO:
```bash
npm install @craco/craco
# or
yarn add @craco/craco
```

#### 5. Backend 404 Errors
**Issue:** Getting 404 when accessing http://127.0.0.1:8000/

**Solution:** The API is prefixed with `/api/`. Use:
- http://127.0.0.1:8000/api/ (API root)
- http://127.0.0.1:8000/docs (API documentation)

#### 6. MongoDB Connection Issues
**Error:** MongoDB connection failures

**Solution:** 
1. Verify your `.env` file has correct `MONGO_URL` and `DB_NAME`
2. Ensure MongoDB is running and accessible
3. Check network connectivity to MongoDB instance

### Environment Setup Verification

#### Check Node.js Installation
```bash
node --version
npm --version
```

#### Check Python Installation
```bash
python --version
pip --version
```

#### Check Yarn Installation (if using)
```bash
yarn --version
```

## Development Workflow

### 1. Starting Development
1. Start backend first: `uvicorn server:app --reload`
2. Start frontend in new terminal: `yarn start` or `npm start`
3. Open http://localhost:3000 in browser

### 2. Making Changes
- Backend changes auto-reload with `--reload` flag
- Frontend changes auto-reload with hot module replacement
- Both servers show compilation status in terminal

### 3. Stopping Servers
- Press `Ctrl+C` in each terminal to stop servers
- Backend and frontend can be stopped independently

## Production Build

### Frontend Production Build
```bash
cd emergent01/frontend
yarn build
# or
npm run build
```

### Backend Production
```bash
cd emergent01/backend
uvicorn server:app --host 0.0.0.0 --port 8000
```

## API Endpoints

### Available Endpoints
- `GET /api/` - Hello World message
- `POST /api/status` - Create status check
- `GET /api/status` - Get all status checks

### Testing API
- Use http://127.0.0.1:8000/docs for interactive testing
- Or use tools like Postman/Insomnia

## File Structure
```
emergent01/
├── backend/
│   ├── server.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── yarn.lock
│   └── .env
└── README.md
```

## Notes
- Backend runs on port 8000
- Frontend runs on port 3000
- Both servers support hot reloading for development
- Use Command Prompt (cmd) on Windows to avoid PowerShell execution policy issues
- The project uses CRACO for enhanced Create React App configuration 