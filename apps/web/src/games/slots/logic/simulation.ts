import { SLOT_COLUMNS, SLOT_DEMO, SLOT_ROWS, slotSymbols } from '../config/game.js';
import type { SlotGrid, SlotSymbol, SpinResult } from '../types.js';

export type DemoSpinResult = SpinResult & { programmed: boolean; scheduledSpin: number };

function pickSymbol(random = Math.random): SlotSymbol { return slotSymbols[Math.floor(random() * slotSymbols.length)]!; }
function activeRow(): number { return Math.floor(SLOT_ROWS / 2); }
function isWinningGrid(grid: SlotGrid): boolean {
  const center = grid[activeRow()] ?? [];
  return center.length === SLOT_COLUMNS && center.every((symbol) => symbol.id === center[0]?.id);
}

export function createSimulatedGrid(random = Math.random): SlotGrid { return Array.from({ length: SLOT_ROWS }, () => Array.from({ length: SLOT_COLUMNS }, () => pickSymbol(random))); }
export function createSimulatedSpin(random = Math.random): SpinResult {
  const grid = createSimulatedGrid(random);
  const winning = isWinningGrid(grid);
  return { grid, winning, winningSymbol: winning ? grid[activeRow()]?.[0] : undefined };
}

export function createProgrammedDemoSpin(scheduledSpin: number, interval: number, random = Math.random): DemoSpinResult {
  if (!SLOT_DEMO.scheduledIntervals.includes(interval)) throw new Error('Intervalo de demostración no permitido.');
  const grid = createSimulatedGrid(random);
  const programmed = scheduledSpin % interval === 0;
  const center = grid[activeRow()];
  if (!center) throw new Error('La cuadrícula no contiene línea activa.');
  if (programmed) {
    const winner = slotSymbols.find(({ id }) => id === SLOT_DEMO.winningSymbolId) ?? slotSymbols[0];
    if (!winner) throw new Error('No hay símbolos configurados para demostración.');
    center.fill(winner);
    return { grid, winning: true, winningSymbol: winner, programmed: true, scheduledSpin };
  }
  if (isWinningGrid(grid)) center[center.length - 1] = slotSymbols.find(({ id }) => id !== center[0]?.id) ?? center[center.length - 1];
  return { grid, winning: false, programmed: false, scheduledSpin };
}
