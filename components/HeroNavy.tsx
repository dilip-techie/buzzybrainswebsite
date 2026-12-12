'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Playfair_Display } from 'next/font/google';
import s from './HeroNavy.module.css';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['700'], display: 'swap' });

const OFFERS = [
  { text: 'Now admitting: Elite Foundation, Grades 6–10 · 12 seats', href: '/foundation' },
  { text: 'IOQM 2027 batch open', href: '/ioqm-coaching-pune' },
  { text: 'Board exam test series · from ₹19,999', href: '/cbse-board-test-series' },
];

const RESULTS = [
  { value: '99.0%', label: 'CBSE Class 10' },
  { value: '9 A*', label: 'Cambridge IGCSE' },
  { value: '42/45', label: 'IB Diploma' },
];

/** Home-page hero: first screen, light or navy with the site theme, with a rotating offer bar, 2026 results and founder line. */
export default function HeroNavy() {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setCur((i) => (i + 1) % OFFERS.length), 3500);
    return () => window.clearInterval(t);
  }, []);

  const offer = OFFERS[cur];

  return (
    <section className={s.wrap} aria-label="BuzzyBrains Academy introduction">
      <div className={s.offer}>
        <Link prefetch={false} href={offer.href} className={s.offerLink} aria-live="polite">
          {offer.text}
        </Link>
        <div className={s.dots}>
          {OFFERS.map((o, k) => (
            <button
              key={o.href}
              type="button"
              aria-label={`Show offer ${k + 1}`}
              className={`${s.dot} ${k === cur ? s.dotOn : ''}`}
              onClick={() => setCur(k)}
            />
          ))}
        </div>
      </div>

      <div className={s.inner}>
        <div className={s.copy}>
          <div className={s.pill}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F5B63F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
            NEAR AMANORA MALL, PUNE
          </div>
          <h1 className={`${s.h1} ${playfair.className}`}>
            Coaching led by an IIT Kanpur and IIM Ahmedabad alumnus, <span className={s.accent}>in batches of just 12.</span>
          </h1>
          <p className={s.lede}>Maths, Science and exam coaching for Grades 4–12, across CBSE, ICSE, IGCSE, IB, Olympiads, JEE and NEET.</p>
          <div className={s.ctas}>
            <Link prefetch={false} href="/#contact" className={s.btnPrimary}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
              Book a free demo class
            </Link>
            <a href="https://wa.me/918983604478" target="_blank" rel="noopener noreferrer" className={s.btnWa}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3FCB7E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" /></svg>
              Chat on WhatsApp
            </a>
          </div>
          <p className={s.note}>Online, or at our Amanora centre · Max 12 students per batch · 250+ students mentored</p>
        </div>

        <div className={s.card}>
          <p className={s.label}>2026 RESULTS</p>
          <div className={s.results}>
            {RESULTS.map((r) => (
              <div key={r.label} className={s.result}>
                <span className={`${s.resultValue} ${playfair.className}`}>{r.value}</span>
                <span className={s.resultLabel}>{r.label}</span>
              </div>
            ))}
          </div>
          <div className={s.rule} />
          <div className={s.founder}>
            <span className={`${s.avatar} ${playfair.className}`} aria-hidden="true">DS</span>
            <div>
              <span className={s.founderName}>Founded and led by Dilip Sir</span>
              <span className={s.founderCred}>B.Tech IIT Kanpur (AIR 401) · MBA IIM Ahmedabad · 25+ years teaching Maths and Physics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
