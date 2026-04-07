import { suma } from '../src/index';

describe('suma', () => {
  it('debe sumar dos numeros correctamente', () => {
    expect(suma(2, 3)).toBe(5);
  });

  it('debe manejar numeros negativos', () => {
    expect(suma(-1, 1)).toBe(0);
  });
});
