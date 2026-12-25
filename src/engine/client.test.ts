import test from 'node:test';
import assert from 'node:assert/strict';
import {
  askSslVerificationCert,
  evaluateSslVerificationResponse,
  unwrapEngineAskResponse,
  EngineHttpError
} from './client.js';

test('evaluateSslVerificationResponse accepts valid certificate intent response', () => {
  const result = evaluateSslVerificationResponse({
    result_shape: 'intent',
    field_status: { certificate_valid: 'ok' },
    result: { certificate_valid: true },
    miner_id: '6292',
    miner_name: 'TLS miner',
    cost_usd: 0.01,
    signal_hash: '0xabc',
    intent: 'SSL_VERIFICATION_CERT',
    input: { host: 'example.com' }
  }, { intent: 'SSL_VERIFICATION_CERT', host: 'example.com' });
  assert.equal(result.status, 'OK');
  assert.equal(result.ok, true);
  assert.equal(result.certificateValid, true);
  assert.equal(result.minerId, '6292');
});

test('evaluateSslVerificationResponse marks invalid certificate', () => {
  const result = evaluateSslVerificationResponse({
    result_shape: 'intent',
    field_status: { certificate_valid: 'ok' },
    result: { certificate_valid: false }
  });
  assert.equal(result.status, 'INVALID');
  assert.equal(result.ok, true);
  assert.equal(result.certificateValid, false);
});

test('evaluateSslVerificationResponse rejects missing certificate_valid', () => {
  const result = evaluateSslVerificationResponse({
    result_shape: 'intent',
    field_status: { certificate_valid: 'missing' },
    result: { certificate_valid: null }
  });
  assert.equal(result.status, 'UNVERIFIED');
  assert.match(result.message, /field_status/);
});

test('evaluateSslVerificationResponse rejects raw response', () => {
  const result = evaluateSslVerificationResponse({
    result_shape: 'raw',
    shape_error: 'no_fields_found',
    result: { raw: 'stuff' }
  });
  assert.equal(result.status, 'UNVERIFIED');
  assert.match(result.message, /not intent-shaped/);
});

test('evaluateSslVerificationResponse rejects malformed result object', () => {
  const result = evaluateSslVerificationResponse({
    result_shape: 'intent',
    field_status: { certificate_valid: 'ok' },
    result: 'bad'
  });
  assert.equal(result.status, 'UNVERIFIED');
});

test('evaluateSslVerificationResponse rejects unexpected intent or host', () => {
  const wrongIntent = evaluateSslVerificationResponse({
    result_shape: 'intent', intent: 'OTHER', field_status: { certificate_valid: 'ok' }, result: { certificate_valid: true }
  }, { intent: 'SSL_VERIFICATION_CERT', host: 'example.com' });
  assert.equal(wrongIntent.status, 'UNVERIFIED');
  assert.match(wrongIntent.message, /unexpected intent/);

  const wrongHost = evaluateSslVerificationResponse({
    result_shape: 'intent', intent: 'SSL_VERIFICATION_CERT', field_status: { certificate_valid: 'ok' }, result: { certificate_valid: true }, input: { host: 'other.com' }
  }, { intent: 'SSL_VERIFICATION_CERT', host: 'example.com' });
  assert.equal(wrongHost.status, 'UNVERIFIED');
  assert.match(wrongHost.message, /different host/);
});

test('unwrapEngineAskResponse supports direct Engine response compatibility', () => {
  const direct = {
    result_shape: 'intent',
    field_status: { certificate_valid: 'ok' },
    result: { certificate_valid: true },
    intent: 'SSL_VERIFICATION_CERT',
    signal_hash: '0xabc'
  };
  const unwrapped = unwrapEngineAskResponse(direct);
  assert.equal(unwrapped.wrapped, false);
  assert.equal(unwrapped.receipt, undefined);
  assert.equal(unwrapped.response.signal_hash, '0xabc');
});

test('unwrapEngineAskResponse extracts backend-wrapped response and preserves receipt metadata', () => {
  const wrapped = {
    result: {
      result_shape: 'intent',
      field_status: { certificate_valid: 'ok' },
      result: { certificate_valid: true },
      intent: 'SSL_VERIFICATION_CERT',
      miner_id: '6292',
      signal_hash: '0xsignal'
    },
    receipt: { hash: '0xreceipt', amount: '0.01' }
  };
  const unwrapped = unwrapEngineAskResponse(wrapped);
  assert.equal(unwrapped.wrapped, true);
  assert.deepEqual(unwrapped.receipt, { hash: '0xreceipt', amount: '0.01' });
  assert.equal(unwrapped.response.signal_hash, '0xsignal');
  assert.equal((unwrapped.response.result as any).certificate_valid, true);
});

test('evaluateSslVerificationResponse handles wrapped valid/invalid after unwrapping', () => {
  const valid = unwrapEngineAskResponse({
    result: { result_shape: 'intent', field_status: { certificate_valid: 'ok' }, result: { certificate_valid: true } },
    receipt: { id: 'r1' }
  });
  const invalid = unwrapEngineAskResponse({
    result: { result_shape: 'intent', field_status: { certificate_valid: 'ok' }, result: { certificate_valid: false } },
    receipt: { id: 'r2' }
  });
  assert.equal(evaluateSslVerificationResponse(valid.response).status, 'OK');
  assert.equal(evaluateSslVerificationResponse(invalid.response).status, 'INVALID');
  assert.deepEqual(valid.receipt, { id: 'r1' });
  assert.deepEqual(invalid.receipt, { id: 'r2' });
});

test('unwrapEngineAskResponse handles missing/malformed nested result safely', () => {
  const missingNested = unwrapEngineAskResponse({ receipt: { id: 'r1' } } as unknown);
  assert.equal(missingNested.wrapped, false);
  assert.equal(evaluateSslVerificationResponse(missingNested.response).status, 'UNVERIFIED');

  const malformedNested = unwrapEngineAskResponse({ result: 'bad', receipt: { id: 'r2' } } as unknown);
  assert.equal(malformedNested.wrapped, false);
  assert.equal(evaluateSslVerificationResponse(malformedNested.response).status, 'UNVERIFIED');
});

test('askSslVerificationCert sends documented Engine API request and parses wrapped success', async () => {
  const calls: Array<{ url: string; init: RequestInit }> = [];
  const fetchFn: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init: init ?? {} });
    return new Response(JSON.stringify({
      result: {
        result_shape: 'intent',
        field_status: { certificate_valid: 'ok' },
        result: { certificate_valid: true },
        intent: 'SSL_VERIFICATION_CERT',
        miner_id: '1',
        cost_usd: 0.01,
        signal_hash: '0x123',
        input: { host: 'example.com' }
      },
      receipt: { tx: '0xreceipt' }
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  const out = await askSslVerificationCert('example.com', {
    fetchFn,
    env: { TELEGRAPH_API_URL: 'https://backend.telegraphprotocol.com/engine/ask', TELEGRAPH_API_KEY: 'test-key' } as NodeJS.ProcessEnv
  });

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, 'https://backend.telegraphprotocol.com/engine/ask');
  const headers = calls[0].init.headers as Record<string, string>;
  assert.equal(headers.Authorization, 'Bearer test-key');
  const body = JSON.parse(String(calls[0].init.body));
  assert.deepEqual(body, { intent: 'SSL_VERIFICATION_CERT', params: { host: 'example.com' } });
  assert.equal(out.wrapped, true);
  assert.deepEqual(out.receipt, { tx: '0xreceipt' });
  assert.equal((out.response.result as any).certificate_valid, true);
  assert.equal(out.response.signal_hash, '0x123');
});

test('askSslVerificationCert surfaces structured HTTP errors (including 429)', async () => {
  const fetchFn: typeof fetch = async () => {
    return new Response(JSON.stringify({ error: 'invalid_params', message: 'host is required' }), { status: 400 });
  };

  await assert.rejects(
    () => askSslVerificationCert('bad host', { fetchFn, env: { TELEGRAPH_API_KEY: 'k' } as NodeJS.ProcessEnv }),
    (err: unknown) => {
      assert.ok(err instanceof EngineHttpError);
      assert.equal(err.status, 400);
      assert.match(err.message, /invalid_params/);
      assert.match(err.message, /host is required/);
      return true;
    }
  );
});

test('askSslVerificationCert surfaces 429 without auto-retrying paid request', async () => {
  let count = 0;
  const fetchFn: typeof fetch = async () => {
    count++;
    return new Response(JSON.stringify({ error: 'rate_limited', message: 'slow down' }), {
      status: 429,
      headers: { 'retry-after': '0' }
    });
  };

  await assert.rejects(
    () => askSslVerificationCert('example.com', { fetchFn, env: { TELEGRAPH_API_KEY: 'k' } as NodeJS.ProcessEnv }),
    (err: unknown) => {
      assert.ok(err instanceof EngineHttpError);
      assert.equal(err.status, 429);
      return true;
    }
  );
  assert.equal(count, 1);
});
