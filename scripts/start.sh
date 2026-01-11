#!/bin/bash

# Unraid Dashboard Start Script

echo "================================================"
echo "       Unraid Dashboard Deployment"
echo "================================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed"
    echo "Please install Docker first: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "Error: Docker Compose is not installed"
    echo "Please install Docker Compose first"
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "Warning: .env file not found"
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo ""
    echo "Please edit .env file and update your passwords!"
    echo "Run: nano .env"
    echo ""
    read -p "Press Enter after updating .env file..."
fi

# Check if docker-compose.yml exists
if [ ! -f docker-compose.yml ]; then
    echo "Error: docker-compose.yml not found"
    exit 1
fi

echo "Building Docker images..."
docker-compose build

if [ $? -ne 0 ]; then
    echo "Error: Failed to build Docker images"
    exit 1
fi

echo ""
echo "Starting containers..."
docker-compose up -d

if [ $? -ne 0 ]; then
    echo "Error: Failed to start containers"
    exit 1
fi

echo ""
echo "================================================"
echo "       Deployment Complete!"
echo "================================================"
echo ""
echo "Dashboard URL: http://localhost:3001"
echo ""
echo "Useful commands:"
echo "  docker-compose ps        - View running containers"
echo "  docker-compose logs -f   - View logs"
echo "  docker-compose stop      - Stop containers"
echo "  docker-compose down      - Stop and remove containers"
echo ""
echo "Waiting for services to be ready..."
sleep 5

# Check if containers are running
if docker-compose ps | grep -q "Up"; then
    echo ""
    echo "✓ Services are running!"
    echo ""
    echo "Testing API endpoints..."

    # Test health endpoint
    if curl -s http://localhost:3001/api/health > /dev/null; then
        echo "✓ API is responding"
    else
        echo "⚠ API is not responding yet, it may still be starting..."
    fi
else
    echo ""
    echo "⚠ Warning: Some containers may not be running"
    echo "Check logs with: docker-compose logs"
fi

echo ""
echo "================================================"
