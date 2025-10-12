#!/bin/bash

# Railway Deployment Script for Spring Boot Weather Application
# This script prepares and deploys the Spring Boot application to Railway

set -e  # Exit on any error

echo "🚀 Starting Railway deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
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

# Check if Railway CLI is installed
check_railway_cli() {
    print_status "Checking Railway CLI..."
    
    if ! command -v railway &> /dev/null; then
        print_error "Railway CLI is not installed. Please install it first:"
        echo "npm install -g @railway/cli"
        echo "or visit: https://docs.railway.app/develop/cli"
        exit 1
    fi
    
    print_status "Railway CLI is installed ✓"
}

# Build the application
build_application() {
    print_status "Building Spring Boot application..."
    
    # Clean and package
    mvn clean package -DskipTests -Prailway
    
    if [ $? -eq 0 ]; then
        print_status "Spring Boot build completed successfully ✓"
    else
        print_error "Spring Boot build failed"
        exit 1
    fi
}

# Deploy to Railway
deploy_to_railway() {
    print_status "Deploying to Railway..."
    
    # Login to Railway (if not already logged in)
    railway login
    
    # Deploy the application
    railway up
    
    print_status "Deployment completed ✓"
}

# Show deployment information
show_deployment_info() {
    print_status "Getting deployment information..."
    
    # Get the deployment URL
    DEPLOYMENT_URL=$(railway status --json | jq -r '.deployment.url')
    
    echo ""
    echo "=========================================="
    echo "  🎉 Railway deployment completed!"
    echo "=========================================="
    echo ""
    echo "Your application is available at:"
    echo "Backend API: $DEPLOYMENT_URL"
    echo "Health Check: $DEPLOYMENT_URL/actuator/health"
    echo "Swagger UI: $DEPLOYMENT_URL/swagger-ui.html"
    echo ""
    echo "Next steps:"
    echo "1. Update your Netlify frontend with this API URL"
    echo "2. Configure environment variables in Railway dashboard"
    echo "3. Set up your MySQL database connection"
    echo ""
}

# Main execution
main() {
    echo "=========================================="
    echo "  Railway Deployment for Weather App"
    echo "=========================================="
    echo ""
    
    check_railway_cli
    build_application
    deploy_to_railway
    show_deployment_info
}

# Run main function
main "$@"
