import type { Track } from '@/lib/olympiad/data';

export const engineeringTracks: Track[] = [
  {
    id: 'eng-maths',
    code: 'Maths',
    name: 'Engineering Mathematics',
    grades: 'Years 1–2',
    blurb: 'Calculus, linear algebra, differential equations, transforms, probability and numerical methods, taught for understanding first and exam marks with it.',
    meta: [['Also called', 'Calculus I–III, ODEs'], ['Practice', 'Exam-style problems']],
    topics: ['Calculus', 'Linear Algebra', 'Differential Equations', 'Probability'],
    outcome: 'The base every engineering branch builds on',
    color: 'brand',
    href: '/engineering-maths-coaching',
  },
  {
    id: 'eng-mechanics',
    code: 'Mechanical',
    name: 'Core Mechanical Subjects',
    grades: 'Years 1–3',
    blurb: 'The courses where many students get stuck: statics, dynamics, strength of materials, thermodynamics and fluid mechanics, built up from free-body diagrams and first principles.',
    meta: [['Also called', 'Mechanics of Materials'], ['Method', 'Diagrams first']],
    topics: ['Statics & Dynamics', 'Strength of Materials', 'Thermodynamics', 'Fluid Mechanics'],
    outcome: 'Confidence with multi-step design problems',
    color: 'amber',
  },
  {
    id: 'eng-python-ai',
    code: 'Python & AI',
    name: 'Python and AI for Engineers',
    grades: 'Any year',
    blurb: 'Programming taught through engineering problems: arrays and plotting, numerical methods, working with data, and a first, honest introduction to machine learning.',
    meta: [['Starts from', 'No coding needed'], ['Style', 'Build as you learn']],
    topics: ['Python', 'NumPy & Plotting', 'Numerical Methods', 'Machine Learning Basics'],
    outcome: 'A small portfolio of working projects',
    color: 'sky',
  },
  {
    id: 'eng-physics',
    code: 'Physics',
    name: 'Engineering Physics',
    grades: 'Year 1',
    blurb: 'First-year physics for engineers: waves and optics, quantum basics, electromagnetism and materials, matched to the way your own course is examined.',
    meta: [['Best taken with', 'Engineering Maths'], ['Focus', 'Concepts and numericals']],
    topics: ['Waves & Optics', 'Quantum Basics', 'Electromagnetism', 'Materials'],
    outcome: 'A secure first-year foundation',
    color: 'brand',
  },
];

export const engineeringRoadmap = [
  { step: '01', title: 'Free Diagnostic', desc: 'A short check on the subject you choose shows exactly which topics are weak and which are already fine.' },
  { step: '02', title: 'Syllabus Match', desc: 'You share your course outline, textbook and exam dates, and we plan around them rather than a generic syllabus.' },
  { step: '03', title: 'Concepts First', desc: 'Each topic is built from diagrams and first principles, so formulas make sense and can be rebuilt in the exam.' },
  { step: '04', title: 'Problem Practice', desc: 'Exam-style problems in your course’s format, with feedback on method and working, not just the final answer.' },
  { step: '05', title: 'Exam Readiness', desc: 'Timed practice, a review of recurring mistakes and a focused revision plan for the final weeks.' },
];

export const engineeringFaqs = [
  {
    q: 'Which engineering subjects do you coach?',
    a: 'Engineering mathematics, core mechanical subjects (statics, dynamics, strength of materials, thermodynamics and fluid mechanics), Python and AI for engineers, and engineering physics. Engineering chemistry is available on request, so tell us your syllabus.',
  },
  {
    q: 'Will you follow my university’s syllabus?',
    a: 'Yes. Share your university, course outline and semester, and we teach to that syllabus and its exam style. Syllabi change, so please send the current one.',
  },
  {
    q: 'Do you teach students outside India?',
    a: 'Yes, through live online classes. We agree a time that works in your time zone before you start.',
  },
  {
    q: 'Will you complete my assignments or help during an exam?',
    a: 'No. We teach concepts and practise similar problems, but we never write graded work, do take-home exams or help during any assessment. Doing so is academic misconduct, and providing such services is illegal in some countries.',
  },
  {
    q: 'What is the free diagnostic?',
    a: 'A short, no-cost check on the subject you choose. It shows your gaps topic by topic and leads to a study plan, with no obligation to join.',
  },
  {
    q: 'What is the class size, and what are the fees?',
    a: 'Batches have a maximum of 12 students, and one-on-one coaching is also available. Fees depend on the subject, format and number of hours, so contact us for current details.',
  },
];
