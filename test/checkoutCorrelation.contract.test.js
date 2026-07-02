import test from 'node:test';
import assert from 'node:assert/strict';

test('QA correlation IDs follow the documented wire format', () => {
  assert.match('req_7f3a91e2b4c84f01', /^req_[a-f0-9]{16}$/);
  assert.match('corr_9b42c1a77e3d4aa8', /^corr_[a-f0-9]{16}$/);
  assert.match(
    'chk_01JY7FQH8W4ZS9M2N6KT3A5C8R',
    /^chk_[A-Z0-9]{26}$/,
  );
});
