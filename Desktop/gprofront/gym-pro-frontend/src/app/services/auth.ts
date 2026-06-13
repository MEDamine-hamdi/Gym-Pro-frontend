import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { JwtResponse } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post<JwtResponse>(`${this.api}/auth/login`, { email, password })
      .pipe(tap(res => {
        localStorage.setItem('jwt_token', res.token);
        localStorage.setItem('user_roles', JSON.stringify(res.roles));
        localStorage.setItem('user_email', res.email);
      }));
  }

  register(data: any) {
    return this.http.post(`${this.api}/auth/register`, data, { responseType: 'text' });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  getToken(): string | null { return localStorage.getItem('jwt_token'); }
  isLoggedIn(): boolean { return !!this.getToken(); }
  getRoles(): string[] { return JSON.parse(localStorage.getItem('user_roles') || '[]'); }
  isAdmin(): boolean { return this.getRoles().includes('ADMIN'); }
  isReceptionist(): boolean { return this.getRoles().includes('RECEPTIONIST'); }
}