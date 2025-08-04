# Codebase Overview & Setup Guide

## Project Architecture

This is a **full-stack web application** built with modern technologies, featuring a microservices architecture with separate frontend and backend services.

### Technology Stack

#### Frontend
- **Framework**: React 19.0.0 (Latest)
- **Build Tool**: CRACO (Create React App Configuration Override)
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI (Comprehensive component library)
- **Package Manager**: Yarn (with npm fallback support)
- **Development Server**: React Scripts with CRACO enhancement

#### Backend
- **Framework**: FastAPI 0.110.1 (Modern Python web framework)
- **Database**: MongoDB (NoSQL database)
- **ORM**: Motor (Async MongoDB driver)
- **Authentication**: JWT tokens with python-jose
- **Validation**: Pydantic models
- **Server**: Uvicorn (ASGI server)

#### Development Tools
- **Linting**: ESLint, Black, isort, flake8, mypy
- **Testing**: Pytest
- **Environment**: Python dotenv for configuration
- **CORS**: Cross-origin resource sharing enabled

## Project Structure

```
emergent01/
├── .git/                          # Git repository
├── .emergent/                     # Emergent-specific configuration
├── backend/                       # FastAPI backend service
│   ├── server.py                  # Main FastAPI application
│   ├── requirements.txt           # Python dependencies
│   └── .env                      # Backend environment variables
├── frontend/                      # React frontend application
│   ├── src/                       # React source code
│   ├── public/                    # Static assets
│   ├── package.json              # Node.js dependencies & scripts
│   ├── yarn.lock                 # Yarn lock file
│   ├── tailwind.config.js        # Tailwind CSS configuration
│   ├── craco.config.js           # CRACO configuration
│   ├── components.json           # UI components configuration
│   └── .env                      # Frontend environment variables
├── tests/                         # Test files
├── test_result.md                # Test results documentation
├── README.md                     # Project overview
├── RUNNING_THE_PROJECT.md        # How to run the project
└── CODEBASE_OVERVIEW.md          # This file
```

## Backend Architecture

### FastAPI Application (`server.py`)

#### Key Features:
- **Async/Await Support**: Full asynchronous programming model
- **Automatic API Documentation**: Swagger UI at `/docs`
- **CORS Middleware**: Cross-origin requests enabled
- **MongoDB Integration**: Async database operations
- **Pydantic Models**: Request/response validation

#### API Structure:
```python
# Main app without prefix
app = FastAPI()

# API router with /api prefix
api_router = APIRouter(prefix="/api")

# Available endpoints:
# GET /api/ - Hello World
# POST /api/status - Create status check
# GET /api/status - Get all status checks
```

#### Data Models:
```python
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
```

#### Database Configuration:
- **Driver**: Motor (async MongoDB driver)
- **Connection**: Environment-based configuration
- **Collections**: `status_checks` for status tracking

### Environment Variables (Backend)
Required in `backend/.env`:
```env
MONGO_URL=your_mongodb_connection_string
DB_NAME=your_database_name
```

## Frontend Architecture

### React Application Structure

#### Key Technologies:
- **React 19**: Latest React with concurrent features
- **CRACO**: Enhanced Create React App configuration
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **React Router**: Client-side routing
- **React Hook Form**: Form handling with validation

#### Component Libraries:
- **Radix UI Components**: 25+ accessible components
- **Lucide React**: Icon library
- **Sonner**: Toast notifications
- **React Day Picker**: Date picker component

#### Styling System:
- **Tailwind CSS**: Utility classes for styling
- **Class Variance Authority**: Component variant management
- **Tailwind Merge**: Class merging utilities
- **CSS Animations**: Tailwind CSS animations

### Build Configuration

#### CRACO Configuration (`craco.config.js`):
- Enhanced webpack configuration
- Custom build optimizations
- Development server enhancements

#### Tailwind Configuration (`tailwind.config.js`):
- Custom color schemes
- Component-specific styling
- Animation configurations

#### Package Management:
- **Primary**: Yarn (faster, more reliable)
- **Fallback**: npm with `--legacy-peer-deps`
- **Lock Files**: `yarn.lock` for dependency resolution

## Development Setup

### Prerequisites Installation

#### 1. Node.js & npm
```bash
# Download from https://nodejs.org/
# Verify installation:
node --version
npm --version
```

#### 2. Python & pip
```bash
# Download from https://python.org/
# Verify installation:
python --version
pip --version
```

#### 3. Yarn (Optional but Recommended)
```bash
npm install -g yarn
yarn --version
```

#### 4. MongoDB
- Local installation or cloud service (MongoDB Atlas)
- Connection string for backend configuration

### Environment Configuration

#### Backend Environment (`backend/.env`):
```env
MONGO_URL=mongodb://localhost:27017/your_database
DB_NAME=your_database_name
```

#### Frontend Environment (`frontend/.env`):
```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Development Workflow

### 1. Initial Setup
```bash
# Backend
cd emergent01/backend
pip install -r requirements.txt

# Frontend
cd emergent01/frontend
yarn install
```

### 2. Development Mode
```bash
# Terminal 1 - Backend
cd emergent01/backend
uvicorn server:app --reload

# Terminal 2 - Frontend
cd emergent01/frontend
yarn start
```

### 3. Testing
```bash
# Backend tests
cd emergent01/backend
pytest

# Frontend tests
cd emergent01/frontend
yarn test
```

## API Documentation

### Interactive Documentation
- **Swagger UI**: http://127.0.0.1:8000/docs
- **ReDoc**: http://127.0.0.1:8000/redoc

### Available Endpoints

#### Status Management
```http
GET /api/status
POST /api/status
```

#### Health Check
```http
GET /api/
```

### Request/Response Examples

#### Create Status Check
```http
POST /api/status
Content-Type: application/json

{
  "client_name": "example-client"
}
```

#### Get Status Checks
```http
GET /api/status
```

## Deployment Considerations

### Frontend Production Build
```bash
cd emergent01/frontend
yarn build
```

### Backend Production
```bash
cd emergent01/backend
uvicorn server:app --host 0.0.0.0 --port 8000
```

### Environment Variables
- Production environment variables
- Database connection strings
- API keys and secrets

## Troubleshooting Common Issues

### Dependency Conflicts
- **Issue**: `ERESOLVE unable to resolve dependency tree`
- **Solution**: Use `npm install --legacy-peer-deps`

### PowerShell Execution Policy
- **Issue**: npm scripts blocked
- **Solution**: Use Command Prompt or adjust execution policy

### MongoDB Connection
- **Issue**: Connection timeouts
- **Solution**: Verify connection string and network access

### Port Conflicts
- **Issue**: Ports 3000 or 8000 already in use
- **Solution**: Change ports or stop conflicting services

## Code Quality & Standards

### Backend Standards
- **Linting**: Black, isort, flake8
- **Type Checking**: mypy
- **Testing**: pytest
- **Code Format**: PEP 8 compliance

### Frontend Standards
- **Linting**: ESLint
- **Code Format**: Prettier (via CRACO)
- **Testing**: React Testing Library
- **Accessibility**: Radix UI components

## Performance Optimizations

### Frontend
- **Code Splitting**: React.lazy for route-based splitting
- **Bundle Optimization**: CRACO webpack optimizations
- **Image Optimization**: WebP format support
- **Caching**: Service worker implementation ready

### Backend
- **Async Operations**: Full async/await support
- **Database Optimization**: Indexed queries
- **Caching**: Redis integration ready
- **Load Balancing**: Horizontal scaling support

## Security Considerations

### Backend Security
- **CORS**: Configured for development
- **Input Validation**: Pydantic models
- **Authentication**: JWT token support
- **Database**: Parameterized queries

### Frontend Security
- **Environment Variables**: REACT_APP_ prefix
- **HTTPS**: Production requirement
- **Content Security Policy**: Configurable
- **XSS Protection**: React built-in protection

## Monitoring & Logging

### Backend Logging
- **Logging Level**: INFO
- **Format**: Structured logging
- **Output**: Console and file logging ready

### Frontend Monitoring
- **Error Boundaries**: React error handling
- **Performance**: React DevTools integration
- **Analytics**: Ready for integration

## Future Enhancements

### Planned Features
- **Real-time Updates**: WebSocket integration
- **File Upload**: Multipart file handling
- **Advanced Authentication**: OAuth integration
- **Caching Layer**: Redis implementation
- **Microservices**: Service decomposition
- **Containerization**: Docker support
- **CI/CD**: Automated deployment pipeline

### Scalability Considerations
- **Database Sharding**: MongoDB cluster support
- **Load Balancing**: Multiple backend instances
- **CDN Integration**: Static asset optimization
- **API Gateway**: Request routing and rate limiting 