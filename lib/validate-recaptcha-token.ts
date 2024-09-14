interface RecaptchaResponse {
  success: boolean;
  challenge_ts: string;
  hostname: string;
}

export async function validateRecaptchaToken(
  token: string
): Promise<RecaptchaResponse | undefined> {
  const RECAPTCHA_SECRET = process.env.RECAPTCHA_SECRET_KEY;

  if (!RECAPTCHA_SECRET) {
    return undefined;
  }

  return await fetch(
    'https://www.google.com/recaptcha/api/siteverify?' +
      new URLSearchParams({
        secret: RECAPTCHA_SECRET,
        response: token,
      }),
    {
      method: 'POST',
    }
  ).then((res) => res.json());
}
