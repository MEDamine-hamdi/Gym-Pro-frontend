import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { AuthService } from '../../../services/auth';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-sessions-list', templateUrl: './sessions-list.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class SessionsList implements OnInit {
  sessions: any[] = []; isAdmin = false;
  private api = environment.apiUrl;
  constructor(private http: HttpClient, private auth: AuthService) {}
  ngOnInit() {
    this.isAdmin = this.auth.isAdmin();
    this.http.get<any[]>(`${this.api}/api/sessions`).subscribe(d => this.sessions = d);
  }
  delete(id: any) { if (confirm('Delete?')) this.http.delete(`${this.api}/api/sessions/${id}`).subscribe(() => this.ngOnInit()); }
}