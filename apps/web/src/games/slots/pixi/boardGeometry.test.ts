import assert from 'node:assert/strict';
import test from 'node:test';
import { getCelebrationGeometry, getCellBounds } from './boardGeometry.js';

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

test('recalcula marcos y partículas para una celebración activa después de redimensionar', () => {
  const cells = [{ row: 2, column: 0 }, { row: 2, column: 1 }, { row: 2, column: 2 }];
  const desktop = getCelebrationGeometry({ columns: 3, rows: 5, cellWidth: 180, cellHeight: 220, viewportOffset: 20 }, cells);
  const mobile = getCelebrationGeometry({ columns: 3, rows: 5, cellWidth: 112, cellHeight: 145, viewportOffset: 9 }, cells);
  assert.deepEqual(desktop.frames.map(({ x, y, width, height }) => ({ x, y, width, height })), [
    { x: 0, y: 460, width: 180, height: 220 }, { x: 180, y: 460, width: 180, height: 220 }, { x: 360, y: 460, width: 180, height: 220 }
  ]);
  assert.deepEqual(mobile.frames.map(({ x, y, width, height }) => ({ x, y, width, height })), [
    { x: 0, y: 299, width: 112, height: 145 }, { x: 112, y: 299, width: 112, height: 145 }, { x: 224, y: 299, width: 112, height: 145 }
  ]);
  assert.deepEqual(desktop.particleOrigin, { x: 270, y: 570 });
  assert.deepEqual(mobile.particleOrigin, { x: 168, y: 371.5 });
});
