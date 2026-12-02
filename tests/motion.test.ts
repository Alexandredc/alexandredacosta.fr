import { test } from 'node:test';
import assert from 'node:assert/strict';
import { counterValue, easeOutCubic, resolveTheme } from '../src/scripts/motion.ts';

test('easeOutCubic goes from 0 to 1 and is clamped', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(-1), 0);
  assert.equal(easeOutCubic(2), 1);
  assert.equal(easeOutCubic(0.5), 0.875);
});

test('counterValue starts at 0, eases out and ends on the target', () => {
  assert.equal(counterValue(20, 0, 1600), 0);
  assert.equal(counterValue(20, 800, 1600), 18);
  assert.equal(counterValue(20, 1600, 1600), 20);
  assert.equal(counterValue(20, 5000, 1600), 20);
  assert.equal(counterValue(20, 0, 0), 20);
});

test('resolveTheme defaults to dark', () => {
  assert.equal(resolveTheme(null), 'dark');
  assert.equal(resolveTheme('dark'), 'dark');
  assert.equal(resolveTheme('light'), 'light');
  assert.equal(resolveTheme('purple'), 'dark');
});
