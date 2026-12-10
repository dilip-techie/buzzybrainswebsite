import type { Metadata } from 'next';
import { geistMono } from '@/app/fonts';
import { ProgramJsonLd, FaqJsonLd } from '../../components/JsonLd';
import { amc8Faqs } from './_data';

export const metadata: Metadata = {
  title: 'AMC 8 Coaching in Pune & Online | BuzzyBrains Academy',
  description:
    'AMC 8 coaching for Grades 5-8 in Pune and online: IIT-alumni mentors, batches capped at 12, timed AMC-style papers and Honor Roll results from students in India, Singapore, the UK, the USA and Dubai.',
  keywords:
    'AMC 8 coaching, AMC 8 coaching Pune, AMC 8 online coaching, AMC 8 preparation, AMC 8 Honor Roll, AMC 8 classes India, AMC 8 Singapore, AMC 8 UK, AMC 8 USA, AMC 8 Australia',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/amc-8-coaching-pune' },
  openGraph: {
    title: 'AMC 8 Coaching — BuzzyBrains Academy',
    description: 'AMC 8 coaching with IIT-alumni mentors, small batches and Honor Roll results across five countries.',
    url: 'https://www.buzzybrainsacademy.com/amc-8-coaching-pune',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'AMC 8 Coaching - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AMC 8 Coaching — BuzzyBrains Academy',
    description: 'AMC 8 coaching with IIT-alumni mentors, in batches of up to 12.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function Amc8CoachingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={geistMono.variable}>
      <ProgramJsonLd
        type="Course"
        name="AMC 8 Coaching"
        description="AMC 8 (American Mathematics Competition 8) coaching for Grades 5-8, in Pune and online, with small batches and timed AMC-style practice."
        path="/amc-8-coaching-pune"
      />
      <FaqJsonLd items={amc8Faqs.map((f) => ({ question: f.q, answer: f.a }))} />
      {children}
    </div>
  );
}
