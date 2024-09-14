import './globals.css';
import { primary } from '@/fonts';
import { PropsWithChildren } from 'react';
import clsx from 'clsx';
import { Toaster } from '@/components/ui/sonner';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import { token } from '@/backend/sanity/client';
import { Layout } from './(layout)';
import Script from 'next/script';
import { GOOGLE_ANALYTICS_SCRIPT } from '@/scripts/google-analytics-script';

const PreviewProvider = dynamic(() => import('@/components/preview-provider'));

export default async function RootLayout({ children }: PropsWithChildren) {
  const reCaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  if (!reCaptchaSiteKey) {
    console.error('reCaptcha site key is missing');
  }
  return (
    <html lang="en">
      <head>
        {/* https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel/preconnect */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
      </head>
      <body className={clsx(primary.variable, 'font-primary')}>
        {draftMode().isEnabled ? (
          <PreviewProvider token={token}>
            <Layout>{children}</Layout>
          </PreviewProvider>
        ) : (
          <Layout>{children}</Layout>
        )}
        <Toaster />
      </body>

      {/* GA4 script */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_G_ANALYTICS_TAG}`}
        strategy="afterInteractive"
      />
      <Script
        id="ga4"
        dangerouslySetInnerHTML={{
          __html: GOOGLE_ANALYTICS_SCRIPT,
        }}
      />

      {/* reCaptcha */}
      <Script
        id="google-reCaptcha"
        src={`https://www.google.com/recaptcha/api.js?render=${reCaptchaSiteKey}`}
        strategy="afterInteractive"
      />
    </html>
  );
}
