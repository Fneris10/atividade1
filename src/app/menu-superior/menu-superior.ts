import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-MenuSuperiorComponent',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Meu App</a>
        <div class="collapse navbar-collapse">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item"><a class="nav-link" routerLink="/calcular-media">Calcular Média</a></li>
            <li class="nav-item"><a class="nav-link" routerLink="/apolice">Apólice</a></li>
            <li class="nav-item"><a class="nav-link" routerLink="/conversor-temperatura">Conversor Temperatura</a></li>
            <li class="nav-item"><a class="nav-link" routerLink="/imc">IMC</a></li>
          </ul>
        </div>
      </div>
    </nav>
  `
})
export class MenuSuperiorComponent {}
