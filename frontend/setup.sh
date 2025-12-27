#!/bin/bash

# CipherSQLStudio - Frontend Setup Script
# This script automates the frontend setup process

echo "🚀 CipherSQLStudio Frontend Setup"
echo "==================================="
echo ""

# Check Node.js
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ first."
    exit 1
fi
echo "✅ Node.js found: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing npm dependencies..."
echo "   This may take a few minutes..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo "✅ Dependencies installed"
echo ""

# Setup environment file
echo "⚙️  Setting up environment file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ .env file created"
    echo ""
    echo "📝 Default API URL: http://localhost:5000/api"
    echo "   Edit .env if your backend runs on a different URL"
else
    echo "✅ .env file already exists"
fi
echo ""

# Final instructions
echo "✅ Frontend setup complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Ensure backend is running on http://localhost:5000"
echo "   2. Start frontend: npm start"
echo "   3. Frontend will open at http://localhost:3000"
echo ""
echo "🎯 To start the app now, run: npm start"
