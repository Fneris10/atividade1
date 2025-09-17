import { Routes } from '@angular/router';
import { CalcularMediaComponent } from './calcular-media/calcular-media'

export const routes: Routes = [
  { path: 'calcular-media', component: CalcularMediaComponent },
  { path: '', redirectTo: '/calcular-media', pathMatch: 'full' }
];
