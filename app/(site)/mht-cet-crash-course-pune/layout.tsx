import type { Metadata } from 'next';
import { ProgramJsonLd } from '../../components/JsonLd';
import { buildLanguageAlternates } from '@/lib/seo/hreflang';

export const metadata: Metadata = {
  title: 'MHT CET Crash Course 2026-27 (Both Attempts, Till May) | BuzzyBrains Academy',
  description:
    'A focused crash course for the April 2027 MHT CET first attempt, led by Dilip Sir (IIT Kanpur) with Biology by Dr. Todkar. New batches start in January and in March, after the board exams, with support through the May second attempt and results. High-weightage PCM/PCB revision, CET-pattern mocks — 12 students per batch.',
  keywords:
    'MHT CET crash course Pune, MHT CET 2027 preparation, MHT CET two attempts batch, MHT CET April attempt coaching, MHT CET last minute preparation Pune, MHT CET PCM PCB crash course, MHT CET best of two attempts, MHT CET coaching near Amanora Pune',
  alternates: {
    canonical: 'https://www.buzzybrainsacademy.com/mht-cet-crash-course-pune',
    languages: buildLanguageAlternates('https://www.buzzybrainsacademy.com/mht-cet-crash-course-pune'),
  },
  openGraph: {
    title: 'MHT CET Crash Course — Both Attempts, Till May',
    description:
      'A focused crash course for the April 2027 MHT CET first attempt, with new batches in January and in March after the board exams, carried through the May second attempt and results: high-weightage chapter triage, timed CET-pattern mocks and attempt strategy, mentored by IIT alumni faculty.',
    url: 'https://www.buzzybrainsacademy.com/mht-cet-crash-course-pune',
    siteName: 'BuzzyBrains Academy',
    images: [
      {
        url: 'https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg',
        width: 1200,
        height: 630,
        alt: 'MHT CET Crash Course - BuzzyBrains Academy',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MHT CET Crash Course — Both Attempts, Till May',
    description: 'A focused crash course for the April 2027 MHT CET first attempt. New batches in January and in March, after the board exams. Support through May and results, mentored by IIT alumni faculty. 12 students per batch.',
    images: ['https://www.buzzybrainsacademy.com/images/buzzybrains_social.jpg'],
  },
};

export default function MhtCetCrashCourseLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgramJsonLd
        type="Course"
        name="MHT CET Crash Course (Both Attempts, Till May)"
        description="A final-sprint program for MHT CET 2027: a weightage-first sprint into the April 2027 first attempt, with new batches starting in January and in March after the board exams, with support carried through the May 2027 second attempt and results — high-weightage chapter triage across PCM/PCB, timed CET-pattern mock tests, and attempt strategy, mentored by IIT alumni faculty in small batches of 12."
        path="/mht-cet-crash-course-pune"
      />
      {children}
    </>
  );
}
