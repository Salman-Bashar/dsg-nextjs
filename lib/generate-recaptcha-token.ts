export async function generateReCaptchaToken(action: string) {
  const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  if (!RECAPTCHA_SITE_KEY) {
    return undefined;
  }

  return grecaptcha
    .execute(RECAPTCHA_SITE_KEY, { action })
    .then(function (token) {
      return token;
    });
}
