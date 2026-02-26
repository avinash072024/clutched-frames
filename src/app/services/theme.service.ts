import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // Initialize from localStorage or default to 'light'
  theme = signal<string>(localStorage.getItem('user-theme') || 'light');

  constructor() {
    // Automatically update localStorage and DOM when signal changes
    effect(() => {
      const currentTheme = this.theme();
      localStorage.setItem('user-theme', currentTheme);
      document.documentElement.setAttribute('data-bs-theme', currentTheme);
    });
  }

  toggleTheme() {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
  }
}
