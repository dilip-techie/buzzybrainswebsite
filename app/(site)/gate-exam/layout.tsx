import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'GATE Coaching in Pune | BuzzyBrains Academy',
  description:
    'GATE preparation for M.Tech, PSU recruitment and research: engineering mathematics, general aptitude and core subject practice, in small batches of up to 12 students.',
  keywords:
    'GATE coaching, GATE coaching Pune, GATE preparation, GATE engineering mathematics, GATE aptitude, M.Tech admission, PSU recruitment',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/gate-exam' },
  openGraph: {
    title: 'GATE Coaching — BuzzyBrains Academy',
    description: 'GATE preparation in engineering mathematics, aptitude and core subjects, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/gate-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'GATE Coaching — BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GATE Coaching — BuzzyBrains Academy',
    description: 'GATE preparation in engineering mathematics, aptitude and core subjects, in small batches.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function GateExamPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="GATE Coaching"
        description="GATE preparation covering engineering mathematics, general aptitude and core subject problem solving, in small batches."
        path="/gate-exam"
      />
      {children}
    </>
  );
}
