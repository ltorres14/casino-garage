import assert from 'node:assert/strict';
import test from 'node:test';
import { getCellBounds } from './boardGeometry.js';

test('ancla la tercera fila a su coordenada real, no a la segunda', () => {
  const bounds = getCellBounds({ columns: 3, rows: 5, cellWidth: 100, cellHeight: 140, viewportOffset: 12 }, { row: 2, column: 1 });
  assert.deepEqual(bounds, { x: 100, y: 292, width: 100, height: 140 });
});

test('conserva la correspondencia fila-columna al cambiar el tamaño del tablero', () => {
  const compact = getCellBounds({ columns: 3, rows: 5, cellWidth: 96, cellHeight: 128, viewportOffset: 5 }, { row: 2, column: 2 });
  const spacious = getCellBounds({ columns: 3, rows: 5, cellWidth: 160, cellHeight: 213, viewportOffset: 18 }, { row: 2, column: 2 });
  assert.equal(compact.y, 261);
  assert.equal(spacious.y, 444);
  assert.equal(compact.x, compact.width * 2);
  assert.equal(spacious.x, spacious.width * 2);
});
