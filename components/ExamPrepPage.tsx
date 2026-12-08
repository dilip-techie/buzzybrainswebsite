'use client';

import '@/app/tailwind.css';
import { useState, type ReactNode } from 'react';
import { ChevronRight, Phone, type LucideIcon } from 'lucide-react';
import { FaqJsonLd } from '@/app/components/JsonLd';
import CtaModal from '@/components/CtaModal';

interface ExamPrepPageProps {
  /** Short exam name used in buttons and headings, e.g. "BITSAT" */
  exam: string;
  eyebrow: string;
  lede: string;
  chips: string[];
  stats: { value: string; label: string; icon: LucideIcon; gradient: string }[];
  coverageNote: ReactNode;
  sections: { title: string; subtitle: string; icon: LucideIcon; gradient: string; pcbg: string; topics: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Optional line of related links shown under the FAQ */
  related?: ReactNode;
}

const CHIP_COLORS = ['var(--blue)', '#7C3AED', 'var(--green)', 'var(--amber)'];

/** Landing page for a single exam: hero, exam facts, coverage, FAQ and enquiry CTA. */
export default function ExamPrepPage({
  exam,
  eyebrow,
  lede,
  chips,
  stats,
  coverageNote,
  sections,
  faqs,
  related,
}: ExamPrepPageProps) {
  const [showCtaModal, setShowCtaModal] = useState(false);

  const handleCtaModalWhatsApp = () => {
    setShowCtaModal(false);
    window.open('https://wa.me/918983604478', '_blank');
  };

  const handleCtaModalForm = () => {
    setShowCtaModal(false);
    window.location.href = '/#contact';
  };

  return (
    <main className="bb-landing bb-page-shell">
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="container center">
          <span className="eyebrow">{eyebrow}</span>
          <h1>Prepare for <span className="grad">{exam}.</span></h1>
          <p className="lede" style={{ margin: '0 auto 28px', maxWidth: 680 }}>{lede}</p>

          <div className="hero-chips" style={{ justifyContent: 'center' }}>
            {chips.map((chip, i) => (
              <span className="chip" key={chip}>
                <i className="dot" style={{ background: CHIP_COLORS[i % CHIP_COLORS.length] }} /> {chip}
              </span>
            ))}
          </div>

          <div className="hero-ctas" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => setShowCtaModal(true)}>
              Enquire About {exam} Coaching
              <ChevronRight size={19} />
            </button>
            <a href="tel:+919850570525" className="btn btn-ghost">
              <Phone size={17} /> Call Us
            </a>
          </div>
        </div>
      </section>

      {/* ============ KEY FACTS ============ */}
      <section className="bb-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stat-cards">
            {stats.map((s, i) => (
              <div className="stat-card reveal" data-delay={String(i % 2)} key={s.label}>
                <div className="stat-card-icon" style={{ background: s.gradient }}>
                  <s.icon size={22} color="#fff" />
                </div>
                <div>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ EXAM COVERAGE ============ */}
      <section className="programs bb-section">
        <div className="container">
          <div className="center">
            <span className="eyebrow reveal">Exam Coverage</span>
            <h2 className="section-title reveal">What {exam} preparation covers</h2>
            <p className="section-sub reveal">{coverageNote}</p>
          </div>
          <div className="prog-grid-2">
            {sections.map((s) => (
              <article className="prog-card reveal" style={{ ['--pc' as string]: s.gradient, ['--pcbg' as string]: s.pcbg }} key={s.title}>
                <div className="prog-icon"><s.icon size={27} color="#fff" /></div>
                <div className="grade">{s.subtitle}</div>
                <h3>{s.title}</h3>
                <ul>
                  {s.topics.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bb-section" id="faq" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="center">
            <span className="eyebrow reveal">FAQ</span>
            <h2 className="section-title reveal" id="faq-title">Frequently asked questions</h2>
          </div>
          <FaqJsonLd items={faqs} />
          <div className="article-faq reveal" style={{ marginTop: 32 }}>
            {faqs.map((item) => (
              <div className="article-faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
          {related && <p className="section-sub center" style={{ marginTop: 24 }}>{related}</p>}
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="cta bb-section">
        <div className="container center" style={{ position: 'relative', zIndex: 1 }}>
          <span className="eyebrow" style={{ background: 'rgba(245,158,11,.16)', color: '#FBBF24' }}>Max 12 Students per Batch</span>
          <h2 style={{ marginBottom: 14 }}>Ready to start your {exam} preparation?</h2>
          <p className="lede" style={{ margin: '0 auto 28px' }}>
            Contact us for current {exam} batch details and help choosing the right plan.
          </p>
          <div className="cta-btns" style={{ justifyContent: 'center' }}>
            <button className="btn btn-amber" onClick={() => setShowCtaModal(true)}>
              Enquire Now <ChevronRight size={19} />
            </button>
            <a href="tel:+919850570525" className="btn btn-ghost" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.25)', color: '#fff' }}>
              <Phone size={17} /> 98505 70525
            </a>
          </div>
        </div>
      </section>

      {/* ============ CTA MODAL ============ */}
      <CtaModal
        open={showCtaModal}
        onClose={() => setShowCtaModal(false)}
        onFormClick={handleCtaModalForm}
        onWhatsAppClick={handleCtaModalWhatsApp}
        title={`Enquire About ${exam} Coaching 🎯`}
        subtitle="Choose how you'd like to connect with us"
      />
    </main>
  );
}
