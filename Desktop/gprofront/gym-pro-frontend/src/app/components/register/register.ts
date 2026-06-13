import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({ selector: 'app-register', templateUrl: './register.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule] })
export class RegisterComponent {
  form = { username: '', email: '', password: '' };
  selectedRole = 'user'; error = ''; success = '';

  constructor(private auth: AuthService) {}

  register() {
    const payload = { ...this.form, roles: [this.selectedRole] };
    this.auth.register(payload).subscribe({
      next: () => { this.success = 'Account created! You can now sign in.'; this.error = ''; },
      error: (e) => { this.error = e.error || 'Registration failed'; }
    });
  }
}