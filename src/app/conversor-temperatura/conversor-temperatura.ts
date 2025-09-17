import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  // necessário para pipes como number

@Component({
  selector: 'app-conversor-temperatura',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './conversor-temperatura.html',
  styleUrls: ['./conversor-temperatura.css']
})
export class ConversorTemperaturaComponent {
  celsius = 0;
  fahrenheit: number | null = null;
  kelvin: number | null = null;

  converter() {
    this.fahrenheit = (this.celsius * 9/5) + 32;
    this.kelvin = this.celsius + 273.15;
  }
}
