'use client';

import Link from 'next/link';
import { BarChart3, BookOpen, Brain, Calculator, Clock, ListChecks, Trophy, Users } from 'lucide-react';
import ExamPrepPage from '@/components/ExamPrepPage';

const STATS = [
  { value: '6', label: 'Core Topic Areas', icon: ListChecks, gradient: 'var(--grad-blue)' },
  { value: 'Sem 1–4', label: 'Typical Coverage', icon: Clock, gradient: 'var(--grad-purple)' },
  { value: 'Exam-Focused', label: 'Problem Practice', icon: Trophy, gradient: 'var(--grad-amber)' },
  { value: '12', label: 'Max Students / Batch', icon: Users, gradient: 'var(--grad-green)' },
];

const SECTIONS = [
  {
    title: 'Calculus',
    subtitle: 'Single and multivariable',
    icon: Calculator,
    gradient: 'linear-gradient(90deg,#065F46,#10B981)',
    pcbg: 'rgba(16,185,129,.12)',
    topics: ['Limits, continuity and differentiation', 'Partial derivatives and maxima/minima', 'Multiple integrals', 'Vector calculus'],
  },
  {
    title: 'Linear Algebra',
    subtitle: 'Matrices and vector spaces',
    icon: BookOpen,
    gradient: 'linear-gradient(90deg,#1E3A8A,#2563EB)',
    pcbg: 'var(--blue-050)',
    topics: ['Matrices, rank and systems of equations', 'Eigenvalues and eigenvectors', 'Diagonalisation', 'Vector spaces'],
  },
  {
    title: 'Differential Equations and Transforms',
    subtitle: 'Modelling and solving',
    icon: Brain,
    gradient: 'linear-gradient(90deg,#92400E,#F59E0B)',
    pcbg: 'rgba(245,158,11,.12)',
    topics: ['First- and higher-order ODEs', 'Laplace transforms', 'Fourier series and transforms', 'Applications in engineering problems'],
  },
  {
    title: 'Probability, Statistics and Numerical Methods',
    subtitle: 'Data and approximation',
    icon: BarChart3,
    gradient: 'linear-gradient(90deg,#6D28D9,#A855F7)',
    pcbg: 'rgba(124,58,237,.12)',
    topics: ['Random variables and distributions', 'Hypothesis testing basics', 'Interpolation and numerical integration', 'Root finding and ODE solvers'],
  },
];

const FAQS = [
  {
    question: 'What does engineering mathematics cover?',
    answer: 'Engineering mathematics usually spans calculus, linear algebra, differential equations, Laplace and Fourier transforms, complex variables, probability and statistics, and numerical methods. The exact mix depends on your university, branch and semester.',
  },
  {
    question: 'Can you follow my university syllabus?',
    answer: 'Yes. Tell us your university, branch and semester and we will teach to that syllabus and its exam style. Syllabi change, so please share your current one.',
  },
  {
    question: 'Will this help with GATE and other exams?',
    answer: 'Yes. Engineering mathematics carries marks in most GATE papers, so a strong base helps. See our GATE page for exam preparation.',
  },
  {
    question: 'Is this only for students who are struggling?',
    answer: 'No. Some students come for help with backlogs or weak topics, others want to build a strong base early or push up their marks.',
  },
  {
    question: 'How do I find out about current batches, timings and fees?',
    answer: 'Contact us by phone or WhatsApp, or use the enquiry form. We will share current batch details and help you decide on the right plan.',
  },
];

export default function EngineeringMathsPage() {
  return (
    <ExamPrepPage
      exam="Engineering Maths"
      eyebrow="📐 Engineering Maths · B.Tech and BE Students · Semester Exams and Beyond"
      lede="Tuition in engineering mathematics for B.Tech and BE students: calculus, linear algebra, differential equations, transforms, probability and numerical methods, taught for understanding and exam marks."
      chips={['Calculus', 'Linear Algebra', 'Differential Equations', 'Probability & Numerical']}
      stats={STATS}
      coverageNote={
        <>
          Syllabi differ between universities and branches. Share your university and semester when you enquire and we will match the course to it.
        </>
      }
      sections={SECTIONS}
      faqs={FAQS}
      related={
        <>
          Preparing for a national exam? See our <Link prefetch={false} href="/gate-exam">GATE coaching</Link>.
        </>
      }
    />
  );
}
