'use client';

import Link from 'next/link';
import { BarChart3, BookOpen, Brain, Calculator, Clock, ListChecks, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '3', label: 'Sections Tested', icon: ListChecks, gradient: 'var(--grad-blue)' },
  { value: '205–805', label: 'Total Score Range', icon: Trophy, gradient: 'var(--grad-purple)' },
  { value: 'Adaptive', label: 'Question Selection', icon: Brain, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Quantitative Reasoning',
    subtitle: 'Problem solving',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Arithmetic and percentages', 'Algebra and word problems', 'Number properties', 'Rates, ratios and work problems'],
  },
  {
    title: 'Verbal Reasoning',
    subtitle: 'Reading and logic',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Reading comprehension', 'Critical reasoning', 'Spotting assumptions and flaws', 'Reading quickly under time pressure'],
  },
  {
    title: 'Data Insights',
    subtitle: 'Reading data to decide',
    icon: BarChart3,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Table and graph analysis', 'Multi-source reasoning', 'Two-part analysis', 'Data sufficiency'],
  },
  {
    title: 'Strategy and Planning',
    subtitle: 'Test-day skills',
    icon: Clock,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Pacing and question selection', 'Mock tests and error analysis', 'Targeting a score for your programmes', 'Planning around applications'],
  },
];

const FAQS = [
  {
    question: 'What is the GMAT?',
    answer: 'The GMAT is a standardised test from GMAC that business schools use as part of admission to MBA and other graduate business programmes.',
  },
  {
    question: 'What does the GMAT test?',
    answer: 'The current GMAT tests Quantitative Reasoning, Verbal Reasoning and Data Insights. The total score ranges from 205 to 805 on the Focus Edition scale.',
  },
  {
    question: 'GMAT or GRE for an MBA?',
    answer: 'Many business schools accept either. Check the policy of each school you are interested in. The GMAT is built around business-style data and reasoning, while the GRE is also accepted for a wide range of non-business graduate programmes.',
  },
  {
    question: 'Do I need work experience before I take the GMAT?',
    answer: 'You can take the test at any time, but most MBA programmes look for some work experience. Plan your test date around your application deadlines.',
  },
  {
    question: 'How do I find out about current GMAT batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function GmatExamPage() {
  return (
    <ExamPrepPage
      exam="GMAT"
      eyebrow="💼 GMAT Prep · MBA and Business Masters Abroad · Graduates and Working Professionals"
      lede="Preparation for the GMAT, the admission test for MBA and business masters programmes: Quantitative Reasoning, Verbal Reasoning and Data Insights, with timed practice."
      chips={['Quantitative', 'Verbal', 'Data Insights', 'Timed Practice']}
      stats={STATS}
      coverageNote={
        <>
          The GMAT format has changed in recent years. Check <a href="https://www.mba.com/" target="_blank" rel="noopener noreferrer">mba.com</a> for the current test structure, scoring and fees.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Studying abroad? See our <Link prefetch={false} href="/gre-exam">GRE coaching</Link> and <Link prefetch={false} href="/ielts-exam">IELTS coaching</Link>.
        </>
      }
    />
  );
}
