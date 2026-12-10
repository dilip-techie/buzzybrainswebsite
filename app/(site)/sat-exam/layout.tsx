import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'SAT Exam Prep — Free Diagnostic Test | BuzzyBrains Academy',
  description:
    'Maximize your SAT score using technology. Take a free SAT diagnostic test, then prepare with structured Digital SAT preparation covering Reading & Writing and Math, with adaptive-format strategy and timed full-length mocks.',
  keywords:
    'SAT exam prep, digital SAT, SAT coaching Pune, SAT Reading Writing, SAT Math, SAT score 1400, SAT score 1500, SAT full length mock tests, SAT coaching for Indian students',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/sat-exam' },
  openGraph: {
    title: 'SAT Exam Prep — Score 1400+ on the Digital SAT',
    description: 'IITian Mentorship. Structured Digital SAT preparation with section-wise mastery, adaptive-format strategy and full-length mocks.',
    url: 'https://www.buzzybrainsacademy.com/sat-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'SAT Exam Prep - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SAT Exam Prep — Score 1400+ on the Digital SAT',
    description: 'IITian Mentorship. Structured Digital SAT preparation with section-wise mastery, adaptive-format strategy and full-length mocks.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function SatExamLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="SAT Exam Prep"
        description="Structured Digital SAT preparation covering Reading & Writing and Math, with adaptive-format strategy, timed full-length mocks and score tracking — mentored by IIT/IIM alumni faculty."
        path="/sat-exam"
      />
      {children}
    </>
  );
}
