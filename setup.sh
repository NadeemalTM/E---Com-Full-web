#!/bin/bash

# SportsFit E-commerce Setup Script
echo "🚀 Setting up SportsFit E-commerce Application..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed. Please install Node.js (v18 or higher) and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

print_status "Node.js version check passed: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm and try again."
    exit 1
fi

print_status "npm version: $(npm --version)"

# Install concurrently in root
print_status "Installing root dependencies..."
npm install

# Setup backend
print_status "Setting up backend..."
cd backend

# Install backend dependencies
print_status "Installing backend dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    print_warning "Creating .env file from template..."
    cp .env.example .env
    print_warning "Please edit backend/.env file with your configuration"
fi

cd ..

# Setup frontend
print_status "Setting up frontend..."
cd frontend

# Install frontend dependencies
print_status "Installing frontend dependencies..."
npm install

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    print_warning "Creating .env file from template..."
    cp .env.example .env
    print_warning "Please edit frontend/.env file with your configuration"
fi

cd ..

print_status "Setup completed successfully! 🎉"
echo ""
echo "📋 Next Steps:"
echo "1. Set up MongoDB (local or MongoDB Atlas)"
echo "2. Edit backend/.env with your database URL and other settings"
echo "3. Edit frontend/.env with your API URL and Stripe keys"
echo "4. Start the development servers:"
echo ""
echo "   # Start both frontend and backend:"
echo "   npm run dev"
echo ""
echo "   # Or start them separately:"
echo "   # Backend: cd backend && npm run dev"
echo "   # Frontend: cd frontend && npm run dev"
echo ""
echo "5. Seed the database with sample data:"
echo "   cd backend && npm run seed"
echo ""
print_status "Happy coding! 🚀"
