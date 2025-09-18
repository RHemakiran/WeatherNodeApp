import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  signupData = {
    name: '',
    email: '',
    phone: '',
    password: ''
  };

  constructor(private readonly router: Router) {}

  onSignup() {
    if (!this.signupData.name || !this.signupData.email || !this.signupData.phone || !this.signupData.password) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    // Store user data in localStorage
    const user = { 
      name: this.signupData.name, 
      email: this.signupData.email, 
      phone: this.signupData.phone 
    };
    localStorage.setItem("wn:user", JSON.stringify(user));

    alert("✅ Sign up successful! Welcome to Weather Portal! Redirecting to your dashboard...");
    
    // Navigate directly to customer dashboard
    this.router.navigate(['/customer/dashboard']);
  }
}
