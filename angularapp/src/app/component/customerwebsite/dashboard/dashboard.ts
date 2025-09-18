import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';
import { WeatherService, WeatherData } from '../../../service/weather.service';
import { Alert } from '../alert/alert';
import { Location } from '../location/location';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule, Alert, Location],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit, OnDestroy {
  userName = 'Guest';
  city = '';
  weatherCondition: 'sunny' | 'rainy' | 'cloudy' | 'mist' | 'wind' | 'storm' | 'snowy' = 'sunny';
  temperatureC: number | null = null;
  conditionLabel: string | null = null;
  private refreshTimer: any = null;
  humidityPct: number | null = null;
  windKph: number | null = null;
  modules: { [key: string]: boolean } = {};
  
  // Tomorrow's weather
  tomorrowTemp: number | null = null;
  tomorrowCondition: 'sunny' | 'rainy' | 'cloudy' | 'mist' | 'wind' | 'storm' | 'snowy' = 'sunny';
  tomorrowLabel: string | null = null;
  tomorrowHumidity: number | null = null;
  tomorrowWind: number | null = null;
  
  // Weather icons
  currentWeatherIcon: string = '01d';
  tomorrowWeatherIcon: string = '01d';
  
  // Loading states
  isLoading = false;
  searchError = '';

  constructor(
    private readonly router: Router,
    public readonly weatherService: WeatherService
  ) {}

  ngOnInit() {
    // Get user data from localStorage
    const user = localStorage.getItem('wn:user');
    if (user) {
      try {
        this.userName = JSON.parse(user).name || 'Guest';
      } catch (error) {
        console.error('Error parsing user data:', error);
        this.userName = 'Guest';
      }
    }

    // Load modules configuration saved by Admin
    try {
      const stored = localStorage.getItem('wn:modules');
      if (stored) {
        const parsed = JSON.parse(stored) as Array<{ name: string; enabled: boolean }>;
        this.modules = Object.fromEntries(parsed.map(m => [m.name, m.enabled]));
      }
    } catch {}

    // Restore last city/weather if present
    this.city = localStorage.getItem('wn:city') || '';
    this.weatherCondition = (localStorage.getItem('wn:weather') as any) || 'sunny';
    this.applyWeatherTheme();
    // Only fetch weather data if city is set
    if (this.city) {
      this.fetchWeather();
    }
    this.startAutoRefresh();
  }

  logout() {
    localStorage.removeItem('wn:user');
    this.router.navigate(['/customer/login']);
  }

  onCityChange() {
    localStorage.setItem('wn:city', this.city);
    // Wait for explicit submit to fetch
  }

  onCitySubmit() {
    if (this.city && !this.isLoading) {
      this.isLoading = true;
      this.searchError = '';
      this.fetchWeather();
      this.restartAutoRefresh();
    }
  }

  private applyWeatherTheme() {
    document.body.setAttribute('data-weather', this.weatherCondition);
    // Force re-application of weather theme to override any theme system
    setTimeout(() => {
      document.body.setAttribute('data-weather', this.weatherCondition);
    }, 50);
  }

  async fetchWeather() {
    try {
      this.conditionLabel = 'Searching for location...';
      this.searchError = '';
      console.log('Fetching weather for:', this.city);
      
      // Check if input is coordinates (lat, lng)
      const coordRegex = /^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/;
      const coordMatch = coordRegex.exec(this.city);
      let weatherData: WeatherData;
      
      if (coordMatch) {
        const lat = parseFloat(coordMatch[1]);
        const lng = parseFloat(coordMatch[2]);
        if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
          this.conditionLabel = 'Fetching weather data...';
          console.log('Using coordinates:', lat, lng);
          weatherData = await firstValueFrom(this.weatherService.getWeatherByCoordinates(lat, lng));
        } else {
          throw new Error('Invalid coordinates. Latitude must be between -90 and 90, longitude between -180 and 180.');
        }
      } else {
        // For demo purposes, accept any input
        this.conditionLabel = 'Fetching weather data...';
        console.log('Using city name:', this.city);
        weatherData = await firstValueFrom(this.weatherService.getWeatherByCity(this.city));
      }

      if (!weatherData) {
        throw new Error('Weather data unavailable for this location.');
      }

      console.log('Weather data received:', weatherData);
      this.updateWeatherDisplay(weatherData);
      this.applyWeatherTheme();
    } catch (error) {
      console.error('Error fetching weather:', error);
      this.conditionLabel = 'Error fetching weather. Please try again.';
      this.searchError = (error as Error).message || 'Network error. Please check your connection and try again.';
      this.resetWeatherDisplay();
    } finally {
      this.isLoading = false;
    }
  }

  private updateWeatherDisplay(weatherData: WeatherData) {
    // Update current weather
    this.temperatureC = weatherData.current.temperature;
    this.humidityPct = weatherData.current.humidity;
    this.windKph = weatherData.current.windSpeed;
    this.weatherCondition = this.weatherService.mapWeatherCode(weatherData.current.weatherCode);
    this.conditionLabel = weatherData.current.description;
    this.currentWeatherIcon = weatherData.current.icon;
    
    // Debug log to see weather conditions
    console.log('Weather Code:', weatherData.current.weatherCode);
    console.log('Weather Condition:', this.weatherCondition);
    console.log('Temperature:', weatherData.current.temperature);
    
    // Update city name - only show country if it exists
    this.city = weatherData.location.country 
      ? `${weatherData.location.name}, ${weatherData.location.country}`
      : weatherData.location.name;
    localStorage.setItem('wn:city', this.city);
    localStorage.setItem('wn:weather', this.weatherCondition);
    
    // Update tomorrow's weather (first forecast day)
    if (weatherData.forecast.length > 0) {
      const tomorrow = weatherData.forecast[0];
      this.tomorrowTemp = Math.round((tomorrow.temperature.max + tomorrow.temperature.min) / 2);
      this.tomorrowHumidity = tomorrow.humidity;
      this.tomorrowWind = tomorrow.windSpeed;
      this.tomorrowCondition = this.weatherService.mapWeatherCode(tomorrow.weatherCode);
      this.tomorrowLabel = tomorrow.description;
      this.tomorrowWeatherIcon = tomorrow.icon;
    }
  }

  private resetWeatherDisplay() {
    this.temperatureC = null;
    this.humidityPct = null;
    this.windKph = null;
    this.tomorrowTemp = null;
    this.tomorrowHumidity = null;
    this.tomorrowWind = null;
    this.tomorrowLabel = null;
  }


  private isValidLocationInput(input: string): boolean {
    const trimmed = input.trim();
    
    // Reject if too short
    if (trimmed.length < 3) return false;
    
    // STRICT: Reject single words that are likely personal names
    if (/^[A-Za-z]+$/.test(trimmed) && trimmed.length <= 15) {
      // Check against common personal names
      const commonNames = [
        'john', 'jane', 'mike', 'sarah', 'david', 'lisa', 'robert', 'jennifer', 'william', 'linda',
        'james', 'patricia', 'richard', 'elizabeth', 'charles', 'jennifer', 'thomas', 'maria',
        'christopher', 'susan', 'daniel', 'karen', 'matthew', 'nancy', 'anthony', 'betty',
        'mark', 'helen', 'donald', 'sandra', 'steven', 'donna', 'paul', 'carol', 'andrew',
        'ruth', 'joshua', 'sharon', 'kenneth', 'michelle', 'kevin', 'laura', 'brian',
        'sarah', 'deborah', 'george', 'dorothy', 'timothy', 'lisa', 'ronald', 'nancy',
        'jason', 'karen', 'edward', 'betty', 'jeffrey', 'helen', 'ryan', 'sandra',
        'jacob', 'donna', 'gary', 'carol', 'nicholas', 'ruth', 'eric', 'sharon',
        'jonathan', 'michelle', 'stephen', 'laura', 'larry', 'sarah', 'justin', 'kimberly',
        'scott', 'deborah', 'brandon', 'dorothy', 'benjamin', 'lisa', 'samuel', 'nancy',
        'gregory', 'karen', 'alexander', 'betty', 'patrick', 'helen', 'jack', 'sandra',
        'dennis', 'donna', 'jerry', 'carol', 'tyler', 'ruth', 'aaron', 'sharon',
        'jose', 'michelle', 'henry', 'laura', 'adam', 'sarah', 'douglas', 'kimberly',
        'nathan', 'deborah', 'peter', 'dorothy', 'zachary', 'lisa', 'kyle', 'nancy',
        'noah', 'karen', 'alan', 'betty', 'jeremy', 'helen', 'ethan', 'sandra',
        'wayne', 'donna', 'roy', 'carol', 'ralph', 'ruth', 'eugene', 'sharon',
        'louis', 'michelle', 'philip', 'laura', 'bobby', 'sarah', 'johnny', 'kimberly',
        'austin', 'deborah', 'christian', 'dorothy', 'jesse', 'lisa', 'terry', 'nancy',
        'sean', 'karen', 'gavin', 'betty', 'kiran', 'hemakiran', 'raj', 'priya',
        'anita', 'suresh', 'deepak', 'kavita', 'vikram', 'neha', 'arun', 'pooja',
        'manish', 'divya', 'sandeep', 'rekha', 'ajay', 'sunita', 'rakesh', 'meera',
        'vijay', 'kavya', 'suresh', 'anita', 'rajesh', 'priya', 'amit', 'kavita',
        'sanjay', 'neha', 'pradeep', 'pooja', 'naveen', 'divya', 'ashok', 'rekha',
        'ramesh', 'sunita', 'suresh', 'meera', 'kumar', 'kavya', 'singh', 'sharma',
        'patel', 'gupta', 'jain', 'verma', 'agarwal', 'malhotra', 'chopra', 'kapoor',
        'reddy', 'rao', 'iyer', 'menon', 'nair', 'pillai', 'krishnan', 'raman',
        'srinivasan', 'venkatesh', 'ramakrishnan', 'subramanian', 'lakshmi', 'parvati',
        'ganga', 'yamuna', 'saraswati', 'durga', 'kali', 'shiva', 'vishnu', 'brahma',
        'krishna', 'rama', 'hanuman', 'ganesha', 'lakshmi', 'saraswati', 'parvati'
      ];
      
      if (commonNames.includes(trimmed.toLowerCase())) {
        return false;
      }
    }
    
    // STRICT: Must contain geographic indicators or be a known place
    const commonGeographicTerms = [
      'city', 'town', 'village', 'hamlet', 'settlement', 'place', 'location', 'area', 'region', 
      'state', 'province', 'country', 'island', 'mountain', 'hill', 'valley', 'river', 'lake', 
      'ocean', 'sea', 'bay', 'gulf', 'peninsula', 'desert', 'forest', 'jungle', 'plains', 
      'plateau', 'coast', 'shore', 'beach', 'cliff', 'peak', 'summit', 'ridge', 'pass', 
      'canyon', 'gorge', 'delta', 'estuary', 'fjord', 'archipelago', 'atoll', 'reef', 
      'glacier', 'volcano', 'crater', 'geyser', 'hotspring', 'waterfall', 'cave', 'cavern', 
      'grotto', 'tunnel', 'bridge', 'dam', 'reservoir', 'park', 'reserve', 'sanctuary', 
      'wildlife', 'national', 'provincial', 'county', 'municipal', 'district', 'borough', 
      'ward', 'prefecture', 'governorate', 'emirate', 'sultanate', 'kingdom', 'republic', 
      'federation', 'union', 'commonwealth', 'territory', 'colony', 'protectorate', 
      'dependency', 'possession', 'enclave', 'exclave', 'buffer', 'zone', 'border', 
      'frontier', 'boundary', 'limit', 'edge', 'perimeter', 'circumference', 'radius', 
      'diameter', 'area', 'surface', 'land', 'ground', 'earth', 'soil', 'sand', 'clay', 
      'rock', 'stone', 'mineral', 'metal', 'ore', 'gem', 'crystal', 'diamond', 'gold', 
      'silver', 'copper', 'iron', 'steel', 'aluminum', 'tin', 'lead', 'zinc', 'nickel', 
      'chromium', 'titanium', 'platinum', 'palladium', 'rhodium', 'ruthenium', 'iridium', 
      'osmium', 'rhenium', 'tungsten', 'molybdenum', 'vanadium', 'niobium', 'tantalum', 
      'hafnium', 'zirconium', 'yttrium', 'lanthanum', 'cerium', 'praseodymium', 'neodymium', 
      'promethium', 'samarium', 'europium', 'gadolinium', 'terbium', 'dysprosium', 
      'holmium', 'erbium', 'thulium', 'ytterbium', 'lutetium', 'actinium', 'thorium', 
      'protactinium', 'uranium', 'neptunium', 'plutonium', 'americium', 'curium', 
      'berkelium', 'californium', 'einsteinium', 'fermium', 'mendelevium', 'nobelium', 
      'lawrencium', 'rutherfordium', 'dubnium', 'seaborgium', 'bohrium', 'hassium', 
      'meitnerium', 'darmstadtium', 'roentgenium', 'copernicium', 'nihonium', 'flerovium', 
      'moscovium', 'livermorium', 'tennessine', 'oganesson'
    ];
    
    // Check if it contains geographic indicators
    const lowerInput = trimmed.toLowerCase();
    for (const term of commonGeographicTerms) {
      if (lowerInput.includes(term)) {
        return true;
      }
    }
    
    // Allow if it contains numbers (coordinates, postal codes, etc.)
    if (/\d/.test(trimmed)) {
      return true;
    }
    
    // Allow if it contains common geographic separators
    if (/[,\-.]/.test(trimmed)) {
      return true;
    }
    
    // Allow if it's longer than 15 characters (likely not a personal name)
    if (trimmed.length > 15) {
      return true;
    }
    
    // STRICT: Default to false for short, single words that might be names
    return false;
  }


  private startAutoRefresh() {
    this.clearTimer();
    // 10 minutes
    this.refreshTimer = setInterval(() => {
      if (this.city) { this.fetchWeather(); }
    }, 10 * 60 * 1000);
  }

  private restartAutoRefresh() {
    this.startAutoRefresh();
  }

  private clearTimer() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }
}
