# Quick Start Guide

Get your Unraid Dashboard up and running in 5 minutes!

## Prerequisites

- Docker installed
- Docker Compose installed
- Access to Docker socket (`/var/run/docker.sock`)

## Installation (3 Steps)

### Step 1: Configure Environment

```bash
# Copy environment template
cp .env.example .env

# Edit and update passwords
nano .env
```

Update these values in `.env`:
```env
DB_PASSWORD=your_secure_password_here
```

### Step 2: Update Docker Compose

Edit `docker-compose.yml` and change passwords:

```yaml
environment:
  - DB_PASSWORD=your_secure_password_here
  - MYSQL_PASSWORD=your_secure_password_here
  - MYSQL_ROOT_PASSWORD=root_password_here
```

### Step 3: Start the Dashboard

**Option A: Using the start script**
```bash
./scripts/start.sh
```

**Option B: Using docker-compose directly**
```bash
docker-compose up -d --build
```

**Option C: Using Makefile**
```bash
make build
make start
```

## Access Your Dashboard

Open your browser and navigate to:
- `http://localhost:3001` (local machine)
- `http://your-server-ip:3001` (remote access)
- `http://tower:3001` (on Unraid)

## Verify Installation

Check that containers are running:
```bash
docker-compose ps
```

You should see:
- `unraid-dashboard` - Up
- `unraid-mariadb` - Up

View logs:
```bash
docker-compose logs -f unraid-dashboard
```

## Features Overview

### System Resources Tab
- CPU usage and specifications
- Memory usage statistics
- Disk usage for all mounted volumes
- Network interface statistics
- Auto-refresh every 5 seconds

### Docker Services Tab
- View all containers (running and stopped)
- Real-time CPU and memory usage per container
- Start, stop, restart containers with one click
- View container ports and status

### Database Tab
- Check MariaDB connection status
- View connection information
- Test database connectivity

## Responsive Design

The dashboard automatically adapts to your screen size:
- **Desktop**: Full multi-column layout
- **Tablet**: Responsive grid layout
- **iPhone/Mobile**: Single-column stacked layout

## Common Commands

```bash
# View logs
docker-compose logs -f

# Stop dashboard
docker-compose stop

# Restart dashboard
docker-compose restart

# Stop and remove everything
docker-compose down

# Stop and remove including volumes
docker-compose down -v

# Rebuild after changes
docker-compose up -d --build
```

## Troubleshooting

### Container won't start
```bash
docker-compose logs unraid-dashboard
```

### Can't access Docker socket
```bash
ls -la /var/run/docker.sock
```

### Database connection fails
```bash
docker-compose logs mariadb
```

### Port already in use
Change port in `docker-compose.yml`:
```yaml
ports:
  - "8080:3001"  # Use different port
```

## Next Steps

1. **Customize**: Edit dashboard settings as needed
2. **Secure**: Change default passwords
3. **Explore**: Check out the API endpoints in README.md
4. **Integrate**: Connect to your existing MariaDB if needed

## Need Help?

- Read the full [README.md](README.md)
- Check [INSTALL.md](INSTALL.md) for detailed instructions
- Review logs: `docker-compose logs -f`

## Uninstall

To completely remove the dashboard:
```bash
docker-compose down -v
rm -rf /path/to/unraid-dashboard
```

---

**Enjoy your Unraid Dashboard!** 🚀
