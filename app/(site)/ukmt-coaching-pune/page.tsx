'use client';

import Link from 'next/link';
import { Clock, Layers, ListChecks, Pi, Sigma, Trophy, Users, Calculator } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '3', label: 'Challenge Levels', icon: Layers, gradient: 'var(--grad-blue)' },
  { value: '25', label: 'Questions per Paper', icon: ListChecks, gradient: 'var(--grad-purple)' },
  { value: '60–90', label: 'Minutes per Paper', icon: Clock, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Junior Challenge (JMC)',
    subtitle: 'UK Year 8 and below · about Grade 7',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['60 minutes, 25 multiple-choice questions', 'No penalty for wrong answers', 'Number sense and logical reasoning', 'Geometry and counting puzzles'],
  },
  {
    title: 'Intermediate Challenge (IMC)',
    subtitle: 'UK Year 11 and below · about Grade 10',
    icon: Pi,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['60 minutes, 25 multiple-choice questions', 'Penalties on questions 16 to 25', 'Algebra, geometry and number theory', 'Deciding when a guess is worth it'],
  },
  {
    title: 'Senior Challenge (SMC)',
    subtitle: 'UK Year 13 and below · about Grade 12',
    icon: Sigma,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['90 minutes, 25 questions', 'Marks lost for wrong answers', 'Multi-step problem solving', 'Combinatorics, algebra and geometry'],
  },
  {
    title: 'Follow-on Rounds',
    subtitle: 'For the highest scorers',
    icon: Trophy,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Olympiad rounds after each Challenge', 'The route towards the British Mathematical Olympiad', 'Writing full solutions', 'Kangaroo follow-on papers are for UK schools only'],
  },
];

const FAQS = [
  {
    question: 'What is UKMT?',
    answer: 'The UK Mathematics Trust is a charity that runs school maths competitions. Its main events are the Junior, Intermediate and Senior Mathematical Challenges, with follow-on Olympiad rounds for the highest scorers.',
  },
  {
    question: 'Can students in India take the UKMT Challenges?',
    answer: 'Entry is by a registered school, not by an individual student. Ask your school whether it takes part, and confirm the current rules for overseas schools on the official UKMT website before planning around it.',
  },
  {
    question: 'Which level should my child take?',
    answer: 'Choose by school year: Junior for about Grade 7 and below, Intermediate for Grade 10 and below, and Senior for Grade 12 and below. Eligibility rules are set by UKMT, so check them for the current season.',
  },
  {
    question: 'Is there negative marking?',
    answer: 'The Junior Challenge has none. The Intermediate deducts marks for wrong answers to questions 16 to 25, and the Senior deducts a mark for every wrong answer. Calculators are not allowed at any level.',
  },
  {
    question: 'How do I find out about current UKMT batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function UkmtCoachingPunePage() {
  return (
    <ExamPrepPage
      exam="UKMT"
      eyebrow="🏅 UKMT Prep · UK Mathematics Trust · Up to Grade 12"
      lede="Preparation for the UK Mathematics Trust's Junior, Intermediate and Senior Mathematical Challenges: creative problem solving without a calculator."
      chips={['Junior', 'Intermediate', 'Senior', 'Olympiad Rounds']}
      stats={STATS}
      coverageNote={
        <>
          Formats and eligibility change between seasons. Check{' '}
          <a href="https://ukmt.org.uk/" target="_blank" rel="noopener noreferrer">ukmt.org.uk</a> for current rules and dates.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Read our guides: <Link prefetch={false} href="/blog/ukmt-mathematical-challenges-complete-guide-for-indian-students">UKMT complete guide</Link>,{' '}
          <Link prefetch={false} href="/blog/ukmt-exam-format-marking-scheme-and-timing-explained">format and marking scheme</Link> and{' '}
          <Link prefetch={false} href="/blog/ukmt-vs-amc-vs-math-kangaroo-vs-ioqm-which-maths-contest-to-choose">UKMT vs AMC vs Kangaroo vs IOQM</Link>.
        </>
      }
    />
  );
}
