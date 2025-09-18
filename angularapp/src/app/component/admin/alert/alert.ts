import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, WeatherAlert } from '../../../service/weather.service';

@Component({
  selector: 'app-alert',
  imports: [CommonModule, FormsModule],
  templateUrl: './alert.html',
  styleUrl: './alert.css'
})
export class Alert implements OnInit {
  alerts: WeatherAlert[] = [];
  filteredAlerts: WeatherAlert[] = [];
  isLoading = false;
  error: string | null = null;
  selectedLocation = '';
  selectedSeverity = '';
  selectedType = '';
  searchTerm = '';

  // Mock locations for admin to select
  locations = [
    { name: 'London', lat: 51.5074, lon: -0.1278 },
    { name: 'New York', lat: 40.7128, lon: -74.0060 },
    { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
    { name: 'Paris', lat: 48.8566, lon: 2.3522 },
    { name: 'Sydney', lat: -33.8688, lon: 151.2093 }
  ];

  severityOptions = [
    { value: '', label: 'All Severities' },
    { value: 'low', label: 'Low' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'severe', label: 'Severe' },
    { value: 'extreme', label: 'Extreme' }
  ];

  typeOptions = [
    { value: '', label: 'All Types' },
    { value: 'storm', label: 'Storm' },
    { value: 'heat', label: 'Heat' },
    { value: 'cold', label: 'Cold' },
    { value: 'wind', label: 'Wind' },
    { value: 'flood', label: 'Flood' },
    { value: 'snow', label: 'Snow' },
    { value: 'other', label: 'Other' }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadAlerts();
  }

  loadAlerts() {
    if (!this.selectedLocation) {
      this.error = 'Please select a location first';
      return;
    }

    this.isLoading = true;
    this.error = null;

    const location = this.locations.find(loc => loc.name === this.selectedLocation);
    if (location) {
      this.weatherService.getWeatherAlerts(location.lat, location.lon).subscribe({
        next: (alerts) => {
          this.alerts = alerts;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          this.error = error.message || 'Failed to load alerts';
          this.isLoading = false;
        }
      });
    }
  }

  applyFilters() {
    this.filteredAlerts = this.alerts.filter(alert => {
      const matchesSearch = !this.searchTerm || 
        alert.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        alert.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesSeverity = !this.selectedSeverity || alert.severity === this.selectedSeverity;
      const matchesType = !this.selectedType || alert.type === this.selectedType;

      return matchesSearch && matchesSeverity && matchesType;
    });
  }

  onLocationChange() {
    this.loadAlerts();
  }

  onFilterChange() {
    this.applyFilters();
  }

  getSeverityClass(severity: string): string {
    switch (severity) {
      case 'low': return 'severity-low';
      case 'moderate': return 'severity-moderate';
      case 'severe': return 'severity-severe';
      case 'extreme': return 'severity-extreme';
      default: return 'severity-moderate';
    }
  }

  getTypeIcon(type: string): string {
    switch (type) {
      case 'storm': return '⛈️';
      case 'heat': return '🌡️';
      case 'cold': return '❄️';
      case 'wind': return '💨';
      case 'flood': return '🌊';
      case 'snow': return '❄️';
      default: return '⚠️';
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }

  dismissAlert(alert: WeatherAlert) {
    alert.isActive = false;
    this.applyFilters();
  }

  refreshAlerts() {
    this.loadAlerts();
  }
}
