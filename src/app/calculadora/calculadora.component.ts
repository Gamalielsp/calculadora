import { Component, inject } from '@angular/core';
import { CalculadoraService, Operador } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  protected readonly calculadora = inject(CalculadoraService);
  protected readonly filas: (string | Operador)[][] = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['0', '.', 'AC', '+'],
  ];

  protected presionar(tecla: string | Operador): void {
    if (tecla === 'AC') {
      this.calculadora.limpiar();
    } else if (tecla === '.') {
      this.calculadora.ingresarDecimal();
    } else if (tecla === '+' || tecla === '-' || tecla === '×' || tecla === '÷') {
      this.calculadora.seleccionarOperador(tecla);
    } else {
      this.calculadora.ingresarDigito(tecla);
    }
  }
}
