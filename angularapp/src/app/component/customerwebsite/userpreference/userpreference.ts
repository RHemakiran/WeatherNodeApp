import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService, UserPreference } from '../../../service/weather.service';

@Component({
  selector: 'app-userpreference',
  standalone: true,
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
  currentUserId = 'user123'; // Mock user ID

  // Available theme options
  themes = [
    { value: 'light', label: 'Light Theme' },
    { value: 'dark', label: 'Dark Theme' },
    { value: 'auto', label: 'Auto (System)' }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.loadUserPreferences();
    // Apply saved theme on component load
    this.loadSavedTheme();
  }

  private loadSavedTheme() {
    const savedTheme = localStorage.getItem('weather-app-theme');
    if (savedTheme) {
      this.applyTheme(savedTheme);
    }
  }

  loadUserPreferences() {
    this.isLoading = true;
    this.error = null;

    this.weatherService.getUserPreferences(this.currentUserId).subscribe({
      next: (preferences) => {
        this.preferences = preferences;
        this.isLoading = false;
        // Apply the loaded theme
        this.applyTheme(preferences.theme);
      },
      error: (error) => {
        this.error = 'Failed to load preferences. Please try again.';
        this.isLoading = false;
        console.error('Error loading preferences:', error);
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
        this.successMessage = 'Theme preferences saved successfully!';
        this.isSaving = false;
        
        // Apply theme to the application
        this.applyTheme(savedPreferences.theme);
        
        // Clear success message after 3 seconds
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (error) => {
        this.error = 'Failed to save preferences. Please try again.';
        this.isSaving = false;
        console.error('Error saving preferences:', error);
      }
    });
  }

  private applyTheme(theme: string) {
    const body = document.body;
    
    // Remove existing theme classes
    body.classList.remove('theme-light', 'theme-dark', 'theme-auto');
    
    // Add new theme class
    body.classList.add(`theme-${theme}`);
    
    // Store theme in localStorage for persistence
    localStorage.setItem('weather-app-theme', theme);
    
    // Apply theme-specific styles
    this.updateThemeStyles(theme);
    
    // For auto theme, ensure weather mood effects are preserved
    if (theme === 'auto') {
      // Re-apply weather theme if it exists
      const weatherCondition = body.getAttribute('data-weather');
      if (weatherCondition) {
        // Force weather background to override any theme background
        setTimeout(() => {
          body.setAttribute('data-weather', weatherCondition);
        }, 100);
      }
    }
  }

  private updateThemeStyles(theme: string) {
    const root = document.documentElement;
    
    switch (theme) {
      case 'dark':
        root.style.setProperty('--bg-primary', '#1a1a1a');
        root.style.setProperty('--bg-secondary', '#2d2d2d');
        root.style.setProperty('--text-primary', '#ffffff');
        root.style.setProperty('--text-secondary', '#b0b0b0');
        root.style.setProperty('--card-bg', 'rgba(45, 45, 45, 0.8)');
        root.style.setProperty('--border-color', 'rgba(255, 255, 255, 0.1)');
        root.style.setProperty('--gradient-primary', 'linear-gradient(135deg, #2c3e50, #34495e)');
        root.style.setProperty('--gradient-sunny', 'linear-gradient(135deg, #4a5568, #2d3748)');
        root.style.setProperty('--gradient-rainy', 'linear-gradient(135deg, #1a202c, #2d3748)');
        root.style.setProperty('--gradient-cloudy', 'linear-gradient(135deg, #2d3748, #4a5568)');
        root.style.setProperty('--gradient-snowy', 'linear-gradient(135deg, #2d3748, #4a5568)');
        break;
      case 'light':
        root.style.setProperty('--bg-primary', '#f8f9fa');
        root.style.setProperty('--bg-secondary', '#ffffff');
        root.style.setProperty('--text-primary', '#2c3e50');
        root.style.setProperty('--text-secondary', '#7f8c8d');
        root.style.setProperty('--card-bg', 'rgba(255, 255, 255, 0.9)');
        root.style.setProperty('--border-color', 'rgba(0, 0, 0, 0.1)');
        root.style.setProperty('--gradient-primary', 'linear-gradient(135deg, #f8f9fa, #e9ecef)');
        root.style.setProperty('--gradient-sunny', 'linear-gradient(135deg, #ffd89b, #19547b)');
        root.style.setProperty('--gradient-rainy', 'linear-gradient(135deg, #4facfe, #00f2fe)');
        root.style.setProperty('--gradient-cloudy', 'linear-gradient(135deg, #a8edea, #fed6e3)');
        root.style.setProperty('--gradient-snowy', 'linear-gradient(135deg, #d299c2, #fef9d7)');
        break;
      case 'auto':
        // Reset to original dashboard styles (remove all custom properties)
        root.style.removeProperty('--bg-primary');
        root.style.removeProperty('--bg-secondary');
        root.style.removeProperty('--text-primary');
        root.style.removeProperty('--text-secondary');
        root.style.removeProperty('--card-bg');
        root.style.removeProperty('--border-color');
        root.style.removeProperty('--gradient-primary');
        root.style.removeProperty('--gradient-sunny');
        root.style.removeProperty('--gradient-rainy');
        root.style.removeProperty('--gradient-cloudy');
        root.style.removeProperty('--gradient-snowy');
        break;
    }
  }

  resetPreferences() {
    if (!this.preferences) return;

    // Reset to default theme
    this.preferences.theme = 'light';
    this.savePreferences();
  }
}