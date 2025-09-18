import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  loginData = {
    name: '',
    phone: '',
    password: ''
  };

  isNightMode = false;

  constructor(private readonly router: Router) {}

  onLogin() {
    if (!this.loginData.name || !this.loginData.phone || !this.loginData.password) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    // Store admin user data in localStorage
    localStorage.setItem("wn:admin", JSON.stringify({ 
      name: this.loginData.name, 
      phone: this.loginData.phone,
      role: 'admin'
    }));

    alert("✅ Admin login successful! Redirecting to admin dashboard...");
    
    // Navigate to admin dashboard
    this.router.navigate(['/admin/dashboard']);
  }

  toggleMode() {
    this.isNightMode = !this.isNightMode;
  }
}
