import { describe, it, expect } from 'vitest';
import { isValidEmail } from '../src/email';

describe('Validación de Email', () => {
  it('acepta un email válido', () => {
    expect(isValidEmail('ejemplo@correo.com')).toBe(true);
  });

  it('rechaza un email sin @', () => {
    expect(isValidEmail('ejemplo.correo.com')).toBe(false);
  });

  it('rechaza un email sin dominio', () => {
    expect(isValidEmail('ejemplo@')).toBe(false);
  });

  it('rechaza espacios', () => {
    expect(isValidEmail('ejem plo@correo.com')).toBe(false);
  });
});
