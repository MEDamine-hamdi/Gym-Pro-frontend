import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-offers-list', templateUrl: './offers-list.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class OffersList implements OnInit {
  offers: any[] = [];
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get<any[]>(`${this.api}/api/offers`).subscribe(d => this.offers = d); }
  delete(id: any) { if (confirm('Delete?')) this.http.delete(`${this.api}/api/offers/${id}`).subscribe(() => this.ngOnInit()); }
}