import { ApiError, NetworkError } from '@/api/errors';
import { mapAuthError } from '@/auth/authErrors';

// The auth error mapping drives every banner and field message on the
// Login / Signup screens — the part of the auth flow most likely to regress.
describe('mapAuthError', () => {
  it('maps 401 to an invalid-credentials banner', () => {
    const r = mapAuthError(new ApiError(401, 'Unauthorized'));
    expect(r.banner).toBe('Invalid credentials.');
    expect(r.fields).toEqual({});
  });

  it('maps 409 to an email field error', () => {
    const r = mapAuthError(new ApiError(409, 'Email already registered'));
    expect(r.fields.email).toBe('Email already registered');
    expect(r.banner).toBeNull();
  });

  it('maps 400 validation issues onto their fields', () => {
    const r = mapAuthError(
      new ApiError(400, 'Validation failed', {
        message: 'Validation failed',
        errors: [{ path: ['password'], message: 'Password too short' }],
      }),
    );
    expect(r.fields.password).toBe('Password too short');
  });

  it('maps 429 to a rate-limit banner', () => {
    const r = mapAuthError(new ApiError(429, 'Too Many Requests'));
    expect(r.banner).toMatch(/too many/i);
  });

  it('maps a network error to a connection banner', () => {
    const r = mapAuthError(new NetworkError());
    expect(r.banner).toMatch(/network/i);
  });

  it('falls back to a generic banner for unknown errors', () => {
    const r = mapAuthError(new Error('boom'));
    expect(r.banner).toMatch(/something went wrong/i);
  });
});
