export const DEFAULT_ENGINE_ASK_URL = 'https://backend.telegraphprotocol.com/engine/ask';
export const SSL_VERIFICATION_INTENT = 'SSL_VERIFICATION_CERT';

export interface EngineAskSuccess {
  miner_id?: string;
  miner_name?: string;
  endpoint?: string;
  result?: unknown;
  result_shape?: 'intent' | 'raw' | string;
  shape_error?: string;
  format_version?: number;
  field_status?: Record<string, string>;
  input?: Record<string, unknown>;
  input_schema_version?: number;
  cost_usd?: number;
  duration_ms?: number;
  timestamp?: string;
  reasoning?: string;
  intent?: string;
  signal_hash?: string;
  warnings?: string[];
  fulfillment?: unknown;
  [key: string]: unknown;
}

export interface EngineBackendWrappedResponse {
  result?: unknown;
  receipt?: unknown;
  [key: string]: unknown;
}

export interface EngineAskResult {
  response: EngineAskSuccess;
  receipt?: unknown;
  wrapped: boolean;
}

export interface EngineErrorBody {
  error?: string;
  message?: string;
  problems?: unknown;
  [key: string]: unknown;
}

export interface SslVerificationEvaluation {
  ok: boolean;
  status: 'OK' | 'INVALID' | 'UNVERIFIED';
  message: string;
  certificateValid?: boolean;
  intent?: string;
  minerId?: string;
  minerName?: string;
  costUsd?: number;
  signalHash?: string;
  resultShape?: string;
  fieldStatus?: string;
  shapeError?: string;
}

export class EngineHttpError extends Error {
  readonly status: number;
  readonly bodyText: string;
  readonly bodyJson?: EngineErrorBody;
  readonly retryAfterSeconds?: number;

  constructor(args: {
    status: number;
    bodyText: string;
    bodyJson?: EngineErrorBody;
    retryAfterSeconds?: number;
  }) {
    const detail = formatEngineErrorDetail(args.status, args.bodyText, args.bodyJson);
    super(`Engine request failed (HTTP ${args.status}): ${detail}`);
    this.name = 'EngineHttpError';
    this.status = args.status;
    this.bodyText = args.bodyText;
    this.bodyJson = args.bodyJson;
    this.retryAfterSeconds = args.retryAfterSeconds;
  }
}

function formatEngineErrorDetail(status: number, bodyText: string, bodyJson?: EngineErrorBody): string {
  if (bodyJson) {
    const parts = [bodyJson.error, bodyJson.message].filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
    if (parts.length > 0) return parts.join(' - ').slice(0, 300);
  }
  const trimmed = bodyText.trim();
  if (!trimmed) return `HTTP ${status} with empty response body`;
  return trimmed.slice(0, 300);
}

function parseJsonSafely(text: string): unknown | undefined {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function getEngineConfig(env: NodeJS.ProcessEnv = process.env): { url: string; apiKey: string } {
  const url = env.TELEGRAPH_API_URL?.trim() || env.ANJOMAN_API_URL?.trim() || DEFAULT_ENGINE_ASK_URL;
  const apiKey = env.TELEGRAPH_API_KEY?.trim() || env.ANJOMAN_API_KEY?.trim() || '';
  return { url, apiKey };
}

export function unwrapEngineAskResponse(payload: unknown): EngineAskResult {
  if (!isRecord(payload)) {
    throw new Error('Engine returned a non-object response.');
  }

  // Direct Engine response shape.
  if ('result_shape' in payload || 'field_status' in payload || 'signal_hash' in payload) {
    return { response: payload as EngineAskSuccess, wrapped: false };
  }

  // Backend API-key wrapper shape: { result: <Engine response>, receipt?: ... }
  if ('result' in payload && isRecord(payload.result)) {
    const nested = payload.result as Record<string, unknown>;
    const looksLikeEngineResponse =
      'result_shape' in nested ||
      'field_status' in nested ||
      'signal_hash' in nested ||
      ('intent' in nested && ('result' in nested || 'miner_id' in nested || 'miner_name' in nested));
    if (looksLikeEngineResponse) {
      return {
        response: nested as EngineAskSuccess,
        receipt: (payload as EngineBackendWrappedResponse).receipt,
        wrapped: true
      };
    }
  }

  // Unknown shape; let evaluator produce a structured UNVERIFIED result.
  return { response: payload as EngineAskSuccess, wrapped: false };
}

export function evaluateSslVerificationResponse(
  payload: unknown,
  expected?: { intent?: string; host?: string }
): SslVerificationEvaluation {
  if (!isRecord(payload)) {
    return { ok: false, status: 'UNVERIFIED', message: 'Engine returned a non-object response.' };
  }

  const p = payload as EngineAskSuccess;
  const resultShape = typeof p.result_shape === 'string' ? p.result_shape : undefined;
  const fieldStatus = isRecord(p.field_status) && typeof p.field_status.certificate_valid === 'string'
    ? p.field_status.certificate_valid
    : undefined;
  const shapeError = typeof p.shape_error === 'string' ? p.shape_error : undefined;
  const intent = typeof p.intent === 'string' ? p.intent : undefined;
  const minerId = typeof p.miner_id === 'string' ? p.miner_id : undefined;
  const minerName = typeof p.miner_name === 'string' ? p.miner_name : undefined;
  const signalHash = typeof p.signal_hash === 'string' ? p.signal_hash : undefined;
  const costUsd = typeof p.cost_usd === 'number' && Number.isFinite(p.cost_usd) ? p.cost_usd : undefined;

  const base = { intent, minerId, minerName, costUsd, signalHash, resultShape, fieldStatus, shapeError };

  if (expected?.intent && intent && intent !== expected.intent) {
    return { ...base, ok: false, status: 'UNVERIFIED', message: `Engine returned unexpected intent: ${intent}.` };
  }

  const responseHost = isRecord(p.input) && typeof p.input.host === 'string' ? p.input.host : undefined;
  if (expected?.host && responseHost && responseHost.toLowerCase() !== expected.host.toLowerCase()) {
    return { ...base, ok: false, status: 'UNVERIFIED', message: `Engine returned result for different host (${responseHost}).` };
  }

  if (p.result_shape !== 'intent') {
    const reason = shapeError ? ` (${shapeError})` : '';
    return {
      ...base,
      ok: false,
      status: 'UNVERIFIED',
      message: `Engine response was not intent-shaped${reason}.`
    };
  }

  if (!isRecord(p.result)) {
    return { ...base, ok: false, status: 'UNVERIFIED', message: 'Engine intent response missing result object.' };
  }

  if (fieldStatus !== 'ok') {
    return {
      ...base,
      ok: false,
      status: 'UNVERIFIED',
      message: `Engine field_status.certificate_valid is ${fieldStatus ?? 'missing'}.`
    };
  }

  const certificateValid = (p.result as Record<string, unknown>).certificate_valid;
  if (typeof certificateValid !== 'boolean') {
    return {
      ...base,
      ok: false,
      status: 'UNVERIFIED',
      message: 'Engine result.certificate_valid is missing or not a boolean.'
    };
  }

  if (certificateValid === true) {
    return {
      ...base,
      ok: true,
      status: 'OK',
      certificateValid,
      message: 'Certificate reported valid and trusted by Engine intent response.'
    };
  }

  return {
    ...base,
    ok: true,
    status: 'INVALID',
    certificateValid,
    message: 'Certificate reported invalid or untrusted by Engine intent response.'
  };
}

export async function askSslVerificationCert(
  host: string,
  options?: {
    fetchFn?: typeof fetch;
    env?: NodeJS.ProcessEnv;
    timeoutMs?: number;
  }
): Promise<EngineAskResult> {
  const fetchFn = options?.fetchFn ?? fetch;
  const env = options?.env ?? process.env;
  const timeoutMs = options?.timeoutMs ?? 30_000;
  const { url, apiKey } = getEngineConfig(env);

  if (!apiKey) {
    throw new Error('TELEGRAPH_API_KEY is missing. Configure it in .env or GitHub Actions secrets (ANJOMAN_API_KEY is also accepted for compatibility).');
  }

  const response = await fetchFn(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      intent: SSL_VERIFICATION_INTENT,
      params: { host }
    }),
    signal: AbortSignal.timeout(timeoutMs)
  });

  const bodyText = await response.text();
  const parsed = parseJsonSafely(bodyText);
  const bodyJson = isRecord(parsed) ? (parsed as EngineErrorBody) : undefined;

  if (!response.ok) {
    const retryAfterHeader = response.headers.get('retry-after');
    const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;
    throw new EngineHttpError({
      status: response.status,
      bodyText,
      bodyJson,
      retryAfterSeconds: Number.isFinite(retryAfter) ? retryAfter : undefined
    });
  }

  if (!isRecord(parsed)) {
    throw new Error('Engine returned a non-JSON response.');
  }

  return unwrapEngineAskResponse(parsed);
}
