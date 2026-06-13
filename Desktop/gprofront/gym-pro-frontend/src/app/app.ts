import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Navbar } from './components/layout/navbar/navbar';
import { Sidebar } from './components/layout/sidebar/sidebar';
import { AuthService } from './services/auth';

@Component({ selector: 'app-root', standalone: true, imports: [CommonModule, RouterModule, Navbar, Sidebar], templateUrl: './app.html' })
export class AppComponent {
  constructor(private auth: AuthService) {}
  isLoggedIn() { return this.auth.isLoggedIn(); }
}