import assert from 'node:assert/strict';
import test from 'node:test';
import { theme, toCssVariables, toPixiColor, toPixiPalette } from '@casino-garage/theme';
import { slotSymbols } from './games/slots/config/game.js';

test('deriva CSS y Pixi desde el mismo color de tema', () => {
  const css = toCssVariables();
  const pixi = toPixiPalette();
  assert.equal(css['--cg-semantic-accent'], theme.colors.semantic.accent);
  assert.equal(pixi.accent, toPixiColor(theme.colors.semantic.accent));
  assert.equal(slotSymbols[0]?.accent, toPixiColor(theme.colors.slots.symbol));
});
