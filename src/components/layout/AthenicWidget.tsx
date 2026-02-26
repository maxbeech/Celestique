'use client';

import { useEffect } from 'react';

// Athenic chat widget initialiser — loaded once on client mount
export default function AthenicWidget() {
  useEffect(() => {
    // Set up the Athenic queue shim
    type AthenicFn = ((...args: unknown[]) => void) & { q: unknown[][] };
    const w = window as typeof window & {
      AthenicWidget?: string;
      athenic?: AthenicFn;
    };
    w['AthenicWidget'] = 'athenic';
    if (!w['athenic']) {
      const fn: AthenicFn = Object.assign(
        function (...args: unknown[]) { fn.q.push(args); },
        { q: [] as unknown[][] },
      );
      w['athenic'] = fn;
    }

    // Inject the external widget script
    if (!document.getElementById('athenic')) {
      const js = document.createElement('script');
      js.id = 'athenic';
      js.src = 'https://getathenic.com/widget/v1/widget.js';
      js.async = true;
      const fjs = document.getElementsByTagName('script')[0];
      fjs?.parentNode?.insertBefore(js, fjs);
    }

    // Initialise
    w['athenic']?.('init', 'aa514c34441b7f4e38f39447d27cf0945ef69294b8306c0e34e3ebe4309785b6');
  }, []);

  return null;
}
