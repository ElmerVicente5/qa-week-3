import {expect, test} from 'vitest';
import {suma, resta} from '../src/suma.js';

test('suma', () => {
  expect(suma(2, 3)).toBe(5);
});

test('resta', () => {
  expect(resta(5, 3)).toBe(2);
});
test('suma con negativos', () => {
  expect(suma(-2, -3)).toBe(-5);
});

test('resta con negativos', () => {
  expect(resta(-5, -3)).toBe(-2);
});