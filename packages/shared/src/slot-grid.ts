import grid from '../config/slot-grid.json' with { type: 'json' };

export type SlotGridConfig = {
  rows: number;
  columns: number;
  visibleSymbols: number;
  activeLine: 'center';
  presentation: { aspectRatio: string; symbolFill: number; minimumCellSize: number };
  demo: { scheduledIntervals: number[]; winningSymbolId: string };
};
export function validateSlotGrid(value: unknown): SlotGridConfig {
  const config = value as SlotGridConfig;
  if (!Number.isInteger(config?.rows) || config.rows <= 0 || !Number.isInteger(config.columns) || config.columns <= 0) throw new Error('Configuración de cuadrícula inválida: filas y columnas deben ser enteros positivos.');
  if (config.visibleSymbols !== config.rows * config.columns) throw new Error('Configuración de cuadrícula inválida: visibleSymbols no coincide con filas por columnas.');
  if (config.activeLine !== 'center') throw new Error('Configuración de cuadrícula inválida: la línea activa debe ser central.');
  if (!/^\d+ \/ \d+$/.test(config.presentation?.aspectRatio) || !Number.isFinite(config.presentation.symbolFill) || config.presentation.symbolFill <= 0 || config.presentation.symbolFill > 1 || !Number.isInteger(config.presentation.minimumCellSize) || config.presentation.minimumCellSize <= 0) throw new Error('Configuración de cuadrícula inválida: presentación no válida.');
  if (!Array.isArray(config.demo?.scheduledIntervals) || config.demo.scheduledIntervals.some((interval) => !Number.isInteger(interval) || interval < 2) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(config.demo.winningSymbolId)) throw new Error('Configuración de cuadrícula inválida: modo demo no válido.');
  return config;
}
export const slotGrid = validateSlotGrid(grid);
