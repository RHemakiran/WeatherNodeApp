import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, UserPreference } from '../../../service/weather.service';

@Component({
  selector: 'app-userpreference',
  imports: [CommonModule, FormsModule],
  templateUrl: './userpreference.html',
  styleUrl: './userpreference.css'
})
export class Userpreference implements OnInit {
  preferences: UserPreference | null = null;
  isLoading = false;
  isSaving = false;
  error: string | null = null;
  successMessage: string | null = null;
  selectedUserId = '';

  // Mock users for admin to manage
  users = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com' },
    { id: '4', name: 'Alice Brown', email: 'alice@example.com' }
  ];

  temperatureUnits = [
    { value: 'celsius', label: 'Celsius (°C)' },
    { value: 'fahrenheit', label: 'Fahrenheit (°F)' }
  ];

  windSpeedUnits = [
    { value: 'kmh', label: 'Kilometers per hour (km/h)' },
    { value: 'mph', label: 'Miles per hour (mph)' },
    { value: 'ms', label: 'Meters per second (m/s)' }
  ];

  languages = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' },
    { value: 'it', label: 'Italian' },
    { value: 'pt', label: 'Portuguese' }
  ];

  themes = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' }
  ];

  alertTypes = [
    { value: 'storm', label: 'Storms' },
    { value: 'heat', label: 'Heat Waves' },
    { value: 'cold', label: 'Cold Waves' },
    { value: 'wind', label: 'High Winds' },
    { value: 'flood', label: 'Floods' },
    { value: 'snow', label: 'Snow' }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    // In a real app, this would load users from the backend
    // For now, we'll just set the first user as default
    if (this.users.length > 0) {
      this.selectedUserId = this.users[0].id;
      this.loadUserPreferences();
    }
  }

  onUserChange() {
    this.loadUserPreferences();
  }

  loadUserPreferences() {
    if (!this.selectedUserId) return;

    this.isLoading = true;
    this.error = null;
    this.successMessage = null;

    this.weatherService.getUserPreferences(this.selectedUserId).subscribe({
      next: (preferences) => {
        this.preferences = { ...preferences };
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Failed to load user preferences';
        this.isLoading = false;
      }
    });
  }

  savePreferences() {
    if (!this.preferences) return;

    this.isSaving = true;
    this.error = null;
    this.successMessage = null;

    this.weatherService.saveUserPreferences(this.preferences).subscribe({
      next: (savedPreferences) => {
        this.preferences = savedPreferences;
        this.successMessage = 'Preferences saved successfully!';
        this.isSaving = false;
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (error) => {
        this.error = error.message || 'Failed to save preferences';
        this.isSaving = false;
      }
    });
  }

  resetPreferences() {
    if (this.selectedUserId) {
      this.loadUserPreferences();
    }
  }

  onAlertTypeChange(alertType: string, checked: boolean) {
    if (!this.preferences) return;

    if (checked) {
      if (!this.preferences.alertTypes.includes(alertType)) {
        this.preferences.alertTypes.push(alertType);
      }
    } else {
      this.preferences.alertTypes = this.preferences.alertTypes.filter(type => type !== alertType);
    }
  }

  isAlertTypeSelected(alertType: string): boolean {
    return this.preferences?.alertTypes.includes(alertType) || false;
  }

  getSelectedUser() {
    return this.users.find(user => user.id === this.selectedUserId);
  }

  hasUnsavedChanges(): boolean {
    // In a real app, you would compare with the original loaded preferences
    return false;
  }
}
