import '@/app/tailwind.css';
import Link from 'next/link';
import { Cog, GraduationCap, Users, Landmark, Layers, BookOpen, Globe2, ShieldCheck, Search, Phone, MessageCircle, Check, X } from 'lucide-react';
import OfferBanner from '@/components/OfferBanner';
import HeroBrand from '@/components/olympiad/HeroBrand';
import TrustBar, { type StatItem } from '@/components/olympiad/TrustBar';
import TrackGrid from '@/components/olympiad/TrackGrid';
import Roadmap from '@/components/olympiad/Roadmap';
import Faculty from '@/components/olympiad/Faculty';
import FAQ from '@/components/olympiad/FAQ';
import EngineeringHeroVisual from '@/components/engineering/EngineeringHeroVisual';
import EngineeringEnquiry from '@/components/engineering/EngineeringEnquiry';
import { faculty } from '@/lib/olympiad/data';
import { ProgramJsonLd, FaqJsonLd } from '../../components/JsonLd';
import { ENGINEERING_COUNTRIES, countryPath } from '@/lib/engineering/countries';
import { engineeringCategories, engineeringRoadmap, engineeringFaqs } from './_data';

const stats: StatItem[] = [
  { icon: GraduationCap, value: '25+', label: 'Years of teaching excellence' },
  { icon: Landmark, value: 'IIT Kanpur', label: 'Founder’s B.Tech' },
  { icon: Users, value: '12', label: 'Maximum students per batch' },
  { icon: Layers, value: '3', label: 'Subject groups for engineers' },
  { icon: BookOpen, value: 'Your course', label: 'Taught to your own syllabus' },
  { icon: Globe2, value: 'Online', label: 'Live classes, in India and abroad' },
];

const COURSE_NAMES = [
  { here: 'Engineering Maths I & II', abroad: 'Calculus I, II and III · Linear Algebra' },
  { here: 'Engineering Maths III', abroad: 'Differential Equations · Transforms · Probability' },
  { here: 'Engineering Mechanics', abroad: 'Statics · Dynamics' },
  { here: 'Strength of Materials', abroad: 'Mechanics of Materials · Solid Mechanics' },
  { here: 'Thermodynamics and Fluids', abroad: 'Thermodynamics · Fluid Mechanics · Heat Transfer' },
  { here: 'Programming and AI', abroad: 'Intro to Programming (Python) · Machine Learning' },
  { here: 'Engineering Physics', abroad: 'University Physics' },
  { here: 'Engineering Chemistry', abroad: 'General Chemistry · Chemistry for Engineers' },
];

const REGIONS = [
  { flag: '🇮🇳', name: 'India', text: 'B.Tech and BE students, online or at our centre in Amanora, Pune.' },
  { flag: '🇦🇪', name: 'United Arab Emirates', text: 'The UAE is 1.5 hours behind India, so evening classes work well.' },
  { flag: '🇸🇬', name: 'Singapore', text: 'Singapore is 2.5 hours ahead of India, which suits late-afternoon and evening slots.' },
  { flag: '🇦🇺', name: 'Australia', text: 'Sydney is 4.5 to 5.5 hours ahead of India, depending on daylight saving.' },
  { flag: '🇬🇧', name: 'United Kingdom', text: 'The UK is 4.5 to 5.5 hours behind India, so UK afternoons fit Indian evenings.' },
  { flag: '🇺🇸', name: 'United States', text: 'US Eastern time is 9.5 to 10.5 hours behind India, so we use early-morning or late-night India slots.' },
];

const WE_DO = ['Explain concepts until they make sense', 'Work through similar practice problems', 'Give feedback on your method', 'Help you plan revision'];
const WE_DONT = ['Write your assignments or reports', 'Sit or help with any exam or test', 'Write code you will submit for marks', 'Share answers to live assessments'];

const engineeringFaculty = faculty
  .filter((f) => ['Dilip Sir', 'Arun Sir'].includes(f.name))
  .map((f) =>
    f.name === 'Dilip Sir'
      ? { ...f, role: 'Founder & Lead Mentor — Mechanical Subjects, Python & AI' }
      : { ...f, role: 'Mathematics Mentor — Engineering Mathematics' },
  );

export default function EngineeringCoachingPage() {
  return (
    <main className="oly-page">
      <ProgramJsonLd
        type="Course"
        name="Engineering Coaching"
        description="Coaching in engineering maths, physics and chemistry, Python and AI, and mechanical engineering subjects for university students."
        path="/engineering-coaching"
      />
      <FaqJsonLd items={engineeringFaqs.map((f) => ({ question: f.q, answer: f.a }))} />
      <HeroBrand
        elite={false}
        badges={['🎁 FREE Engineering Diagnostic', '⚙️ Engineering Coaching', '📍 Pune & Online']}
        titleLines={['Engineering', 'subjects that']}
        highlight="finally click."
        taglineSub="Core · Computer Science · Mechanical"
        lede="Coaching for engineering students in India and abroad, taught from first principles and matched to your own university syllabus. Small batches or one-on-one."
        chips={[
          { label: 'Maths, Physics & Chemistry', color: '#2563EB' },
          { label: 'Python & AI', color: '#7C3AED' },
          { label: 'Statics & Thermodynamics', color: '#F59E0B' },
        ]}
        ctaHref="#eng-enquiry"
        ctaLabel="Book a Free Diagnostic"
        secondaryHref="#oly-tracks"
        secondaryLabel="See the subjects"
        visual={<EngineeringHeroVisual />}
      />
      <TrustBar stats={stats} />

      <section className="oly-section bg-oly-paper">
        <div className="oly-container">
          <div className="rounded-2xl border-l-4 border-oly-brand-500 bg-white p-7 sm:p-9">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-oly-brand-500">Quick answer</p>
            <p className="mt-3 text-[17px] leading-relaxed text-oly-ink">
              BuzzyBrains Academy coaches engineering students in three groups: core subjects (maths, physics and chemistry),
              computer science (Python and AI) and mechanical engineering (mechanics, thermodynamics and fluids). Classes run
              live online for students in India and abroad, or at our centre in Amanora, Pune, and follow your own university
              syllabus. You start with a free diagnostic. We teach concepts and never complete graded work.
            </p>
          </div>
        </div>
      </section>

      {engineeringCategories.map((category) => (
        <TrackGrid
          key={category.id}
          id={category.id}
          icon={Cog}
          eyebrow={category.label}
          title={category.title}
          subtitle={category.subtitle}
          tracks={category.tracks}
          ctaHref="#eng-enquiry"
        />
      ))}
      <OfferBanner
        tag="100% FREE"
        title="Take a free engineering diagnostic"
        lede="Find out where you stand in the subject you choose before you commit to anything."
        points={['Short, subject-specific check', 'Shows your gaps topic by topic', 'Leads to a study plan matched to your syllabus']}
        ctaLabel="Book Your Free Diagnostic"
        href="#eng-enquiry"
      />

      <section className="oly-section bg-oly-paper">
        <div className="oly-container">
          <div className="max-w-xl">
            <span className="oly-eyebrow"><Search size={12} /> Find your course</span>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-tight text-oly-ink sm:text-[42px]">
              Different names, same subjects.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-oly-ink/60">
              Universities name and split these courses differently. Send us your course outline and we will match it.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-oly-line bg-white">
            {COURSE_NAMES.map((c) => (
              <div key={c.here} className="grid gap-1 border-b border-oly-line px-6 py-4 last:border-b-0 sm:grid-cols-[1fr_1.6fr] sm:gap-6">
                <p className="text-[15px] font-extrabold text-oly-ink">{c.here}</p>
                <p className="text-[14.5px] text-oly-ink/65">{c.abroad}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="oly-section bg-oly-ink">
        <div className="oly-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="oly-eyebrow oly-eyebrow-inverse"><Globe2 size={12} /> Where you study</span>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-tight text-white sm:text-[42px]">
              Live classes, <span className="text-oly-amber">on your clock.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">
              We agree a regular time that works for you before the first class.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <div key={r.name} className="rounded-3xl border border-white/10 bg-white/[0.05] p-6">
                <div className="text-[28px]" aria-hidden="true">{r.flag}</div>
                <h3 className="mt-3 text-[17px] font-bold text-white">{r.name}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {ENGINEERING_COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                prefetch={false}
                href={countryPath(c.slug)}
                className="rounded-full border border-white/20 px-4 py-2 text-[14px] font-bold text-white transition-colors hover:border-oly-amber hover:text-oly-amber"
              >
                {c.flag} Engineering tutoring {c.inName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Roadmap
        title="A clear plan, from first check to exam day."
        subtitle="Every student moves through the same five steps, planned around their own course and dates."
        steps={engineeringRoadmap}
      />
      <Faculty
        title="Taught by people who think like engineers."
        subtitle="Your mentor works from first principles and your own course material."
        faculty={engineeringFaculty}
      />

      <section id="academic-integrity" className="oly-section">
        <div className="oly-container">
          <div className="max-w-xl">
            <span className="oly-eyebrow"><ShieldCheck size={12} /> Academic integrity</span>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-tight text-oly-ink sm:text-[42px]">
              We teach you. We never do your graded work.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-oly-ink/60">
              Your degree should reflect what you can do. Check your university’s rules on outside help, and tell us if anything you bring is assessed.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <ul className="space-y-3 rounded-2xl border border-oly-line bg-white p-6">
              {WE_DO.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-[14.5px] font-semibold text-oly-ink/80">
                  <Check size={18} className="mt-0.5 shrink-0 text-oly-success" /> {x}
                </li>
              ))}
            </ul>
            <ul className="space-y-3 rounded-2xl border border-oly-line bg-white p-6">
              {WE_DONT.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-[14.5px] font-semibold text-oly-ink/80">
                  <X size={18} className="mt-0.5 shrink-0 text-red-500" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FAQ faqs={engineeringFaqs} title="Questions students ask." />
      <EngineeringEnquiry />

      <section className="oly-section">
        <div className="oly-container">
          <div className="rounded-oly-4xl bg-gradient-to-br from-oly-brand-500 via-oly-brand-600 to-oly-ink px-8 py-16 text-center sm:px-16">
            <h2 className="mx-auto max-w-2xl text-balance text-[32px] font-extrabold leading-tight text-white sm:text-[42px]">
              Stuck on a subject? Start with one honest check.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-balance text-[15.5px] leading-relaxed text-white/75">
              Book the free diagnostic, or message us your course outline and ask anything.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a href="#eng-enquiry" className="oly-btn-primary !bg-white !text-oly-brand-700 hover:!bg-oly-amber hover:!text-oly-ink">
                Book a Free Diagnostic
              </a>
              <a href="tel:+919850570525" className="oly-btn-secondary !border-white/25 !bg-transparent !text-white hover:!border-white">
                <Phone size={16} /> Call Now
              </a>
              <a href="https://wa.me/918983604478" target="_blank" rel="noopener noreferrer" className="oly-btn-secondary !border-white/25 !bg-transparent !text-white hover:!border-white">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
