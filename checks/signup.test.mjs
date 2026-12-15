import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, trackSignup } from '../src/lib/signup.ts';

test('requires both fields and trims surrounding spaces', () => {
  assert.deepEqual(Object.keys(validate('   ', '')), ['name', 'email']);
  assert.deepEqual(validate(' Ana ', ' ana+shop@example.com '), {});
});

test('rejects common email mistakes', () => {
  for (const email of ['a', 'abc@', '@example.com', 'alex@shop', 'a..b@foo.com', 'a@.com', 'a@ex ample.com']) {
    assert.ok(validate('Alex', email).email, email);
  }
});

test('initializes or preserves the data layer without sharing contact details', () => {
  const event = {event: 'generate_lead', plan: 'starter'};
  globalThis.window = {};
  try {
    trackSignup();
    assert.deepEqual(window.dataLayer, [event]);
    const existing = [{ event: 'page_view' }];
    window.dataLayer = existing;
    trackSignup();
    assert.equal(window.dataLayer, existing);
    assert.deepEqual(existing, [{ event: 'page_view' }, event]);
  } finally {
    delete globalThis.window;
  }
});
