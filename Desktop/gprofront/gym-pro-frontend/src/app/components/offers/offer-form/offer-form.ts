import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-offer-form', templateUrl: './offer-form.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class OfferForm implements OnInit {
  form: any = { name: '', price: 0, durationDays: 30, sessionsIncluded: 0, active: true };
  isEdit = false; id: any;
  private api = environment.apiUrl;
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) { this.isEdit = true; this.http.get(`${this.api}/api/offers/${this.id}`).subscribe(d => this.form = d); }
  }
  save() {
    const req = this.isEdit
      ? this.http.put(`${this.api}/api/offers/${this.id}`, this.form)
      : this.http.post(`${this.api}/api/offers`, this.form);
    req.subscribe(() => this.router.navigate(['/offers']));
  }
}