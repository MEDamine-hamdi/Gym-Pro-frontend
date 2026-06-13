import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-employees-list', templateUrl: './employees-list.html', styleUrl: './employees-list.scss', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class EmployeesList implements OnInit {
  employees: any[] = []; filter = 'ALL';
  types = ['ALL', 'COACH', 'RECEPTIONIST', 'CLEANING', 'MAINTENANCE'];
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}
  ngOnInit() { this.http.get<any[]>(`${this.api}/api/employees`).subscribe(d => this.employees = d); }
  filtered() { return this.filter === 'ALL' ? this.employees : this.employees.filter(e => e.employeeType === this.filter); }
  delete(id: any) { if (confirm('Delete?')) this.http.delete(`${this.api}/api/employees/${id}`).subscribe(() => this.ngOnInit()); }
}