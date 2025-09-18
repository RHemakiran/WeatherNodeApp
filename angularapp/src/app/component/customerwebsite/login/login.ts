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

    // Store user data in localStorage
    localStorage.setItem("wn:user", JSON.stringify({ 
      name: this.loginData.name, 
      phone: this.loginData.phone 
    }));

    // Navigate to customer dashboard
    this.router.navigate(['/customer/dashboard']);
  }

  toggleMode() {
    this.isNightMode = !this.isNightMode;
  }
}
