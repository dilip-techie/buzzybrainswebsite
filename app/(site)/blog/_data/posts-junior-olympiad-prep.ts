import type { BlogBlock, BlogPost } from './posts';

// Exam facts: NSEJS from IAPT's NSE 2026-27 booklet; IOQM eligibility and RMO
// rules from MTA(I); Homi Bhabha from the competition details published for
// 2026-27. Each post asks readers to confirm against the current notice.

const DATE = '2026-12-23';

const p = (text: string): BlogBlock => ({ kind: 'p', text });
const h2 = (text: string): BlogBlock => ({ kind: 'h2', text });
const ul = (...items: string[]): BlogBlock => ({ kind: 'ul', items });
const answer = (text: string): BlogBlock => ({ kind: 'answer', text });
const table = (headers: string[], rows: string[][]): BlogBlock => ({ kind: 'table', headers, rows });
const q = (question: string, a: string) => ({ question, answer: a });
const link = (slug: string, label: string) => ({ href: `/blog/${slug}`, label });

const post = (data: Omit<BlogPost, 'category' | 'datePublished' | 'readingMinutes' | 'relatedProgramHref' | 'relatedProgramLabel'>,
  program: { relatedProgramHref: string; relatedProgramLabel: string }): BlogPost => ({
  ...data,
  ...program,
  category: 'olympiad',
  datePublished: DATE,
  readingMinutes: 3,
});

const SCIENCE = { relatedProgramHref: '/best-science-olympiad-institute-in-pune', relatedProgramLabel: 'Science Olympiad Coaching' };
const IOQM = { relatedProgramHref: '/ioqm-coaching-pune', relatedProgramLabel: 'IOQM Coaching' };

const HB_OVERVIEW = link('how-to-prepare-for-homi-bhabha-exam-std-6-and-9', 'How to Prepare for the Homi Bhabha Exam');
const HB_WRITTEN = link('homi-bhabha-written-round-preparation', 'Homi Bhabha Written Round Preparation');
const HB_PRACTICAL = link('homi-bhabha-practical-round-preparation', 'Homi Bhabha Practical Round Preparation');
const HB_PROJECT = link('homi-bhabha-action-research-project-guide', 'The Homi Bhabha Action Research Project');
const HB_INTERVIEW = link('homi-bhabha-interview-preparation', 'Homi Bhabha Interview Preparation');
const JS_PLAN = link('how-to-prepare-for-nsejs-month-by-month-plan', 'NSEJS Month-by-Month Plan');
const JS_PATTERN = link('nsejs-exam-pattern-and-marking-strategy', 'NSEJS Pattern and Marking Strategy');
const JS_SUBJECTS = link('nsejs-physics-chemistry-biology-preparation', 'NSEJS Physics, Chemistry and Biology');
const JS_NCERT = link('nsejs-beyond-ncert-how-to-study', 'Going Beyond NCERT for NSEJS');
const JS_MOCKS = link('nsejs-previous-papers-and-mock-tests', 'Using NSEJS Papers and Mocks');
const IQ_PLAN = link('how-to-prepare-for-ioqm-2027-study-plan', 'IOQM 2027 Study Plan');
const IQ_BEGIN = link('ioqm-preparation-for-beginners-class-8-and-9', 'IOQM for Beginners');
const IQ_PAPER = link('ioqm-exam-day-strategy-three-hour-paper', 'IOQM Three-Hour Paper Strategy');
const IQ_PYQ = link('ioqm-previous-year-papers-and-error-log', 'IOQM Past Papers and Error Log');
const IQ_BALANCE = link('balancing-ioqm-with-school-and-jee-foundation', 'Balancing IOQM with School');

const HB_CHECK = 'Dates and cut-offs change from year to year, so confirm them with your school or the Mumbai Science Teachers’ Association notice before planning around them.';
const JS_CHECK = 'These rules are from the 2026 cycle. Check IAPT’s notification for your year before relying on them.';

export const JUNIOR_OLYMPIAD_PREP_POSTS: BlogPost[] = [
  // ---------------- Homi Bhabha ----------------
  post({
    slug: 'how-to-prepare-for-homi-bhabha-exam-std-6-and-9',
    title: 'How to Prepare for the Homi Bhabha Exam (Std 6 and Std 9)',
    description: 'The four stages of the Dr. Homi Bhabha Balvaidnyanik competition, what each one tests and a simple preparation plan for Std 6 and Std 9 students.',
    body: [
      answer('Prepare for the Homi Bhabha exam in layers: build your science concepts for the written paper, practise simple experiments for the practical round, then learn to investigate a question and explain it for the project and interview. It is open to students in Std 6 and Std 9.'),
      h2('The four stages'),
      table(['Stage', 'What happens', 'Usual time'], [
        ['Written test', '100 multiple-choice questions, 90 minutes, no negative marking', 'November'],
        ['Practical test', 'Hands-on experiments, about 30 minutes', 'January'],
        ['Action research project and interview', 'A project done at home, a report and a short interview', 'March'],
        ['Final interview', 'A general viva before a panel', 'March'],
      ]),
      p(`The paper is offered in English and Marathi. ${HB_CHECK}`),
      h2('A plan that works'),
      ul('June to August: finish your class science chapters early, with understanding rather than memory.', 'September to October: revise the two earlier classes and solve timed multiple-choice sets.', 'November: full mock papers, then review every wrong answer.', 'December to January: practise experiments, observations and diagrams.', 'February to March: work on your project and speak about it aloud.'),
      h2('What parents can do'),
      p('Encourage questions at home. Kitchen and garden observations, a science notebook and a few simple experiments build the habit this competition rewards. Avoid turning it into pure mark chasing.'),
      p('See our [Science Olympiad coaching in Pune](/best-science-olympiad-institute-in-pune), and our [results page](/achievements).'),
      h2('Std 6 and Std 9: what differs'),
      p('A Std 6 student is meeting this kind of exam for the first time, so the main task is curiosity and careful reading. A Std 9 student has a wider syllabus in Physics, Chemistry and Biology and should plan around school unit tests, keeping short, regular slots instead of long weekend marathons.'),
      h2('A sample week'),
      ul('Three days of 40 minutes: one chapter, read and summarised', 'One day: a timed set of 30 multiple-choice questions', 'One day: a simple experiment or observation, written up', 'One day completely free'),
      h2('Mistakes to avoid'),
      ul('Preparing only for the written test and ignoring the later stages', 'Memorising answers without understanding the process', 'Starting the project in the last week', 'Comparing a child with others after every mock'),
    ],
    faq: [
      q('Who can appear for the Homi Bhabha exam?', 'Students in Std 6 and Std 9 in that academic year.'),
      q('Is there negative marking?', 'The published details for 2026-27 say there is none in the written test.'),
      q('Is it only for State Board students?', 'No. The syllabus draws on Maharashtra State Board textbooks, with related content from CBSE, ICSE and IB books.'),
    ],
    relatedGuides: [HB_WRITTEN, HB_PRACTICAL],
  }, SCIENCE),
  post({
    slug: 'homi-bhabha-written-round-preparation',
    title: 'Homi Bhabha Written Round: How to Prepare for the 100-Question Paper',
    description: 'What to study for the Homi Bhabha written test, how the Std 6 syllabus is weighted, and how to manage 100 questions in 90 minutes.',
    body: [
      answer('The written round has 100 multiple-choice questions in 90 minutes with no negative marking. Master your current class science, revise the two classes before it, read about general science, and practise answering at about 45 seconds a question.'),
      h2('Where the questions come from (Std 6)'),
      table(['Source', 'Approximate share'], [['Std 4 level', '10%'], ['Std 5 level', '20%'], ['Std 6 level', '60%'], ['General science knowledge', '10%']]),
      p('Std 9 students should prepare their own class thoroughly and revise Std 7 and 8.'),
      h2('How to study'),
      ul('Read the textbook line by line, including activities and diagrams.', 'Make one page of notes per chapter.', 'Ask why and how after each fact.', 'Follow science news: space missions, health, environment and Indian scientists.', 'Revise every chapter at least twice.'),
      h2('Time management'),
      p('With less than a minute per question, do not stay stuck. Answer what you know first, mark the doubtful ones and return. Since there is no negative marking, leave nothing blank at the end.'),
      p(HB_CHECK),
      h2('Question types to practise'),
      ul('Direct recall of facts, units and names', 'Reasoning: why something happens', 'Diagram and picture based questions', 'Matching and odd-one-out questions', 'Everyday applications of a chapter idea'),
      h2('A six-week revision plan'),
      p('Weeks one and two: finish a full revision of the current class. Weeks three and four: revise the two earlier classes and add general science reading. Weeks five and six: two or three full 100-question papers, with every wrong answer traced back to its chapter.'),
      h2('Marking the answer sheet'),
      p('Practise filling answers as you go rather than all at the end. In the last five minutes, check that the question number and the answer row match, then fill any blanks.'),
    ],
    faq: [
      q('Is the textbook enough?', 'It is the base. Add application questions and general science reading on top of it.'),
      q('How many mocks should a student take?', 'A few full papers in the last six weeks, each followed by a careful review, help more than many unreviewed ones.'),
    ],
    relatedGuides: [HB_OVERVIEW, HB_PRACTICAL],
  }, SCIENCE),
  post({
    slug: 'homi-bhabha-practical-round-preparation',
    title: 'Homi Bhabha Practical Round: How to Prepare for the Experiments',
    description: 'Cleared the Homi Bhabha written test? How Std 6 and Std 9 students can prepare for the practical round: apparatus, observation, recording and calm habits.',
    body: [
      answer('For the practical round, practise doing simple experiments yourself: read the instructions fully, handle apparatus carefully, note what you actually observe, and write a clear conclusion. Std 6 has science and environment experiments; Std 9 has Physics, Chemistry and Biology.'),
      h2('When is it?'),
      p(`The tentative 2026-27 schedule placed the Std 6 practical in the first week of January 2027 and Std 9 in the third week. ${HB_CHECK}`),
      h2('Skills to practise'),
      table(['Skill', 'How to practise'], [
        ['Measuring', 'Use a ruler, measuring cylinder, thermometer and balance; always write units'],
        ['Observing', 'Describe colour, change and behaviour before explaining it'],
        ['Identifying', 'Learn common leaves, seeds, rocks, lab apparatus and biological specimens'],
        ['Recording', 'Draw neat labelled diagrams and simple tables'],
        ['Concluding', 'Write one sentence that answers the question asked'],
      ]),
      h2('Easy home practice'),
      ul('Which materials dissolve in water?', 'What do magnets attract?', 'How does a shadow change with the position of a torch?', 'How can sand, salt and water be separated?'),
      p('Always experiment with adult supervision, and never with flames or chemicals on your own.'),
      h2('On the day'),
      p('Time per student is limited, so read the whole task before touching anything. If a result looks unexpected, record what you saw. Honest observation is part of science.'),
      h2('How to write an observation'),
      p('Keep three things separate: what you did, what you saw and what you think it means. "The blue litmus turned red" is an observation. "The liquid is acidic" is the conclusion drawn from it. Mixing the two is a common way to lose marks in any practical test.'),
      h2('A two-week practice plan'),
      ul('Days 1 to 4: measurement of length, volume, mass and temperature', 'Days 5 to 8: separation methods and simple tests', 'Days 9 to 11: identifying specimens and apparatus from real objects or pictures', 'Days 12 to 14: timed tasks, reading instructions once carefully'),
      h2('What to carry'),
      p('Carry the hall ticket and the writing material the notice asks for. Tie back long hair, keep sleeves out of the way and follow the invigilator on safety.'),
    ],
    faq: [
      q('Do students need a home lab?', 'No. Everyday materials are enough to build measuring and observing habits.'),
      q('What if I have never used the apparatus?', 'Ask your school science teacher for a short lab session before the round.'),
    ],
    relatedGuides: [HB_PROJECT, HB_OVERVIEW],
  }, SCIENCE),
  post({
    slug: 'homi-bhabha-action-research-project-guide',
    title: 'Homi Bhabha Action Research Project: A Step-by-Step Guide',
    description: 'How to choose a topic, plan an investigation, collect honest data and write the report for the Homi Bhabha action research project.',
    body: [
      answer('Choose a small question from your own surroundings that you can actually test in about a month, plan how you will measure it, record your observations honestly and report what you found, including what did not work.'),
      h2('Pick a good question'),
      p('A good question is specific and measurable. "How much water does a dripping tap waste in a day at our home?" works better than "Saving water". Check whether the year’s theme has been announced and fit your question to it.'),
      h2('Steps'),
      ul('Write your question and what you expect to find.', 'List what you will change, what you will measure and what you will keep the same.', 'Collect readings on several days.', 'Put them in a table and a simple graph.', 'Explain the result and one action it suggests.', 'List the limits of your study.'),
      h2('Report outline'),
      table(['Section', 'What to include'], [['Aim', 'The question in one line'], ['Method', 'What you did, so someone else could repeat it'], ['Observations', 'Tables, photos, graphs'], ['Conclusion', 'What the data shows'], ['Action', 'What can be done about it']]),
      h2('Keep it the student’s own'),
      p('Parents can help with safety and materials. The question, readings and explanation should be the student’s, because the interview will test exactly those.'),
      p(HB_CHECK),
      h2('Sample questions to start from'),
      ul('How does the amount of water given affect the growth of methi seeds?', 'Which household material keeps ice from melting longest?', 'How much food is wasted in our home over one week?', 'Does the noise level near our building change through the day?'),
      p('Treat these as starting points. A question the student noticed personally is usually stronger than one copied from a list.'),
      h2('A four-week timeline'),
      p('Week one: choose the question and plan. Week two: collect readings. Week three: repeat doubtful readings and draw graphs. Week four: write the report and practise explaining it in three minutes.'),
      h2('Keep a logbook'),
      p('Note the date, time and reading every time you collect data, including mistakes. A logbook shows that the work was done over days and makes the report far easier to write.'),
    ],
    faq: [
      q('Does the project need expensive equipment?', 'No. A clear question and careful readings matter more.'),
      q('What if the result is not what I expected?', 'Report it. Explaining an unexpected result shows real understanding.'),
    ],
    relatedGuides: [HB_INTERVIEW, HB_PRACTICAL],
  }, SCIENCE),
  post({
    slug: 'homi-bhabha-interview-preparation',
    title: 'Homi Bhabha Interview: How to Prepare With Confidence',
    description: 'Common kinds of questions in the Homi Bhabha project and general interviews, how to answer them and how to practise at home.',
    body: [
      answer('Know your project thoroughly, revise basic science, and practise explaining ideas aloud in simple words. In the short interview, clear thinking and honesty count for more than memorised speeches.'),
      h2('What you may be asked'),
      ul('Why did you choose this project?', 'How did you take your readings?', 'What would you change if you did it again?', 'Basic questions from your science syllabus.', 'What you notice and wonder about in daily life.'),
      h2('How to answer'),
      ul('Listen to the whole question.', 'Pause, then answer in two or three sentences.', 'Use an example or a quick sketch.', 'If you do not know, say so and describe how you would find out.'),
      h2('Practise at home'),
      p('Hold three or four five-minute mock interviews. Let a parent or teacher ask follow-up "why" questions. Record one session and check that answers are clear and not rushed.'),
      p(HB_CHECK),
      h2('Build a three-minute summary'),
      p('Prepare a short summary in four parts: what you asked, what you did, what you found and why it matters. Practise it until it sounds natural, but do not learn it word for word, because a question in the middle can break a memorised speech.'),
      h2('Questions to rehearse'),
      ul('What surprised you in your results?', 'What could have made your readings wrong?', 'How is this useful to people around you?', 'What would you investigate next?', 'Explain one idea from your science book to a younger child'),
      h2('Calm nerves'),
      p('Sleep well, reach early and carry your report neatly. It is fine to ask for a question to be repeated. A short silence while thinking is better than a rushed guess.'),
      h2('For parents'),
      p('Ask open questions and let your child finish. Correct facts gently after the mock, not in the middle of an answer. Praise clear reasoning even when the final answer is wrong.'),
    ],
    faq: [
      q('How long is the interview?', 'The published details say about 5 to 10 minutes per student.'),
      q('Can a student answer in Marathi?', 'The competition is run in English and Marathi. Confirm the interview language with the organisers.'),
    ],
    relatedGuides: [HB_PROJECT, HB_OVERVIEW],
  }, SCIENCE),

  // ---------------- NSEJS ----------------
  post({
    slug: 'how-to-prepare-for-nsejs-month-by-month-plan',
    title: 'How to Prepare for NSEJS: A Month-by-Month Plan',
    description: 'A practical preparation calendar for the National Standard Examination in Junior Science, from the first concepts in January to the late-November paper.',
    body: [
      answer('Start by the beginning of the school year. Spend January to May on Physics, Chemistry and Biology concepts, June to August on advanced problems, and September to November on past papers and timed mocks. The 2026 paper was held on 22 November.'),
      h2('The calendar'),
      table(['Months', 'Focus'], [
        ['January – March', 'Core Class 8 and 9 concepts in all three sciences'],
        ['April – May', 'Class 10 topics, taken early during the break'],
        ['June – August', 'Olympiad-level problems; enrol when IAPT opens it'],
        ['September – October', 'Past papers, weak-topic repair'],
        ['November', 'Full mocks at the afternoon exam time, light revision'],
      ]),
      h2('Weekly rhythm'),
      ul('Two sessions of Physics, two of Chemistry, two of Biology.', 'One mixed problem set.', 'One hour reviewing mistakes.'),
      h2('Who can sit'),
      p(`For 2026, students in Class 8, 9 or 10 born between 1 January 2012 and 31 December 2013 were eligible, along with other residency and passport conditions. A student taking NSEJS could not also take NSEP, NSEC, NSEB or NSEA. ${JS_CHECK}`),
      h2('If you start late'),
      p('Starting in August still leaves about three months before a November paper. Cover high-use topics first, take one past paper every week from September and do not try to read three new books. Accept that this attempt may be mainly for experience.'),
      h2('Keeping school on track'),
      p('NSEJS topics overlap heavily with Class 9 and 10 science, so school study counts. During school exam weeks, cut olympiad work to two short sessions and resume afterwards.'),
      h2('A monthly check'),
      p('At the end of each month, take a short mixed test and note marks by subject. Change next month’s hours based on that number, not on how confident you feel.'),
    ],
    faq: [
      q('When does enrolment happen?', 'For 2026 it ran from August to 14 September. Watch IAPT’s website for the next cycle.'),
      q('Can a Class 8 student appear?', 'Yes, if they meet the date-of-birth window for that year.'),
    ],
    relatedGuides: [JS_PATTERN, link('nsejs-preparation-class-9-starting-guide', 'NSEJS Preparation in Class 9')],
  }, SCIENCE),
  post({
    slug: 'nsejs-exam-pattern-and-marking-strategy',
    title: 'NSEJS Exam Pattern and Marking: How to Attempt the Paper',
    description: 'NSEJS has 48 single-correct questions with negative marking and 12 multi-correct questions without it. How to divide 120 minutes and decide what to attempt.',
    body: [
      answer('NSEJS is a two-hour, 216-mark paper. Part A has 48 questions worth 3 marks each with 1 mark deducted for a wrong answer. Part B has 12 questions worth 6 marks each, with no negative marking but credit only when every correct option, and no other, is marked.'),
      h2('The pattern (2026)'),
      table(['Part', 'Questions', 'Marks', 'Wrong answer'], [['A: one correct option', '48', '144', '−1'], ['B: one or more correct', '12', '72', 'No penalty, no part marks']]),
      h2('A time plan'),
      ul('First 65 minutes: Part A, easy and medium questions.', 'Next 35 minutes: Part B.', 'Last 20 minutes: return to marked questions and check the answer sheet.'),
      h2('When to guess'),
      p('In Part A, guess only if you can rule out at least one or two options. A blind guess is risky and gains nothing on average. In Part B there is no penalty, so attempt every question, but test each option separately before marking it.'),
      p(JS_CHECK),
      h2('What the numbers mean'),
      p('In Part A, a correct answer adds 3 marks and a wrong one removes 1, so three wrong answers cancel one correct answer. A student who attempts 40 and gets 30 right scores 80 from Part A, while the same 30 right with no wrong answers scores 90.'),
      h2('Reading multi-correct questions'),
      p('Treat each of the four options as a separate true or false statement. Mark only those you can defend. One unsure option can cost all six marks, although there is no deduction beyond that.'),
      h2('On the answer sheet'),
      ul('Check the centre’s instructions on the pen to use', 'Mark as you go, a few questions at a time', 'Match question numbers every ten questions', 'Leave five minutes for a final look'),
    ],
    faq: [
      q('Are there part marks in Part B?', 'No. All correct options and only those must be marked.'),
      q('Which languages is the paper in?', 'The 2026 booklet listed English, Hindi, Gujarati, Kannada, Bangla, Tamil and Telugu, chosen at enrolment.'),
    ],
    relatedGuides: [JS_PLAN, JS_MOCKS],
  }, SCIENCE),
  post({
    slug: 'nsejs-physics-chemistry-biology-preparation',
    title: 'NSEJS Physics, Chemistry and Biology: How to Prepare Each Subject',
    description: 'IAPT gives the three sciences equal emphasis in NSEJS. A subject-wise approach with priority topics and study habits for each.',
    body: [
      answer('The three sciences carry equal emphasis, up to Class 10 level. Study Physics through problems, Chemistry through reactions and numericals, and Biology through diagrams and processes. Do not drop your weakest subject.'),
      h2('Priority topics'),
      table(['Subject', 'Topics', 'Study habit'], [
        ['Physics', 'Motion, forces, work and energy, heat, light, electricity and magnetism', 'Draw first, then write equations'],
        ['Chemistry', 'Atomic structure, mole concept, acids and bases, metals, carbon compounds', 'Practise balancing and mole calculations weekly'],
        ['Biology', 'Cells, life processes, control and coordination, heredity, ecology', 'Redraw diagrams from memory'],
      ]),
      h2('Mathematics matters too'),
      p('Ratios, algebra, graphs and basic geometry appear inside Physics and Chemistry questions. Weak arithmetic costs time.'),
      h2('Finding your weak subject'),
      p('Take one past paper early and count your marks by subject. Give the weakest subject an extra session each week until the gap closes.'),
      p(JS_CHECK),
      h2('Physics in detail'),
      p('Weak Physics usually means weak problem setup. Before writing any formula, list what is given with units, draw the situation and state which law applies. Electricity and motion reward this habit quickly.'),
      h2('Chemistry in detail'),
      p('Make a running sheet of reactions, colours, gases and tests. Practise mole calculations until unit conversion is automatic. Connect each reaction to the reason it happens.'),
      h2('Biology in detail'),
      p('Biology questions often test a process step by step. Explain digestion, respiration or transport aloud without the book, then check what you skipped.'),
      h2('A sample weekly split'),
      p('With six sessions, give two to each subject. If a mock shows one subject far behind, give it three and keep the strongest at one for a month.'),
    ],
    faq: [
      q('Is Class 10 syllabus needed for a Class 9 student?', 'Yes. The paper is set at Class 10 level, so plan to study ahead.'),
      q('Which subject is easiest to improve?', 'It depends on the student. Track marks by subject in mocks instead of guessing.'),
    ],
    relatedGuides: [JS_NCERT, JS_PLAN],
  }, SCIENCE),
  post({
    slug: 'nsejs-beyond-ncert-how-to-study',
    title: 'Going Beyond NCERT for NSEJS Without Getting Overwhelmed',
    description: 'NCERT is the base for NSEJS but not the finish line. How to deepen each chapter with why-questions, harder numericals and application problems.',
    body: [
      answer('Finish each NCERT chapter completely, then go one level deeper: explain why each result holds, solve multi-step numericals and apply the idea to a new situation. Use one good problem book per subject rather than many.'),
      h2('The three-pass method'),
      ul('Pass 1: read NCERT, including activities and boxes, and solve every exercise.', 'Pass 2: ask why, derive the formulas and connect chapters.', 'Pass 3: solve olympiad-style and multi-correct questions.'),
      h2('An example'),
      p('School level asks for Ohm’s law. Olympiad level gives a network of resistors, changes one of them and asks what happens to each current. The knowledge is the same; the thinking is deeper.'),
      h2('Avoid these traps'),
      ul('Collecting books and finishing none.', 'Jumping to Class 11 theory before Class 10 ideas are firm.', 'Reading solutions without attempting the problem.'),
      p('Give a hard problem at least ten honest minutes before looking at the answer.'),
      h2('Questions to ask after every chapter'),
      ul('What would change if one condition were different?', 'Where do I see this outside school?', 'Which idea from another chapter does this use?', 'Can I explain it without the formula?'),
      h2('Choosing extra material'),
      p('Pick one book per subject with a good range of multiple-choice and reasoning questions. Past NSE junior science papers show the level better than any advertisement. Finish what you have before buying more.'),
      h2('How to use solutions'),
      p('After a failed attempt, read only the first line of the solution and try again. When you finish, write one sentence on the idea you missed. Revisit those sentences every two weeks.'),
    ],
    faq: [
      q('Do I need Class 11 books?', 'Usually not. Depth within Class 10 level matters more.'),
      q('Does this help with board exams?', 'Yes. Understanding chapters deeply also helps with application questions in school exams.'),
    ],
    relatedGuides: [JS_SUBJECTS, JS_MOCKS],
  }, SCIENCE),
  post({
    slug: 'nsejs-previous-papers-and-mock-tests',
    title: 'How to Use NSEJS Previous Year Papers and Mock Tests',
    description: 'When to start past papers, how to review a mock and how to keep an error log that actually raises your NSEJS score.',
    body: [
      answer('Use one paper early to find gaps, then save most past papers for September to November. Sit them in two hours at the afternoon exam time, and spend as long reviewing as you spent writing.'),
      h2('Review method'),
      table(['Type of mistake', 'Fix'], [['Did not know the idea', 'Restudy the topic and solve five similar questions'], ['Knew it, applied it wrongly', 'Write the correct approach in your own words'], ['Calculation or reading slip', 'Underline units and what is asked'], ['Guessed and lost marks', 'Tighten your guessing rule'], ['Ran out of time', 'Skip sooner and return later']]),
      h2('Track what matters'),
      ul('Marks by subject.', 'Marks lost to negative marking.', 'Questions correct in Part B.'),
      h2('How many mocks?'),
      p('One a week in October and November is plenty for most students if each is reviewed properly.'),
      p(JS_CHECK),
      h2('Setting up a realistic mock'),
      ul('Sit at 2.30 pm, the slot used in 2026', 'Two hours without phone or breaks', 'Use a printed answer sheet', 'Score it with the real marking scheme'),
      h2('After the mock'),
      p('Review the same evening or the next day while the thinking is fresh. Rework each wrong question without looking at the key first. Add only the genuine gaps to your revision list.'),
      h2('Reading your scores'),
      p('One low score means little, since papers differ in difficulty. Watch the trend over four or five mocks, especially marks lost to negative marking, which usually improve fastest.'),
    ],
    faq: [
      q('Where can I find past papers?', 'IAPT publishes NSE papers, and HBCSE’s olympiad site lists past papers for the olympiad stages.'),
      q('What happens after NSEJS?', 'Students selected from NSEJS move to the Indian National Junior Science Olympiad (INJSO), planned for early February in the 2026-27 cycle.'),
    ],
    relatedGuides: [JS_PATTERN, JS_PLAN],
  }, SCIENCE),

  // ---------------- IOQM ----------------
  post({
    slug: 'how-to-prepare-for-ioqm-2027-study-plan',
    title: 'How to Prepare for IOQM 2027: A Study Plan',
    description: 'A plan for IOQM, the first stage of India’s mathematical olympiad: four topic areas, a calendar up to the September paper and a weekly routine.',
    body: [
      answer('Start by January. Build Number Theory, Algebra, Geometry and Combinatorics one by one, then switch to mixed problem sets from June and full three-hour papers in July and August. IOQM 2026 was held on 6 September, so plan for late August to early September.'),
      h2('The calendar'),
      table(['Months', 'Focus'], [['January – February', 'Number Theory and Algebra basics'], ['March – April', 'Geometry'], ['May', 'Combinatorics'], ['June – July', 'Mixed sets; register when the portal opens'], ['August', 'Full timed papers and revision']]),
      h2('The paper'),
      p('Recent papers have had 30 questions worth 100 marks in three hours, in bands of 2, 3 and 5 marks. Each answer is a whole number from 00 to 99, marked on an OMR sheet, with no negative marking. Calculus and statistics are not included.'),
      h2('Weekly routine'),
      ul('Four problem-solving sessions of 60 to 90 minutes.', 'One session revisiting problems you could not solve.', 'One timed set.'),
      p('Check eligibility dates and registration on MTA(I)’s official IOQM website, since they change each year.'),
      h2('What to study in each area'),
      ul('Number Theory: divisibility, primes, modular arithmetic, equations in integers', 'Algebra: identities, polynomials, inequalities, sequences', 'Geometry: angle chasing, similarity, circles, area methods', 'Combinatorics: counting, cases, pigeonhole, invariants'),
      h2('How to measure progress'),
      p('Once a month, sit a one-hour set of mixed past questions. Track how many you solve unaided and how long the easy ones take. Both numbers should improve even when new topics still feel hard.'),
    ],
    faq: [
      q('Who can write IOQM?', 'Students in Classes 8 to 12 who meet that year’s date-of-birth and other conditions.'),
      q('What comes after IOQM?', 'The Regional Mathematical Olympiad (RMO), then INMO.'),
    ],
    relatedGuides: [IQ_BEGIN, link('ioqm-syllabus-preparation-guide', 'IOQM Syllabus Guide')],
  }, IOQM),
  post({
    slug: 'ioqm-preparation-for-beginners-class-8-and-9',
    title: 'IOQM for Beginners: How Class 8 and 9 Students Should Start',
    description: 'New to olympiad maths? The first 12 weeks of IOQM preparation for Class 8 and 9 students, and what to expect in the first year.',
    body: [
      answer('Begin with school maths done well, then spend 20 to 30 minutes a day on problems you do not immediately know how to solve. In the first year, aim to build the habit of thinking, not to cover everything.'),
      h2('First 12 weeks'),
      table(['Weeks', 'Work'], [['1 – 3', 'Divisibility, primes, remainders'], ['4 – 6', 'Identities, equations, factorisation'], ['7 – 9', 'Angles, triangles, circles'], ['10 – 12', 'Counting, arrangements, the pigeonhole idea']]),
      h2('How to attempt a new problem'),
      ul('Restate it in your own words.', 'Try small cases.', 'Draw a figure or make a table.', 'Look for a pattern, then explain why it holds.'),
      h2('Expect to be stuck'),
      p('Olympiad problems are meant to take time. Solving two of five is normal at the start. Keep a list of unsolved ones and return a week later.'),
      p('If your child enjoys this, see our [IOQM coaching in Pune](/ioqm-coaching-pune).'),
      h2('Is my child ready?'),
      p('Readiness is less about marks and more about interest. A student who enjoys puzzles, asks why a method works and can stay with a problem for ten minutes has what is needed to begin.'),
      h2('How parents can help'),
      ul('Protect two or three fixed slots a week', 'Ask the child to explain a solution to you', 'Praise the attempt, not only the answer', 'Do not turn the first year into a cut-off chase'),
      h2('After twelve weeks'),
      p('Take the 2-mark section of a recent paper untimed. Use the result to choose which of the four areas to strengthen next, then start adding a time limit.'),
    ],
    faq: [
      q('Is Class 9 too late to start?', 'No. Many students start in Class 9. Steady weekly work matters more than the starting year.'),
      q('Should a beginner attempt past papers?', 'Try the easier 2-mark questions first and leave full papers for later.'),
    ],
    relatedGuides: [IQ_PLAN, IQ_PYQ],
  }, IOQM),
  post({
    slug: 'ioqm-exam-day-strategy-three-hour-paper',
    title: 'IOQM Exam Strategy: How to Handle the Three-Hour Paper',
    description: 'How to order questions, budget time, avoid answer-entry mistakes and decide when to move on in IOQM.',
    body: [
      answer('Go through the paper in order of difficulty: secure the 2-mark questions, then the 3-mark ones, then choose the 5-mark problems that suit your strengths. Keep time to check arithmetic and the OMR entries.'),
      h2('A time budget'),
      table(['Time', 'Task'], [['First 45 minutes', '2-mark questions'], ['Next 60 minutes', '3-mark questions'], ['Next 60 minutes', 'Selected 5-mark questions'], ['Last 15 minutes', 'Check answers and OMR']]),
      h2('Integer answers'),
      p('Every answer is a number from 00 to 99. Read carefully whether the question asks for the value, a remainder, a sum of digits or the last two digits. Write single-digit answers with a leading zero as instructed on the sheet.'),
      h2('No negative marking'),
      p('Do not leave blanks. After your serious attempts, enter a sensible estimate for the rest.'),
      h2('When to move on'),
      p('If ten minutes pass without a new idea, mark the question and leave it. A fresh look later often works.'),
      h2('Before you begin'),
      p('Fill your details on the OMR sheet carefully. Skim the whole paper for two minutes and circle questions that look familiar. Starting with one you can solve settles nerves.'),
      h2('Checking an integer answer'),
      ul('Test the answer in the original condition', 'Try a small case to see if the pattern holds', 'Recheck signs and boundary cases', 'Confirm you reported what was asked'),
      h2('Practise the plan first'),
      p('Use this time budget in at least three full mock papers and adjust it to your strengths. A strong geometry student may take the 5-mark geometry question before a long 3-mark counting one.'),
    ],
    faq: [
      q('Are calculators allowed?', 'No. Practise mental and written arithmetic.'),
      q('What score qualifies for RMO?', 'At least 10% of the marks is required to be considered in 2026, but selection was by rank within each region, so the actual cut-off is higher.'),
    ],
    relatedGuides: [IQ_PYQ, link('what-marks-needed-to-qualify-ioqm-cutoff-explained', 'IOQM Cut-offs Explained')],
  }, IOQM),
  post({
    slug: 'ioqm-previous-year-papers-and-error-log',
    title: 'IOQM Previous Year Papers: Practise Them the Right Way',
    description: 'How to use past IOQM papers topic by topic and then in full, with an error log that shows what to study next.',
    body: [
      answer('First use past questions topic by topic while learning, then sit recent papers in full under three-hour conditions from June onwards. Re-solve every missed problem without looking, a week later.'),
      h2('Two stages'),
      ul('Learning stage: sort old questions by topic and solve them after studying it.', 'Testing stage: full papers, one sitting, no interruptions.'),
      h2('Your error log'),
      table(['Column', 'Example'], [['Problem', 'Year and question number'], ['Topic', 'Number theory'], ['What went wrong', 'Missed a case'], ['Key idea', 'Check remainders modulo 4'], ['Re-solved on', 'A date one week later']]),
      h2('What the log tells you'),
      p('If most misses are one topic, study it. If they are slips, slow down on checking. If you had the idea but ran out of time, change your question order.'),
      p('Past papers are linked from HBCSE’s olympiad website.'),
      h2('How long to spend on one problem'),
      p('While learning, give a problem up to 30 minutes, then read a hint rather than the whole solution. During a full paper, follow your exam time budget and move on.'),
      h2('Re-solving missed problems'),
      p('A week later, write the solution from a blank page. If you cannot, the idea was recognised but not learned. Schedule it again and solve one similar problem in between.'),
      h2('Do not use up every paper early'),
      p('Keep the two most recent papers unseen until August. They give you an honest picture of where you stand just before the exam.'),
    ],
    faq: [
      q('How many years should I solve?', 'The recent IOQM-format papers first, then older pre-RMO papers for extra practice.'),
      q('Should I memorise solutions?', 'No. Note the key idea and practise finding it again.'),
    ],
    relatedGuides: [IQ_PAPER, IQ_PLAN],
  }, IOQM),
  post({
    slug: 'balancing-ioqm-with-school-and-jee-foundation',
    title: 'How to Balance IOQM Preparation With School and JEE Foundation',
    description: 'A weekly timetable and exam-season approach for students preparing for IOQM alongside school, boards and JEE foundation classes.',
    body: [
      answer('Fix five to seven hours a week for olympiad maths, keep them through the school year in small blocks, and reduce them only during school exams. Consistency beats occasional long sessions.'),
      h2('A sample week'),
      table(['Day', 'Olympiad work'], [['Monday, Wednesday, Friday', '45 minutes of problems'], ['Saturday', '2 hours: new topic'], ['Sunday', '1.5 hours: timed set and review']]),
      h2('During school exams'),
      p('Drop to two short sessions a week so the habit survives. Resume the full plan right after.'),
      h2('Where the work overlaps'),
      p('Number theory and combinatorics build reasoning that helps later entrance exams. Algebra and geometry strengthen school and JEE foundation maths.'),
      h2('Signs to ease off'),
      ul('Sleep is shrinking.', 'Schoolwork is slipping.', 'The student no longer enjoys any part of it.'),
      p('A lighter year is fine. Students can return to olympiad maths in the next class.'),
      h2('Choosing what to drop'),
      p('Something usually has to give. Reduce repeated school worksheets the student has already mastered before cutting sleep or play. Talk to the school early if exam dates cluster.'),
      h2('A simple term plan'),
      ul('Term start: full weekly olympiad plan', 'Two weeks before school exams: half plan', 'Holidays: longer sessions on the hardest topic', 'August: timed IOQM papers'),
      h2('Review every month'),
      p('Ask three questions: are school marks steady, is the student sleeping well, and do they still want to do this? If any answer is no, lighten the plan.'),
    ],
    faq: [
      q('Will IOQM preparation hurt board marks?', 'Not if hours are planned. It usually strengthens problem solving.'),
      q('Should my child do both IOQM and NSEJS?', 'It is possible, since the exams are months apart, but agree a realistic weekly load first.'),
    ],
    relatedGuides: [IQ_PLAN, link('ioqm-and-amc-dual-track-preparation-strategy', 'IOQM and AMC Together')],
  }, IOQM),
];
