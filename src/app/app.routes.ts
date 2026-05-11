import { Routes } from '@angular/router';
import { ClientsComponent } from './components/clients/clients';

export const routes: Routes = [
  { path: 'clients', component: ClientsComponent },
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
];
