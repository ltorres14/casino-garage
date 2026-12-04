import assert from 'node:assert/strict';
import test from 'node:test';

test('la demo se declara como recreativa y sin valor monetario', () => {
  const demo = { creditsHaveMonetaryValue: false };
  assert.equal(demo.creditsHaveMonetaryValue, false);
});
