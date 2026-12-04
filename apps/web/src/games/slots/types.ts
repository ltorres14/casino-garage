import type { AssetDefinition } from '@casino-garage/assets';

export type SlotSymbol = AssetDefinition & { source: string; accent: number; highlight: number };
export type SlotGrid = SlotSymbol[][];
export type SpinResult = { grid: SlotGrid; winning: boolean; winningSymbol?: SlotSymbol };
