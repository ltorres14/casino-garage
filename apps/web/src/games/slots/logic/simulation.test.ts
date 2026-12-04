import assert from 'node:assert/strict';
import test from 'node:test';
import { createProgrammedDemoSpin, createSimulatedGrid, createSimulatedSpin } from './simulation.js';

test('crea una matriz visual de cinco filas y tres carretes', () => {
  const grid = createSimulatedGrid(() => 0);
  assert.equal(grid.length, 5);
  assert.ok(grid.every((row) => row.length === 3));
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
  assert.equal(result.winningSymbol?.id, result.grid[2]?.[0]?.id);
});

test('programa una victoria simulada sólo al intervalo indicado', () => {
  const regular = createProgrammedDemoSpin(2, 3, () => 0);
  const programmed = createProgrammedDemoSpin(3, 3, () => 0.4);
  assert.equal(regular.programmed, false);
  assert.equal(regular.winning, false);
  assert.equal(programmed.programmed, true);
  assert.equal(programmed.winning, true);
  assert.ok(programmed.grid[2]?.every((symbol) => symbol.id === programmed.winningSymbol?.id));
});
