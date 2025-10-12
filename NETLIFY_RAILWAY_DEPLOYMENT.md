# 🚀 Netlify + Railway Deployment Guide

## Fullstack Weather Application - Cloud Deployment

This guide will help you deploy your Fullstack Weather Application using:
- **Netlify** for Angular frontend
- **Railway** for Spring Boot backend
- **Your existing MySQL database**

## 📋 Prerequisites

### Required Accounts
- **Netlify Account** - [Sign up here](https://netlify.com)
- **Railway Account** - [Sign up here](https://railway.app)
- **GitHub Account** - [Sign up here](https://github.com) (for connecting repositories)

### Required API Keys
- **OpenWeatherMap API Key** - [Get it here](https://openweathermap.org/api)
- **SendGrid API Key** - [Get it here](https://sendgrid.com/) (for email notifications)
- **MySQL Database** - Your existing database connection details

## 🎯 Deployment Steps

### **Step 1: Deploy Backend to Railway**

#### 1.1 Prepare Your Repository
```bash
# Make sure your code is pushed to GitHub
git add .
git commit -m "Prepare for Railway deployment"
git push origin main
```

#### 1.2 Deploy to Railway
1. **Go to [Railway.app](https://railway.app)**
2. **Click "New Project"**
3. **Select "Deploy from GitHub repo"**
4. **Choose your repository**
5. **Select the `springapp` folder as the root directory**

#### 1.3 Configure Railway Environment Variables
In Railway dashboard, go to your project → Variables tab and add:

```bash
# Database Configuration
DATABASE_URL=mysql://username:password@host:port/database_name
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password

# JWT Security
JWT_SECRET=your_super_secret_jwt_key_at_least_32_characters_long

# API Keys
OPENWEATHER_API_KEY=your_openweather_api_key
MAIL_PASSWORD=your_sendgrid_api_key

# CORS Configuration (update after Netlify deployment)
CORS_ORIGINS=https://your-netlify-app.netlify.app

# Email Configuration
MAIL_HOST=smtp.sendgrid.net
MAIL_PORT=587
MAIL_USERNAME=apikey
```

#### 1.4 Get Railway URL
After deployment, Railway will provide you with a URL like:
`https://your-app-name.railway.app`

**Save this URL - you'll need it for Netlify!**

---

### **Step 2: Deploy Frontend to Netlify**

#### 2.1 Update Frontend Configuration
Update `angularapp/src/environments/environment.prod.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-app-name.railway.app/api',  // Your Railway URL
  openWeatherApiKey: '67024a51bd6d7e4ee381844462e1940b',
  openWeatherBaseUrl: 'https://api.openweathermap.org/data/2.5'
};
```

#### 2.2 Deploy to Netlify
1. **Go to [Netlify.com](https://netlify.com)**
2. **Click "New site from Git"**
3. **Connect your GitHub repository**
4. **Configure build settings:**
   - **Base directory**: `angularapp`
   - **Build command**: `npm run build --configuration=production`
   - **Publish directory**: `angularapp/dist/angularapp`

#### 2.3 Configure Netlify Environment Variables
In Netlify dashboard, go to Site settings → Environment variables:

```bash
# API Configuration
API_URL=https://your-app-name.railway.app
OPENWEATHER_API_KEY=67024a51bd6d7e4ee381844462e1940b
```

#### 2.4 Get Netlify URL
After deployment, Netlify will provide you with a URL like:
`https://your-app-name.netlify.app`

---

### **Step 3: Update CORS Configuration**

#### 3.1 Update Railway CORS Settings
Go back to Railway dashboard → Variables and update:

```bash
CORS_ORIGINS=https://your-app-name.netlify.app
```

#### 3.2 Redeploy Railway
Railway will automatically redeploy when you update environment variables.

---

## 🔧 Configuration Details

### **Railway Backend Configuration**

#### Database Connection
Railway supports MySQL. You can either:
1. **Use your existing MySQL database** (recommended)
2. **Use Railway's MySQL addon** (if you want to migrate)

#### For Existing MySQL:
```bash
DATABASE_URL=mysql://username:password@your-mysql-host:3306/weather
```

#### For Railway MySQL Addon:
1. Add MySQL service in Railway
2. Railway will automatically provide `DATABASE_URL`

### **Netlify Frontend Configuration**

#### Build Settings
- **Framework**: Angular
- **Build command**: `npm run build --configuration=production`
- **Publish directory**: `dist/angularapp`

#### Redirects
Netlify will automatically handle Angular routing with the `netlify.toml` configuration.

---

## 🚀 Quick Deployment Commands

### **For Railway (Backend):**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Deploy from springapp directory
cd springapp
railway up
```

### **For Netlify (Frontend):**
```bash
# Build for production
cd angularapp
npm run build --configuration=production

# Deploy using Netlify CLI (optional)
npm install -g netlify-cli
netlify deploy --prod --dir=dist/angularapp
```

---

## 🔍 Testing Your Deployment

### **1. Test Backend API**
```bash
# Health check
curl https://your-app-name.railway.app/actuator/health

# API endpoints
curl https://your-app-name.railway.app/api/weather/current
```

### **2. Test Frontend**
- Visit: `https://your-app-name.netlify.app`
- Check browser console for any errors
- Test all functionality

### **3. Test Integration**
- Register a new user
- Login
- Search for weather
- Check if data persists

---

## 🔧 Troubleshooting

### **Common Issues:**

#### 1. CORS Errors
- **Problem**: Frontend can't connect to backend
- **Solution**: Update `CORS_ORIGINS` in Railway with your Netlify URL

#### 2. Database Connection Issues
- **Problem**: Backend can't connect to MySQL
- **Solution**: Check `DATABASE_URL` format and credentials

#### 3. Build Failures
- **Problem**: Netlify build fails
- **Solution**: Check build command and Node.js version

#### 4. Environment Variables Not Working
- **Problem**: API calls fail
- **Solution**: Verify environment variables are set correctly

---

## 📊 Monitoring and Maintenance

### **Railway Monitoring**
- View logs in Railway dashboard
- Monitor resource usage
- Set up alerts for downtime

### **Netlify Monitoring**
- View build logs
- Monitor site performance
- Set up form notifications

### **Database Monitoring**
- Monitor your MySQL database
- Set up backups
- Monitor connection limits

---

## 🎉 Success!

Your Fullstack Weather Application is now deployed to the cloud!

**Access your application:**
- **Frontend**: https://your-app-name.netlify.app
- **Backend API**: https://your-app-name.railway.app
- **API Documentation**: https://your-app-name.railway.app/swagger-ui.html

**Next Steps:**
1. Test all functionality
2. Set up custom domain (optional)
3. Configure monitoring and alerts
4. Set up automated backups
5. Optimize performance

---

## 💡 Pro Tips

### **Performance Optimization**
- Enable Netlify's CDN
- Use Railway's auto-scaling
- Optimize images and assets

### **Security**
- Use HTTPS (enabled by default)
- Keep API keys secure
- Regular security updates

### **Cost Optimization**
- Monitor Railway usage
- Use Netlify's free tier efficiently
- Optimize database queries

---

## 📞 Support

For issues or questions:
1. Check Railway logs
2. Check Netlify build logs
3. Review this deployment guide
4. Check the application documentation

**Happy deploying! 🚀**
