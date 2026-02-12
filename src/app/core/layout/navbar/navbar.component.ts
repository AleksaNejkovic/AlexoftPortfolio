import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.services';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  isScrolled = false;

  constructor(public theme: ThemeService) {}

  @HostListener('window:scroll')
  onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    this.isScrolled = y > 8; 
  }

  isDark(): boolean {
    return this.theme.current === 'dark';
  }

  setLight(): void {
    this.theme.setTheme('light');
  }

  setDark(): void {
    this.theme.setTheme('dark');
  }
}
