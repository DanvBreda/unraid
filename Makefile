.PHONY: build start stop restart logs clean install dev help

help:
	@echo "Unraid Dashboard - Available Commands:"
	@echo ""
	@echo "  make build     - Build Docker images"
	@echo "  make start     - Start all containers"
	@echo "  make stop      - Stop all containers"
	@echo "  make restart   - Restart all containers"
	@echo "  make logs      - View container logs"
	@echo "  make clean     - Stop and remove all containers and volumes"
	@echo "  make install   - Install dependencies locally"
	@echo "  make dev       - Run in development mode"
	@echo ""

build:
	@echo "Building Docker images..."
	docker-compose build

start:
	@echo "Starting containers..."
	docker-compose up -d
	@echo "Dashboard available at http://localhost:3001"

stop:
	@echo "Stopping containers..."
	docker-compose down

restart:
	@echo "Restarting containers..."
	docker-compose restart

logs:
	docker-compose logs -f unraid-dashboard

clean:
	@echo "Cleaning up containers and volumes..."
	docker-compose down -v
	@echo "Cleanup complete"

install:
	@echo "Installing backend dependencies..."
	cd backend && npm install
	@echo "Installing frontend dependencies..."
	cd frontend && npm install
	@echo "Dependencies installed"

dev:
	@echo "Starting development servers..."
	@echo "Make sure to run 'make install' first"
	@echo "Backend: http://localhost:3001"
	@echo "Frontend: http://localhost:3000"
	npm run dev
