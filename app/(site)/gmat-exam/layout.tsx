import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'GMAT Coaching in Pune | BuzzyBrains Academy',
  description:
    'GMAT preparation for MBA and business masters abroad: Quantitative Reasoning, Verbal Reasoning and Data Insights, in small batches of up to 12 students.',
  keywords:
    'GMAT coaching, GMAT coaching Pune, GMAT classes, GMAT preparation, GMAT Focus Edition, MBA abroad, GMAT quant, GMAT verbal, data insights',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/gmat-exam' },
  openGraph: {
    title: 'GMAT Coaching — BuzzyBrains Academy',
    description: 'GMAT preparation in Quantitative, Verbal and Data Insights, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/gmat-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'GMAT Coaching — BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GMAT Coaching — BuzzyBrains Academy',
    description: 'GMAT preparation in Quantitative, Verbal and Data Insights, in small batches.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function GmatExamPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="GMAT Coaching"
        description="GMAT preparation covering Quantitative Reasoning, Verbal Reasoning and Data Insights for MBA and business masters admissions, in small batches."
        path="/gmat-exam"
      />
      {children}
    </>
  );
}
