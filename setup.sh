#!/bin/bash

# Bói Kiều - Setup Script
# This script helps you set up the project quickly

echo "🔮 Welcome to Bói Kiều Setup"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js (v18+) first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi
echo "✅ Backend dependencies installed"
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
echo "✅ Frontend dependencies installed"
echo ""

# Setup backend .env
cd ../backend
if [ ! -f .env ]; then
    echo "📝 Creating backend .env file..."
    cp .env.example .env
    echo "✅ Created backend/.env from .env.example"
    echo ""
    echo "⚠️  IMPORTANT: You need to add your Anthropic API key!"
    echo "Edit backend/.env and add your API key:"
    echo "ANTHROPIC_API_KEY=sk-ant-your-key-here"
    echo ""
else
    echo "ℹ️  backend/.env already exists"
fi

# Setup frontend .env (optional)
cd ../frontend
if [ ! -f .env ]; then
    echo "📝 Creating frontend .env file (optional)..."
    cp .env.example .env
    echo "✅ Created frontend/.env"
else
    echo "ℹ️  frontend/.env already exists"
fi

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Get your Anthropic API key from: https://console.anthropic.com/"
echo "2. Edit backend/.env and add your API key"
echo "3. Run the application:"
echo ""
echo "   Terminal 1:"
echo "   cd backend && npm run dev"
echo ""
echo "   Terminal 2:"
echo "   cd frontend && npm run dev"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📖 For more details, see README.md or QUICKSTART.md"
echo ""
echo "🔮 Happy fortune-telling!"
