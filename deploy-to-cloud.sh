#!/bin/bash

# Quick Cloud Deployment Script for Fullstack Weather Application
# Deploys to Netlify (frontend) and Railway (backend)

set -e  # Exit on any error

echo "🚀 Starting cloud deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm"
        exit 1
    fi
    
    if ! command -v mvn &> /dev/null; then
        print_error "Maven is not installed. Please install Maven 3.6+"
        exit 1
    fi
    
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Please install Git"
        exit 1
    fi
    
    print_status "All dependencies are installed ✓"
}

# Build Angular for production
build_angular() {
    print_step "Building Angular frontend for production..."
    
    cd angularapp
    
    # Install dependencies
    print_status "Installing Angular dependencies..."
    npm ci
    
    # Build for production
    print_status "Creating production build..."
    npm run build --configuration=production
    
    if [ $? -eq 0 ]; then
        print_status "Angular build completed successfully ✓"
    else
        print_error "Angular build failed"
        exit 1
    fi
    
    cd ..
}

# Build Spring Boot for Railway
build_spring_boot() {
    print_step "Building Spring Boot backend for Railway..."
    
    cd springapp
    
    # Clean and package with Railway profile
    print_status "Cleaning and packaging Spring Boot application..."
    mvn clean package -DskipTests -Prailway
    
    if [ $? -eq 0 ]; then
        print_status "Spring Boot build completed successfully ✓"
    else
        print_error "Spring Boot build failed"
        exit 1
    fi
    
    cd ..
}

# Prepare for deployment
prepare_deployment() {
    print_step "Preparing for deployment..."
    
    # Check if git repository is clean
    if [ -n "$(git status --porcelain)" ]; then
        print_warning "You have uncommitted changes. Committing them now..."
        git add .
        git commit -m "Prepare for cloud deployment - $(date)"
    fi
    
    # Push to remote repository
    print_status "Pushing to remote repository..."
    git push origin main
    
    print_status "Repository is ready for deployment ✓"
}

# Show deployment instructions
show_deployment_instructions() {
    echo ""
    echo "=========================================="
    echo "  🎉 Build completed successfully!"
    echo "=========================================="
    echo ""
    echo "Next steps for deployment:"
    echo ""
    echo "1. 🚂 RAILWAY (Backend):"
    echo "   - Go to https://railway.app"
    echo "   - Create new project from GitHub repo"
    echo "   - Select 'springapp' folder as root"
    echo "   - Add environment variables (see NETLIFY_RAILWAY_DEPLOYMENT.md)"
    echo "   - Deploy and get your Railway URL"
    echo ""
    echo "2. 🌐 NETLIFY (Frontend):"
    echo "   - Go to https://netlify.com"
    echo "   - Create new site from GitHub repo"
    echo "   - Set base directory to 'angularapp'"
    echo "   - Set build command to 'npm run build --configuration=production'"
    echo "   - Set publish directory to 'angularapp/dist/angularapp'"
    echo "   - Update API URL in environment.prod.ts with Railway URL"
    echo "   - Deploy and get your Netlify URL"
    echo ""
    echo "3. 🔧 CONFIGURE CORS:"
    echo "   - Update CORS_ORIGINS in Railway with your Netlify URL"
    echo "   - Railway will auto-redeploy"
    echo ""
    echo "📖 For detailed instructions, see: NETLIFY_RAILWAY_DEPLOYMENT.md"
    echo ""
    echo "🔗 Your application will be available at:"
    echo "   Frontend: https://your-app-name.netlify.app"
    echo "   Backend: https://your-app-name.railway.app"
    echo ""
}

# Main execution
main() {
    echo "=========================================="
    echo "  Cloud Deployment for Weather App"
    echo "  Netlify + Railway + MySQL"
    echo "=========================================="
    echo ""
    
    check_dependencies
    build_angular
    build_spring_boot
    prepare_deployment
    show_deployment_instructions
}

# Run main function
main "$@"
