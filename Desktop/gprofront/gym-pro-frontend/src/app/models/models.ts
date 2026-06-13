export interface Client {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  joinDate: string;
  active: boolean;
}

export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  employeeType: 'COACH' | 'RECEPTIONIST' | 'CLEANING' | 'MAINTENANCE';
  specialty: string;
  salary: number;
  hireDate: string;
  active: boolean;
}

export interface Session {
  id?: number;
  name: string;
  sessionType: string;
  coach: { id: number };
  room: { id: number };
  startTime: string;
  durationMin: number;
  maxCapacity: number;
  recurring: boolean;
}

export interface Room {
  id?: number;
  name: string;
  capacity: number;
  equipment: string;
  active: boolean;
}

export interface Offer {
  id?: number;
  name: string;
  price: number;
  durationDays: number;
  sessionsIncluded: number;
  active: boolean;
}

export interface JwtResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  roles: string[];
}