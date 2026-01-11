# Installation Guide for Unraid Dashboard

## For Unraid Servers

### Method 1: Using Docker Compose (Recommended)

1. **Install Docker Compose Plugin**
   - In Unraid, go to Apps
   - Search for "Docker Compose Manager"
   - Install the plugin

2. **Create Project Directory**
   ```bash
   mkdir -p /mnt/user/appdata/unraid-dashboard
   cd /mnt/user/appdata/unraid-dashboard
   ```

3. **Upload Files**
   - Upload all project files to the directory
   - Or clone from git repository

4. **Configure Environment**
   ```bash
   cp .env.example .env
   nano .env
   ```
   Update the database password and other settings.

5. **Update docker-compose.yml**
   ```bash
   nano docker-compose.yml
   ```
   Update all password fields with secure passwords.

6. **Start the Dashboard**
   ```bash
   docker-compose up -d
   ```

7. **Access Dashboard**
   - Open browser to `http://tower:3001`
   - Or use your server IP: `http://192.168.1.x:3001`

### Method 2: Using Unraid Docker Template

1. **Go to Docker Tab**
   - In Unraid web interface, click "Docker"
   - Click "Add Container"

2. **Configure Container Settings**

   **Basic Settings:**
   - Name: `unraid-dashboard`
   - Repository: Build the image first or use pre-built image
   - Network Type: `Bridge`

   **Port Mappings:**
   - Container Port: `3001`
   - Host Port: `3001`
   - Protocol: `TCP`

   **Path Mappings:**
   - Container Path: `/var/run/docker.sock`
   - Host Path: `/var/run/docker.sock`
   - Access Mode: `Read Only`

   **Environment Variables:**
   - `DB_HOST`: `your-mariadb-ip`
   - `DB_PORT`: `3306`
   - `DB_USER`: `unraid`
   - `DB_PASSWORD`: `your_password`
   - `DB_NAME`: `unraid_dashboard`
   - `NODE_ENV`: `production`

3. **Start Container**
   - Click "Apply"
   - Wait for container to start

4. **Access Dashboard**
   - Click the container's WebUI icon
   - Or navigate to `http://tower:3001`

## For Standard Linux Servers

### Prerequisites
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### Installation Steps

1. **Clone or Download Project**
   ```bash
   git clone <repository-url> unraid-dashboard
   cd unraid-dashboard
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   nano .env
   ```

3. **Update docker-compose.yml**
   ```bash
   nano docker-compose.yml
   ```
   Update passwords and configuration.

4. **Build and Start**
   ```bash
   docker-compose up -d --build
   ```

5. **Verify Installation**
   ```bash
   docker-compose ps
   docker-compose logs -f unraid-dashboard
   ```

6. **Access Dashboard**
   ```bash
   http://localhost:3001
   ```

## Using External MariaDB Database

If you already have a MariaDB server:

1. **Create Database and User**
   ```sql
   CREATE DATABASE unraid_dashboard;
   CREATE USER 'unraid'@'%' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON unraid_dashboard.* TO 'unraid'@'%';
   FLUSH PRIVILEGES;
   ```

2. **Update docker-compose.yml**
   Remove the `mariadb` service section:
   ```yaml
   services:
     unraid-dashboard:
       # ... keep this service

     # Remove mariadb service entirely
   ```

3. **Update Environment Variables**
   ```yaml
   environment:
     - DB_HOST=192.168.1.100  # Your MariaDB IP
     - DB_PORT=3306
     - DB_USER=unraid
     - DB_PASSWORD=your_password
     - DB_NAME=unraid_dashboard
   ```

4. **Remove Dependency**
   Delete the `depends_on` section.

5. **Start Dashboard**
   ```bash
   docker-compose up -d
   ```

## Post-Installation

### Verify Everything is Working

1. **Check Container Status**
   ```bash
   docker ps
   ```
   You should see `unraid-dashboard` and `unraid-mariadb` running.

2. **Check Logs**
   ```bash
   docker logs unraid-dashboard
   ```
   Should show: "Backend server running on port 3001"

3. **Test API Endpoints**
   ```bash
   curl http://localhost:3001/api/health
   curl http://localhost:3001/api/system/resources
   curl http://localhost:3001/api/docker/containers
   curl http://localhost:3001/api/database/status
   ```

4. **Access Web Interface**
   - Navigate to `http://your-server-ip:3001`
   - You should see the dashboard with three tabs
   - System Resources tab should show CPU, Memory, Disk info
   - Docker Services tab should list containers
   - Database tab should show connection status

### Troubleshooting

**Container won't start:**
```bash
docker logs unraid-dashboard
docker-compose down
docker-compose up -d
```

**Can't access Docker socket:**
```bash
# Verify socket exists
ls -la /var/run/docker.sock

# Check permissions
sudo chmod 666 /var/run/docker.sock
```

**Database connection fails:**
```bash
# Check MariaDB is running
docker ps | grep mariadb

# Test database connection
docker exec -it unraid-mariadb mysql -u unraid -p
```

**Port already in use:**
```bash
# Find what's using port 3001
netstat -tulpn | grep 3001

# Change port in docker-compose.yml
ports:
  - "8080:3001"  # Use port 8080 instead
```

## Updating

To update the dashboard:

```bash
cd /path/to/unraid-dashboard
docker-compose down
git pull  # If using git
docker-compose up -d --build
```

## Uninstalling

```bash
docker-compose down -v  # -v removes volumes
rm -rf /path/to/unraid-dashboard
```

## Security Recommendations

1. **Change Default Passwords**
   - Update all passwords in docker-compose.yml
   - Use strong, unique passwords

2. **Firewall Configuration**
   - Restrict access to port 3001
   - Only allow local network access

3. **HTTPS Setup** (Optional)
   - Use reverse proxy (nginx, traefik)
   - Add SSL certificate

4. **Regular Updates**
   - Rebuild container monthly
   - Keep base images updated

## Support

Check the README.md for detailed documentation and troubleshooting.
