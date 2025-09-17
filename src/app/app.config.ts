import { provideRouter } from '@angular/router';
import { CalcularMediaComponent } from './calcular-media/calcular-media';
import { ImcComponent } from './imc-component/imc-component'; 
import { ApoliceComponent} from './apolice/apolice';
import { ConversorTemperaturaComponent } from './conversor-temperatura/conversor-temperatura';

export const appConfig = [
  provideRouter([
    { path: '', redirectTo: 'calcular-media', pathMatch: 'full' },
    { path: 'calcular-media', component: CalcularMediaComponent },
    { path: 'apolice', component: ApoliceComponent },
    { path: 'conversor-temperatura', component: ConversorTemperaturaComponent },
    { path: 'imc', component: ImcComponent }
  ])
];
