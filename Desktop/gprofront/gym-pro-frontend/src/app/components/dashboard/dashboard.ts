import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Chart, registerables } from 'chart.js';
import { environment } from '../../../environments/environment';
Chart.register(...registerables);

@Component({ selector: 'app-dashboard', templateUrl: './dashboard.html', styleUrls: ['./dashboard.scss'], standalone: true, imports: [CommonModule, HttpClientModule] })
export class DashboardComponent implements OnInit {
  overview: any = {};
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>(`${this.api}/api/stats/overview`).subscribe(d => this.overview = d);

    this.http.get<any[]>(`${this.api}/api/stats/revenue-monthly`).subscribe(data => {
      new Chart('revenueChart', {
        type: 'bar',
        data: {
          labels: data.map(d => d[0]),
          datasets: [{ label: 'Revenue (TND)', data: data.map(d => d[1]),
            backgroundColor: 'rgba(240,78,42,0.7)', borderRadius: 4 }]
        },
        options: { plugins: { legend: { display: false } }, scales: {
          x: { ticks: { color: '#6b6b72' }, grid: { color: '#2a2a2e' } },
          y: { ticks: { color: '#6b6b72' }, grid: { color: '#2a2a2e' } }
        }}
      });
    });

    this.http.get<any[]>(`${this.api}/api/stats/client-age-groups`).subscribe(data => {
      new Chart('ageChart', {
        type: 'doughnut',
        data: {
          labels: data.map(d => d[0]),
          datasets: [{ data: data.map(d => d[1]),
            backgroundColor: ['#f04e2a', '#4da3ff', '#3ecf8e', '#a78bfa'] }]
        },
        options: { plugins: { legend: { labels: { color: '#6b6b72' } } } }
      });
    });
  }
}