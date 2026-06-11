import { ApiError, NetworkError } from '@/api/errors';

export type AuthErrorResult = {
  // A non-field message shown as a banner, or null when only fields apply.
  banner: string | null;
  // Field name -> message, keyed by the backend's validation issue paths.
  fields: Record<string, string>;
};

// Maps a thrown error from an auth request to displayable UI state.
export function mapAuthError(err: unknown): AuthErrorResult {
  if (err instanceof ApiError) {
    if (err.isValidation) {
      const fields: Record<string, string> = {};
      for (const issue of err.issues) {
        const key = String(issue.path[0] ?? '');
        if (key && !fields[key]) fields[key] = issue.message;
      }
      return {
        banner: Object.keys(fields).length ? null : err.message,
        fields,
      };
    }
    if (err.isConflict) {
      return { banner: null, fields: { email: 'Email already registered' } };
    }
    if (err.isUnauthorized) {
      return { banner: 'Invalid credentials.', fields: {} };
    }
    if (err.isRateLimited) {
      return {
        banner: 'Too many attempts — try again in a few minutes.',
        fields: {},
      };
    }
    return { banner: err.message, fields: {} };
  }
  if (err instanceof NetworkError) {
    return { banner: 'Network error — check your connection.', fields: {} };
  }
  return { banner: 'Something went wrong. Please try again.', fields: {} };
}
