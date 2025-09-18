import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
}

@Component({
  selector: 'app-manageusers',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './manageusers.html',
  styleUrl: './manageusers.css'
})
export class Manageusers implements OnInit {
  users: User[] = [
    { id: 1, name: 'Hemakiran', email: 'hema@example.com', phone: '9876543210', role: 'Admin' },
    { id: 2, name: 'Aditi', email: 'aditi@example.com', phone: '9123456780', role: 'User' },
    { id: 3, name: 'Kiran', email: 'kiran@example.com', phone: '9876543211', role: 'Admin' },
    { id: 4, name: 'Ravi', email: 'ravi@example.com', phone: '9123456781', role: 'User' }
  ];

  filteredUsers: User[] = [];
  searchTerm = '';
  newUser = {
    name: '',
    email: '',
    phone: '',
    role: 'User'
  };

  constructor(private readonly router: Router) {}

  ngOnInit() {
    this.filteredUsers = [...this.users];
  }

  searchUsers() {
    this.filteredUsers = this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.phone.includes(this.searchTerm)
    );
  }

  addUser() {
    if (this.newUser.name && this.newUser.email && this.newUser.phone) {
      const user: User = {
        id: this.users.length + 1,
        name: this.newUser.name,
        email: this.newUser.email,
        phone: this.newUser.phone,
        role: this.newUser.role
      };
      this.users.push(user);
      this.filteredUsers = [...this.users];
      this.newUser = { name: '', email: '', phone: '', role: 'User' };
      alert('User added successfully!');
    } else {
      alert('Please fill in all fields.');
    }
  }

  editUser(user: User) {
    const newName = prompt('Enter new name:', user.name);
    const newEmail = prompt('Enter new email:', user.email);
    const newPhone = prompt('Enter new phone:', user.phone);
    const newRole = prompt('Enter new role (Admin/User):', user.role);

    if (newName && newEmail && newPhone && newRole) {
      user.name = newName;
      user.email = newEmail;
      user.phone = newPhone;
      user.role = newRole;
      this.filteredUsers = [...this.users];
      alert('User updated successfully!');
    }
  }

  deleteUser(user: User) {
    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
      this.users = this.users.filter(u => u.id !== user.id);
      this.filteredUsers = [...this.users];
      alert('User deleted successfully!');
    }
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  logout() {
    localStorage.removeItem('wn:admin');
    this.router.navigate(['/admin/login']);
  }
}
