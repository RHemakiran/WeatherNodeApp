import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Module {
  id: number;
  name: string;
  category: string;
  description: string;
  enabled: boolean;
}

@Component({
  selector: 'app-managemodules',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './managemodules.html',
  styleUrl: './managemodules.css'
})
export class Managemodules implements OnInit {
  modules: Module[] = [
    { id: 1, name: 'Weather Storytelling', category: 'AI', description: 'AI-powered storytelling mode for weather reports', enabled: true },
    { id: 2, name: 'Mood Dashboard', category: 'UI', description: 'Customize weather based on your mood', enabled: false },
    { id: 3, name: 'Eco Impact', category: 'Analytics', description: 'Track eco-friendly insights', enabled: false },
    { id: 4, name: 'Weather Dashboard', category: 'Weather', description: 'Shows live weather updates and forecasts', enabled: true },
    { id: 5, name: 'Mood Analysis', category: 'AI', description: 'Suggests weather-based mood recommendations', enabled: true }
  ];

  filteredModules: Module[] = [];
  searchTerm = '';
  newModule = {
    name: '',
    category: '',
    description: ''
  };

  constructor(private readonly router: Router) {}

  ngOnInit() {
    const stored = localStorage.getItem('wn:modules');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          this.modules = parsed;
        }
      } catch {}
    }
    this.filteredModules = [...this.modules];
  }

  searchModules() {
    this.filteredModules = this.modules.filter(module =>
      module.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      module.category.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      module.description.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  addModule() {
    if (this.newModule.name && this.newModule.category && this.newModule.description) {
      const module: Module = {
        id: this.modules.length + 1,
        name: this.newModule.name,
        category: this.newModule.category,
        description: this.newModule.description,
        enabled: false
      };
      this.modules.push(module);
      this.filteredModules = [...this.modules];
      this.newModule = { name: '', category: '', description: '' };
      this.saveModules();
      alert('Module added successfully!');
    } else {
      alert('Please fill in all fields.');
    }
  }

  toggleModule(module: Module) {
    module.enabled = !module.enabled;
    this.saveModules();
    alert(`Module "${module.name}" ${module.enabled ? 'enabled' : 'disabled'}`);
  }

  editModule(module: Module) {
    const newName = prompt('Enter new module name:', module.name);
    const newCategory = prompt('Enter new category:', module.category);
    const newDescription = prompt('Enter new description:', module.description);

    if (newName && newCategory && newDescription) {
      module.name = newName;
      module.category = newCategory;
      module.description = newDescription;
      this.filteredModules = [...this.modules];
      this.saveModules();
      alert('Module updated successfully!');
    }
  }

  deleteModule(module: Module) {
    if (confirm(`Are you sure you want to delete "${module.name}"?`)) {
      this.modules = this.modules.filter(m => m.id !== module.id);
      this.filteredModules = [...this.modules];
      this.saveModules();
      alert('Module deleted successfully!');
    }
  }

  private saveModules() {
    try {
      localStorage.setItem('wn:modules', JSON.stringify(this.modules));
    } catch {}
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }

  logout() {
    localStorage.removeItem('wn:admin');
    this.router.navigate(['/admin/login']);
  }
}
