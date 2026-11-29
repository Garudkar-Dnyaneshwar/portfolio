'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

const productionDomain = 'garudkar.in';

type AnalyticsEvent = 'resume_download' | 'linkedin_click';
type AnalyticsPayload = { referrer?: string };

declare global {
  interface Window {
    umami?: { track: (event: AnalyticsEvent) => Promise<void> };
    portfolioAnalyticsBeforeSend?: (type: string, payload: AnalyticsPayload) => AnalyticsPayload;
  }
}

export function PortfolioAnalytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.location.hostname !== productionDomain) return;

    window.portfolioAnalyticsBeforeSend = (_type, payload) => ({
      ...payload,
      referrer: payload.referrer?.split(/[?#]/, 1)[0],
    });

    function trackClick(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-portfolio-event]');
      const name = link?.dataset.portfolioEvent;
      if (name === 'resume_download' || name === 'linkedin_click') {
        void window.umami?.track(name);
      }
    }

    // Umami's own click attributes can wait on the network before following a link.
    document.addEventListener('click', trackClick, { passive: true });
    setEnabled(true);

    return () => {
      document.removeEventListener('click', trackClick);
      delete window.portfolioAnalyticsBeforeSend;
    };
  }, []);

  if (!enabled) return null;

  return (
    <Script
      src="https://cloud.umami.is/script.js"
      strategy="afterInteractive"
      referrerPolicy="no-referrer"
      data-website-id="333cf05a-767a-421a-bb86-6ef2fa8234d2"
      data-domains={productionDomain}
      data-exclude-search="true"
      data-exclude-hash="true"
      data-do-not-track="true"
      data-before-send="portfolioAnalyticsBeforeSend"
    />
  );
}
