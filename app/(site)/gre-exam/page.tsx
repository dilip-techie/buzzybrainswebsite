'use client';

import Link from 'next/link';
import { BookOpen, Brain, Calculator, Clock, ListChecks, Pencil, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '3', label: 'Sections Tested', icon: ListChecks, gradient: 'var(--grad-blue)' },
  { value: '130–170', label: 'Score Range per Section', icon: Trophy, gradient: 'var(--grad-purple)' },
  { value: 'Adaptive', label: 'By Section', icon: Brain, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Quantitative Reasoning',
    subtitle: 'Arithmetic to data analysis',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Arithmetic and number properties', 'Algebra and word problems', 'Geometry and coordinate geometry', 'Data interpretation and statistics'],
  },
  {
    title: 'Verbal Reasoning',
    subtitle: 'Vocabulary and comprehension',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Reading comprehension', 'Text completion', 'Sentence equivalence', 'Building a working GRE vocabulary'],
  },
  {
    title: 'Analytical Writing',
    subtitle: 'One essay task',
    icon: Pencil,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Structuring an argument essay', 'Evidence and examples', 'Clear, concise writing', 'Timed essay practice with feedback'],
  },
  {
    title: 'Strategy and Planning',
    subtitle: 'Test-day skills',
    icon: Clock,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Pacing across sections', 'Handling adaptive sections', 'Mock tests and error analysis', 'Matching scores to target universities'],
  },
];

const FAQS = [
  {
    question: 'What is the GRE?',
    answer: 'The GRE General Test is a standardised exam from ETS that many universities accept for admission to master’s and some doctoral programmes, mainly in the US, and also in Canada, Europe and elsewhere.',
  },
  {
    question: 'What does the GRE test?',
    answer: 'The General Test measures Verbal Reasoning, Quantitative Reasoning and Analytical Writing. Each of the two reasoning measures is scored from 130 to 170, and writing is scored from 0 to 6.',
  },
  {
    question: 'Do all universities require the GRE?',
    answer: 'No. Some programmes require it, some make it optional and some do not accept it at all. Check the admissions page of each programme you are applying to before you start preparing.',
  },
  {
    question: 'When should I start GRE preparation?',
    answer: 'Most students prepare for a few months alongside college or work. Start early enough to sit one full mock test, review mistakes and still have time to retake the exam if you need to.',
  },
  {
    question: 'How do I find out about current GRE batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function GreExamPage() {
  return (
    <ExamPrepPage
      exam="GRE"
      eyebrow="🎓 GRE Prep · Graduate Study Abroad · College Students and Graduates"
      lede="Preparation for the GRE General Test, used for admission to graduate programmes abroad: Quantitative Reasoning, Verbal Reasoning and Analytical Writing, with timed practice."
      chips={['Quantitative', 'Verbal', 'Analytical Writing', 'Timed Practice']}
      stats={STATS}
      coverageNote={
        <>
          Section lengths and the scoring format can change. Check <a href="https://www.ets.org/gre" target="_blank" rel="noopener noreferrer">ets.org/gre</a> for the current test format and fees.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Studying abroad? See our <Link prefetch={false} href="/ivy-league-counselling">Ivy League Counselling</Link> and <Link prefetch={false} href="/ielts-exam">IELTS coaching</Link>.
        </>
      }
    />
  );
}
