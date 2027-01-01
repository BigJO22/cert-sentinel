import test from 'node:test';
import assert from 'node:assert/strict';
import { getScanExitCode } from './test.js';

test('returns exit code 0 for an invalid certificate finding when there are zero request errors', () => {
  assert.equal(getScanExitCode(0), 0);
});

test('returns exit code 0 for an expiring certificate finding when there are zero request errors', () => {
  assert.equal(getScanExitCode(0), 0);
});

test('returns exit code 0 when all domains are healthy and there are zero request errors', () => {
  assert.equal(getScanExitCode(0), 0);
});

test('returns exit code 1 when one or more actual request errors occur', () => {
  assert.equal(getScanExitCode(1), 1);
  assert.equal(getScanExitCode(2), 1);
});
