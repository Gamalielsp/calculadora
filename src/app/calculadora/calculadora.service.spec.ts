import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it.each([
    ['+', '8'],
    ['-', '2'],
    ['×', '15'],
    ['÷', '1.66666666667'],
  ] as const)('calcula %s correctamente', (operador, resultado) => {
    calculadora.ingresarDigito('5');
    calculadora.seleccionarOperador(operador);
    calculadora.ingresarDigito('3');
    calculadora.calcular();

    expect(calculadora.pantalla()).toBe(resultado);
  });

  it('muestra un error al dividir entre cero y permite continuar después', () => {
    calculadora.ingresarDigito('8');
    calculadora.seleccionarOperador('÷');
    calculadora.ingresarDigito('0');
    calculadora.calcular();

    expect(calculadora.pantalla()).toBe('Error: división entre cero');

    calculadora.ingresarDigito('4');
    expect(calculadora.pantalla()).toBe('4');
  });

  it('limpia el valor y el operador pendientes', () => {
    calculadora.ingresarDigito('9');
    calculadora.seleccionarOperador('+');
    calculadora.limpiar();

    expect(calculadora.pantalla()).toBe('0');
    calculadora.ingresarDigito('2');
    calculadora.calcular();
    expect(calculadora.pantalla()).toBe('2');
  });
});
