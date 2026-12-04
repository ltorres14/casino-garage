import assert from 'node:assert/strict';
import test from 'node:test';
import { createSimulatedGrid, createSimulatedSpin } from './simulation.js';

test('crea una matriz visual de tres filas y cinco carretes', () => {
  const grid = createSimulatedGrid(() => 0);
  assert.equal(grid.length, 3);
  assert.ok(grid.every((row) => row.length === 5));
});

test('declara pérdida cuando la línea central aleatoria no coincide', () => {
  const values = [0, 0.2, 0.4, 0.6, 0, 0.2, 0.4, 0.6, 0.8];
  let index = 0;
  const result = createSimulatedSpin(() => values[index++] ?? 0);
  assert.equal(result.winning, false);
  assert.equal(result.winningSymbol, undefined);
});

test('declara victoria sólo cuando la línea central coincide naturalmente', () => {
  const result = createSimulatedSpin(() => 0);
  assert.equal(result.winning, true);
  assert.equal(result.winningSymbol?.id, result.grid[1]?.[0]?.id);
});
