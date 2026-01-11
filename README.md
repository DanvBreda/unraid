# Unraid Dashboard

A responsive web dashboard for monitoring Unraid system resources and Docker services with MariaDB database connectivity.

## Features

- **System Resource Monitoring**
  - CPU usage and specifications
  - Memory usage and statistics
  - Disk usage across all mounted filesystems
  - Network interface statistics

- **Docker Container Management**
  - View all Docker containers (running and stopped)
  - Monitor CPU and memory usage per container
  - Start, stop, and restart containers
  - View container ports and network configuration

- **MariaDB Database Integration**
  - Connection to external MariaDB database
  - Database health monitoring
  - Query execution capabilities

- **Responsive Design**
  - Optimized for desktop browsers
  - Mobile-friendly interface for iPhone and other devices
  - Auto-refreshing dashboard every 5 seconds

## Prerequisites

- Docker and Docker Compose installed
- Access to Docker socket (`/var/run/docker.sock`)
- For Unraid: Docker and Docker Compose plugins installed

## Quick Start

### 1. Clone or Download

Download this project to your Unraid server or any Docker host.

### 2. Configure Environment

Copy the example environment file and customize it:

```bash
cp .env.example .env
```

Edit `.env` and update the database credentials:

```env
DB_PASSWORD=your_secure_password_here
```

### 3. Update docker-compose.yml

Edit `docker-compose.yml` and update the database passwords:

```yaml
environment:
  - DB_PASSWORD=your_secure_password_here
  - MYSQL_PASSWORD=your_secure_password_here
  - MYSQL_ROOT_PASSWORD=root_password_here
```

### 4. Build and Run

```bash
docker-compose up -d
```

### 5. Access the Dashboard

Open your browser and navigate to:
- `http://your-server-ip:3001`
- On Unraid: `http://tower:3001` (or your server hostname)

## Configuration

### Environment Variables

#### Backend Configuration

- `NODE_ENV` - Environment mode (production/development)
- `PORT` - Server port (default: 3001)

#### Database Configuration

- `DB_HOST` - MariaDB host (default: mariadb)
- `DB_PORT` - MariaDB port (default: 3306)
- `DB_USER` - Database username
- `DB_PASSWORD` - Database password
- `DB_NAME` - Database name

### Using External MariaDB Database

To connect to an existing MariaDB instance:

1. Update `docker-compose.yml` to remove the `mariadb` service
2. Update the `DB_HOST` environment variable to point to your external database
3. Ensure the database is accessible from the Docker network
4. Remove the `depends_on` section for mariadb

Example configuration for external database:

```yaml
services:
  unraid-dashboard:
    environment:
      - DB_HOST=192.168.1.100  # Your external MariaDB IP
      - DB_PORT=3306
      - DB_USER=unraid
      - DB_PASSWORD=your_password
      - DB_NAME=unraid_dashboard
```

## Docker Socket Security

This dashboard requires access to the Docker socket to monitor containers. The socket is mounted as read-only (`:ro`) for security.

On Unraid, ensure the Docker socket is accessible:
```
/var/run/docker.sock:/var/run/docker.sock:ro
```

## Port Configuration

Default ports:
- **3001** - Dashboard web interface
- **3306** - MariaDB (if using included database)

To change the web port, update `docker-compose.yml`:

```yaml
ports:
  - "8080:3001"  # Access dashboard on port 8080
```

## Development

### Running Locally

1. Install dependencies:

```bash
cd backend && npm install
cd ../frontend && npm install
```

2. Start backend:

```bash
cd backend
npm start
```

3. Start frontend (in another terminal):

```bash
cd frontend
npm start
```

4. Access at `http://localhost:3000`

### Building for Production

```bash
cd frontend
npm run build
```

The build output will be in `frontend/build/`.

## Unraid Template

To add this to Unraid's template system, create a template XML file with these settings:

- **Repository**: `your-dockerhub-username/unraid-dashboard`
- **Network Type**: Bridge
- **Port**: 3001 → 3001
- **Path**: `/var/run/docker.sock` → `/var/run/docker.sock` (Read-Only)
- **Environment Variables**: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME

## API Endpoints

### System Resources
- `GET /api/system/resources` - Get CPU, memory, disk, and network stats
- `GET /api/system/uptime` - Get system uptime

### Docker Containers
- `GET /api/docker/containers` - List all containers with stats
- `GET /api/docker/containers/:id` - Get specific container details
- `POST /api/docker/containers/:id/start` - Start a container
- `POST /api/docker/containers/:id/stop` - Stop a container
- `POST /api/docker/containers/:id/restart` - Restart a container

### Database
- `GET /api/database/status` - Check database connection
- `GET /api/database/query?sql=SELECT 1` - Execute SELECT query
- `POST /api/database/execute` - Execute any SQL query

## Troubleshooting

### Cannot connect to Docker socket

**Error**: `Error: connect EACCES /var/run/docker.sock`

**Solution**: Ensure the Docker socket is mounted and accessible. On Unraid, verify the path mapping in your container settings.

### Database connection failed

**Error**: `Error connecting to MariaDB`

**Solution**:
1. Verify database credentials in docker-compose.yml
2. Ensure MariaDB container is running: `docker ps`
3. Check network connectivity between containers
4. Verify database exists and user has permissions

### Dashboard not loading

**Solution**:
1. Check container logs: `docker logs unraid-dashboard`
2. Verify port 3001 is not in use: `netstat -tulpn | grep 3001`
3. Ensure firewall allows port 3001

### Mobile view not working

**Solution**: Ensure you're accessing via HTTPS or the local network. Some mobile browsers restrict HTTP connections.

## Security Considerations

1. **Change default passwords** in docker-compose.yml before deployment
2. **Use strong passwords** for database credentials
3. **Restrict network access** using firewall rules if exposed to the internet
4. **Keep Docker socket read-only** to prevent container manipulation
5. **Regular updates** - rebuild container periodically for security patches

## License

MIT License - Feel free to modify and distribute.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Docker logs
3. Verify environment configuration
4. Check network connectivity

## Credits

Built with:
- React 18
- Node.js + Express
- Dockerode (Docker API client)
- systeminformation (System monitoring)
- MariaDB/MySQL2
