import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-employee-form', templateUrl: './employee-form.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class EmployeeForm implements OnInit {
  form: any = { firstName: '', lastName: '', email: '', phone: '', employeeType: 'COACH', specialty: '', salary: 0, hireDate: '', active: true };
  isEdit = false; id: any;
  private api = environment.apiUrl;
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) { this.isEdit = true; this.http.get(`${this.api}/api/employees/${this.id}`).subscribe(d => this.form = d); }
  }
  save() {
    const req = this.isEdit
      ? this.http.put(`${this.api}/api/employees/${this.id}`, this.form)
      : this.http.post(`${this.api}/api/employees`, this.form);
    req.subscribe(() => this.router.navigate(['/employees']));
  }
}