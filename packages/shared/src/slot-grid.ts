import grid from '../config/slot-grid.json' with { type: 'json' };

export type SlotGridConfig = { rows: number; columns: number; visibleSymbols: number; activeLine: 'center' };
export function validateSlotGrid(value: unknown): SlotGridConfig {
  const config = value as SlotGridConfig;
  if (!Number.isInteger(config?.rows) || config.rows <= 0 || !Number.isInteger(config.columns) || config.columns <= 0) throw new Error('Configuración de cuadrícula inválida: filas y columnas deben ser enteros positivos.');
  if (config.visibleSymbols !== config.rows * config.columns) throw new Error('Configuración de cuadrícula inválida: visibleSymbols no coincide con filas por columnas.');
  if (config.activeLine !== 'center') throw new Error('Configuración de cuadrícula inválida: la línea activa debe ser central.');
  return config;
}
export const slotGrid = validateSlotGrid(grid);
