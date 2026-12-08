'use client';

import Link from 'next/link';
import { Atom, BookOpen, Calculator, Clock, FlaskConical, ListChecks, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '130', label: 'Questions', icon: ListChecks, gradient: 'var(--grad-blue)' },
  { value: '3 hrs', label: 'Test Duration', icon: Clock, gradient: 'var(--grad-purple)' },
  { value: '390', label: 'Maximum Marks', icon: Trophy, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Physics',
    subtitle: '30 questions',
    icon: Atom,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Mechanics', 'Electricity and magnetism', 'Thermodynamics, waves and optics', 'Modern physics'],
  },
  {
    title: 'Chemistry',
    subtitle: '30 questions',
    icon: FlaskConical,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Physical chemistry numericals', 'Organic reactions and mechanisms', 'Inorganic chemistry recall', 'NCERT-based revision'],
  },
  {
    title: 'Mathematics',
    subtitle: '40 questions',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Calculus', 'Coordinate geometry', 'Algebra and probability', 'Vectors and 3D geometry'],
  },
  {
    title: 'English & Logical Reasoning',
    subtitle: '10 + 20 questions',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['Grammar and vocabulary', 'Reading comprehension', 'Verbal reasoning', 'Non-verbal reasoning'],
  },
];

const FAQS = [
  {
    question: 'What is BITSAT?',
    answer: 'BITSAT is the BITS Admission Test, the computer-based entrance exam for admission to the integrated first-degree programmes at the BITS Pilani campuses in Pilani, Goa and Hyderabad.',
  },
  {
    question: 'What is the BITSAT exam pattern?',
    answer: 'In recent cycles the test has had 130 questions in 3 hours: Physics 30, Chemistry 30, English Proficiency 10, Logical Reasoning 20 and Mathematics 40 (Biology for B.Pharm applicants). Each correct answer scores 3 marks and each wrong answer loses 1. Candidates who answer all 130 questions with time left can opt for 12 extra questions. Check bitsadmission.com for the current bulletin.',
  },
  {
    question: 'Can I prepare for BITSAT along with JEE Main?',
    answer: 'Yes. The two exams share most of the Physics, Chemistry and Mathematics syllabus. BITSAT also needs faster solving, plus practice in English Proficiency and Logical Reasoning.',
  },
  {
    question: 'Who is eligible for BITSAT?',
    answer: 'BITSAT is for students who are in Class 12 or have recently passed it, with minimum marks in the required subjects. The exact marks and year-of-passing rules change between cycles, so confirm them in the current bulletin on bitsadmission.com.',
  },
  {
    question: 'How do I find out about current BITSAT batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function BitsatExamPage() {
  return (
    <ExamPrepPage
      exam="BITSAT"
      eyebrow="🎯 BITSAT Prep · BITS Pilani Admission Test · Grades 11–12"
      lede="Preparation for BITSAT, the engineering entrance test for BITS Pilani, Goa and Hyderabad: Physics, Chemistry, Mathematics, English Proficiency and Logical Reasoning."
      chips={['Physics', 'Chemistry', 'Mathematics', 'English & Reasoning']}
      stats={STATS}
      coverageNote={
        <>
          Question counts below reflect the engineering paper in recent cycles. Check{' '}
          <a href="https://www.bitsadmission.com/" target="_blank" rel="noopener noreferrer">bitsadmission.com</a> for the latest pattern and dates.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Read our guides: <Link prefetch={false} href="/blog/bitsat-vs-jee-main-dual-preparation-strategy">BITSAT vs JEE Main preparation</Link>,{' '}
          <Link prefetch={false} href="/blog/bitsat-class-11-vs-class-12-chapter-planner-pcm">Class 11 and 12 chapter planner</Link> and{' '}
          <Link prefetch={false} href="/blog/bitsat-2027-last-month-speed-strategy">last-month speed strategy</Link>.
        </>
      }
    />
  );
}
