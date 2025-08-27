@echo off
echo 🚀 Setting up SportsFit E-commerce Application...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js v18 or higher and try again.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm and try again.
    pause
    exit /b 1
)

echo ✅ npm version: 
npm --version

REM Install root dependencies
echo ✅ Installing root dependencies...
npm install

REM Setup backend
echo ✅ Setting up backend...
cd backend

REM Install backend dependencies
echo ✅ Installing backend dependencies...
npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo ⚠️ Creating .env file from template...
    copy .env.example .env
    echo ⚠️ Please edit backend\.env file with your configuration
)

cd ..

REM Setup frontend
echo ✅ Setting up frontend...
cd frontend

REM Install frontend dependencies
echo ✅ Installing frontend dependencies...
npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo ⚠️ Creating .env file from template...
    copy .env.example .env
    echo ⚠️ Please edit frontend\.env file with your configuration
)

cd ..

echo.
echo ✅ Setup completed successfully! 🎉
echo.
echo 📋 Next Steps:
echo 1. Set up MongoDB (local or MongoDB Atlas)
echo 2. Edit backend\.env with your database URL and other settings
echo 3. Edit frontend\.env with your API URL and Stripe keys
echo 4. Start the development servers:
echo.
echo    # Start both frontend and backend:
echo    npm run dev
echo.
echo    # Or start them separately:
echo    # Backend: cd backend ^&^& npm run dev
echo    # Frontend: cd frontend ^&^& npm run dev
echo.
echo 5. Seed the database with sample data:
echo    cd backend ^&^& npm run seed
echo.
echo ✅ Happy coding! 🚀
pause
