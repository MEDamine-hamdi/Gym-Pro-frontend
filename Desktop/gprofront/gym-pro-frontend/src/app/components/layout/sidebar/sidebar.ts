import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth';

@Component({ selector: 'app-sidebar', templateUrl: './sidebar.html', styleUrl: './sidebar.scss', standalone: true, imports: [CommonModule, RouterModule] })
export class Sidebar {
  constructor(private auth: AuthService) {}
  isAdmin() { return this.auth.isAdmin(); }
  logout() { this.auth.logout(); }
}