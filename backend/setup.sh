#!/bin/bash

# CipherSQLStudio - Backend Setup Script
# This script automates the backend setup process

echo "🚀 CipherSQLStudio Backend Setup"
echo "=================================="
echo ""

# Check Node.js
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ first."
    exit 1
fi
echo "✅ Node.js found: $(node --version)"
echo ""

# Check PostgreSQL
echo "📦 Checking PostgreSQL installation..."
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL not found in PATH. Please ensure it's installed."
    echo "   You can continue if PostgreSQL is installed but not in PATH."
    read -p "Continue anyway? (y/n): " continue
    if [ "$continue" != "y" ]; then
        exit 1
    fi
else
    echo "✅ PostgreSQL found: $(psql --version)"
fi
echo ""

# Install dependencies
echo "📦 Installing npm dependencies..."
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
    echo "✅ .env file created from .env.example"
    echo ""
    echo "⚠️  IMPORTANT: Edit .env file with your credentials:"
    echo "   - MongoDB URI"
    echo "   - PostgreSQL password"
    echo "   - LLM API key (OpenAI or Gemini)"
    echo ""
    read -p "Press Enter after you've configured .env file..."
else
    echo "✅ .env file already exists"
fi
echo ""

# Create PostgreSQL database
echo "🗄️  Setting up PostgreSQL database..."
echo "   Creating database: ciphersqlstudio_sandbox"
read -p "Enter PostgreSQL username (default: postgres): " pg_user
pg_user=${pg_user:-postgres}

psql -U $pg_user -c "CREATE DATABASE ciphersqlstudio_sandbox;" 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Database created successfully"
else
    echo "⚠️  Database might already exist or creation failed"
    echo "   You can continue if the database already exists"
fi
echo ""

# Seed data
echo "🌱 Seeding sample assignments..."
read -p "Do you want to seed sample data? (y/n): " seed
if [ "$seed" = "y" ]; then
    npm run seed
    if [ $? -eq 0 ]; then
        echo "✅ Sample data seeded successfully"
    else
        echo "❌ Failed to seed data. Check your MongoDB connection in .env"
    fi
fi
echo ""

# Final instructions
echo "✅ Backend setup complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Verify .env file has correct credentials"
echo "   2. Start backend: npm run dev"
echo "   3. Backend will run on http://localhost:5000"
echo ""
echo "🎯 To start the server now, run: npm run dev"
