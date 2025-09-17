import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // necessário para ngClass e pipes

@Component({
  selector: 'app-calcular-media',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './calcular-media.html',
  styleUrls: ['./calcular-media.css']
})
export class CalcularMediaComponent {
  ac1 = 0;
  ac2 = 0;
  ag = 0;
  af = 0;
  media: number | null = null;
  aprovado = false;

  calcularMedia() {
    this.media = this.ac1 * 0.15 + this.ac2 * 0.3 + this.ag * 0.1 + this.af * 0.45;
    this.aprovado = this.media >= 5;
  }
}
