# Frontend-Backend Integration Guide

This guide explains how to run the Angular frontend and Spring Boot backend together for development.

## Setup Complete ✅

The following files have been configured for integration:

1. **proxy.conf.json** - Created in Angular project root
2. **environment.ts** - Updated with relative API URL
3. **environment.prod.ts** - Updated with relative API URL  
4. **application.properties** - Added explicit port 8080 configuration
5. **HomeController.java** - Added root path controller to handle `/` requests
6. **CorsConfig.java** - Added CORS configuration for Angular frontend
7. **StorytellingController.java** - Fixed missing import

## How to Run the Integration

### Step 1: Start Spring Boot Backend
```bash
# Navigate to springapp directory
cd springapp

# Start the Spring Boot application
./mvnw spring-boot:run
# OR if on Windows:
mvnw.cmd spring-boot:run
```

The backend will start on `http://localhost:8080`

### Step 2: Start Angular Frontend with Proxy
```bash
# Navigate to angularapp directory (in a new terminal)
cd angularapp

# Start Angular with proxy configuration
ng serve --proxy-config proxy.conf.json
```

The frontend will start on `http://localhost:4200`

## How It Works

- Angular runs on port 4200
- Spring Boot runs on port 8080
- The proxy configuration forwards all `/api/*` requests from Angular to Spring Boot
- This avoids CORS issues during development

## Testing the Integration

1. Open browser to `http://localhost:4200`
2. Open Developer Tools → Network tab
3. Navigate through the app and make API calls
4. You should see requests to `/api/...` being proxied to `http://localhost:8080/api/...`
5. Check the terminal running Angular for proxy debug logs

## Available API Endpoints

After starting the Spring Boot application, you can access:

- **Root**: `http://localhost:8080/` - API information and available endpoints
- **Health Check**: `http://localhost:8080/health` - Service health status
- **Alerts**: `http://localhost:8080/api/alerts` - Weather alerts management
- **Locations**: `http://localhost:8080/api/locations` - Location management
- **Stories**: `http://localhost:8080/api/stories` - Storytelling features
- **Eco-friendly**: `http://localhost:8080/api/ecofriendly` - Eco-friendly tips
- **User Preferences**: `http://localhost:8080/api/userpreferences` - User settings
- **Swagger UI**: `http://localhost:8080/swagger-ui.html` - API documentation

## Location API Integration

The location API is now fully integrated with your weather dashboard:

### **Features Added:**
1. **Database-driven locations** - Locations stored in MySQL database
2. **Real-time search** - Search locations as you type
3. **Dual dropdown system** - Shows both CSV cities and database locations
4. **Weather integration** - Selecting a database location automatically fetches weather
5. **Sample data** - Pre-loaded with major cities worldwide

### **How to Use:**
1. **Start both applications** (Spring Boot + Angular)
2. **Go to dashboard** - `http://localhost:4200`
3. **Type a city name** - You'll see two dropdowns:
   - Regular cities (from CSV)
   - Database locations (from MySQL) - marked with 📍 icon
4. **Select a database location** - Weather will be fetched automatically using coordinates

### **Sample Locations Available:**
- Mumbai, New York, London, Tokyo, Paris, Sydney, Dubai, Singapore
- Indian cities: Bangalore, Delhi, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad

## Troubleshooting

- **404 errors**: Check that Spring Boot is running on port 8080
- **CORS errors**: Verify proxy configuration is working
- **Connection refused**: Ensure both applications are running
- **Preflight OPTIONS failing**: Check that Spring Boot is responding to OPTIONS requests
- **Whitelabel Error Page**: This was fixed by adding the HomeController - now you'll see API information at the root path

## API Usage in Angular Services

Use the environment configuration in your Angular services:

```typescript
import { environment } from '../environments/environment';

// Example API call
const apiUrl = `${environment.apiUrl}/your-endpoint`;
```

This will automatically use `/api/your-endpoint` which gets proxied to `http://localhost:8080/api/your-endpoint`.
