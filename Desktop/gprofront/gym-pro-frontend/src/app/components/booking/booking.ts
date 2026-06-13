import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({ selector: 'app-booking', templateUrl: './booking.html', standalone: true, imports: [CommonModule, FormsModule, HttpClientModule] })
export class Booking implements OnInit {
  clients: any[] = []; sessions: any[] = [];
  selectedClient = ''; selectedSession = '';
  success = false; error = '';
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>(`${this.api}/api/clients`).subscribe(d => this.clients = d.filter(c => c.active));
    this.http.get<any[]>(`${this.api}/api/sessions`).subscribe(d => this.sessions = d);
  }

  book() {
    this.success = false; this.error = '';
    this.http.post(`${this.api}/api/bookings/${this.selectedClient}/${this.selectedSession}`, {})
      .subscribe({
        next: () => { this.success = true; this.selectedClient = ''; this.selectedSession = ''; },
        error: (e) => this.error = e.error?.message || 'Booking failed. Session may be full.'
      });
  }
}