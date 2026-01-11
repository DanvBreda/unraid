# Project Structure

Complete overview of the Unraid Dashboard project.

## Directory Structure

```
unraid-dashboard/
├── backend/                    # Node.js/Express backend
│   ├── db/
│   │   └── connection.js      # MariaDB connection pool
│   ├── routes/
│   │   ├── docker.js          # Docker API endpoints
│   │   ├── system.js          # System resource endpoints
│   │   └── database.js        # Database status endpoints
│   ├── package.json
│   └── server.js              # Main backend server
│
├── frontend/                   # React frontend application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── SystemResources.js
│   │   │   ├── DockerContainers.js
│   │   │   └── DatabaseStatus.js
│   │   ├── services/
│   │   │   └── api.js         # API client
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── index.css
│   │   │   ├── SystemResources.css
│   │   │   ├── DockerContainers.css
│   │   │   └── DatabaseStatus.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── scripts/
│   ├── start.sh               # Deployment script
│   └── init-db.sql            # Database initialization
│
├── Dockerfile                 # Multi-stage Docker build
├── docker-compose.yml         # Docker Compose configuration
├── .dockerignore
├── .gitignore
├── .env.example               # Environment template
├── package.json               # Root package.json
├── Makefile                   # Build automation
├── README.md                  # Full documentation
├── INSTALL.md                 # Installation guide
├── QUICKSTART.md              # Quick start guide
└── PROJECT_STRUCTURE.md       # This file
```

## Component Overview

### Backend (Node.js + Express)

**server.js**
- Main application entry point
- Initializes database connection
- Serves static frontend in production
- Configures API routes

**routes/docker.js**
- `GET /api/docker/containers` - List all containers with stats
- `GET /api/docker/containers/:id` - Get container details
- `POST /api/docker/containers/:id/:action` - Control containers (start/stop/restart)
- Uses Dockerode library to interact with Docker API

**routes/system.js**
- `GET /api/system/resources` - Get CPU, memory, disk, network stats
- `GET /api/system/uptime` - Get system uptime
- Uses systeminformation library for system metrics

**routes/database.js**
- `GET /api/database/status` - Check database connection
- `GET /api/database/query` - Execute SELECT queries
- `POST /api/database/execute` - Execute any SQL query

**db/connection.js**
- MySQL2 connection pool
- Handles database initialization
- Provides connection interface

### Frontend (React)

**App.js**
- Main application component
- Tab navigation (System/Docker/Database)
- Auto-refresh every 5 seconds

**components/SystemResources.js**
- Displays CPU usage and specifications
- Shows memory statistics with progress bars
- Displays disk usage for all volumes
- Shows network interface statistics
- Responsive grid layout

**components/DockerContainers.js**
- Lists all Docker containers
- Shows container status (running/stopped)
- Displays CPU and memory usage per container
- Allows start/stop/restart actions
- Shows container ports and network info

**components/DatabaseStatus.js**
- Shows MariaDB connection status
- Displays connection information
- Allows testing database connectivity

**services/api.js**
- Axios-based API client
- Centralized API calls
- Configurable base URL

**styles/**
- Responsive CSS for desktop and mobile
- Dark theme optimized for Unraid
- Gradient color schemes
- Mobile-first design approach

## Docker Configuration

### Dockerfile
Multi-stage build:
1. **Stage 1**: Build React frontend
   - Install dependencies
   - Create optimized production build
2. **Stage 2**: Setup backend
   - Install backend dependencies
   - Copy built frontend
   - Configure non-root user
   - Expose port 3001

### docker-compose.yml
Two services:
1. **unraid-dashboard**
   - Main application container
   - Mounts Docker socket
   - Connects to MariaDB
   - Exposes port 3001

2. **mariadb**
   - Database container
   - Persistent volume storage
   - Exposed port 3306
   - Pre-configured database and user

## Key Features

### System Monitoring
- Real-time CPU usage and specifications
- Memory usage tracking
- Disk space monitoring for all volumes
- Network interface statistics
- Auto-refresh every 5 seconds

### Docker Management
- View all containers (running and stopped)
- Real-time resource usage per container
- Container control (start/stop/restart)
- Port and network information
- Container state indicators

### Database Integration
- MariaDB connection management
- Connection status monitoring
- Query execution capabilities
- Sample database schema included

### Responsive Design
- Desktop-optimized layout
- Tablet-friendly interface
- iPhone/mobile responsive
- Touch-friendly controls
- Adaptive grid layouts

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Dockerode** - Docker API client
- **systeminformation** - System metrics
- **MySQL2** - MariaDB/MySQL client
- **dotenv** - Environment configuration
- **cors** - Cross-origin requests

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design
- **React Scripts** - Build tooling

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Multi-stage builds** - Optimized images

## Configuration

### Environment Variables

**Backend:**
- `NODE_ENV` - Environment mode
- `PORT` - Server port (default: 3001)

**Database:**
- `DB_HOST` - Database host
- `DB_PORT` - Database port
- `DB_USER` - Database username
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name

**Frontend (development):**
- `REACT_APP_API_URL` - Backend API URL
- `REACT_APP_DB_HOST` - Database host (for display)
- `REACT_APP_DB_PORT` - Database port (for display)
- `REACT_APP_DB_NAME` - Database name (for display)

## API Endpoints

### System Resources
```
GET /api/system/resources
GET /api/system/uptime
```

### Docker Containers
```
GET /api/docker/containers
GET /api/docker/containers/:id
POST /api/docker/containers/:id/start
POST /api/docker/containers/:id/stop
POST /api/docker/containers/:id/restart
```

### Database
```
GET /api/database/status
GET /api/database/query?sql=SELECT 1
POST /api/database/execute
```

### Health Check
```
GET /api/health
```

## Security Features

1. **Docker Socket**: Mounted read-only (`:ro`)
2. **Non-root User**: Container runs as non-root user (nodejs:1001)
3. **Environment Variables**: Sensitive data in env vars
4. **CORS**: Configured for cross-origin requests
5. **Input Validation**: Basic validation on API endpoints

## Build Process

### Development Mode
```bash
# Backend: Port 3001
cd backend && npm start

# Frontend: Port 3000
cd frontend && npm start
```

### Production Build
```bash
# Frontend build
cd frontend && npm run build

# Docker build
docker-compose build

# Start containers
docker-compose up -d
```

## Customization Points

1. **Refresh Interval**: Change in `App.js` (default: 5000ms)
2. **Port**: Update in `docker-compose.yml`
3. **Theme Colors**: Modify CSS files
4. **API Timeout**: Change in `services/api.js`
5. **Database Schema**: Add tables in `scripts/init-db.sql`

## Performance Considerations

- Frontend auto-refreshes every 5 seconds
- Docker stats calculated on each request
- Database connection pooling (max 10 connections)
- Multi-stage Docker build for smaller image size
- Static file serving in production
- Efficient CSS with minimal dependencies

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive breakpoints: 768px, 480px
- CSS Grid and Flexbox support required

## Future Enhancement Ideas

- Real-time WebSocket updates
- Historical data charts
- Alert notifications
- Container log viewer
- Volume management
- User authentication
- Custom dashboard widgets
- Export data functionality
- Dark/light theme toggle
- Container creation wizard

---

**Note**: This is a complete, production-ready dashboard for monitoring Unraid systems with Docker integration and MariaDB connectivity.
