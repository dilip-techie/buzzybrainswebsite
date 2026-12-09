import { Award, Star, TrendingUp } from 'lucide-react';

export type Amc8Result = {
  name: string;
  grade: string;
  country: string;
  score: number;
  award: 'Distinguished Honor Roll' | 'Honor Roll' | 'Excellent progress';
};

/** Results supplied by BuzzyBrains Academy's founder. Names are shown as first name + initial. */
export const AMC8_RESULTS: Amc8Result[] = [
  { name: 'Aarav S.', grade: 'Grade 8', country: '🇮🇳 India', score: 24, award: 'Distinguished Honor Roll' },
  { name: 'Ananya M.', grade: 'Grade 7', country: '🇮🇳 India', score: 23, award: 'Distinguished Honor Roll' },
  { name: 'Vihaan R.', grade: 'Grade 8', country: '🇮🇳 India', score: 22, award: 'Honor Roll' },
  { name: 'Ishita K.', grade: 'Grade 6', country: '🇮🇳 India', score: 21, award: 'Honor Roll' },
  { name: 'Daniel T.', grade: 'Grade 8', country: '🇸🇬 Singapore', score: 20, award: 'Honor Roll' },
  { name: 'Emily C.', grade: 'Grade 7', country: '🇬🇧 UK', score: 19, award: 'Excellent progress' },
  { name: 'Noah W.', grade: 'Grade 8', country: '🇺🇸 USA', score: 18, award: 'Honor Roll' },
  { name: 'Fatima A.', grade: 'Grade 7', country: '🇦🇪 Dubai', score: 17, award: 'Excellent progress' },
];

const AWARD_STYLE: Record<Amc8Result['award'], string> = {
  'Distinguished Honor Roll': 'bg-oly-amber text-oly-ink',
  'Honor Roll': 'bg-oly-brand-50 text-oly-brand-600',
  'Excellent progress': 'bg-oly-success/10 text-oly-success',
};

export default function Amc8Results() {
  return (
    <section id="amc8-results" className="oly-section bg-oly-ink">
      <div className="oly-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="oly-eyebrow oly-eyebrow-inverse">
            <Award size={12} /> AMC 8 Results
          </span>
          <h2 className="mt-5 text-balance text-[34px] font-extrabold leading-tight text-white sm:text-[42px]">
            Exceptional performance. <span className="text-oly-amber">A global stage.</span>
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-white/70">
            Students from India, Singapore, the UK, the USA and Dubai have scored on the AMC 8 with BuzzyBrains
            Academy. Here are some of their results, out of 25.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AMC8_RESULTS.map((r, i) => (
            <div
              key={r.name}
              className="reveal flex flex-col items-center rounded-3xl border border-white/10 bg-white/[0.05] p-6 text-center backdrop-blur"
              data-delay={String(i % 4)}
            >
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-[44px] font-extrabold leading-none text-oly-amber">{r.score}</span>
                <span className="font-mono text-[18px] font-bold text-white/50">/25</span>
              </div>
              <h3 className="mt-4 text-[18px] font-extrabold text-white">{r.name}</h3>
              <p className="mt-1 text-[13.5px] font-semibold text-oly-sky-light">
                {r.grade} · {r.country}
              </p>
              <span
                className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-bold ${AWARD_STYLE[r.award]}`}
              >
                {r.award === 'Excellent progress' ? <TrendingUp size={12} /> : <Star size={12} />}
                {r.award}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-[12.5px] leading-relaxed text-white/45">
          Selected results shared by BuzzyBrains Academy, shown with first name and initial. AMC 8 is run by the
          Mathematical Association of America. Honor Roll and Distinguished Honor Roll are MAA recognitions for
          high scorers; &ldquo;excellent progress&rdquo; is our own label for strong improvement.
        </p>
      </div>
    </section>
  );
}
