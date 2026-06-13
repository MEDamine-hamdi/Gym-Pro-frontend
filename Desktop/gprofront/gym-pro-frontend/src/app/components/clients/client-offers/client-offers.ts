import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-client-offers', templateUrl: './client-offers.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class ClientOffers implements OnInit {
  offers: any[] = [];
  private api = environment.apiUrl;
  constructor(private http: HttpClient, private route: ActivatedRoute) {}
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    // Backend doesn't expose client-offers by clientId yet — adjust endpoint when available
    this.http.get<any[]>(`${this.api}/api/client-offers?clientId=${id}`).subscribe(d => this.offers = d);
  }
}