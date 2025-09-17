import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuSuperiorComponent } from './menu-superior/menu-superior';
import { MenuSuperiorComponent as MenuSuperior} from "./menu-superior/menu-superior";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenuSuperior, MenuSuperior],
  template: `
    <app-menu-MenuSuperiorComponent></app-menu-MenuSuperiorComponent>
    <div class="container mt-4">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
