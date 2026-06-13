import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';

@Component({ selector: 'app-session-form', templateUrl: './session-form.html', standalone: true, imports: [CommonModule, FormsModule, RouterModule, HttpClientModule] })
export class SessionForm implements OnInit {
  form: any = { name: '', sessionType: 'BOXING', startTime: '', durationMin: 60, maxCapacity: 15, recurring: false };
  sessionTypes = ['BOXING', 'KARATE', 'YOGA', 'CROSSFIT', 'PILATES', 'SWIMMING', 'CYCLING'];
  coaches: any[] = []; rooms: any[] = []; coachId: any; roomId: any;
  isEdit = false; id: any;
  private api = environment.apiUrl;
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {}
  ngOnInit() {
    this.http.get<any[]>(`${this.api}/api/employees`).subscribe(d => this.coaches = d.filter(e => e.employeeType === 'COACH'));
    this.http.get<any[]>(`${this.api}/api/rooms`).subscribe(d => this.rooms = d);
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.isEdit = true;
      this.http.get<any>(`${this.api}/api/sessions/${this.id}`).subscribe(d => {
        this.form = d; this.coachId = d.coach?.id; this.roomId = d.room?.id;
      });
    }
  }
  save() {
    const payload = { ...this.form, coach: { id: this.coachId }, room: { id: this.roomId } };
    const req = this.isEdit
      ? this.http.put(`${this.api}/api/sessions/${this.id}`, payload)
      : this.http.post(`${this.api}/api/sessions`, payload);
    req.subscribe(() => this.router.navigate(['/sessions']));
  }
}