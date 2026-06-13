import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-rooms-list', templateUrl: './rooms-list.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class RoomsList implements OnInit {
  rooms: any[] = [];
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get<any[]>(`${this.api}/api/rooms`).subscribe(d => this.rooms = d); }
  delete(id: any) { if (confirm('Delete?')) this.http.delete(`${this.api}/api/rooms/${id}`).subscribe(() => this.ngOnInit()); }
}