import {verifyTurnstile} from './turnstile';

/**
 * Shared anti-spam checks for the site's inquiry forms (contact,
 * availability, produce request). All three forms email the team via
 * Resend, so anything that passes these checks sends real mail.
 *
 * - Honeypot: the `company_website` field is hidden from people, so a
 *   filled value means a bot. Drop silently and fake success so the
 *   bot cannot tell it was filtered.
 * - Timing: `form_started_at` is stamped by the page loader when the
 *   form is rendered. A submission that comes back in under 3 seconds
 *   was not typed by a person. Drop silently and fake success. A
 *   missing or invalid timestamp is let through (Turnstile is the
 *   real gate); this only catches the fastest scripted posts.
 * - Turnstile: when TURNSTILE_SECRET_KEY is configured, the
 *   `cf-turnstile-response` token must verify with Cloudflare before
 *   anything is sent. When it is not configured (local dev, or before
 *   the keys are set up), verification is skipped so the forms keep
 *   working.
 */

export const HONEYPOT_FIELD = 'company_website';
export const STARTED_AT_FIELD = 'form_started_at';
export const TURNSTILE_FIELD = 'cf-turnstile-response';

const MIN_FILL_TIME_MS = 3_000;

export type SpamGuardResult =
  | {verdict: 'drop'}
  | {verdict: 'reject'; error: string}
  | {verdict: 'pass'};

export async function checkSpamGuards(
  form: FormData,
  env: Record<string, string | undefined>,
  request: Request,
): Promise<SpamGuardResult> {
  if (String(form.get(HONEYPOT_FIELD) || '').trim()) {
    return {verdict: 'drop'};
  }

  const startedAtRaw = String(form.get(STARTED_AT_FIELD) || '').trim();
  const startedAt = Number(startedAtRaw);
  if (
    startedAtRaw &&
    Number.isFinite(startedAt) &&
    startedAt > 0 &&
    Date.now() - startedAt < MIN_FILL_TIME_MS
  ) {
    return {verdict: 'drop'};
  }

  const secretKey = env.TURNSTILE_SECRET_KEY;
  if (secretKey) {
    const verified = await verifyTurnstile({
      token: String(form.get(TURNSTILE_FIELD) || ''),
      secretKey,
      remoteIp: request.headers.get('CF-Connecting-IP'),
    });
    if (!verified) {
      return {
        verdict: 'reject',
        error: 'Please complete the verification and try again.',
      };
    }
  }

  return {verdict: 'pass'};
}
