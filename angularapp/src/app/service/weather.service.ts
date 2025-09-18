import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    description: string;
    icon: string;
  };
  forecast: {
    date: string;
    temperature: {
      max: number;
      min: number;
    };
    humidity: number;
    windSpeed: number;
    weatherCode: number;
    description: string;
    icon: string;
  }[];
  location: {
    name: string;
    country: string;
    coordinates: {
      lat: number;
      lon: number;
    };
  };
  alerts?: WeatherAlert[];
}

export type AlertSeverity = 'low' | 'moderate' | 'severe' | 'extreme';
export type AlertType = 'storm' | 'heat' | 'cold' | 'wind' | 'flood' | 'snow' | 'other';

export interface WeatherAlert {
  id: string;
  title: string;
  description: string;
  severity: AlertSeverity;
  type: AlertType;
  startTime: string;
  endTime: string;
  location: string;
  isActive: boolean;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';
export type WindSpeedUnit = 'kmh' | 'mph' | 'ms';
export type Theme = 'light' | 'dark';

export interface UserPreference {
  id?: string;
  userId: string;
  defaultLocation: string;
  temperatureUnit: TemperatureUnit;
  windSpeedUnit: WindSpeedUnit;
  alertNotifications: boolean;
  emailAlerts: boolean;
  smsAlerts: boolean;
  alertTypes: string[];
  language: string;
  theme: Theme;
}

export interface GeocodingResult {
  name: string;
  country: string;
  lat: number;
  lon: number;
  state?: string;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private readonly API_KEY = environment.openWeatherMapApiKey;
  private readonly BASE_URL = 'https://api.openweathermap.org/data/2.5';
  private readonly GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0';

  constructor(private readonly http: HttpClient) {}

  /**
   * Get coordinates for a given location using mock data
   */
  getCoordinates(location: string): Observable<GeocodingResult[]> {
    const mockCoordinates: GeocodingResult[] = [
      {
        name: location,
        country: '',
        lat: 40.7128 + (Math.random() - 0.5) * 10,
        lon: -74.0060 + (Math.random() - 0.5) * 10,
        state: ''
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockCoordinates);
        observer.complete();
      }, 300);
    });
  }

  /**
   * Get weather data using coordinates (mock data)
   */
  getWeatherByCoordinates(lat: number, lon: number): Observable<WeatherData> {
    return this.getMockWeatherData(`Location (${lat.toFixed(2)}, ${lon.toFixed(2)})`);
  }

  /**
   * Get weather data by city name (mock data)
   */
  getWeatherByCity(city: string): Observable<WeatherData> {
    return this.getMockWeatherData(city);
  }

  /**
   * Transform OpenWeatherMap API response to our WeatherData interface
   */
  private transformWeatherData(data: any, lat: number, lon: number): WeatherData {
    const current = data.current;
    const daily = data.daily;

    return {
      current: {
        temperature: Math.round(current.temp),
        humidity: current.humidity,
        windSpeed: Math.round(current.wind_speed * 3.6), // Convert m/s to km/h
        weatherCode: current.weather[0].id,
        description: current.weather[0].description,
        icon: current.weather[0].icon
      },
      forecast: daily.slice(1, 6).map((day: any) => ({
        date: new Date(day.dt * 1000).toISOString().split('T')[0],
        temperature: {
          max: Math.round(day.temp.max),
          min: Math.round(day.temp.min)
        },
        humidity: day.humidity,
        windSpeed: Math.round(day.wind_speed * 3.6),
        weatherCode: day.weather[0].id,
        description: day.weather[0].description,
        icon: day.weather[0].icon
      })),
      location: {
        name: data.timezone?.split('/')[1]?.replace('_', ' ') || 'Unknown',
        country: data.timezone?.split('/')[0] || 'Unknown',
        coordinates: { lat, lon }
      }
    };
  }

  /**
   * Map weather codes to weather conditions
   */
  mapWeatherCode(code: number): 'sunny' | 'rainy' | 'cloudy' | 'mist' | 'wind' | 'storm' | 'snowy' {
    // OpenWeatherMap weather condition codes
    if (code >= 200 && code < 300) return 'storm'; // Thunderstorm
    if (code >= 300 && code < 400) return 'rainy'; // Drizzle
    if (code >= 500 && code < 600) return 'rainy'; // Rain
    if (code >= 600 && code < 700) return 'snowy'; // Snow
    if (code >= 700 && code < 800) return 'mist'; // Atmosphere
    if (code === 800) return 'sunny'; // Clear
    if (code >= 801 && code < 900) return 'cloudy'; // Clouds
    return 'cloudy';
  }

  /**
   * Get weather icon URL
   */
  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }

  /**
   * Get mock weather data for demo purposes
   */
  private getMockWeatherData(city: string): Observable<WeatherData> {
    // Generate realistic temperature-based weather data
    const temperature = Math.floor(Math.random() * 25) + 15; // 15-40°C
    const weatherCondition = this.generateRealisticWeather(temperature);
    
    const mockData: WeatherData = {
      current: {
        temperature: temperature,
        humidity: this.generateRealisticHumidity(weatherCondition.condition),
        windSpeed: this.generateRealisticWindSpeed(weatherCondition.condition),
        weatherCode: weatherCondition.code,
        description: weatherCondition.description,
        icon: weatherCondition.icon
      },
      forecast: this.generateRealisticForecast(temperature),
      location: {
        name: city,
        country: '',
        coordinates: { lat: 40.7128 + (Math.random() - 0.5) * 10, lon: -74.0060 + (Math.random() - 0.5) * 10 }
      }
    };

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockData);
        observer.complete();
      }, 1000); // Simulate API delay
    });
  }

  /**
   * Get weather alerts for a location (mock data)
   */
  getWeatherAlerts(lat: number, lon: number): Observable<WeatherAlert[]> {
    return this.getMockAlerts();
  }

  /**
   * Generate realistic weather based on temperature
   */
  private generateRealisticWeather(temperature: number): { condition: string, code: number, description: string, icon: string } {
    // Temperature-based weather logic
    if (temperature >= 35) {
      // Very hot - clear sky or few clouds, no rain
      const conditions = [
        { condition: 'sunny', code: 800, description: 'clear sky', icon: '01d' },
        { condition: 'sunny', code: 801, description: 'few clouds', icon: '02d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else if (temperature >= 30) {
      // Hot - mostly clear, occasional clouds, very unlikely rain
      const conditions = [
        { condition: 'sunny', code: 800, description: 'clear sky', icon: '01d' },
        { condition: 'sunny', code: 801, description: 'few clouds', icon: '02d' },
        { condition: 'cloudy', code: 802, description: 'scattered clouds', icon: '03d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else if (temperature >= 25) {
      // Warm - mix of clear and cloudy, occasional light rain
      const conditions = [
        { condition: 'sunny', code: 800, description: 'clear sky', icon: '01d' },
        { condition: 'sunny', code: 801, description: 'few clouds', icon: '02d' },
        { condition: 'cloudy', code: 802, description: 'scattered clouds', icon: '03d' },
        { condition: 'cloudy', code: 803, description: 'broken clouds', icon: '04d' },
        { condition: 'cloudy', code: 500, description: 'light rain', icon: '10d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else if (temperature >= 20) {
      // Moderate - more varied weather, moderate rain possible
      const conditions = [
        { condition: 'sunny', code: 801, description: 'few clouds', icon: '02d' },
        { condition: 'cloudy', code: 802, description: 'scattered clouds', icon: '03d' },
        { condition: 'cloudy', code: 803, description: 'broken clouds', icon: '04d' },
        { condition: 'cloudy', code: 804, description: 'overcast clouds', icon: '04d' },
        { condition: 'cloudy', code: 500, description: 'light rain', icon: '10d' },
        { condition: 'cloudy', code: 501, description: 'moderate rain', icon: '10d' },
        { condition: 'mist', code: 701, description: 'mist', icon: '50d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else if (temperature >= 15) {
      // Cool - more clouds, rain, and mist common
      const conditions = [
        { condition: 'cloudy', code: 802, description: 'scattered clouds', icon: '03d' },
        { condition: 'cloudy', code: 803, description: 'broken clouds', icon: '04d' },
        { condition: 'cloudy', code: 804, description: 'overcast clouds', icon: '04d' },
        { condition: 'cloudy', code: 500, description: 'light rain', icon: '10d' },
        { condition: 'cloudy', code: 501, description: 'moderate rain', icon: '10d' },
        { condition: 'rainy', code: 502, description: 'heavy rain', icon: '10d' },
        { condition: 'mist', code: 701, description: 'mist', icon: '50d' },
        { condition: 'mist', code: 741, description: 'fog', icon: '50d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else if (temperature >= 10) {
      // Cold - mostly cloudy, rain, mist, fog, possible snow
      const conditions = [
        { condition: 'cloudy', code: 803, description: 'broken clouds', icon: '04d' },
        { condition: 'cloudy', code: 804, description: 'overcast clouds', icon: '04d' },
        { condition: 'cloudy', code: 501, description: 'moderate rain', icon: '10d' },
        { condition: 'rainy', code: 502, description: 'heavy rain', icon: '10d' },
        { condition: 'rainy', code: 503, description: 'very heavy rain', icon: '10d' },
        { condition: 'mist', code: 701, description: 'mist', icon: '50d' },
        { condition: 'mist', code: 741, description: 'fog', icon: '50d' },
        { condition: 'snowy', code: 600, description: 'light snow', icon: '13d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    } else {
      // Very cold - mostly snow, fog, mist, heavy clouds
      const conditions = [
        { condition: 'cloudy', code: 804, description: 'overcast clouds', icon: '04d' },
        { condition: 'snowy', code: 600, description: 'light snow', icon: '13d' },
        { condition: 'snowy', code: 601, description: 'snow', icon: '13d' },
        { condition: 'snowy', code: 602, description: 'heavy snow', icon: '13d' },
        { condition: 'mist', code: 701, description: 'mist', icon: '50d' },
        { condition: 'mist', code: 741, description: 'fog', icon: '50d' }
      ];
      return conditions[Math.floor(Math.random() * conditions.length)];
    }
  }

  /**
   * Generate realistic humidity based on weather condition
   */
  private generateRealisticHumidity(condition: string): number {
    switch (condition) {
      case 'sunny':
        return Math.floor(Math.random() * 30) + 30; // 30-60%
      case 'cloudy':
        return Math.floor(Math.random() * 40) + 50; // 50-90%
      case 'rainy':
        return Math.floor(Math.random() * 30) + 70; // 70-100%
      case 'mist':
      case 'fog':
        return Math.floor(Math.random() * 20) + 80; // 80-100%
      case 'snowy':
        return Math.floor(Math.random() * 40) + 60; // 60-100%
      default:
        return Math.floor(Math.random() * 40) + 40; // 40-80%
    }
  }

  /**
   * Generate realistic wind speed based on weather condition
   */
  private generateRealisticWindSpeed(condition: string): number {
    switch (condition) {
      case 'sunny':
        return Math.floor(Math.random() * 15) + 5; // 5-20 km/h
      case 'cloudy':
        return Math.floor(Math.random() * 20) + 10; // 10-30 km/h
      case 'rainy':
        return Math.floor(Math.random() * 25) + 15; // 15-40 km/h
      case 'mist':
      case 'fog':
        return Math.floor(Math.random() * 10) + 2; // 2-12 km/h
      case 'snowy':
        return Math.floor(Math.random() * 20) + 8; // 8-28 km/h
      default:
        return Math.floor(Math.random() * 20) + 5; // 5-25 km/h
    }
  }

  /**
   * Generate realistic 5-day forecast based on current temperature
   */
  private generateRealisticForecast(currentTemp: number): any[] {
    const forecast = [];
    for (let i = 1; i <= 5; i++) {
      // Temperature variation for each day (slight changes from current)
      const tempVariation = Math.floor(Math.random() * 8) - 4; // -4 to +4 degrees
      const dayTemp = Math.max(5, Math.min(45, currentTemp + tempVariation)); // Keep within realistic range
      
      const weatherCondition = this.generateRealisticWeather(dayTemp);
      
      forecast.push({
        date: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        temperature: { 
          max: dayTemp + Math.floor(Math.random() * 5), 
          min: dayTemp - Math.floor(Math.random() * 5) 
        },
        humidity: this.generateRealisticHumidity(weatherCondition.condition),
        windSpeed: this.generateRealisticWindSpeed(weatherCondition.condition),
        weatherCode: weatherCondition.code,
        description: weatherCondition.description,
        icon: weatherCondition.icon
      });
    }
    return forecast;
  }

  /**
   * Get mock weather alerts for demo purposes
   */
  private getMockAlerts(): Observable<WeatherAlert[]> {
    const mockAlerts: WeatherAlert[] = [
      {
        id: '1',
        title: 'Heat Wave Advisory',
        description: 'Temperatures are expected to reach 35°C or higher. Stay hydrated and avoid prolonged outdoor activities.',
        severity: 'moderate',
        type: 'heat',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        location: 'Current Location',
        isActive: true
      },
      {
        id: '2',
        title: 'Thunderstorm Warning',
        description: 'Heavy rainfall and thunderstorms are expected in the area.',
        severity: 'severe',
        type: 'storm',
        startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        endTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
        location: 'Current Location',
        isActive: false
      },
      {
        id: '3',
        title: 'High Humidity Warning',
        description: 'Humidity levels are expected to be above 80%. Take precautions for heat-related illnesses.',
        severity: 'low',
        type: 'heat',
        startTime: new Date().toISOString(),
        endTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
        location: 'Current Location',
        isActive: true
      }
    ];

    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockAlerts);
        observer.complete();
      }, 500);
    });
  }

  /**
   * Transform alerts from API response
   */
  private transformAlerts(alerts: any[]): WeatherAlert[] {
    return alerts.map(alert => ({
      id: alert.event || Math.random().toString(36).substring(2, 11),
      title: alert.event || 'Weather Alert',
      description: alert.description || 'No description available',
      severity: this.mapAlertSeverity(alert.tags?.[0] || 'moderate'),
      type: this.mapAlertType(alert.event || 'other'),
      startTime: new Date(alert.start * 1000).toISOString(),
      endTime: new Date(alert.end * 1000).toISOString(),
      location: alert.sender_name || 'Unknown',
      isActive: new Date() >= new Date(alert.start * 1000) && new Date() <= new Date(alert.end * 1000)
    }));
  }

  /**
   * Map alert severity
   */
  private mapAlertSeverity(tag: string): AlertSeverity {
    const severityMap: { [key: string]: AlertSeverity } = {
      'Minor': 'low',
      'Moderate': 'moderate',
      'Severe': 'severe',
      'Extreme': 'extreme'
    };
    return severityMap[tag] || 'moderate';
  }

  /**
   * Map alert type
   */
  private mapAlertType(event: string): AlertType {
    const eventLower = event.toLowerCase();
    if (eventLower.includes('storm') || eventLower.includes('thunder')) return 'storm';
    if (eventLower.includes('heat') || eventLower.includes('hot')) return 'heat';
    if (eventLower.includes('cold') || eventLower.includes('freeze')) return 'cold';
    if (eventLower.includes('wind')) return 'wind';
    if (eventLower.includes('flood')) return 'flood';
    if (eventLower.includes('snow') || eventLower.includes('blizzard')) return 'snow';
    return 'other';
  }

  /**
   * Get user preferences (mock implementation - in real app, this would call backend)
   */
  getUserPreferences(userId: string): Observable<UserPreference> {
    // Mock data - in real implementation, this would call your backend API
    const mockPreferences: UserPreference = {
      id: '1',
      userId: userId,
      defaultLocation: '',
      temperatureUnit: 'celsius',
      windSpeedUnit: 'kmh',
      alertNotifications: true,
      emailAlerts: true,
      smsAlerts: false,
      alertTypes: ['storm', 'heat', 'cold'],
      language: 'en',
      theme: 'light'
    };
    
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(mockPreferences);
        observer.complete();
      }, 100);
    });
  }

  /**
   * Save user preferences (mock implementation - in real app, this would call backend)
   */
  saveUserPreferences(preferences: UserPreference): Observable<UserPreference> {
    // Mock implementation - in real app, this would call your backend API
    return new Observable(observer => {
      setTimeout(() => {
        observer.next(preferences);
        observer.complete();
      }, 200);
    });
  }

  /**
   * Get available locations for selection
   */
  getPopularLocations(): Observable<GeocodingResult[]> {
    const popularCities = [
      'London', 'New York', 'Tokyo', 'Paris', 'Sydney',
      'Berlin', 'Moscow', 'Dubai', 'Singapore', 'Toronto'
    ];
    
    return new Observable(observer => {
      const locations: GeocodingResult[] = [];
      let completed = 0;
      
      popularCities.forEach(city => {
        this.getCoordinates(city).subscribe({
          next: (coords) => {
            if (coords.length > 0) {
              locations.push(coords[0]);
            }
            completed++;
            if (completed === popularCities.length) {
              observer.next(locations);
              observer.complete();
            }
          },
          error: () => {
            completed++;
            if (completed === popularCities.length) {
              observer.next(locations);
              observer.complete();
            }
          }
        });
      });
    });
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else if (error.status === 401) {
      errorMessage = 'Invalid API key. Please check your OpenWeatherMap API key.';
    } else if (error.status === 404) {
      errorMessage = 'Location not found. Please try a different location.';
    } else if (error.status === 429) {
      errorMessage = 'API rate limit exceeded. Please try again later.';
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    
    console.error('Weather API Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
