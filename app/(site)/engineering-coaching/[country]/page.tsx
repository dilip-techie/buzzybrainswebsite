import '@/app/tailwind.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, CalendarDays, Clock, GraduationCap, ShieldCheck, Target } from 'lucide-react';
import OfferBanner from '@/components/OfferBanner';
import HeroBrand from '@/components/olympiad/HeroBrand';
import Faculty from '@/components/olympiad/Faculty';
import FAQ from '@/components/olympiad/FAQ';
import EngineeringHeroVisual from '@/components/engineering/EngineeringHeroVisual';
import EngineeringEnquiry from '@/components/engineering/EngineeringEnquiry';
import { faculty } from '@/lib/olympiad/data';
import { engineeringCategories } from '../_data';
import { ENGINEERING_COUNTRIES, ENGINEERING_HUB_PATH, countryPath, engineeringHreflang } from '@/lib/engineering/countries';
import { ProgramJsonLd, FaqJsonLd } from '../../../components/JsonLd';

export const dynamicParams = false;

export function generateStaticParams() {
  return ENGINEERING_COUNTRIES.map((c) => ({ country: c.slug }));
}

function findCountry(slug: string) {
  return ENGINEERING_COUNTRIES.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = findCountry((await params).country);
  if (!c) return {};
  const url = `https://www.buzzybrainsacademy.com${countryPath(c.slug)}`;
  const image = `https://www.buzzybrainsacademy.com/images/og/engineering-coaching-${c.slug}.png`;
  // No brand suffix: these titles are already close to the length search results show.
  const title = c.metaTitle;
  return {
    title,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: { canonical: url, languages: engineeringHreflang() },
    openGraph: {
      title,
      description: c.metaDescription,
      url,
      siteName: 'BuzzyBrains Academy',
      type: 'website',
      locale: c.hreflang.replace('-', '_'),
      images: [{ url: image, width: 1200, height: 630, alt: `Engineering tutoring ${c.inName} - BuzzyBrains Academy` }],
    },
    twitter: { card: 'summary_large_image', title, description: c.metaDescription, images: [image] },
  };
}

const engineeringFaculty = faculty
  .filter((f) => ['Dilip Sir', 'Arun Sir'].includes(f.name))
  .map((f) =>
    f.name === 'Dilip Sir'
      ? { ...f, role: 'Founder & Lead Mentor — Mechanical Subjects, Python & AI' }
      : { ...f, role: 'Mathematics Mentor — Engineering Mathematics' },
  );

function SectionHeading({ icon: Icon, eyebrow, title }: { icon: typeof BookOpen; eyebrow: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <span className="oly-eyebrow"><Icon size={12} /> {eyebrow}</span>
      <h2 className="mt-5 text-balance text-[30px] font-extrabold leading-tight text-oly-ink sm:text-[38px]">{title}</h2>
    </div>
  );
}

export default async function EngineeringCountryPage({ params }: { params: Promise<{ country: string }> }) {
  const c = findCountry((await params).country);
  if (!c) notFound();
  const others = ENGINEERING_COUNTRIES.filter((o) => o.slug !== c.slug);

  return (
    <main className="oly-page">
      <ProgramJsonLd
        type="Course"
        name={`Online Engineering Tutoring ${c.inName}`}
        description={c.metaDescription}
        path={countryPath(c.slug)}
        courseModes={['online']}
      />
      <FaqJsonLd items={c.faqs.map((f) => ({ question: f.q, answer: f.a }))} />

      <HeroBrand
        elite={false}
        badges={['🎁 FREE Engineering Diagnostic', `${c.flag} Online for students ${c.inName}`]}
        titleLines={c.heroTitle}
        highlight={c.heroHighlight}
        taglineSub="Core · Computer Science · Mechanical"
        lede={c.heroLede}
        chips={[
          { label: 'One-to-one, live online', color: '#2563EB' },
          { label: 'Your own syllabus', color: '#F59E0B' },
          { label: 'Concepts, not shortcuts', color: '#10B981' },
        ]}
        ctaHref="#eng-enquiry"
        ctaLabel="Book a Free Diagnostic"
        secondaryHref="#courses"
        secondaryLabel="See the courses"
        visual={<EngineeringHeroVisual tag={`Live · ${c.name} Class`} cardSub={c.heroCardSub} />}
      />

      <section className="oly-section bg-oly-paper">
        <div className="oly-container">
          <div className="rounded-2xl border-l-4 border-oly-brand-500 bg-white p-7 sm:p-9">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-oly-brand-500">Quick answer</p>
            <p className="mt-3 text-[17px] leading-relaxed text-oly-ink">{c.quickAnswer}</p>
          </div>
          <div className="mt-8 max-w-3xl space-y-4">
            {c.intro.map((p) => (
              <p key={p} className="text-[16px] leading-relaxed text-oly-ink/70">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="oly-section">
        <div className="oly-container">
          <SectionHeading icon={BookOpen} eyebrow="Courses" title={c.coursesHeading} />
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {engineeringCategories.map((category) => (
              <div key={category.id} className="rounded-2xl border border-oly-line bg-white p-6">
                <h3 className="text-[17px] font-extrabold text-oly-ink">{category.label}</h3>
                <ul className="mt-3 space-y-1.5">
                  {category.tracks.map((t) => (
                    <li key={t.id} className="text-[14px] text-oly-ink/70">{t.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-9 overflow-hidden rounded-2xl border border-oly-line bg-white">
            {c.courses.map((course) => (
              <div key={course.theirs} className="grid gap-1 border-b border-oly-line px-6 py-4 last:border-b-0 sm:grid-cols-[1fr_1.2fr] sm:gap-6">
                <h3 className="text-[15px] font-extrabold text-oly-ink">{course.theirs}</h3>
                <p className="text-[14.5px] text-oly-ink/65">{course.covers}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[15px] font-bold text-oly-ink">Students at universities such as these can send us their course outline:</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {c.universities.map((u) => (
              <li key={u} className="rounded-full border border-oly-line bg-white px-4 py-2 text-[13.5px] font-semibold text-oly-ink/75">{u}</li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] text-oly-ink/45">
            BuzzyBrains Academy is independent and is not affiliated with or endorsed by any university named here.
          </p>
        </div>
      </section>

      <OfferBanner
        tag="100% FREE"
        title={`Free engineering diagnostic for students ${c.inName}`}
        lede="Find out where you stand in the subject you choose before you commit to anything."
        points={['Short, subject-specific check', 'Shows your gaps topic by topic', 'Leads to a study plan matched to your course']}
        ctaLabel="Book Your Free Diagnostic"
        href="#eng-enquiry"
      />

      <section className="oly-section bg-oly-paper">
        <div className="oly-container">
          <SectionHeading icon={CalendarDays} eyebrow="Term calendar" title={c.calendarHeading} />
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {c.calendar.map((t) => (
              <div key={t.term} className="rounded-2xl border border-oly-line bg-white p-6">
                <h3 className="text-[19px] font-extrabold text-oly-ink">{t.term}</h3>
                <p className="mt-1 text-[13.5px] font-semibold text-oly-ink/50">{t.months}</p>
                <p className="mt-4 text-[14px] text-oly-ink/70"><strong>Exams:</strong> {t.exams}</p>
                <p className="mt-1.5 text-[14px] text-oly-ink/70"><strong>Good time to start:</strong> {t.start}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-oly-ink/50">{c.calendarNote}</p>
          <div className="mt-12">
            <SectionHeading icon={Target} eyebrow="Grading" title={c.gradingHeading} />
            <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-oly-ink/70">{c.grading}</p>
          </div>
        </div>
      </section>

      <section className="oly-section">
        <div className="oly-container">
          <SectionHeading icon={Clock} eyebrow="Class times" title={c.timeHeading} />
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-oly-ink/70">{c.time}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {c.slots.map((s) => (
              <div key={s.there} className="rounded-2xl border border-oly-line bg-white p-6">
                <p className="text-[19px] font-extrabold text-oly-ink">{s.there}</p>
                <p className="mt-1 text-[14px] text-oly-ink/55">is {s.india}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-oly-ink/50">Examples only. We agree your regular slot before the first class.</p>
        </div>
      </section>

      <Faculty
        title="Who will teach you?"
        subtitle="Your mentor works from first principles and your own course material."
        faculty={engineeringFaculty}
      />

      <section id="academic-integrity" className="oly-section">
        <div className="oly-container">
          <SectionHeading icon={ShieldCheck} eyebrow="Academic integrity" title={`Is online tutoring allowed ${c.inName}?`} />
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-oly-ink/70">
            Learning a subject with a tutor is different from having graded work done for you. {c.integrity}
          </p>
          {c.integritySource && (
            <a href={c.integritySource.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[14px] font-bold text-oly-brand-500 underline">
              {c.integritySource.label}
            </a>
          )}
        </div>
      </section>

      <FAQ faqs={c.faqs} title={`Questions students ${c.inName} ask.`} />
      <EngineeringEnquiry defaultCountry={c.formCountry} />

      <section className="oly-section">
        <div className="oly-container text-center">
          <span className="oly-eyebrow"><GraduationCap size={12} /> More</span>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link prefetch={false} href={ENGINEERING_HUB_PATH} className="rounded-full border border-oly-line bg-white px-4 py-2 text-[14px] font-bold text-oly-ink">
              All engineering coaching
            </Link>
            {others.map((o) => (
              <Link key={o.slug} prefetch={false} href={countryPath(o.slug)} className="rounded-full border border-oly-line bg-white px-4 py-2 text-[14px] font-bold text-oly-ink">
                {o.flag} Engineering tutoring {o.inName}
              </Link>
            ))}
          </div>
          <p className="mt-5 text-[12.5px] text-oly-ink/45">Last updated December 2026.</p>
        </div>
      </section>
    </main>
  );
}
