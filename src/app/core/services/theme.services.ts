import { Injectable } from '@angular/core';

type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private key = 'theme';
  private theme: Theme = 'dark';

  init(): void {
    const saved = (localStorage.getItem(this.key) as Theme | null) ?? 'dark';
    this.setTheme(saved);
  }

  toggle(): void {
    this.setTheme(this.theme === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.key, theme);
  }

  get current(): Theme { return this.theme; }
}
