import { assetCatalog, resolveAssetPath } from '@casino-garage/assets';
import { slotGrid } from '@casino-garage/shared/slot-grid';
import { theme, toPixiColor } from '@casino-garage/theme';
import type { SlotSymbol } from '../types.js';

export const SLOT_ROWS = slotGrid.rows;
export const SLOT_COLUMNS = slotGrid.columns;
export const SLOT_PRESENTATION = slotGrid.presentation;
export const SLOT_DEMO = slotGrid.demo;
export const activeRow = (): number => Math.floor(SLOT_ROWS / 2);
const accents = [theme.colors.slots.symbol, theme.colors.semantic.metal, theme.colors.primitive.goldAccent, theme.colors.primitive.primaryHover, theme.colors.primitive.primary, theme.colors.primitive.metallic];
export const slotSymbols: SlotSymbol[] = assetCatalog.slots.symbols.map((symbol, index) => ({ ...symbol, source: resolveAssetPath(symbol), accent: toPixiColor(accents[index % accents.length]!), highlight: toPixiColor(theme.colors.slots.symbolHighlight) }));
export const initialCredits = 1_250;
