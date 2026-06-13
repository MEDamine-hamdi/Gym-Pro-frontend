import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Client } from '../../../models/models';

@Component({ selector: 'app-clients-list', templateUrl: './clients-list.html', styleUrl: './clients-list.scss', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class ClientsList implements OnInit {
  clients: Client[] = []; search = '';
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  ngOnInit() { this.load(); }
  load() { this.http.get<Client[]>(`${this.api}/api/clients`).subscribe(d => this.clients = d); }
  filtered() {
    return this.clients.filter(c =>
      (c.firstName + ' ' + c.lastName + c.email).toLowerCase().includes(this.search.toLowerCase()));
  }
  delete(id: any) {
    if (confirm('Delete this client?'))
      this.http.delete(`${this.api}/api/clients/${id}`).subscribe(() => this.load());
  }
}