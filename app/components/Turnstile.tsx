import {useEffect, useRef} from 'react';
import {useRouteLoaderData} from 'react-router';
import type {RootLoader} from '~/root';

const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js';

type TurnstileRenderOptions = {
  sitekey: string;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: TurnstileRenderOptions,
      ) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) {
    return Promise.resolve();
  }
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error('Failed to load the Turnstile script'));
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/**
 * Cloudflare Turnstile widget. The site key comes from the root loader
 * (TURNSTILE_SITE_KEY); when it is not configured the widget renders
 * nothing and the server skips verification, so the forms keep working
 * before the keys are set up. The widget injects the hidden
 * `cf-turnstile-response` field that the server verifies before
 * sending (see ~/lib/turnstile and ~/lib/spam-guard).
 */
export function Turnstile() {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const siteKey = rootData?.turnstileSiteKey;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteKey || !containerRef.current) {
      return;
    }

    let widgetId: string | undefined;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    const form = containerRef.current.closest('form');

    // Turnstile tokens are single-use: after a submit, mint a fresh
    // one so a visitor who has to fix a form error can submit again.
    const handleSubmit = () => {
      resetTimer = setTimeout(() => {
        if (widgetId && window.turnstile) {
          window.turnstile.reset(widgetId);
        }
      }, 1000);
    };

    loadTurnstileScript()
      .then(() => {
        if (containerRef.current && window.turnstile) {
          widgetId = window.turnstile.render(containerRef.current, {
            sitekey: siteKey,
          });
          form?.addEventListener('submit', handleSubmit);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      form?.removeEventListener('submit', handleSubmit);
      if (resetTimer) {
        clearTimeout(resetTimer);
      }
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [siteKey]);

  if (!siteKey) {
    return null;
  }

  return <div ref={containerRef} />;
}
