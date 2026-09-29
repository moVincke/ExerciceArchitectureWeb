import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { FormationCatalog } from '../formation-catalog/formation-catalog';
import { CreateFormation } from '../create-formation/create-formation';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'catalogue', component: FormationCatalog },
  { path: 'formations/create', component: CreateFormation },
  { path: '**', redirectTo: 'home' },
];
