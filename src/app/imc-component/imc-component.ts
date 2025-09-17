import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-imc',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './imc-component.html',
  styleUrls: ['./imc-component.css']
})
export class ImcComponent {
  peso = 0;
  altura = 0;
  imc: number | null = null;
  classificacao = '';

  calcularIMC() {
    if (this.altura <= 0) {
      this.imc = null;
      this.classificacao = 'Altura inválida';
      return;
    }

    this.imc = this.peso / (this.altura * this.altura);

    if (this.imc < 18.5) this.classificacao = 'Abaixo do peso';
    else if (this.imc < 25) this.classificacao = 'Peso normal';
    else if (this.imc < 30) this.classificacao = 'Sobrepeso';
    else if (this.imc < 35) this.classificacao = 'Obesidade grau I';
    else if (this.imc < 40) this.classificacao = 'Obesidade grau II';
    else this.classificacao = 'Obesidade grau III';
  }
}
