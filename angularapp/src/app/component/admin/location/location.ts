import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, GeocodingResult, WeatherData } from '../../../service/weather.service';

@Component({
  selector: 'app-location',
  imports: [CommonModule, FormsModule],
  templateUrl: './location.html',
  styleUrl: './location.css'
})
export class Location implements OnInit {
  locations: GeocodingResult[] = [];
  selectedLocation: GeocodingResult | null = null;
  weatherData: WeatherData | null = null;
  isLoading = false;
  error: string | null = null;
  searchTerm = '';
  searchResults: GeocodingResult[] = [];
  isSearching = false;

  // Popular locations for quick selection
  popularLocations = [
    { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
    { name: 'New York', country: 'US', lat: 40.7128, lon: -74.0060 },
    { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
    { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
    { name: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093 },
    { name: 'Berlin', country: 'DE', lat: 52.5200, lon: 13.4050 },
    { name: 'Moscow', country: 'RU', lat: 55.7558, lon: 37.6176 },
    { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadPopularLocations();
  }

  loadPopularLocations() {
    this.isLoading = true;
    this.weatherService.getPopularLocations().subscribe({
      next: (locations) => {
        this.locations = locations;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Failed to load locations';
        this.isLoading = false;
      }
    });
  }

  searchLocations() {
    if (!this.searchTerm.trim()) {
      this.searchResults = [];
      return;
    }

    this.isSearching = true;
    this.weatherService.getCoordinates(this.searchTerm).subscribe({
      next: (results) => {
        this.searchResults = results.slice(0, 5); // Limit to 5 results
        this.isSearching = false;
      },
      error: (error) => {
        this.error = error.message || 'Search failed';
        this.isSearching = false;
      }
    });
  }

  selectLocation(location: GeocodingResult) {
    this.selectedLocation = location;
    this.searchTerm = '';
    this.searchResults = [];
    this.loadWeatherData();
  }

  selectPopularLocation(location: any) {
    const geocodingResult: GeocodingResult = {
      name: location.name,
      country: location.country,
      lat: location.lat,
      lon: location.lon
    };
    this.selectLocation(geocodingResult);
  }

  loadWeatherData() {
    if (!this.selectedLocation) return;

    this.isLoading = true;
    this.error = null;

    this.weatherService.getWeatherByCoordinates(
      this.selectedLocation.lat, 
      this.selectedLocation.lon
    ).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Failed to load weather data';
        this.isLoading = false;
      }
    });
  }

  clearSelection() {
    this.selectedLocation = null;
    this.weatherData = null;
    this.searchTerm = '';
    this.searchResults = [];
    this.error = null;
  }

  getWeatherIconUrl(icon: string): string {
    return this.weatherService.getWeatherIconUrl(icon);
  }

  getWeatherCondition(code: number): string {
    return this.weatherService.mapWeatherCode(code);
  }

  formatTemperature(temp: number): string {
    return `${Math.round(temp)}°C`;
  }

  formatWindSpeed(speed: number): string {
    return `${Math.round(speed)} km/h`;
  }

  formatHumidity(humidity: number): string {
    return `${humidity}%`;
  }
}
