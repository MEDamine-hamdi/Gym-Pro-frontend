import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth-guard';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ClientsList } from './components/clients/clients-list/clients-list';
import { ClientForm } from './components/clients/client-form/client-form';
import { ClientOffers } from './components/clients/client-offers/client-offers';
import { EmployeesList } from './components/employees/employees-list/employees-list';
import { EmployeeForm } from './components/employees/employee-form/employee-form';
import { SessionsList } from './components/sessions/sessions-list/sessions-list';
import { SessionForm } from './components/sessions/session-form/session-form';
import { RoomsList } from './components/rooms/rooms-list/rooms-list';
import { RoomForm } from './components/rooms/room-form/room-form';
import { OffersList } from './components/offers/offers-list/offers-list';
import { OfferForm } from './components/offers/offer-form/offer-form';
import { Booking } from './components/booking/booking';
import { MainLayout } from './components/layout/main-layout/main-layout';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },

      { path: 'clients', component: ClientsList },
      { path: 'clients/new', component: ClientForm },
      { path: 'clients/:id/edit', component: ClientForm },
      { path: 'clients/:id/offers', component: ClientOffers },

      { path: 'employees', component: EmployeesList, canActivate: [adminGuard] },
      { path: 'employees/new', component: EmployeeForm, canActivate: [adminGuard] },
      { path: 'employees/:id/edit', component: EmployeeForm, canActivate: [adminGuard] },

      { path: 'sessions', component: SessionsList },
      { path: 'sessions/new', component: SessionForm, canActivate: [adminGuard] },
      { path: 'sessions/:id/edit', component: SessionForm, canActivate: [adminGuard] },

      { path: 'rooms', component: RoomsList, canActivate: [adminGuard] },
      { path: 'rooms/new', component: RoomForm, canActivate: [adminGuard] },
      { path: 'rooms/:id/edit', component: RoomForm, canActivate: [adminGuard] },

      { path: 'offers', component: OffersList, canActivate: [adminGuard] },
      { path: 'offers/new', component: OfferForm, canActivate: [adminGuard] },
      { path: 'offers/:id/edit', component: OfferForm, canActivate: [adminGuard] },

      { path: 'booking', component: Booking }
    ]
  }
];