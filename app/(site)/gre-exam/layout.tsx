import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'GRE Coaching in Pune | BuzzyBrains Academy',
  description:
    'GRE preparation for MS and graduate study abroad: Quantitative Reasoning, Verbal Reasoning and Analytical Writing, in small batches of up to 12 students.',
  keywords:
    'GRE coaching, GRE coaching Pune, GRE classes, GRE preparation, GRE quant, GRE verbal, MS abroad, graduate admissions test',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/gre-exam' },
  openGraph: {
    title: 'GRE Coaching — BuzzyBrains Academy',
    description: 'GRE preparation in Quantitative, Verbal and Analytical Writing, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/gre-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'GRE Coaching — BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GRE Coaching — BuzzyBrains Academy',
    description: 'GRE preparation in Quantitative, Verbal and Analytical Writing, in small batches.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function GreExamPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="GRE Coaching"
        description="GRE preparation covering Quantitative Reasoning, Verbal Reasoning and Analytical Writing for graduate study abroad, in small batches."
        path="/gre-exam"
      />
      {children}
    </>
  );
}
