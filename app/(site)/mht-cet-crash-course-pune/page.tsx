'use client';

import Link from 'next/link';
import { Brain, Clock, Rocket, Target, TrendingUp, Users } from 'lucide-react';
import CrashCourseTemplate, { type CrashCourseConfig } from '@/components/crash-course/CrashCourseTemplate';

const FAQS = [
  {
    question: 'Who is this crash course actually for?',
    answer:
      "Class 12 PCM/PCB students who have covered most of their syllabus and need concentrated, CET-pattern practice before the April attempt — not students with major foundational gaps. If a topic hasn't been taught in school yet, we'll say so upfront and suggest our full-year 12th Board program instead. A crash course tops up a mostly-complete foundation; it doesn't build one from scratch.",
  },
  {
    question: 'When are the MHT CET 2027 exams, and when does the batch run?',
    answer:
      "Both MHT CET 2027 attempts are now after the Class 12 board exams; the earlier plan for a December 2026 - January 2027 attempt was dropped. The first attempt is in April 2027 and the optional second attempt is in May 2027; check cetcell.mahacet.org for the exact dates. New crash course batches start in January and in March, after the board exams.",
  },
  {
    question: 'Is this online, offline, or both?',
    answer: 'Sessions run from our Amanora, Pune centre, with a live online option for students who prefer not to commute — both formats get the same content, faculty and test schedule.',
  },
  {
    question: 'How is this different from just doing mock tests on my own?',
    answer:
      "Self-run mocks tell you a score; they don't tell you which of the 20% of chapters is costing you 80% of your lost marks, or how to actually use a second CET attempt if you get one. Dilip Sir reviews every mock with the batch, chapter by chapter, and adjusts the next week's focus accordingly.",
  },
  {
    question: 'What if my syllabus isn\'t fully finished by the batch start date?',
    answer:
      "Tell us during the enrollment call — we'll either recommend waiting for the next batch or pair the crash course with a few extra one-on-one sessions on the specific chapters you're behind on, so the group sessions aren't wasted on material you're not ready for yet.",
  },
  {
    question: 'Does this cover the MHT CET second attempt in May as well?',
    answer:
      "Yes — enrollment isn't limited to the first-attempt sprint alone. Dilip Sir and the batch stay with you through the second attempt in May 2027 and through results, with refresher sessions and updated mocks ahead of the second attempt, so you don't need to sign up for a separate program to be supported on both attempts.",
  },
];

const WHY_ITEMS = [
  {
    icon: Brain,
    title: 'Led by Dilip Sir, Biology by Dr. Todkar',
    description: 'Designed and personally taught by Dilip Sir (B.Tech, IIT Kanpur, JEE AIR 401, 25+ years mentoring Pune students) across Physics, Chemistry and Maths. Biology is led by Dr. Todkar, a practicing General Physician.',
  },
  {
    icon: Clock,
    title: 'Built for the April 2027 Attempt',
    description: "Both 2027 attempts come after the board exams. New batches start in January, and again in March once boards are over, building up to the April first attempt.",
  },
  {
    icon: Users,
    title: 'Capped at 12 Students',
    description: 'Every mock is reviewed chapter-by-chapter with the whole batch, so weak areas get named and fixed, not just scored.',
  },
  {
    icon: Target,
    title: 'Weightage-First Triage',
    description: "Limited weeks mean we start from CET's actual high-weightage chapters, not a page-by-page reread of the textbook.",
  },
  {
    icon: TrendingUp,
    title: 'Support Through Both Attempts, Till May',
    description: "Enrollment doesn't end with the April attempt — you stay with Dilip Sir through the May 2027 second attempt and through results, with best-of-two attempt strategy built in throughout.",
  },
  {
    icon: Rocket,
    title: 'CET-Pattern Mocks Every Week',
    description: 'Full-length, negative-marking-free MCQ mocks in the actual MHT CET pattern, under real time pressure, from week one.',
  },
];

const CURRICULUM_ITEMS = [
  {
    subject: 'Physics & Chemistry',
    focus: 'High-weightage numericals, quick qualitative recall, and the CET-specific MCQ traps that cost marks under time pressure.',
  },
  {
    subject: 'Mathematics / Biology',
    focus: 'PCM batches drill calculus, algebra and coordinate geometry speed; PCB batches drill high-yield Botany/Zoology recall and NCERT-line accuracy, with Biology led by Dr. Todkar.',
  },
  {
    subject: 'Every Week',
    focus: 'One full CET-pattern mock, one detailed error-pattern review session with Dilip Sir, and a short list of exactly what to fix before the next mock.',
  },
];

const PLAN_PHASES = [
  {
    phase: 'Stage 1: Diagnostic & Triage',
    focus: 'A full-syllabus diagnostic mock identifies exactly which chapters are weak, then the schedule is built around CET\'s actual weightage — not an even split across every topic.',
  },
  {
    phase: 'Stage 2: High-Weightage Drilling',
    focus: 'Daily/alternate-day sessions target the chapters carrying the most marks, with speed-focused problem sets and quickfire revision for high-recall topics.',
  },
  {
    phase: 'Stage 3: Full Mocks & Attempt Strategy',
    focus: 'Weekly full-length CET-pattern mocks under real time limits, plus a session on how to use your April attempt to decide what changes before May.',
  },
  {
    phase: 'After April: Carried Through to the May Attempt',
    focus: "After the April attempt, the batch regroups for a shorter refresher cycle ahead of May — revisiting exactly what April exposed — and stays available through results.",
  },
];

const SUITABLE = [
  'Class 12 PCM/PCB students who have covered most of their board syllabus already',
  'Students who want CET-specific pattern practice, not a general revision class',
  'Anyone recalibrating their prep after the December attempt was dropped',
  'Students planning to treat April as the main attempt, with May as a second chance',
  'Families who want small-batch, faculty-reviewed mocks instead of self-scored practice',
];

const NOT_SUITABLE = [
  "Students who haven't yet completed the bulk of their PCM/PCB syllabus in school",
  'Anyone looking for a first introduction to Physics, Chemistry, Maths or Biology concepts',
  'Students wanting a year-long, board-plus-JEE program (see our full 12th Board PCM program instead)',
];

const CONFIG: CrashCourseConfig = {
  chips: [
    { label: '⏱ MHT CET Crash Course', tone: 'blue' },
    { label: '💻 Online Available', tone: 'green' },
  ],
  h1: <>A Focused Final Sprint Before <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">the April MHT CET Attempt</span></>,
  subtitle: 'April & May 2027 Attempts · Grade 12 PCM & PCB',
  ledBy: <>Led personally by <span className="whitespace-nowrap font-bold text-blue-600">Dilip Sir (B.Tech, IIT Kanpur)</span> · Biology by <span className="whitespace-nowrap font-bold text-blue-600">Dr. Todkar</span></>,
  intro: <>High-weightage chapter triage, weekly CET-pattern mocks and support through <span className="font-semibold text-gray-900">both attempts, all the way to your results</span> — with both 2027 attempts coming after the board exams.</>,
  ctaLabel: 'Check Batch Dates & Seats',
  heroNote: <>Not sure a crash course is right for you yet? Read{' '}<Link prefetch={false} href="/blog/who-should-and-shouldnt-join-a-cet-crash-course" className="text-blue-600! underline!">who this program is (and isn&apos;t) built for</Link>.</>,
  stats: [
    { value: 'Till May', label: 'Both attempts covered', sub: 'New batches in January and March, then support through May & results' },
    { value: 'Max 12 Students', label: 'Per Batch', sub: 'Every mock reviewed with Dilip Sir personally', featured: true },
    { value: 'PCM & PCB', label: 'Both groups covered', sub: 'Weekly full-length CET-pattern mocks', tone: 'purple' },
  ],
  shortStats: [
    { value: 'Till May', label: 'both attempts' },
    { value: '12 max', label: 'students per batch' },
    { value: 'PCM + PCB', label: 'both groups' },
  ],
  why: {
    heading: 'Why This Crash Course, and Why Now',
    subheading: 'Both MHT CET 2027 attempts follow the board exams, so the run-up to April is short. The prep calendar has to be planned around it.',
    items: WHY_ITEMS,
  },
  curriculum: {
    heading: 'What Gets Covered',
    subheading: 'A weightage-first sprint, not a page-by-page reread',
    items: CURRICULUM_ITEMS,
  },
  plan: {
    heading: 'The Sprint, Then Support Through May',
    subheading: 'New batches start in January and in March, after the board exams, and carry through to the May attempt and results — not a one-shot batch',
    phases: PLAN_PHASES,
  },
  suitable: SUITABLE,
  notSuitable: NOT_SUITABLE,
  notSuitableFooter: <>Looking for a full board-plus-JEE year, not just a sprint? See our{' '}<Link prefetch={false} href="/12th-board-pcm" className="underline! text-white! font-semibold">12th Board PCM program</Link>.</>,
  faqs: FAQS,
  seats: {
    heading: '⏳ Limited Seats — One Enrollment, Both Attempts',
    body: <>Every batch is capped at <span className="font-bold text-blue-600">12 students</span> so every mock gets reviewed personally — enrollment closes once the batch is full or the sprint starts, whichever comes first, and carries you through the May attempt and results without re-enrolling.</>,
    button: 'Reserve Your Seat',
  },
  finalCta: {
    heading: 'First Attempt in April 2027. Weeks Matter Now.',
    body: 'Talk to Dilip Sir directly about whether the crash course fits where your syllabus stands today.',
    button: 'Talk to Us Today',
  },
  modal: { title: 'Join the MHT CET Crash Course 🎯', subtitle: 'Check current batch dates and remaining seats' },
};

export default function MhtCetCrashCoursePage() {
  return <CrashCourseTemplate config={CONFIG} />;
}
