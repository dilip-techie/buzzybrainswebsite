import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'BITSAT Coaching in Pune | BuzzyBrains Academy',
  description:
    'BITSAT preparation for admission to BITS Pilani, Goa and Hyderabad: Physics, Chemistry, Mathematics, English Proficiency and Logical Reasoning, in small batches of up to 12 students.',
  keywords:
    'BITSAT coaching, BITSAT coaching Pune, BITSAT preparation, BITS Pilani entrance exam, BITSAT classes, engineering entrance coaching',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/bitsat-exam' },
  openGraph: {
    title: 'BITSAT Coaching — BuzzyBrains Academy',
    description: 'BITSAT preparation in Physics, Chemistry, Mathematics, English Proficiency and Logical Reasoning, in small batches.',
    url: 'https://www.buzzybrainsacademy.com/bitsat-exam',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'BITSAT Coaching - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BITSAT Coaching — BuzzyBrains Academy',
    description: 'BITSAT preparation in small batches of up to 12 students.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function BitsatExamLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="BITSAT Coaching"
        description="BITSAT preparation covering Physics, Chemistry, Mathematics, English Proficiency and Logical Reasoning, in small batches."
        path="/bitsat-exam"
      />
      {children}
    </>
  );
}
