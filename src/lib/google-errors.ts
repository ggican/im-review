const GOOGLE_EXPIRED =
  /invalid_grant|expired or revoked|UNAUTHENTICATED|invalid authentication credentials|google error 401/i;

/** True when Google rejected our refresh/access token (user must sign in again). */
export function isGoogleExpired(err: unknown): boolean {
  return GOOGLE_EXPIRED.test(err instanceof Error ? err.message : String(err));
}
