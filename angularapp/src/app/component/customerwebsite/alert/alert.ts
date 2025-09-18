import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherAlert } from '../../../service/weather.service';

@Component({
  selector: 'app-alert',
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrl: './alert.css'
})
export class Alert implements OnInit {
  alerts: WeatherAlert[] = [];
  isLoading = false;
  error: string | null = null;
  hasAlerts = false;

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadAlerts();
  }

  loadAlerts() {
    this.isLoading = true;
    this.error = null;

    // For customer website, we'll use a default location or get from user preferences
    // In a real app, this would come from user's saved location or geolocation
    const defaultLat = 40.7128; // Default coordinates
    const defaultLon = -74.0060;

    this.weatherService.getWeatherAlerts(defaultLat, defaultLon).subscribe({
      next: (alerts) => {
        this.alerts = alerts.filter(alert => alert.isActive);
        this.hasAlerts = this.alerts.length > 0;
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Failed to load weather alerts';
        this.isLoading = false;
      }
    });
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
    const index = this.alerts.indexOf(alert);
    if (index > -1) {
      this.alerts.splice(index, 1);
      this.hasAlerts = this.alerts.length > 0;
    }
  }

  refreshAlerts() {
    this.loadAlerts();
  }
}
