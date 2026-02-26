import { Component, HostListener, inject, signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { CommonModule } from '@angular/common';
import { Constants } from '../../models/constants';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  // isScrolled = signal(false);
  // appName = Constants.APP_NAME;
  // appName1 = Constants.APP_NAME1;
  // appName2 = Constants.APP_NAME2; 

  // constructor(public themeService: ThemeService) {}

  // @HostListener('window:scroll', [])
  // onWindowScroll() {
  //   // Header turns solid/glassy after 60px scroll
  //   const scrolled = window.scrollY > 60;
  //   if (this.isScrolled() !== scrolled) {
  //     this.isScrolled.set(scrolled);
  //   }
  // }

  appName = Constants.APP_NAME;
  appName1 = Constants.APP_NAME1;
  appName2 = Constants.APP_NAME2;
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  isSubmenuOpen = signal(false); // New state for mobile submenu
  themeService = inject(ThemeService);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
    if (!this.isMenuOpen()) this.isSubmenuOpen.set(false); // Reset submenu if main menu closes
  }

  toggleSubmenu() {
    // Only used for mobile/tablet clicks
    if (window.innerWidth < 992) {
      this.isSubmenuOpen.update(v => !v);
    }
  }

  closeMenu() {
    this.isMenuOpen.set(false);
    this.isSubmenuOpen.set(false);
  }
}
