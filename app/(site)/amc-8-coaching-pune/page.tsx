import '@/app/tailwind.css';
import Link from 'next/link';
import OfferBanner from '@/components/OfferBanner';
import EliteBatchBanner from '@/components/EliteBatchBanner';
import { ListChecks, GraduationCap, Users, Timer, Award, Globe2 } from 'lucide-react';
import HeroBrand from '@/components/olympiad/HeroBrand';
import AmcHeroVisual from '@/components/olympiad/AmcHeroVisual';
import TrustBar, { type StatItem } from '@/components/olympiad/TrustBar';
import Amc8Results from '@/components/olympiad/Amc8Results';
import TrackGrid from '@/components/olympiad/TrackGrid';
import Roadmap from '@/components/olympiad/Roadmap';
import Faculty from '@/components/olympiad/Faculty';
import Testimonials from '@/components/olympiad/Testimonials';
import FAQ from '@/components/olympiad/FAQ';
import LeadForm from '@/components/olympiad/LeadForm';
import FinalCTA from '@/components/olympiad/FinalCTA';
import { amcTracks, faculty } from '@/lib/olympiad/data';
import { amc8Faqs } from './_data';

const stats: StatItem[] = [
  { icon: Award, value: '24/25', label: 'Top AMC 8 score in our featured results' },
  { icon: Globe2, value: '5', label: 'Countries: India, Singapore, UK, USA, Dubai' },
  { icon: Users, value: '12', label: 'Maximum students per batch' },
  { icon: Timer, value: '40 min', label: 'AMC 8: 25 questions, no negative marking' },
  { icon: GraduationCap, value: '25+', label: 'Years of teaching excellence' },
  { icon: ListChecks, value: 'Every mock', label: 'Timed and scored, then reviewed' },
];

const REGIONS = [
  { flag: '🇮🇳', name: 'India', text: 'For students aiming at IIT, BITS, NMTC, IOQM and other Indian competitions, AMC 8 is an early test of speed and problem solving.' },
  { flag: '🇺🇸', name: 'United States', text: 'AMC 8 is the first step on the AMC 10, AMC 12 and AIME path that US maths students follow.' },
  { flag: '🇬🇧', name: 'United Kingdom', text: 'The reasoning skills carry over to the UKMT challenges and to the maths and sciences courses UK universities teach.' },
  { flag: '🇦🇺', name: 'Australia', text: 'A good bridge for students who also sit Australian competitions and want exposure to international contest maths.' },
  { flag: '🇸🇬', name: 'Singapore', text: 'Strong problem-solving practice for students heading into competitive maths and Singapore’s selective pathways.' },
];

export default function Amc8CoachingPage() {
  const amc8Tracks = amcTracks.filter((t) => t.id !== 'aime-pathway');
  const amc8Faculty = faculty.filter((f) => ['Dilip Sir', 'Dipak JK Sir', 'Pooja Madam'].includes(f.name));

  return (
    <main className="oly-page">
      <HeroBrand
        badges={['🏆 AMC 8 Honor Roll Results', '⭐ AMC 8 Coaching', '📍 Pune & Online · Grades 5–8']}
        titleLines={['Turn AMC 8 into', 'a score that stands out.']}
        highlight="Honor Roll."
        taglineSub="🇺🇸 America's Flagship Middle-School Maths Competition"
        lede="Dedicated AMC 8 coaching from IIT-alumni mentors, in batches capped at 12. Students from India, Singapore, the UK, the USA and Dubai have scored with us, out of 25."
        chips={[
          { label: 'Arithmetic', color: '#2563EB' },
          { label: 'Geometry', color: '#7C3AED' },
          { label: 'Number Theory', color: '#F59E0B' },
          { label: 'Counting & Probability', color: '#10B981' },
        ]}
        ctaLabel="Book a Free Diagnostic"
        secondaryHref="#amc8-results"
        secondaryLabel="See our AMC 8 results"
        proofText={<>Students from <strong>5 countries</strong> on the AMC 8 stage</>}
        visual={<AmcHeroVisual variant="amc8" />}
      />
      <TrustBar stats={stats} />
      <Amc8Results />
      <EliteBatchBanner program="AMC" href="#oly-lead-form" />
      <OfferBanner
        tag="100% FREE"
        title="Take our free AMC 8 diagnostic test"
        lede="Find out exactly where your child stands before you commit to anything."
        points={['Timed, AMC 8-style diagnostic', 'Maps problem-solving strengths and gaps', 'Leads to a personalized preparation plan and the right batch', 'Scholarships of up to 90% for group batches, based on your test score']}
        ctaLabel="Book Your Free Diagnostic"
        href="#oly-lead-form"
      />
      <TrackGrid
        id="oly-tracks"
        icon={ListChecks}
        eyebrow="Exam Format"
        title="AMC 8, and the contests that follow it."
        subtitle="AMC 8 runs on its own format and scoring, so your child trains in exactly the conditions of exam day, then moves on to AMC 10."
        tracks={amc8Tracks}
      />

      <section className="oly-section bg-oly-paper">
        <div className="oly-container">
          <div className="max-w-xl">
            <span className="oly-eyebrow"><Globe2 size={12} /> Where you plan to study</span>
            <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-tight text-oly-ink sm:text-[42px]">
              One contest, five study destinations.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-oly-ink/60">
              AMC 8 is not an admission test and no university requires it. It builds the problem-solving habits that
              later contests and university maths courses reward. Always check each university&apos;s own requirements.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REGIONS.map((r) => (
              <div key={r.name} className="rounded-2xl border border-oly-line bg-white p-6">
                <div className="text-[28px]" aria-hidden="true">{r.flag}</div>
                <h3 className="mt-3 text-[17px] font-bold text-oly-ink">{r.name}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-oly-ink/65">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[14px] text-oly-ink/60">
            Based abroad? See our online coaching for{' '}
            <Link prefetch={false} href="/online-coaching-usa" className="font-semibold text-oly-brand-500 underline">the USA</Link>,{' '}
            <Link prefetch={false} href="/online-coaching-australia" className="font-semibold text-oly-brand-500 underline">Australia</Link> and{' '}
            <Link prefetch={false} href="/online-coaching-singapore" className="font-semibold text-oly-brand-500 underline">Singapore</Link>, or{' '}
            <Link prefetch={false} href="/amc-8-10-coaching-pune" className="font-semibold text-oly-brand-500 underline">AMC 8 &amp; 10 together</Link>.
          </p>
        </div>
      </section>

      <Roadmap
        title="A fixed sequence, because AMC pacing isn't intuitive."
        subtitle="Every student moves through the same five stages, in order — each one builds directly on the score data from the one before it."
      />
      <Faculty
        title="Mentors who've sat where your child is sitting."
        subtitle="Led by IIT-alumni mentors who have coached students through AMC 8, AMC 10 and the olympiad pipeline."
        faculty={amc8Faculty}
      />
      <Testimonials />
      <FAQ faqs={amc8Faqs} />
      <LeadForm
        heading="Sit a real timed AMC 8 mock before you commit."
        demoSubject="AMC 8"
        programs={['AMC 8', 'AMC 10', 'Not sure yet — need guidance']}
      />
      <FinalCTA
        title="Ready to build a real AMC 8 scoring strategy?"
        subtitle="Book a free demo class today — no cost, no obligation, just a real timed mock in the exact exam format."
      />
    </main>
  );
}
