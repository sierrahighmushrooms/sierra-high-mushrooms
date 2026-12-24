/**
 * Server-side verification for Cloudflare Turnstile tokens.
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 *
 * Returns true only when Cloudflare confirms the token is valid.
 * Any network or API failure counts as not verified.
 */
export async function verifyTurnstile({
  token,
  secretKey,
  remoteIp,
}: {
  token: string | null | undefined;
  secretKey: string;
  remoteIp?: string | null;
}): Promise<boolean> {
  if (!token) {
    return false;
  }

  const body = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (remoteIp) {
    body.set('remoteip', remoteIp);
  }

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {method: 'POST', body},
    );

    if (!response.ok) {
      console.error('Turnstile siteverify error:', response.status);
      return false;
    }

    const result = (await response.json()) as {success?: boolean};
    return result.success === true;
  } catch (error) {
    console.error('Turnstile verification failed:', error);
    return false;
  }
}
