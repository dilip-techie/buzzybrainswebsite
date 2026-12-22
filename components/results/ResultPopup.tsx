'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FEATURED_RESULT as r } from '@/lib/featuredResult';
import styles from './ResultPopup.module.css';

const SHOW_FOR_MS = 8000;
const SEEN_KEY = `bb-result-popup:${r.poster}`;

/** Shows the latest result for a few seconds, once per visit, until `popupUntil`. */
export default function ResultPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Checked in the browser, so the pop-up expires without a new deployment.
    if (Date.now() >= Date.parse(r.popupUntil)) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Storage blocked: show it anyway.
    }
    const timer = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // ignore
    }
    const timer = setTimeout(() => setOpen(false), SHOW_FOR_MS);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label="Latest result" onClick={() => setOpen(false)}>
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        {/* The poster says "Book a free demo", so tapping it goes to the enquiry form. */}
        <Link href="/#contact" prefetch={false} onClick={() => setOpen(false)}>
          <Image src={r.poster} alt={r.posterAlt} width={900} height={1600} sizes="(max-width: 480px) 100vw, 405px" className={styles.poster} />
        </Link>
        <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label="Close" autoFocus>
          ×
        </button>
        <div className={styles.timer} style={{ animationDuration: `${SHOW_FOR_MS}ms` }} />
        <Link href="/achievements" prefetch={false} className={styles.link}>
          See our results
        </Link>
      </div>
    </div>
  );
}
