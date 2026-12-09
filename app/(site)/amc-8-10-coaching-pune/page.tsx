import '@/app/tailwind.css';
import Link from 'next/link';
import OfferBanner from '@/components/OfferBanner';
import EliteBatchBanner from '@/components/EliteBatchBanner';
import { ListChecks, GraduationCap, Users, Ban, Timer, BrainCircuit, ClipboardCheck } from 'lucide-react';
import HeroBrand from '@/components/olympiad/HeroBrand';
import AmcHeroVisual from '@/components/olympiad/AmcHeroVisual';
import TrustBar, { type StatItem } from '@/components/olympiad/TrustBar';
import ShortVideoSection from '@/components/olympiad/ShortVideoSection';
import TrackGrid from '@/components/olympiad/TrackGrid';
import Roadmap from '@/components/olympiad/Roadmap';
import Faculty from '@/components/olympiad/Faculty';
import Testimonials from '@/components/olympiad/Testimonials';
import FAQ from '@/components/olympiad/FAQ';
import LeadForm from '@/components/olympiad/LeadForm';
import FinalCTA from '@/components/olympiad/FinalCTA';
import { amcTracks, amcFaqs } from '@/lib/olympiad/data';

// Point the AMC 8 card at the dedicated AMC 8 page (amcTracks is shared with that page, so override here).
const tracks = amcTracks.map((t) => (t.id === 'amc-8' ? { ...t, href: '/amc-8-coaching-pune' } : t));

const stats: StatItem[] = [
  { icon: GraduationCap, value: '25+', label: 'Years of teaching excellence' },
  { icon: Users, value: '12', label: 'Maximum students per batch' },
  { icon: Timer, value: '75 min', label: 'AMC 10: 25 questions' },
  { icon: Ban, value: '6/1.5/0', label: 'AMC 10 scoring — guessing has a cost' },
  { icon: ListChecks, value: 'AIME', label: 'The gateway from AMC 10' },
  { icon: ClipboardCheck, value: 'Every mock', label: 'Real timed practice, scored' },
];

export default function Amc810CoachingPunePage() {
  return (
    <main className="oly-page">
      <HeroBrand
        badges={['🎁 FREE AMC Diagnostic Test', '⭐ AMC 8 & AMC 10 Coaching', '📍 Grades 6–10']}
        titleLines={['Master AMC.', 'Earn Your Shot at']}
        highlight="AIME."
        taglineSub="🇺🇸 America's Flagship Maths Competition"
        lede="Dedicated coaching for AMC 8 and AMC 10 — multiple-choice competition maths mentored by IIT alumni, in batches capped at 12. Build the pacing and scoring strategy that turns a good score into an AIME invitation."
        chips={[
          { label: 'Algebra', color: '#2563EB' },
          { label: 'Geometry', color: '#7C3AED' },
          { label: 'Number Theory', color: '#F59E0B' },
          { label: 'Counting & Probability', color: '#10B981' },
        ]}
        ctaLabel="Apply Now: Limited Seats"
        secondaryHref="#oly-tracks"
        secondaryLabel="Explore AMC 8 & 10"
        proofText={<>Trusted by <strong>150+ families</strong> across Pune</>}
        visual={<AmcHeroVisual />}
      />
      <TrustBar stats={stats} />
      <section className="bg-oly-paper py-6">
        <div className="oly-container">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-oly-line bg-white px-6 py-5">
            <p className="max-w-3xl text-[15px] font-semibold leading-snug text-oly-ink">
              Preparing for AMC 8 only? Visit our dedicated AMC 8 coaching page for the AMC 8 format, student results and batches.
            </p>
            <Link
              prefetch={false}
              href="/amc-8-coaching-pune"
              className="oly-glow-btn inline-flex items-center justify-center rounded-xl px-5 py-3 text-[14px] font-bold"
            >
              View AMC 8 Coaching
            </Link>
          </div>
        </div>
      </section>
      <EliteBatchBanner program="AMC" href="#oly-lead-form" />
      <OfferBanner
        tag="100% FREE"
        title="Take our free AMC diagnostic test"
        lede="Find out exactly where your child stands before you commit to anything."
        points={['Timed, AMC-style diagnostic', 'Maps problem-solving strengths and gaps', 'Leads to a personalized preparation plan and the right batch', 'Scholarships of up to 90% for group batches, based on your test score']}
        ctaLabel="Book Your Free Diagnostic"
        href="#oly-lead-form"
      />
      <ShortVideoSection />
      <TrackGrid
        id="oly-tracks"
        icon={ListChecks}
        eyebrow="Exam Tracks"
        title="AMC 8, AMC 10, and what comes next."
        subtitle="Each track runs on its own syllabus, timing and scoring rules — so your child trains in the exact format they'll sit on exam day."
        tracks={tracks}
      />
      <Roadmap
        title="A fixed sequence, because AMC pacing isn't intuitive."
        subtitle="Every student moves through the same five stages, in order — each one builds directly on the score data from the one before it."
      />
      <Faculty
        title="Mentors who've sat where your child is sitting."
        subtitle="Led by an IOQM / AMC specialist and a JEE AIR 401 founder — both IIT alumni who have personally coached students through the AMC pipeline."
      />
      <Testimonials />
      <FAQ faqs={amcFaqs} />
      <LeadForm
        heading="Sit a real timed AMC mock before you commit."
        demoSubject="AMC 8/10"
        programs={['AMC 8', 'AMC 10', 'Not sure yet — need guidance']}
      />
      <FinalCTA
        title="Ready to build a real AMC scoring strategy?"
        subtitle="Book a free demo class today — no cost, no obligation, just a real timed mock in the exact exam format."
      />
    </main>
  );
}
