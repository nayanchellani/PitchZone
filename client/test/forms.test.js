import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanFormData, isValidUrl } from '../src/utils/formValidation.js';

test('cleaning removes blanks but preserves zero and false', () => {
  const form = { title: ' Demo ', bio: ' ', site: null, rating: 0, draft: false };
  assert.deepEqual(cleanFormData(form), { title: 'Demo', rating: 0, draft: false });
  assert.equal(form.title, ' Demo ');
});

test('optional URL accepts a blank or an absolute URL and rejects malformed input', () => {
  assert.equal(isValidUrl(''), true);
  assert.equal(isValidUrl('https://example.org/demo'), true);
  assert.equal(isValidUrl('not a URL'), false);
});
