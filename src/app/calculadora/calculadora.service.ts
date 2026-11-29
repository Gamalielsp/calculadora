import { Injectable, signal } from '@angular/core';

export type Operador = '+' | '-' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly pantalla = signal('0');

  private valorAnterior: number | null = null;
  private operador: Operador | null = null;
  private esperandoOperando = false;

  ingresarDigito(digito: string): void {
    if (this.pantalla().startsWith('Error')) {
      this.limpiar();
    }

    const actual = this.pantalla();
    this.pantalla.set(
      this.esperandoOperando || actual === '0' ? digito : actual + digito,
    );
    this.esperandoOperando = false;
  }

  ingresarDecimal(): void {
    if (this.pantalla().startsWith('Error')) {
      this.limpiar();
    }

    if (this.esperandoOperando) {
      this.pantalla.set('0.');
      this.esperandoOperando = false;
    } else if (!this.pantalla().includes('.')) {
      this.pantalla.update((actual) => actual + '.');
    }
  }

  seleccionarOperador(operador: Operador): void {
    if (this.pantalla().startsWith('Error')) {
      return;
    }

    const actual = Number(this.pantalla());
    if (this.operador && !this.esperandoOperando && this.valorAnterior !== null) {
      const resultado = this.evaluar(this.valorAnterior, actual, this.operador);
      if (resultado === null) {
        return;
      }

      this.pantalla.set(this.formatear(resultado));
      this.valorAnterior = resultado;
    } else {
      this.valorAnterior = actual;
    }

    this.operador = operador;
    this.esperandoOperando = true;
  }

  calcular(): void {
    if (this.operador === null || this.valorAnterior === null || this.pantalla().startsWith('Error')) {
      return;
    }

    const resultado = this.evaluar(this.valorAnterior, Number(this.pantalla()), this.operador);
    this.operador = null;
    this.valorAnterior = null;
    this.esperandoOperando = true;

    if (resultado !== null) {
      this.pantalla.set(this.formatear(resultado));
    }
  }

  limpiar(): void {
    this.pantalla.set('0');
    this.valorAnterior = null;
    this.operador = null;
    this.esperandoOperando = false;
  }

  private evaluar(izquierda: number, derecha: number, operador: Operador): number | null {
    if (operador === '÷' && derecha === 0) {
      this.pantalla.set('Error: división entre cero');
      this.valorAnterior = null;
      this.operador = null;
      this.esperandoOperando = true;
      return null;
    }

    switch (operador) {
      case '+':
        return izquierda + derecha;
      case '-':
        return izquierda - derecha;
      case '×':
        return izquierda * derecha;
      case '÷':
        return izquierda / derecha;
    }
  }

  private formatear(valor: number): string {
    return String(Number(valor.toPrecision(12)));
  }
}
