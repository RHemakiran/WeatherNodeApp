# Multi-stage Docker build for Fullstack Weather Application

# Stage 1: Build Angular Frontend
FROM node:18-alpine AS angular-build
WORKDIR /app/frontend
COPY angularapp/package*.json ./
RUN npm ci --only=production
COPY angularapp/ ./
RUN npm run build --configuration=production

# Stage 2: Build Spring Boot Backend
FROM maven:3.9.6-eclipse-temurin-17 AS maven-build
WORKDIR /app/backend
COPY springapp/pom.xml ./
COPY springapp/src ./src
RUN mvn clean package -DskipTests -Pproduction

# Stage 3: Production Runtime
FROM eclipse-temurin:17-jre
WORKDIR /app

# Install necessary packages
RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Copy Spring Boot JAR
COPY --from=maven-build /app/backend/target/springapp-0.0.1-SNAPSHOT.jar app.jar

# Copy Angular build
COPY --from=angular-build /app/frontend/dist/angularapp /app/static

# Create logs directory
RUN mkdir -p /app/logs

# Expose port
EXPOSE 8080

# Environment variables
ENV SPRING_PROFILES_ACTIVE=prod
ENV DB_USERNAME=root
ENV DB_PASSWORD=your_production_password
ENV JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
ENV OPENWEATHER_API_KEY=your_openweather_api_key
ENV MAIL_PASSWORD=your_sendgrid_api_key

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8080/actuator/health || exit 1

# Run the application
CMD ["java", "-jar", "app.jar"]
