import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'UKMT Coaching in Pune | BuzzyBrains Academy',
  description:
    'UKMT preparation for the Junior, Intermediate and Senior Mathematical Challenges, in small batches of up to 12 students.',
  keywords:
    'UKMT coaching, UKMT coaching Pune, UK Mathematics Trust, Junior Mathematical Challenge, Intermediate Mathematical Challenge, Senior Mathematical Challenge',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/ukmt-coaching-pune' },
  openGraph: {
    title: 'UKMT Coaching — BuzzyBrains Academy',
    description: 'UKMT Mathematical Challenge preparation in small batches.',
    url: 'https://www.buzzybrainsacademy.com/ukmt-coaching-pune',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'UKMT Coaching - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UKMT Coaching — BuzzyBrains Academy',
    description: 'UKMT preparation for the Junior, Intermediate and Senior Mathematical Challenges, in small batches of up to 12 students.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function UkmtCoachingPuneLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="UKMT Coaching"
        description="UKMT preparation for the Junior, Intermediate and Senior Mathematical Challenges, in small batches of up to 12 students."
        path="/ukmt-coaching-pune"
      />
      {children}
    </>
  );
}
