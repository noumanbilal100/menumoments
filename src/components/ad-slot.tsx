'use client';

import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT } from '@/lib/env';

type Format = 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';

interface Props {
  /** Numeric slot ID from AdSense → Ads → Ad units. */
  slot: string;
  /** AdSense format hint. */
  format?: Format;
  /** Ad unit layout for in-article/matched-content units. */
  layout?: string;
  layoutKey?: string;
  /** Full-width responsive behavior. */
  responsive?: boolean;
  /** Extra className for the wrapper. */
  className?: string;
  /** Optional inline label above the ad (transparency for readers). */
  label?: string;
  /**
   * Fixed height in px. The unit then fills exactly that box (AdSense picks an
   * ad that fits), so it can never grow and push the page down.
   */
  height?: number;
  /**
   * Only request an ad when the viewport is at least this wide. Pair it with a
   * class that hides the wrapper below the same width, so the space is held
   * on wide screens from the first paint and never appears on narrow ones.
   */
  minWidth?: number;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Manual AdSense ad unit. Renders an `<ins class="adsbygoogle" …>` node and
 * pushes it to the queue after mount. Silently no-ops when either the site
 * client or this slot's ID is missing, so screens stay clean during dev.
 */
export function AdSlot({
  slot,
  format = 'auto',
  layout,
  layoutKey,
  responsive = true,
  className,
  label = 'Advertisement',
  height,
  minWidth,
}: Props) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT || !slot || pushed.current) return;
    // A hidden unit has no width, and AdSense rejects it with an error.
    if (minWidth && !window.matchMedia(`(min-width: ${minWidth}px)`).matches) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense not ready yet — will retry on next mount.
    }
  }, [slot, minWidth]);

  if (!ADSENSE_CLIENT || !slot) return null;

  return (
    <div className={`ad-slot my-8 ${className ?? ''}`}>
      {label && (
        <p className="mb-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-char-200/70">
          {label}
        </p>
      )}
      {/* Space is held for the ad before it arrives, so the article doesn't jump when it fills. */}
      {height ? (
        // Exact-size unit: no data-ad-format, so AdSense sizes the ad to this box.
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', height }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
        />
      ) : (
        <ins
          className="adsbygoogle"
          style={{ display: 'block', minHeight: format === 'auto' || format === 'rectangle' ? 280 : 90 }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          data-ad-format={format}
          data-ad-layout={layout}
          data-ad-layout-key={layoutKey}
          data-full-width-responsive={responsive ? 'true' : 'false'}
        />
      )}
    </div>
  );
}
