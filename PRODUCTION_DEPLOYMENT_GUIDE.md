# 🚀 Production Deployment Guide

## Fullstack Weather Application - Production Setup

This guide will help you deploy your Fullstack Weather Application to production using Docker and Docker Compose.

## 📋 Prerequisites

### Required Software
- **Docker** (20.10+)
- **Docker Compose** (2.0+)
- **MySQL** (8.0+) - if not using Docker
- **Java 17+** - if running Spring Boot directly
- **Node.js 18+** - if building Angular separately

### Required Accounts & API Keys
- **OpenWeatherMap API Key** - [Get it here](https://openweathermap.org/api)
- **SendGrid API Key** - [Get it here](https://sendgrid.com/) (for email notifications)
- **Domain name** (optional, for production domain)

## 🔧 Environment Variables Setup

Create a `.env` file in the project root:

```bash
# Database Configuration
DB_ROOT_PASSWORD=your_secure_root_password
DB_PASSWORD=your_secure_password

# JWT Security
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long

# API Keys
OPENWEATHER_API_KEY=your_openweather_api_key_here
MAIL_PASSWORD=your_sendgrid_api_key_here

# CORS Configuration
CORS_ORIGINS=http://localhost:4200,https://yourdomain.com

# Optional: Custom domain
DOMAIN=yourdomain.com
```

## 🐳 Docker Deployment (Recommended)

### Step 1: Clone and Prepare
```bash
git clone <your-repo>
cd Fullstack_Weather
```

### Step 2: Configure Environment
```bash
# Copy and edit environment file
cp .env.example .env
# Edit .env with your production values
```

### Step 3: Build and Deploy
```bash
# Build and start all services
docker-compose -f docker-compose.prod.yml up -d

# Check logs
docker-compose -f docker-compose.prod.yml logs -f

# Check service status
docker-compose -f docker-compose.prod.yml ps
```

### Step 4: Verify Deployment
- **Frontend**: http://your-server-ip:80
- **API Health**: http://your-server-ip:80/health
- **Swagger UI**: http://your-server-ip:80/api/swagger-ui.html

## 🗄️ Database Setup

### Option 1: Using Docker MySQL (Recommended)
The Docker Compose file automatically sets up MySQL with the required schema.

### Option 2: External MySQL
1. Create database: `weather_prod`
2. Run SQL scripts from `springapp/src/main/resources/db/`
3. Update `application-prod.properties` with your database credentials

## 🔒 Security Configuration

### 1. Change Default Passwords
```bash
# Update these in your .env file
DB_ROOT_PASSWORD=your_very_secure_root_password
DB_PASSWORD=your_very_secure_app_password
JWT_SECRET=your_very_long_and_secure_jwt_secret_key
```

### 2. Configure Firewall
```bash
# Allow only necessary ports
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
sudo ufw allow 22/tcp   # SSH
sudo ufw enable
```

### 3. SSL Certificate (Optional)
```bash
# Using Let's Encrypt
sudo apt install certbot
sudo certbot certonly --standalone -d yourdomain.com

# Copy certificates to ssl directory
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem ./ssl/cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem ./ssl/key.pem
```

## 📊 Monitoring and Logs

### View Application Logs
```bash
# All services
docker-compose -f docker-compose.prod.yml logs -f

# Specific service
docker-compose -f docker-compose.prod.yml logs -f weather-app

# Database logs
docker-compose -f docker-compose.prod.yml logs -f mysql
```

### Health Checks
```bash
# Application health
curl http://your-server:80/health

# Database connection
curl http://your-server:80/api/health
```

## 🔄 Updates and Maintenance

### Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d --build
```

### Backup Database
```bash
# Create backup
docker exec weather-mysql mysqldump -u root -p weather_prod > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore backup
docker exec -i weather-mysql mysql -u root -p weather_prod < backup_file.sql
```

## 🚨 Troubleshooting

### Common Issues

#### 1. Application Won't Start
```bash
# Check logs
docker-compose -f docker-compose.prod.yml logs weather-app

# Check if database is ready
docker-compose -f docker-compose.prod.yml logs mysql
```

#### 2. Database Connection Issues
- Verify MySQL is running: `docker-compose -f docker-compose.prod.yml ps`
- Check database credentials in `.env`
- Ensure database exists: `weather_prod`

#### 3. API Not Responding
- Check if Spring Boot is running: `docker-compose -f docker-compose.prod.yml logs weather-app`
- Verify CORS configuration
- Check firewall settings

#### 4. Frontend Not Loading
- Check if Angular build is in `/app/static`
- Verify Nginx configuration
- Check browser console for errors

### Performance Optimization

#### 1. Database Optimization
```sql
-- Add indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_locations_city ON locations(city_name);
CREATE INDEX idx_alerts_severity ON alerts(severity);
```

#### 2. Application Optimization
- Enable JVM optimization flags
- Configure connection pooling
- Set appropriate memory limits

## 📈 Scaling

### Horizontal Scaling
```yaml
# In docker-compose.prod.yml
weather-app:
  deploy:
    replicas: 3
  # ... rest of configuration
```

### Load Balancer
Use Nginx or HAProxy for load balancing multiple application instances.

## 🔐 Security Checklist

- [ ] Changed all default passwords
- [ ] Configured SSL/TLS certificates
- [ ] Set up firewall rules
- [ ] Enabled security headers
- [ ] Configured rate limiting
- [ ] Set up monitoring and alerting
- [ ] Regular security updates
- [ ] Database backups configured

## 📞 Support

For issues or questions:
1. Check the logs first
2. Review this deployment guide
3. Check the application documentation
4. Create an issue in the repository

## 🎉 Success!

Your Fullstack Weather Application is now running in production! 

**Access your application at:**
- Frontend: http://your-server-ip
- API Documentation: http://your-server-ip/api/swagger-ui.html
- Health Check: http://your-server-ip/health

**Next Steps:**
1. Test all functionality
2. Set up monitoring
3. Configure backups
4. Set up SSL certificates
5. Configure domain name
