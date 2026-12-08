'use client';

import Link from 'next/link';
import { BookOpen, Clock, Headphones, Layers, Mic, PenLine, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '9', label: 'Highest Band Score', icon: Trophy, gradient: 'var(--grad-blue)' },
  { value: '4', label: 'Skills Tested', icon: Layers, gradient: 'var(--grad-purple)' },
  { value: '2h 45m', label: 'Approx. Test Time', icon: Clock, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Listening',
    subtitle: 'About 30 minutes · 40 questions',
    icon: Headphones,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Conversations and monologues', 'A range of English accents', 'Note, form and map completion', 'Spelling and accuracy under time'],
  },
  {
    title: 'Reading',
    subtitle: '60 minutes · 40 questions',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Skimming and scanning', 'True / False / Not Given', 'Matching headings and information', 'Pacing across passages'],
  },
  {
    title: 'Writing',
    subtitle: '60 minutes · 2 tasks',
    icon: PenLine,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Task 1: report (Academic) or letter (General Training)', 'Task 2: essay', 'Structure and coherence', 'Vocabulary and grammatical range'],
  },
  {
    title: 'Speaking',
    subtitle: '11–14 minutes · 3 parts',
    icon: Mic,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Introduction and interview', 'Individual long turn', 'Two-way discussion', 'Fluency and pronunciation'],
  },
];

const FAQS = [
  {
    question: 'What is IELTS?',
    answer: 'IELTS (International English Language Testing System) is a test of English ability used for study, work and migration. It assesses Listening, Reading, Writing and Speaking.',
  },
  {
    question: 'What is the difference between IELTS Academic and General Training?',
    answer: 'Academic is usually required for university study, and General Training is commonly used for migration and work. Listening and Speaking are the same in both, while Reading and Writing differ. Confirm which one your university or visa category asks for.',
  },
  {
    question: 'How is IELTS scored?',
    answer: 'Each of the four skills gets a band from 0 to 9, and the overall band is their average, reported in whole or half bands. There is no pass mark; each university or authority sets the band it requires.',
  },
  {
    question: 'How do I register for the IELTS test?',
    answer: 'You book the test yourself with an official IELTS test provider. BuzzyBrains Academy offers preparation coaching. See ielts.org for test dates, centres and the official fee.',
  },
  {
    question: 'How do I find out about current IELTS batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function IeltsExamPage() {
  return (
    <ExamPrepPage
      exam="IELTS"
      eyebrow="🎯 IELTS Prep · English Language Test · Study Abroad"
      lede="Preparation for IELTS, the English language test used for study, work and migration abroad: Listening, Reading, Writing and Speaking."
      chips={['Listening', 'Reading', 'Writing', 'Speaking']}
      stats={STATS}
      coverageNote={
        <>
          Reading and Writing differ between the Academic and General Training versions. Check{' '}
          <a href="https://ielts.org/" target="_blank" rel="noopener noreferrer">ielts.org</a> for the latest format and test dates.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Planning to study abroad? See our <Link prefetch={false} href="/sat-exam">SAT preparation</Link> and{' '}
          <Link prefetch={false} href="/ivy-league-counselling">Ivy League counselling</Link>.
        </>
      }
    />
  );
}
