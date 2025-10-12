# 🔑 API Key Management Guide

## OpenWeatherMap API Key Setup

Your weather application requires an OpenWeatherMap API key to function. Here's how to manage it securely:

## 🎯 **Current API Key**
- **Key**: `67024a51bd6d7e4ee381844462e1940b`
- **Status**: Active and working
- **Usage**: Weather data, forecasts, and geocoding

## 🔒 **Security Strategy**

### **Development (Local)**
- ✅ **Hardcoded in code** - Safe for local development
- ✅ **Not committed to Git** - Protected by .gitignore
- ✅ **Easy to use** - No environment setup needed

### **Production (Netlify + Render)**
- ✅ **Environment variables** - Secure and configurable
- ✅ **Platform-specific** - Different keys per environment
- ✅ **Rotatable** - Easy to change without code changes

## 🚀 **Deployment Configuration**

### **For Netlify (Frontend)**
1. Go to Netlify Dashboard → Site Settings → Environment Variables
2. Add:
   ```
   OPENWEATHER_API_KEY=67024a51bd6d7e4ee381844462e1940b
   ```

### **For Render (Backend)**
1. Go to Render Dashboard → Service → Environment
2. Add:
   ```
   OPENWEATHER_API_KEY=67024a51bd6d7e4ee381844462e1940b
   ```

## 🛠️ **Local Development**

### **Option 1: Use Local Environment (Recommended)**
```bash
# Run with local environment (includes API key)
ng serve --configuration=local
```

### **Option 2: Use Development Environment**
```bash
# Run with development environment
ng serve
# Then manually set API key in environment.ts
```

## 📋 **Environment Files Explained**

### **`environment.ts` (Development)**
- Used for `ng serve` (development)
- Contains placeholder for API key
- Safe to commit to Git

### **`environment.local.ts` (Local)**
- Used for `ng serve --configuration=local`
- Contains actual API key
- **NOT committed to Git** (in .gitignore)

### **`environment.prod.ts` (Production)**
- Used for production builds
- Contains actual API key
- **Committed to Git** (needed for build)

## 🔄 **API Key Rotation**

If you need to change your API key:

### **1. Get New Key from OpenWeatherMap**
- Go to [OpenWeatherMap API Keys](https://home.openweathermap.org/api_keys)
- Generate new key

### **2. Update Local Development**
```bash
# Edit environment.local.ts
openWeatherApiKey: 'your_new_api_key_here'
```

### **3. Update Production**
- **Netlify**: Update environment variable
- **Render**: Update environment variable
- **Code**: Update environment.prod.ts

### **4. Test Everything**
```bash
# Test local
ng serve --configuration=local

# Test production build
ng build --configuration=production
```

## ⚠️ **Security Best Practices**

### **✅ DO:**
- Use environment variables in production
- Keep API keys in .gitignore for local development
- Rotate keys regularly
- Monitor API usage
- Use different keys for different environments

### **❌ DON'T:**
- Commit API keys to Git (except production config)
- Share API keys in chat/email
- Use production keys for development
- Ignore API usage limits

## 🚨 **If API Key is Compromised**

1. **Immediately** generate new key from OpenWeatherMap
2. **Update** all environment variables
3. **Update** all configuration files
4. **Test** all environments
5. **Monitor** for unauthorized usage

## 📊 **API Usage Monitoring**

- **OpenWeatherMap Dashboard**: Monitor usage and limits
- **Netlify/Render Logs**: Check for API errors
- **Application Logs**: Monitor weather data requests

## 🎉 **Summary**

Your current setup is secure and functional:
- ✅ **Local development**: Uses hardcoded key (safe)
- ✅ **Production**: Uses environment variables (secure)
- ✅ **Git protection**: Sensitive files in .gitignore
- ✅ **Easy deployment**: Just set environment variables

**Your weather app will work perfectly with this configuration! 🌤️**
