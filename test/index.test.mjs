import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-invoice-hmac-permalink', () => {
  assert.ok(mod.signUrlPath('k', '/inv/1', 999).includes('&sig='));
});
