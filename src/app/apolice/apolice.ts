import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // necessário para ngClass

@Component({
  selector: 'app-apolice',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './apolice.html',
  styleUrls: ['./apolice.css']
})
export class ApoliceComponent {
  nome = '';
  sexo = '';
  idade: number | null = null;
  valorAutomovel: number | null = null;
  valorApolice: number | null = null;

  calcularApolice() {
    if (!this.sexo || this.idade === null || this.valorAutomovel === null) {
      this.valorApolice = null;
      return;
    }

    if (this.sexo.toLowerCase() === 'masculino') {
      if (this.idade <= 25) this.valorApolice = this.valorAutomovel * 0.15;
      else this.valorApolice = this.valorAutomovel * 0.10;
    } else if (this.sexo.toLowerCase() === 'feminino') {
      this.valorApolice = this.valorAutomovel * 0.08;
    } else {
      this.valorApolice = null;
    }
  }
}
