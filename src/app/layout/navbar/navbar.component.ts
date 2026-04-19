import { Component, HostListener } from '@angular/core';

interface NavLink {
  label: string;
  path:  string;
  icon:  string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  isScrolled   = false;
  mobileOpen   = false;

  readonly links: NavLink[] = [
    { label: 'Dashboard',  path: '/',          icon: '⬡' },
    { label: 'Students',   path: '/students',  icon: '◈' },
    { label: 'Portfolio',  path: '/portfolio', icon: '◇' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMobile(): void {
    this.mobileOpen = !this.mobileOpen;
  }

  closeMobile(): void {
    this.mobileOpen = false;
  }
}
