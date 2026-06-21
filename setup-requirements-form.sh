#!/bin/bash

# Website Studio - Requirements Form Setup Script
# This script sets up everything needed to run the requirements form system

set -e

echo "🚀 Website Studio - Requirements Form Setup"
echo "==========================================="

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created (please update with your values)"
fi

# Check Node.js installation
echo "🔍 Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi
echo "✅ Node.js version: $(node --version)"

# Check Docker installation
echo "🔍 Checking Docker..."
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is not installed. MySQL setup will require manual setup."
else
    echo "✅ Docker is installed: $(docker --version)"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."

echo "  - Installing shared packages..."
cd packages/shared && npm install && cd ../..

echo "  - Installing backend packages..."
cd packages/backend && npm install && cd ../..

echo "  - Installing frontend packages..."
cd packages/frontend && npm install && cd ../..

echo "✅ All dependencies installed"

# Setup database
echo ""
echo "🗄️  Setting up database..."

if command -v docker &> /dev/null; then
    echo "  - Starting MySQL in Docker..."
    docker-compose -f docker-compose.override.yml up -d mysql
    
    echo "  - Waiting for MySQL to be ready..."
    sleep 5
    
    echo "  - Initializing database schema..."
    docker exec -i website-studio-mysql mysql -u website_studio -psecure_password_123 website_studio < database/schema.sql
    echo "✅ Database initialized"
else
    echo "⚠️  Please set up MySQL manually:"
    echo "  1. Create database: CREATE DATABASE website_studio;"
    echo "  2. Create user: CREATE USER 'website_studio'@'localhost' IDENTIFIED BY 'secure_password_123';"
    echo "  3. Import schema: mysql -u website_studio -p website_studio < database/schema.sql"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 Next steps:"
echo "  1. Backend: cd packages/backend && npm run dev"
echo "  2. Frontend: cd packages/frontend && npm run dev"
echo "  3. Open: http://localhost:5173"
echo ""
echo "📖 For more info, see REQUIREMENTS_FORM_SETUP.md"
