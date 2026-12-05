export type BoardMetrics = {
  columns: number;
  rows: number;
  cellWidth: number;
  cellHeight: number;
  viewportOffset: number;
};

export type CellPosition = { row: number; column: number };
export type CellBounds = { x: number; y: number; width: number; height: number };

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
