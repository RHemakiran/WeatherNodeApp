import { Routes, CanActivateFn } from '@angular/router';

// Customer Website
import { Landing } from './component/customerwebsite/landing/landing';
import { Login as CustomerLogin } from './component/customerwebsite/login/login';
import { Signup } from './component/customerwebsite/signup/signup';
import { Dashboard as CustomerDashboard } from './component/customerwebsite/dashboard/dashboard';
import { Location as CustomerLocation } from './component/customerwebsite/location/location';
import { Userpreference as CustomerUserpreference } from './component/customerwebsite/userpreference/userpreference';
import { Ecofriendly } from './component/customerwebsite/ecofriendly/ecofriendly';
import { Storytelling } from './component/customerwebsite/storytelling/storytelling';

// Admin
import { Login as AdminLogin } from './component/admin/login/login';
import { Dashboard as AdminDashboard } from './component/admin/dashboard/dashboard';
import { Managemodules } from './component/admin/managemodules/managemodules';
import { Manageusers } from './component/admin/manageusers/manageusers';

// Simple admin guard that checks localStorage for wn:admin
export const adminGuard: CanActivateFn = () => {
  try {
    const admin = localStorage.getItem('wn:admin');
    if (!admin) { return false; }
    const parsed = JSON.parse(admin);
    return parsed && parsed.role === 'admin';
  } catch {
    return false;
  }
};

export const routes: Routes = [
  { path: '', redirectTo: 'landing', pathMatch: 'full' },

  // Customer routes
  { path: 'landing', component: Landing },
  { path: 'customer/login', component: CustomerLogin },
  { path: 'customer/signup', component: Signup },
  { path: 'customer/dashboard', component: CustomerDashboard },
  { path: 'customer/location', component: CustomerLocation },
  { path: 'customer/userpreference', component: CustomerUserpreference },
  { path: 'customer/ecofriendly', component: Ecofriendly },
  { path: 'customer/storytelling', component: Storytelling },

  // Admin routes (guarded)
  { path: 'admin/login', component: AdminLogin },
  { path: 'admin/dashboard', component: AdminDashboard, canActivate: [adminGuard] },
  { path: 'admin/managemodules', component: Managemodules, canActivate: [adminGuard] },
  { path: 'admin/manageusers', component: Manageusers, canActivate: [adminGuard] },

  // Wildcard – if no match
  { path: '**', redirectTo: 'landing' }
];
