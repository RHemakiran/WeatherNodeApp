import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {
  userName = 'Guest';

  constructor(private readonly router: Router) {
    const admin = localStorage.getItem('wn:admin');
    if (admin) {
      try {
        this.userName = JSON.parse(admin).name || 'Admin';
      } catch {}
    }
  }

  goBack(): void {
    this.router.navigate(['/landing']);
  }

  logout(): void {
    localStorage.removeItem('wn:admin');
    this.router.navigate(['/admin/login']);
  }
}
