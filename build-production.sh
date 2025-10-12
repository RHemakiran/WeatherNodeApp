#!/bin/bash

# Production Build Script for Fullstack Weather Application
# This script builds both Angular frontend and Spring Boot backend for production

set -e  # Exit on any error

echo "🚀 Starting production build process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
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
    
    if ! command -v java &> /dev/null; then
        print_error "Java is not installed. Please install Java 17+"
        exit 1
    fi
    
    print_status "All dependencies are installed ✓"
}

# Build Angular frontend
build_angular() {
    print_status "Building Angular frontend..."
    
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

# Build Spring Boot backend
build_spring_boot() {
    print_status "Building Spring Boot backend..."
    
    cd springapp
    
    # Clean and package
    print_status "Cleaning and packaging Spring Boot application..."
    mvn clean package -DskipTests -Pproduction
    
    if [ $? -eq 0 ]; then
        print_status "Spring Boot build completed successfully ✓"
    else
        print_error "Spring Boot build failed"
        exit 1
    fi
    
    cd ..
}

# Create production directory structure
create_production_structure() {
    print_status "Creating production directory structure..."
    
    # Create production directory
    mkdir -p production-build
    
    # Copy Angular build
    print_status "Copying Angular build to production directory..."
    cp -r angularapp/dist/angularapp/* production-build/
    
    # Copy Spring Boot JAR
    print_status "Copying Spring Boot JAR to production directory..."
    cp springapp/target/springapp-0.0.1-SNAPSHOT.jar production-build/
    
    # Copy configuration files
    print_status "Copying configuration files..."
    cp springapp/src/main/resources/application-prod.properties production-build/
    cp env.example production-build/
    
    # Copy Docker files
    cp Dockerfile production-build/
    cp docker-compose.prod.yml production-build/
    cp nginx.conf production-build/
    
    # Copy documentation
    cp PRODUCTION_DEPLOYMENT_GUIDE.md production-build/
    
    print_status "Production structure created ✓"
}

# Create deployment package
create_deployment_package() {
    print_status "Creating deployment package..."
    
    # Create tar.gz package
    tar -czf weather-app-production-$(date +%Y%m%d_%H%M%S).tar.gz production-build/
    
    print_status "Deployment package created: weather-app-production-$(date +%Y%m%d_%H%M%S).tar.gz ✓"
}

# Main execution
main() {
    echo "=========================================="
    echo "  Fullstack Weather App - Production Build"
    echo "=========================================="
    echo ""
    
    check_dependencies
    build_angular
    build_spring_boot
    create_production_structure
    create_deployment_package
    
    echo ""
    echo "=========================================="
    echo "  🎉 Production build completed successfully!"
    echo "=========================================="
    echo ""
    echo "Next steps:"
    echo "1. Copy the production-build/ directory to your server"
    echo "2. Configure environment variables in .env file"
    echo "3. Run: docker-compose -f docker-compose.prod.yml up -d"
    echo "4. Access your application at http://your-server-ip"
    echo ""
    echo "For detailed instructions, see PRODUCTION_DEPLOYMENT_GUIDE.md"
}

# Run main function
main "$@"
