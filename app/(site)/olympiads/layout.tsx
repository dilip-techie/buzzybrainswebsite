import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';

export const metadata: Metadata = {
  title: 'Elite Olympiad Program — All Subjects, Min. 80% to Apply | BuzzyBrains Academy',
  description:
    'From Math to Coding — structured olympiad training for IMO, AMC, IOQM, NSEP, NSEC, NSEB, NSO, IOI and more, led by IIT/IIM alumni.',
  keywords:
    'olympiad coaching, IMO, AMC 8 10 12, IOQM, RMO, INMO, NSEP, IPhO, NSEC, IChO, NSEB, IBO, NSO, IJSO, IOI, ZIO, INOI, Kangaroo Math, SOF, science olympiad, coding olympiad',
  alternates: { canonical: 'https://www.buzzybrainsacademy.com/olympiads' },
  openGraph: {
    title: 'Elite Olympiad Program — Every Subject, Every Prominent Competition',
    description:
      'IITian Mentorship. Elite, merit-based: minimum 80% marks to apply. From Math to Coding — structured olympiad training for IMO, AMC, IOQM, NSEP, NSEC, NSEB, NSO, IOI and more, led by IIT/IIM alumni.',
    url: 'https://www.buzzybrainsacademy.com/olympiads',
    siteName: 'BuzzyBrains Academy',
    type: 'website',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'Olympiad Program - BuzzyBrains Academy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elite Olympiad Program — Every Subject, Every Prominent Competition',
    description: 'IITian Mentorship. Elite, merit-based: minimum 80% marks to apply. From Math to Coding — structured olympiad training for IMO, AMC, IOQM, NSEP, NSEC, NSEB, NSO, IOI and more, led by IIT/IIM alumni.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function OlympiadsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="Olympiad Coaching"
        description="Elite olympiad training across Mathematics, Physics, Chemistry, Biology and Coding. IMO, AMC, IOQM, NSEP, NSEC, NSEB, NSO, IOI and more — mentored by IIT/IIM alumni faculty."
        path="/olympiads"
      />
      {children}
    </>
  );
}
