import test from 'node:test';
import assert from 'node:assert/strict';
import { educationalReply, safePosition } from './educational.mjs';

test('explica que las ballenas respiran aire', () => {
  const result = educationalReply('¿Por qué suben a respirar?');
  assert.equal(result.supported, true);
  assert.match(result.text, /pulmones/);
  assert.equal(result.suggest, true);
});
test('no inventa una respuesta para una pregunta fuera del alcance', () => {
  const result = educationalReply('¿Cómo funcionan las galaxias?');
  assert.equal(result.supported, false);
  assert.equal(result.suggest, false);
});
test('no propone sugerencias con pregunta vacía', () => {
  assert.equal(educationalReply(' ').suggest, false);
});
test('limita ubicaciones inválidas', () => {
  assert.equal(safePosition(Infinity), 0);
  assert.equal(safePosition(-100), -6);
  assert.equal(safePosition(100), 6);
});
