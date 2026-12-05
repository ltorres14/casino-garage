export type BoardMetrics = {
  columns: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  viewportOffset: number;
};

export type CellPosition = { row: number; column: number };
export type CellBounds = { x: number; y: number; width: number; height: number };
export type CelebrationGeometry = { frames: CellBounds[]; particleOrigin: { x: number; y: number } };

/** Returns the Pixi-stage bounds for a visible grid cell. */
export function getCellBounds(metrics: BoardMetrics, position: CellPosition): CellBounds {
  if (!Number.isInteger(position.row) || !Number.isInteger(position.column) || position.row < 0 || position.row >= metrics.rows || position.column < 0 || position.column >= metrics.columns) {
    throw new RangeError('La posición de celda está fuera del tablero visible.');
  }
  return {
    x: position.column * metrics.cellWidth,
    y: metrics.viewportOffset + position.row * metrics.cellHeight,
    width: metrics.cellWidth,
    height: metrics.cellHeight
  };
}

/** Derives every celebration coordinate from the current board metrics. */
export function getCelebrationGeometry(metrics: BoardMetrics, winningCells: readonly CellPosition[]): CelebrationGeometry {
  const frames = winningCells.map((position) => getCellBounds(metrics, position));
  const particleOrigin = frames.reduce((origin, bounds) => ({ x: origin.x + bounds.x + bounds.width / 2, y: origin.y + bounds.y + bounds.height / 2 }), { x: 0, y: 0 });
  if (frames.length) { particleOrigin.x /= frames.length; particleOrigin.y /= frames.length; }
  return { frames, particleOrigin };
}
