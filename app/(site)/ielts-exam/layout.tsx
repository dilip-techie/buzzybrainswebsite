import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'IELTS Coaching in Pune | BuzzyBrains Academy',
  description:
    'IELTS preparation for study, work and migration abroad: Listening, Reading, Writing and Speaking for Academic and General Training, in small batches of up to 12 students.',
  keywords:
    'IELTS coaching, IELTS coaching Pune, IELTS classes, IELTS preparation, IELTS Academic, IELTS General Training, study abroad English test',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/ielts-exam' },
  openGraph: {
    title: 'IELTS Coaching — BuzzyBrains Academy',
    description: 'IELTS preparation in Listening, Reading, Writing and Speaking, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/ielts-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'IELTS Coaching - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IELTS Coaching — BuzzyBrains Academy',
    description: 'IELTS preparation in small batches of up to 12 students.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function IeltsExamLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="IELTS Coaching"
        description="IELTS preparation covering Listening, Reading, Writing and Speaking for Academic and General Training, in small batches."
        path="/ielts-exam"
      />
      {children}
    </>
  );
}
