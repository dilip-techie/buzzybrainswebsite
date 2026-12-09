'use client';

import Link from 'next/link';
import { BookOpen, Brain, Calculator, Clock, Cpu, ListChecks, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '65', label: 'Questions', icon: ListChecks, gradient: 'var(--grad-blue)' },
  { value: '3 hrs', label: 'Test Duration', icon: Clock, gradient: 'var(--grad-purple)' },
  { value: '100', label: 'Maximum Marks', icon: Trophy, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Engineering Mathematics',
    subtitle: 'Common across most papers',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Linear algebra', 'Calculus', 'Differential equations', 'Probability and statistics'],
  },
  {
    title: 'General Aptitude',
    subtitle: 'Verbal and numerical',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Verbal ability', 'Numerical ability', 'Data interpretation', 'Reasoning and logical puzzles'],
  },
  {
    title: 'Core Subject Practice',
    subtitle: 'Your branch',
    icon: Cpu,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Previous-year question analysis', 'Topic-wise problem sets', 'Numerical-answer-type practice', 'Concept revision for your paper'],
  },
  {
    title: 'Strategy and Planning',
    subtitle: 'Test-day skills',
    icon: Brain,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Pacing across 65 questions', 'Negative marking and risk', 'Full-length mock tests', 'Revision planning around your college schedule'],
  },
];

const FAQS = [
  {
    question: 'What is GATE?',
    answer: 'The Graduate Aptitude Test in Engineering is a national computer-based exam. Scores are used for M.Tech and PhD admissions at many institutes, and by some public sector companies for recruitment.',
  },
  {
    question: 'What is the GATE exam pattern?',
    answer: 'In recent years the exam has had 65 questions for 100 marks in 3 hours, with General Aptitude carrying 15 marks. Questions are multiple-choice, multiple-select and numerical-answer types, and some carry negative marking. Always check the current information brochure for your paper.',
  },
  {
    question: 'How important is engineering mathematics in GATE?',
    answer: 'Engineering mathematics carries marks in most GATE papers and is one of the more scoring areas because the topics are well defined. Strong fundamentals also help your core subjects.',
  },
  {
    question: 'When should I start preparing for GATE?',
    answer: 'Many students start in their third year of engineering and prepare alongside college. Final-year students and working graduates can also prepare. Give yourself enough time for one full syllabus pass and several mock tests.',
  },
  {
    question: 'How do I find out about current GATE batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function GateExamPage() {
  return (
    <ExamPrepPage
      exam="GATE"
      eyebrow="⚙️ GATE Prep · M.Tech, PSUs and Research · Engineering Students and Graduates"
      lede="Preparation for GATE, the national entrance test for M.Tech admissions, PSU recruitment and research: engineering mathematics, general aptitude and timed problem solving."
      chips={['Engineering Maths', 'General Aptitude', 'Problem Solving', 'Mock Tests']}
      stats={STATS}
      coverageNote={
        <>
          GATE is held in different papers by branch, and the pattern and conducting institute change each year. Check the official GATE website for your paper’s syllabus and dates.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Building your maths base first? See our <Link prefetch={false} href="/engineering-maths-coaching">engineering maths coaching</Link>.
        </>
      }
    />
  );
}
