import { SLOT_COLUMNS, SLOT_ROWS, slotSymbols } from '../config/game.js';
import type { SlotGrid, SlotSymbol, SpinResult } from '../types.js';

function pickSymbol(random = Math.random): SlotSymbol { return slotSymbols[Math.floor(random() * slotSymbols.length)]!; }
export function createSimulatedGrid(random = Math.random): SlotGrid { return Array.from({ length: SLOT_ROWS }, () => Array.from({ length: SLOT_COLUMNS }, () => pickSymbol(random))); }
export function createSimulatedSpin(random = Math.random): SpinResult {
  const grid = createSimulatedGrid(random);
  const center = grid[1] ?? [];
  const winning = center.length === SLOT_COLUMNS && center.every((symbol) => symbol.id === center[0]?.id);
  return { grid, winning, winningSymbol: winning ? center[0] : undefined };
}
