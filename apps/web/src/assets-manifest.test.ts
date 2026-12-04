import assert from 'node:assert/strict';
import test from 'node:test';
import { assetManifest, resolveAssetPath } from '@casino-garage/assets';
import { SLOT_COLUMNS, SLOT_ROWS, slotSymbols } from './games/slots/config/game.js';

test('el manifest oficial declara logo y diecisiete símbolos WebP', () => {
  assert.equal(assetManifest.branding.logo.id, 'the-garage-pub-logo');
  assert.equal(assetManifest.slots.symbols.length, 17);
  assert.equal(resolveAssetPath(assetManifest.slots.symbols[0]!), '/assets/slots/symbols/accordion.webp');
});

test('la demostración consume una cuadrícula configurable de tres por cinco', () => {
  assert.equal(SLOT_ROWS, 5);
  assert.equal(SLOT_COLUMNS, 3);
  assert.equal(slotSymbols.length, 17);
});
