'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

interface MegaMenuItem {
  href: string;
  label: string;
}

interface MegaMenuGroup {
  title: string;
  /** Optional second line under the group title. */
  subtitle?: string;
  items: MegaMenuItem[];
  footerLink?: MegaMenuItem;
  /** Desktop mega-menu column (1-indexed) this group renders in. Groups
   * sharing a column are stacked vertically within it. Ignored on mobile,
   * where every group renders as its own accordion section regardless. */
  column: number;
}

/** Splits a trailing bracketed note, e.g. "IIT-JEE (Grades 9–12)", into the
 * item name and a second-line note ("Grades 9–12"), the same way a group
 * title carries its subtitle underneath. */
function MenuLabel({ label }: { label: string }) {
  const m = label.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (!m) return <>{label}</>;
  return (
    <>
      {m[1]}
      <small className="menu-item-note">{m[2]}</small>
    </>
  );
}

const TEST_SERIES_MENU: MegaMenuItem[] = [
  { href: '/test-series', label: 'All Boards — Test Series Home' },
  { href: '/cbse-board-test-series', label: 'CBSE Board Test Series' },
  { href: '/icse-board-test-series', label: 'ICSE Board Test Series' },
  { href: '/maharashtra-board-test-series', label: 'Maharashtra Board Test Series' },
  { href: '/igcse-cambridge-test-series', label: 'IGCSE Cambridge Board Test Series' },
  { href: '/ib-test-series', label: 'IB Test Series' },
];

const ABOUT_US_MENU: MegaMenuItem[] = [
  { href: '/about', label: 'About BuzzyBrains' },
  { href: '/about#founder-story', label: 'About Our Founder' },
  { href: '/about#mission', label: 'Our Mission' },
  { href: '/about#vision', label: 'Our Vision' },
  { href: '/faculty', label: 'Our Faculty' },
  { href: '/exams', label: 'Exams Portal' },
];

const OLYMPIAD_PREP_MEGA_MENU: MegaMenuGroup[] = [
  {
    title: 'Maths Olympiad',
    subtitle: 'SOF IMO · IOQM · NMTC · AMC · Kangaroo',
    column: 1,
    items: [
      { href: '/sof-imo-coaching-pune', label: 'SOF IMO' },
      { href: '/ioqm-coaching-pune', label: 'IOQM' },
      { href: '/nmtc-coaching-pune', label: 'NMTC' },
      { href: '/amc-8-coaching-pune', label: 'AMC 8 (Grades 5–8)' },
      { href: '/amc-8-10-coaching-pune', label: 'AMC 8 / AMC 10' },
      { href: '/maths-kangaroo-coaching-pune', label: 'Maths Kangaroo' },
      { href: '/ukmt-coaching-pune', label: 'UKMT Maths Challenges' },
    ],
  },
  {
    title: 'Science Olympiad',
    subtitle: 'Homi Bhabha · NSEJS · Physics · Chemistry · Biology',
    column: 2,
    items: [
      { href: '/sof-olympiads#homi-bhabha', label: 'Homi Bhabha' },
      { href: '/sof-olympiads#nsejs', label: 'NSEJS' },
      { href: '/physics-olympiad-coaching-pune', label: 'Physics Olympiad' },
      { href: '/sof-olympiads#chemistry', label: 'Chemistry Olympiad' },
      { href: '/sof-olympiads#biology', label: 'Biology Olympiad' },
      { href: '/nsep-coaching-pune', label: 'NSEP (Physics)' },
      { href: '/nsec-coaching-pune', label: 'NSEC (Chemistry)' },
      { href: '/nseb-coaching-pune', label: 'NSEB (Biology)' },
    ],
    footerLink: { href: '/sof-olympiads', label: 'View Science Olympiad Program →' },
  },
  {
    title: 'Other Olympiad',
    subtitle: 'English · GK · Commerce · Economics',
    column: 3,
    items: [
      { href: '/sof-olympiads#english', label: 'English Olympiad' },
      { href: '/sof-olympiads#knowledge', label: 'General Knowledge Olympiad' },
      { href: '/sof-olympiads#commerce', label: 'Commerce Olympiad' },
      { href: '/sof-olympiads#financial-literacy', label: 'Financial Literacy Olympiad' },
      { href: '/sof-olympiads#economics', label: 'Economics Olympiad' },
      { href: '/olympiads', label: 'Elite Olympiad Program — Overview' },
    ],
  },
  {
    title: 'Coding Olympiad',
    subtitle: 'ZIO · INOI · IOI pipeline',
    column: 3,
    items: [
      { href: '/coding-olympiads', label: 'Coding Olympiads Guide (India & World)' },
      { href: '/coding-lab', label: 'Code Ninja Program' },
      { href: '/programming-classes', label: 'Programming Classes (Python, Java, Web Dev)' },
      { href: '/blog/informatics-olympiad-pipeline-zio-inoi-ioi-explained', label: 'ZIO / INOI / IOI Guide' },
    ],
  },
];

const PROGRAMS_MEGA_MENU: MegaMenuGroup[] = [
  {
    title: 'Foundation & Entrance Exams',
    subtitle: 'CBSE · ICSE · State',
    column: 1,
    items: [
      { href: '/top-rankers-program', label: 'Top Rankers JEE/NEET' },
      { href: '/foundation', label: 'Elite Foundation (Grades 6–10)' },
      { href: '/olympiad-math', label: 'Maths Excellence (Grades 4–12)' },
      { href: '/olympiads', label: 'Olympiad Prep (Maths · Science · Coding)' },
      { href: '/12th-board-pcm', label: 'IIT-JEE (Grades 9–12)' },
      { href: '/12th-board-pcb', label: 'NEET (Grades 9–12)' },
      { href: '/bitsat-exam', label: 'BITSAT (Grades 11–12)' },
      { href: '/engineering-coaching', label: 'Engineering Coaching (College)' },
      { href: '/gate-exam', label: 'GATE (Engineering Grads)' },
      { href: '/engineering-maths-coaching', label: 'Engineering Maths (B.Tech)' },
    ],
    footerLink: { href: '/#contact', label: 'Book a free demo →' },
  },
  {
    title: 'International Pathways',
    subtitle: 'CIE · IGCSE · IB',
    column: 2,
    items: [
      { href: '/international-boards#a-level', label: 'CIE (Grades 11–12)' },
      { href: '/international-boards#igcse', label: 'IGCSE (Grades 4–12)' },
      { href: '/international-boards#ib', label: 'IB (Grades 4–12)' },
      { href: '/ap-exam', label: 'AP Exams (Grades 9–12)' },
      { href: '/sat-exam', label: 'PSAT/SAT Exams (Grades 10–12)' },
      { href: '/act-exam', label: 'ACT Exam (Grades 10–12)' },
      { href: '/ielts-exam', label: 'IELTS (Study Abroad)' },
      { href: '/gre-exam', label: 'GRE (Study Abroad)' },
      { href: '/gmat-exam', label: 'GMAT (MBA Abroad)' },
      { href: '/ivy-league-counselling', label: 'Ivy League Counselling (Grades 9–12)' },
      { href: '/online-coaching-for-nri-students', label: 'Online Coaching for NRI Students' },
    ],
    footerLink: { href: '/international-boards', label: 'Compare pathways →' },
  },
  {
    title: 'Students Abroad',
    column: 3,
    items: [
      { href: '/online-coaching-usa', label: 'US Students' },
      { href: '/online-coaching-canada', label: 'Canadian Students' },
      { href: '/online-coaching-singapore', label: 'Singapore Students' },
      { href: '/online-coaching-australia', label: 'Australian Students' },
    ],
    footerLink: { href: '/online-coaching-for-nri-students', label: 'All countries →' },
  },
  {
    title: 'Commerce, Law & MBA Prep',
    subtitle: 'IPMAT · CLAT · CA · CAT',
    column: 3,
    items: [
      { href: '/commerce-tuitions', label: 'Commerce (Grades 11–12)' },
      { href: '/ca-foundation-coaching-pune', label: 'CA Prep (Grade 12)' },
      { href: '/clat-exam', label: 'CLAT (Grades 11–12)' },
      { href: '/ipmat-exam', label: 'IPMAT (Grade 12)' },
      { href: '/cat-exam', label: 'CAT (Post-Graduation)' },
    ],
    footerLink: { href: '/commerce-tuitions', label: 'Explore Commerce →' },
  },
];

const CRASH_COURSE_MENU: MegaMenuItem[] = [
  { href: '/mht-cet-crash-course-pune', label: 'MHT CET Crash Course (Grade 12)' },
  { href: '/10th-cbse-crash-course-pune', label: '10th CBSE Maths & Science' },
  { href: '/10th-icse-crash-course-pune', label: '10th ICSE Maths, Physics, Chemistry & Biology' },
  { href: '/12th-cbse-crash-course-pune', label: '12th CBSE Physics, Chemistry, Maths & Biology' },
];

const RESOURCES_MENU: MegaMenuItem[] = [
  { href: '/blog', label: 'Blog & Exam Guides' },
  { href: '/resource-centre', label: 'Free Tools' },
  { href: '/achievements', label: 'Results & Achievements' },
  // forms on the coaching app
  { href: 'https://www.iitianacademy.app/buzzybrains/demo', label: 'Demo Request Form' },
  { href: 'https://www.iitianacademy.app/buzzybrains/student/join', label: 'Student Self Enrollment Form' },
];

const NAV_LINKS = [
  { href: '/#programs', label: 'Programs', groups: PROGRAMS_MEGA_MENU },
  { href: '/olympiad-math', label: 'Olympiad Prep', groups: OLYMPIAD_PREP_MEGA_MENU },
  { href: '/test-series', label: 'Test Series', simpleItems: TEST_SERIES_MENU, isNew: true },
  { href: '/mht-cet-crash-course-pune', label: 'Crash Course', simpleItems: CRASH_COURSE_MENU, isNew: true },
  { href: '/blog', label: 'Resources', simpleItems: RESOURCES_MENU },
  { href: '/about', label: 'About Us', simpleItems: ABOUT_US_MENU },
];

const STRIP_MESSAGES: { text: string; live?: boolean; isNew?: boolean; href: string; external?: boolean }[] = [
  { text: '🏆 Top Rankers Program for JEE & NEET — Offline + Online', href: '/top-rankers-program', isNew: true },
  { text: '🎯 MHT-CET Crash Course — Both Attempts, Till May', href: '/mht-cet-crash-course-pune', isNew: true },
  { text: '📝 Test Series Available for Board Exams — Complete Package Starts ₹19,999', href: '/test-series', isNew: true },
  { text: '🚀 IOQM 2027 Batch Open — Enroll Now', href: '/ioqm-coaching-pune' },
  { text: '📅 Upcoming & Ongoing Batches — A Level, Further Maths, SAT, Foundation', href: '/upcoming-ongoing-batches', isNew: true },
  { text: '🎓 An IIT/IIM Alumni Initiative', href: '/about' },
  { text: '✅ Top 1% Faculty Led by Dilip Sir', href: '/about' },
  { text: '✅ Maximum Batch Size: 12 Students', href: '/admissions' },
  { text: '✅ Personal Attention Guaranteed', href: '/admissions' },
  { text: '⭐ Consistently Rated #1 by Parents and Students', href: 'https://www.google.com/search?q=BuzzyBrains+Academy+Google+Reviews', external: true },
  { text: '🏆 Elite Olympiad Batches Open · Min. 80% to Apply', href: '/olympiads' },
  { text: 'Online & Offline Batches', live: true, href: '/admissions' },
  { text: '🧑‍🏫 1-on-1 Classes Available Now', href: '/one-on-one' },
  { text: '📍 Available Near Amanora Mall, Pune', href: 'https://maps.app.goo.gl/gANY66SQFDgVajtf8', external: true },
];

// Seconds of scroll per message. The track length grows with the number of messages, so tying the
// duration to the count keeps the ticker at a steady, readable speed (about 57px/s) as messages change.
const STRIP_SECONDS_PER_MESSAGE = 8;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMobileGroupsMenu, setOpenMobileGroupsMenu] = useState<string | null>(null);
  const [openMobileSimpleMenu, setOpenMobileSimpleMenu] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [stripPaused, setStripPaused] = useState(false);
  const pathname = usePathname();
  const stripMessages = STRIP_MESSAGES;

  // The top strip persists across client-side route changes, so a stationary
  // cursor left over a just-clicked link keeps CSS :hover true on the new
  // page — this resets that state explicitly on every navigation instead of
  // waiting for the mouse to physically move.
  useEffect(() => {
    setStripPaused(false);
  }, [pathname]);

  // The home page is dark only. Leaving it restores the visitor's saved theme
  // (dark by default), which the toggle on other pages still controls.
  const darkOnly = pathname === '/';
  useEffect(() => {
    let next: 'light' | 'dark' = 'dark';
    if (!darkOnly) {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem('bb-theme');
      } catch {}
      if (stored === 'light') next = 'light';
    }
    document.documentElement.setAttribute('data-theme', next);
    setTheme(next);
  }, [darkOnly]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('bb-theme', next);
    } catch {}
    setTheme(next);
  };

  return (
    <>
      <div
        className="top-strip"
        aria-label="BuzzyBrains Academy highlights"
        onMouseEnter={() => setStripPaused(true)}
        onMouseLeave={() => setStripPaused(false)}
        onFocus={() => setStripPaused(true)}
        onBlur={() => setStripPaused(false)}
      >
        <div
          className={`top-strip-track${stripPaused ? ' is-paused' : ''}`}
          style={{ animationDuration: `${stripMessages.length * STRIP_SECONDS_PER_MESSAGE}s` }}
        >
          {stripMessages.map((msg, i) =>
            msg.external ? (
              <a key={`a-${i}`} href={msg.href} target="_blank" rel="noopener noreferrer" className="top-strip-item">
                {msg.live && <i className="strip-live-dot" aria-hidden="true" />}
                {msg.isNew && <span className="new-badge">New</span>}
                {msg.text}
              </a>
            ) : (
              <Link prefetch={false} key={`a-${i}`} href={msg.href} className="top-strip-item">
                {msg.live && <i className="strip-live-dot" aria-hidden="true" />}
                {msg.isNew && <span className="new-badge">New</span>}
                {msg.text}
              </Link>
            )
          )}
          {stripMessages.map((msg, i) =>
            msg.external ? (
              <a key={`b-${i}`} href={msg.href} target="_blank" rel="noopener noreferrer" className="top-strip-item" aria-hidden="true" tabIndex={-1}>
                {msg.live && <i className="strip-live-dot" aria-hidden="true" />}
                {msg.isNew && <span className="new-badge">New</span>}
                {msg.text}
              </a>
            ) : (
              <Link prefetch={false} key={`b-${i}`} href={msg.href} className="top-strip-item" aria-hidden="true" tabIndex={-1}>
                {msg.live && <i className="strip-live-dot" aria-hidden="true" />}
                {msg.isNew && <span className="new-badge">New</span>}
                {msg.text}
              </Link>
            )
          )}
        </div>
      </div>
      <header className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="container nav-inner">
          <div className="nav-left">
            <Link prefetch={false} href="/" className="logo" aria-label="BuzzyBrains Academy home">
              <Image src="/logo-badge.png" alt="BuzzyBrains Academy" width={523} height={307} className="logo-badge-img" priority />
            </Link>
          </div>
          <nav aria-label="Primary">
            <ul className="nav-links">
              {NAV_LINKS.map((link) =>
                link.groups ? (
                  <li key={link.href} className="nav-dropdown-wrap">
                    <Link prefetch={false} href={link.href} className="nav-dropdown-trigger">
                      {link.label}
                      {link.isNew && <span className="new-badge">New</span>}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </Link>
                    <div className="nav-mega">
                      {Array.from(new Set(link.groups.map((g) => g.column)))
                        .sort((a, b) => a - b)
                        .map((col) => (
                        <div className="nav-mega-col" key={col}>
                          {link.groups.filter((g) => g.column === col).map((group) => (
                            <div className="nav-mega-group" key={group.title}>
                              <h4>{group.title}</h4>
                              {group.subtitle && <span className="nav-mega-sub">{group.subtitle}</span>}
                              <ul>
                                {group.items.map((item) => (
                                  <li key={item.href}>
                                    <Link prefetch={false} href={item.href}><MenuLabel label={item.label} /></Link>
                                  </li>
                                ))}
                              </ul>
                              {group.footerLink && (
                                <div className="nav-mega-footer">
                                  <Link prefetch={false} href={group.footerLink.href}>{group.footerLink.label}</Link>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </li>
                ) : (
                  <li key={link.href} className="nav-dropdown-wrap">
                    <Link prefetch={false} href={link.href} className="nav-dropdown-trigger">
                      {link.label}
                      {link.isNew && <span className="new-badge">New</span>}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                    </Link>
                    <div className="nav-simple-menu">
                      <ul>
                        {link.simpleItems.map((item) => (
                          <li key={item.href}>
                            <Link prefetch={false} href={item.href}><MenuLabel label={item.label} /></Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                )
              )}
              <li className="nav-contact-wrap">
                <Link prefetch={false} href="/contact" className={`nav-contact-link${pathname === '/contact' ? ' is-active' : ''}`} aria-current={pathname === '/contact' ? 'page' : undefined}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className="nav-actions">
            {!darkOnly && (
              <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
                {theme === 'dark' ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                )}
              </button>
            )}
            <Link prefetch={false} href="/#contact" className="btn btn-primary nav-cta">Book Free Demo</Link>
            <button
              className="hamburger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      {/* Rendered as a sibling of <header>, not a descendant — .navbar's
          backdrop-filter creates a new containing block for position:fixed
          children, which would otherwise squash this panel down to the
          header's own height instead of the full viewport. */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
          {NAV_LINKS.map((link) =>
            link.groups ? (
              <div className="mobile-menu-programs" key={link.href}>
                <button
                  type="button"
                  className="mobile-menu-programs-trigger"
                  aria-expanded={openMobileGroupsMenu === link.href}
                  onClick={() => setOpenMobileGroupsMenu((prev) => (prev === link.href ? null : link.href))}
                >
                  <span>
                    {link.label}
                    {link.isNew && <span className="new-badge">New</span>}
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className={`mobile-menu-programs-panel${openMobileGroupsMenu === link.href ? ' open' : ''}`}>
                  {link.groups.map((group) => (
                    <div className="mobile-menu-group" key={group.title}>
                      <span className="mobile-menu-group-title">{group.title}</span>
                      {group.items.map((item) => (
                        <Link prefetch={false} key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                          <MenuLabel label={item.label} />
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mobile-menu-programs" key={link.href}>
                <button
                  type="button"
                  className="mobile-menu-programs-trigger"
                  aria-expanded={openMobileSimpleMenu === link.href}
                  onClick={() => setOpenMobileSimpleMenu((prev) => (prev === link.href ? null : link.href))}
                >
                  <span>
                    {link.label}
                    {link.isNew && <span className="new-badge">New</span>}
                  </span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className={`mobile-menu-programs-panel${openMobileSimpleMenu === link.href ? ' open' : ''}`}>
                  <div className="mobile-menu-group">
                    {link.simpleItems.map((item) => (
                      <Link prefetch={false} key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                        <MenuLabel label={item.label} />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
          <Link prefetch={false} href="/contact" onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>
          <Link prefetch={false} href="/#contact" style={{ color: 'var(--link)', fontWeight: 700 }} onClick={() => setMenuOpen(false)}>
            Book Free Demo →
          </Link>
        </div>
    </>
  );
}
