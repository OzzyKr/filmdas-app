export type ValidationIssue = {
  path: (string | number)[];
  message: string;
};

// Thrown for any non-2xx response. Carries the HTTP status and parsed body
// so callers can branch on 400/401/409/429 (see the getters below).
export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }

  get isValidation(): boolean {
    return this.status === 400;
  }
  get isUnauthorized(): boolean {
    return this.status === 401;
  }
  get isConflict(): boolean {
    return this.status === 409;
  }
  get isRateLimited(): boolean {
    return this.status === 429;
  }

  // Field-level issues from a 400 validation response.
  get issues(): ValidationIssue[] {
    const body = this.body as { errors?: ValidationIssue[] } | undefined;
    return Array.isArray(body?.errors) ? body.errors : [];
  }
}

// Thrown when the request never reached the server (offline, DNS, timeout).
export class NetworkError extends Error {
  constructor() {
    super('Network request failed');
    this.name = 'NetworkError';
  }
}
