# OpenWeatherMap API Setup

This Angular weather application now integrates with the OpenWeatherMap API to provide accurate weather data.

## Setup Instructions

### 1. Get Your API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/)
2. Sign up for a free account
3. Navigate to the API section
4. Subscribe to the "One Call API 3.0" plan (1,000 free calls per day)
5. Copy your API key

### 2. Configure the API Key

1. Open `src/environments/environment.ts`
2. Replace `YOUR_API_KEY_HERE` with your actual API key:

```typescript
export const environment = {
  production: false,
  openWeatherMapApiKey: 'your_actual_api_key_here'
};
```

3. Do the same for `src/environments/environment.prod.ts` for production builds.

### 3. Features

The application now includes:

- **Current Weather**: Real-time temperature, humidity, wind speed, and weather conditions
- **Weather Icons**: Visual weather icons from OpenWeatherMap
- **5-Day Forecast**: Tomorrow's weather and extended forecast
- **Location Search**: Search by city name, coordinates, or country
- **Error Handling**: Proper error messages for invalid locations or API issues
- **Responsive Design**: Works on desktop and mobile devices

### 4. API Endpoints Used

- **Geocoding API**: Convert city names to coordinates
- **One Call API 3.0**: Get current weather and forecasts
- **Weather Icons**: Display appropriate weather icons

### 5. Rate Limits

- Free tier: 1,000 calls per day
- Paid tiers available for higher usage
- Automatic error handling for rate limit exceeded

### 6. Troubleshooting

**Common Issues:**

1. **"Invalid API key" error**: Check that your API key is correctly set in the environment files
2. **"Location not found" error**: Try using more specific location names or coordinates
3. **"Rate limit exceeded" error**: Wait before making more requests or upgrade your plan

**Testing the API:**

You can test your API key by visiting:
```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY
```

### 7. Development

To run the application:

```bash
cd angularapp
npm install
ng serve
```

The application will be available at `http://localhost:4200`

### 8. Production Build

```bash
ng build --configuration production
```

Make sure to update the production environment file with your API key before building.
