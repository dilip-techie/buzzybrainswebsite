import type { Track } from '@/lib/olympiad/data';

export interface EngineeringCategory {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  tracks: Track[];
}

export const engineeringCategories: EngineeringCategory[] = [
  {
    // The hero's "See the subjects" button points at this id.
    id: 'oly-tracks',
    label: 'Core Subjects',
    title: 'Maths, Physics and Chemistry.',
    subtitle: 'The first-year subjects that every engineering branch builds on.',
    tracks: [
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
        id: 'eng-physics',
        code: 'Physics',
        name: 'Engineering Physics',
        grades: 'Year 1',
        blurb: 'First-year physics for engineers: waves and optics, quantum basics, electromagnetism and materials, matched to the way your own course is examined.',
        meta: [['Best taken with', 'Engineering Maths'], ['Focus', 'Concepts and numericals']],
        topics: ['Waves & Optics', 'Quantum Basics', 'Electromagnetism', 'Materials'],
        outcome: 'A secure first-year foundation',
        color: 'amber',
      },
      {
        id: 'eng-chemistry',
        code: 'Chemistry',
        name: 'Engineering Chemistry',
        grades: 'Year 1',
        blurb: 'First-year chemistry for engineers: electrochemistry, corrosion, polymers, water technology and fuels, taught through the reasons behind each process.',
        meta: [['Also called', 'General Chemistry'], ['Focus', 'Concepts and numericals']],
        topics: ['Electrochemistry', 'Corrosion', 'Polymers', 'Water & Fuels'],
        outcome: 'Clear answers instead of memorised notes',
        color: 'sky',
      },
    ],
  },
  {
    id: 'computer-science',
    label: 'Computer Science',
    title: 'Python and AI.',
    subtitle: 'Programming and machine learning taught through engineering problems, for students of any branch.',
    tracks: [
      {
        id: 'eng-python',
        code: 'Python',
        name: 'Python Programming for Engineers',
        grades: 'Any year',
        blurb: 'Programming taught through engineering problems: functions, arrays, plotting and numerical methods.',
        meta: [['Starts from', 'No coding needed'], ['Style', 'Build as you learn']],
        topics: ['Python', 'NumPy & Plotting', 'Numerical Methods'],
        outcome: 'Write and debug your own programs',
        color: 'brand',
      },
      {
        id: 'eng-ai',
        code: 'AI',
        name: 'AI and Machine Learning',
        grades: 'After basic Python',
        blurb: 'A first, honest introduction to machine learning: working with data, training simple models and judging whether the results can be trusted.',
        meta: [['Starts from', 'Basic Python'], ['Style', 'Small projects']],
        topics: ['Data Handling', 'Machine Learning Basics', 'Model Evaluation'],
        outcome: 'A small portfolio of working projects',
        color: 'sky',
      },
    ],
  },
  {
    id: 'mechanical-engineering',
    label: 'Mechanical Engineering',
    title: 'Mechanics and thermofluids.',
    subtitle: 'The courses where many students get stuck, built up from diagrams and first principles.',
    tracks: [
      {
        id: 'eng-mechanics',
        code: 'Mechanics',
        name: 'Mechanics and Strength of Materials',
        grades: 'Years 1–2',
        blurb: 'Statics, dynamics and strength of materials, starting from free-body diagrams and building up to stress, strain and beam problems.',
        meta: [['Also called', 'Mechanics of Materials'], ['Method', 'Diagrams first']],
        topics: ['Statics', 'Dynamics', 'Strength of Materials'],
        outcome: 'Confidence with multi-step design problems',
        color: 'amber',
      },
      {
        id: 'eng-thermofluids',
        code: 'Thermofluids',
        name: 'Thermodynamics and Fluid Mechanics',
        grades: 'Years 2–3',
        blurb: 'Energy, entropy and cycles, then fluid statics, Bernoulli, pipe flow and the basics of heat transfer.',
        meta: [['Also called', 'Thermofluids'], ['Method', 'First principles']],
        topics: ['Thermodynamics', 'Fluid Mechanics', 'Heat Transfer'],
        outcome: 'Know which equation applies and why',
        color: 'brand',
      },
    ],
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
    a: 'Three groups. Core subjects: engineering mathematics, physics and chemistry. Computer science: Python programming, and AI and machine learning. Mechanical engineering: statics, dynamics, strength of materials, thermodynamics, fluid mechanics and heat transfer.',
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
