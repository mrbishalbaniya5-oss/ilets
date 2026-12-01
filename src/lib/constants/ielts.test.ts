import test from 'node:test';
import assert from 'node:assert/strict';
import { roundIeltsBand } from './ielts';

test('roundIeltsBand follows official IELTS .25 and .75 rounding up rules', () => {
  assert.equal(roundIeltsBand(6.25), 6.5);
  assert.equal(roundIeltsBand(6.75), 7.0);
  assert.equal(roundIeltsBand(6.125), 6.0);
  assert.equal(roundIeltsBand(6.625), 6.5);
  assert.equal(roundIeltsBand(9.5), 9.0);
  assert.equal(roundIeltsBand(-1), 0);
});
