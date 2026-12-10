/**
 * Content for the country pages under /engineering-coaching/<slug>.
 *
 * Each country has its own course names, universities, term calendar, grading,
 * class-time examples, integrity rules and FAQs, so the pages answer different
 * questions rather than repeating one page with the country name swapped.
 * University names are for orientation only; there is no affiliation.
 */

export interface EngineeringCountry {
  slug: 'uae' | 'singapore' | 'australia' | 'uk' | 'usa';
  /** BCP-47 tag used for hreflang. */
  hreflang: string;
  /** Matches an option in the enquiry form. */
  formCountry: string;
  flag: string;
  name: string;
  /** "in the UAE", "in Singapore" ... */
  inName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  heroTitle: [string, string];
  heroHighlight: string;
  heroLede: string;
  heroCardSub: string;
  quickAnswer: string;
  intro: string[];
  universities: string[];
  coursesHeading: string;
  courses: { theirs: string; covers: string }[];
  calendarHeading: string;
  calendar: { term: string; months: string; exams: string; start: string }[];
  calendarNote: string;
  gradingHeading: string;
  grading: string;
  timeHeading: string;
  time: string;
  slots: { there: string; india: string }[];
  integrity: string;
  integritySource?: { href: string; label: string };
  faqs: { q: string; a: string }[];
}

export const ENGINEERING_COUNTRIES: EngineeringCountry[] = [
  {
    slug: 'uae',
    hreflang: 'en-AE',
    formCountry: 'United Arab Emirates',
    flag: '🇦🇪',
    name: 'UAE',
    inName: 'in the UAE',
    metaTitle: 'Engineering Tutor in Dubai & UAE: Maths, Mechanics, Python',
    metaDescription:
      'Live one-to-one online engineering tutoring for students in Dubai, Sharjah and Abu Dhabi: calculus, statics, thermodynamics, fluids and Python, timed for UAE evenings.',
    keywords:
      'engineering tutor Dubai, engineering tutoring UAE, engineering maths tutor Sharjah, statics tutor Abu Dhabi, thermodynamics help UAE, python tutor for engineers Dubai',
    heroTitle: ['Engineering', 'tutoring for'],
    heroHighlight: 'UAE students.',
    heroLede:
      'Live one-to-one classes for engineering students in Dubai, Sharjah, Abu Dhabi and across the Emirates, planned around your university’s course outline.',
    heroCardSub: 'Dubai evenings work well',
    quickAnswer:
      'BuzzyBrains Academy gives live, one-to-one online engineering coaching to students in the UAE, covering calculus, linear algebra, statics, dynamics, thermodynamics, fluid mechanics and Python. The UAE is 1.5 hours behind India, so ordinary evening slots work. Classes follow your own course outline, and a free diagnostic comes first.',
    intro: [
      'Engineering degrees in the UAE are unusually mixed. Some universities follow an American credit system, branch campuses follow their British, Australian or Indian parent university, and the same subject can carry a different name and exam style from one campus to the next.',
      'That is why we start from your course outline rather than a fixed syllabus. Send us the outline, the textbook and your assessment dates, and the plan is built around them.',
    ],
    universities: [
      'Khalifa University',
      'United Arab Emirates University',
      'American University of Sharjah',
      'University of Sharjah',
      'Heriot-Watt University Dubai',
      'University of Wollongong in Dubai',
      'BITS Pilani Dubai Campus',
      'Manipal Academy of Higher Education Dubai',
    ],
    coursesHeading: 'Which engineering courses can UAE students get help with?',
    courses: [
      { theirs: 'Calculus I, II and III', covers: 'Limits to multivariable and vector calculus' },
      { theirs: 'Differential Equations and Linear Algebra', covers: 'ODEs, Laplace transforms, matrices and eigenvalues' },
      { theirs: 'Statics, Dynamics, Mechanics of Materials', covers: 'Free-body diagrams, kinematics, stress and strain' },
      { theirs: 'Thermodynamics and Fluid Mechanics', covers: 'Laws, cycles, Bernoulli and pipe flow' },
      { theirs: 'Engineering Mathematics (British and Indian campuses)', covers: 'Matched module by module to your outline' },
      { theirs: 'Introduction to Programming', covers: 'Python for engineering problems' },
    ],
    calendarHeading: 'When should UAE engineering students start?',
    calendar: [
      { term: 'Fall', months: 'Late August to December', exams: 'Finals in December', start: 'September, before the first midterms' },
      { term: 'Spring', months: 'January to May', exams: 'Finals in May', start: 'January' },
      { term: 'Summer', months: 'June to July', exams: 'End of the short term', start: 'Week one, as the pace is fast' },
    ],
    calendarNote: 'Dates differ by university and campus, so check your own academic calendar.',
    gradingHeading: 'How are you graded?',
    grading:
      'Many UAE universities report a GPA on a 4.0 scale, while branch campuses often use the marking system of their parent university. Tell us your target and your assessment weighting, because a course with heavy midterms needs a different plan from one decided by a final exam.',
    timeHeading: 'What time are classes for students in the UAE?',
    time: 'The UAE is 1.5 hours behind India all year, with no daylight saving. That makes weekday evenings and weekends easy to schedule.',
    slots: [
      { there: '5:00 pm in Dubai', india: '6:30 pm in India' },
      { there: '7:00 pm in Dubai', india: '8:30 pm in India' },
    ],
    integrity:
      'The UAE’s Federal Decree-Law No. 33 of 2023 penalises cheating and disruption in examinations, and universities apply their own academic integrity codes to assignments and projects. We teach concepts and practise similar problems only.',
    integritySource: { href: 'https://uaelegislation.gov.ae/en/legislations/2118', label: 'Read the law on uaelegislation.gov.ae' },
    faqs: [
      {
        q: 'Is there online engineering tutoring for students in Dubai?',
        a: 'Yes. BuzzyBrains Academy teaches engineering students in Dubai and across the UAE through live, one-to-one online classes in maths, mechanical subjects and Python, at UAE-friendly times.',
      },
      {
        q: 'My university is a branch campus. Which syllabus do you follow?',
        a: 'Yours. Branch campuses often follow the parent university’s module descriptions, so send us the module outline and assessment dates and we plan from those.',
      },
      {
        q: 'Do I need to be in Dubai or can I join from Sharjah or Abu Dhabi?',
        a: 'Classes are online, so you can join from any emirate, or from home during the break.',
      },
      {
        q: 'How much does it cost?',
        a: 'Classes for students outside India are priced in US dollars and depend on the subject and number of hours. Message us for current rates.',
      },
      {
        q: 'Can you help with my graded assignment?',
        a: 'No. We explain the underlying ideas and work through similar problems, but we never write or complete graded work.',
      },
    ],
  },
  {
    slug: 'singapore',
    hreflang: 'en-SG',
    formCountry: 'Singapore',
    flag: '🇸🇬',
    name: 'Singapore',
    inName: 'in Singapore',
    metaTitle: 'Engineering Tutor Singapore: NUS, NTU, SIT, SUTD Subjects',
    metaDescription:
      'Online one-to-one engineering tutoring for university students in Singapore: linear algebra, calculus, mechanics, thermofluids and Python, planned around your semester.',
    keywords:
      'engineering tutor Singapore, university engineering tuition Singapore, NUS engineering maths help, NTU mechanics tutor, thermodynamics tutor Singapore, python tutor Singapore university',
    heroTitle: ['Engineering', 'tuition for'],
    heroHighlight: 'Singapore students.',
    heroLede:
      'One-to-one online tuition for engineering undergraduates in Singapore, built around a short, fast semester where falling behind by two weeks matters.',
    heroCardSub: 'Evening slots in SGT',
    quickAnswer:
      'University engineering students in Singapore can get live one-to-one online tuition from BuzzyBrains Academy in linear algebra, calculus, differential equations, mechanics of materials, thermodynamics, fluid mechanics and Python. Singapore is 2.5 hours ahead of India, so a 7 pm class in Singapore is 4:30 pm for the tutor. A free diagnostic comes first.',
    intro: [
      'Engineering courses at Singapore universities move quickly: a semester has about thirteen teaching weeks, with continuous assessment running alongside new material and a recess week in the middle.',
      'Tuition works best here when it keeps pace week by week. We follow your lecture schedule, clear the current topic before the next one lands, and use recess week to repair anything from earlier.',
    ],
    universities: [
      'National University of Singapore (NUS)',
      'Nanyang Technological University (NTU)',
      'Singapore Institute of Technology (SIT)',
      'Singapore University of Technology and Design (SUTD)',
      'Singapore University of Social Sciences (SUSS)',
    ],
    coursesHeading: 'Which Singapore engineering courses do you cover?',
    courses: [
      { theirs: 'Linear Algebra and Calculus', covers: 'The common first-year mathematics core' },
      { theirs: 'Differential Equations and Probability', covers: 'Modelling, transforms and statistics' },
      { theirs: 'Statics and Mechanics of Materials', covers: 'Equilibrium, stress, bending and torsion' },
      { theirs: 'Thermodynamics, Fluid Mechanics, Heat Transfer', covers: 'The thermofluids sequence' },
      { theirs: 'Programming Methodology and data courses', covers: 'Python, problem solving and basic machine learning' },
      { theirs: 'Physics for engineers', covers: 'Waves, electromagnetism and modern physics basics' },
    ],
    calendarHeading: 'When is the best time to start tuition in Singapore?',
    calendar: [
      { term: 'Semester 1', months: 'August to December', exams: 'Late November to early December', start: 'Weeks 1 to 3, before quizzes begin' },
      { term: 'Semester 2', months: 'January to May', exams: 'Late April to early May', start: 'January' },
      { term: 'Special term', months: 'May to July', exams: 'End of the term', start: 'The first week' },
    ],
    calendarNote: 'Each university publishes its own calendar, and polytechnic and applied-degree timetables can differ.',
    gradingHeading: 'How does grading affect the plan?',
    grading:
      'NUS and NTU report GPA on a 5.0 scale, and many courses are graded relative to the cohort. That makes accuracy on standard questions as important as the hard ones, so we drill both.',
    timeHeading: 'What time are classes in Singapore?',
    time: 'Singapore is 2.5 hours ahead of India all year. Late-afternoon and evening Singapore slots fit comfortably.',
    slots: [
      { there: '5:00 pm in Singapore', india: '2:30 pm in India' },
      { there: '8:00 pm in Singapore', india: '5:30 pm in India' },
    ],
    integrity:
      'Singapore’s universities treat contract cheating and unauthorised help as serious academic misconduct under their own codes, and some courses limit how outside help and AI tools may be used. Check your course rules. We teach concepts and practise similar problems only.',
    faqs: [
      {
        q: 'Where can an NUS or NTU engineering student find online tuition?',
        a: 'BuzzyBrains Academy offers live one-to-one online tuition in engineering maths, mechanics, thermofluids and Python for students at Singapore universities. It is independent and not affiliated with any university.',
      },
      {
        q: 'Can tuition keep up with a 13-week semester?',
        a: 'Yes, if it starts early. We follow your lecture schedule week by week and use recess week to close gaps before the second half.',
      },
      {
        q: 'Do you teach polytechnic students preparing for university?',
        a: 'Yes. A bridging plan covering calculus, linear algebra and mechanics is a good use of the weeks before your degree starts.',
      },
      {
        q: 'How are fees charged for Singapore students?',
        a: 'Classes for students outside India are priced in US dollars and depend on the subject and number of hours. Message us for current rates.',
      },
      {
        q: 'Will you solve my graded problem set?',
        a: 'No. We teach the method on similar problems so you can solve your own set yourself.',
      },
    ],
  },
  {
    slug: 'australia',
    hreflang: 'en-AU',
    formCountry: 'Australia',
    flag: '🇦🇺',
    name: 'Australia',
    inName: 'in Australia',
    metaTitle: 'Engineering Tutor Australia: Online Uni Maths & Mechanics',
    metaDescription:
      'Online one-to-one engineering tutoring for Australian uni students: engineering maths, statics, dynamics, thermofluids and Python, for semester or trimester units.',
    keywords:
      'engineering tutor Australia, online engineering tutoring Sydney, engineering maths tutor Melbourne, statics tutor Brisbane, uni engineering help, thermodynamics tutor Australia',
    heroTitle: ['Engineering', 'tutoring for'],
    heroHighlight: 'Aussie uni students.',
    heroLede:
      'Live one-to-one online tutoring for engineering students across Australia, whether your units run in semesters or trimesters.',
    heroCardSub: 'Afternoons and evenings AEST',
    quickAnswer:
      'BuzzyBrains Academy tutors Australian engineering students online, one-to-one, in engineering mathematics, statics, dynamics, mechanics of solids, thermodynamics, fluid mechanics and Python. Sydney and Melbourne are 4.5 to 5.5 hours ahead of India, so Australian afternoons and evenings work. The long summer break suits bridging and resit preparation.',
    intro: [
      'Australian engineering programs use different words for the same thing: units at some universities, subjects or courses at others. Calendars differ too, with most on two semesters and some on three terms.',
      'Tell us your unit code, outline and assessment weighting. If your unit has a hurdle requirement on the final exam, we plan for that first.',
    ],
    universities: [
      'University of New South Wales (UNSW)',
      'University of Sydney',
      'University of Melbourne',
      'Monash University',
      'University of Queensland',
      'University of Technology Sydney (UTS)',
      'RMIT University',
      'University of Western Australia',
    ],
    coursesHeading: 'Which Australian engineering units do you tutor?',
    courses: [
      { theirs: 'Engineering Mathematics 1 and 2', covers: 'Calculus, linear algebra and differential equations' },
      { theirs: 'Engineering Mechanics', covers: 'Statics and dynamics' },
      { theirs: 'Mechanics of Solids', covers: 'Stress, strain, bending, torsion and buckling' },
      { theirs: 'Thermodynamics and Fluid Mechanics', covers: 'Energy, cycles and flow' },
      { theirs: 'Engineering Computing', covers: 'Programming in Python and numerical methods' },
      { theirs: 'Engineering Physics', covers: 'First-year physics for engineers' },
    ],
    calendarHeading: 'When should you start tutoring in Australia?',
    calendar: [
      { term: 'Semester 1', months: 'Late February to June', exams: 'June', start: 'March' },
      { term: 'Semester 2', months: 'Late July to November', exams: 'November', start: 'August' },
      { term: 'Summer break', months: 'December to February', exams: 'Supplementary and summer units vary', start: 'December, to bridge into the next year' },
    ],
    calendarNote: 'Some universities, including UNSW in recent years, run three terms, so check your own academic calendar.',
    gradingHeading: 'What grade are you aiming for?',
    grading:
      'Most Australian universities use High Distinction, Distinction, Credit and Pass bands, often with 50 as the pass mark and sometimes a separate hurdle on the exam. A plan to clear a hurdle looks very different from a plan for a High Distinction.',
    timeHeading: 'What time are classes for Australian students?',
    time: 'Sydney and Melbourne are 5.5 hours ahead of India during daylight saving (October to April) and 4.5 hours otherwise. Brisbane stays 4.5 hours ahead, and Perth 2.5 hours.',
    slots: [
      { there: '5:00 pm in Sydney (summer time)', india: '11:30 am in India' },
      { there: '7:00 pm in Perth', india: '4:30 pm in India' },
    ],
    integrity:
      'In Australia it is an offence to provide or advertise academic cheating services to higher-education students, including from overseas. We teach concepts and practise similar problems, and never complete assessed work.',
    integritySource: {
      href: 'https://www.teqsa.gov.au/students/student-academic-misconduct-resources/contract-cheating-large-scale-cases-and-gen-ai',
      label: 'TEQSA guidance on contract cheating',
    },
    faqs: [
      {
        q: 'Is online engineering tutoring legal in Australia?',
        a: 'Yes. Teaching you the subject is legal. What is banned is providing or advertising cheating services, such as completing assessments for students, and we do not do that.',
      },
      {
        q: 'Can you help me prepare for a supplementary exam?',
        a: 'Yes. Send us the unit outline, your result and the exam date, and we will plan a focused revision schedule around the weak topics.',
      },
      {
        q: 'Do you tutor during the summer break?',
        a: 'Yes. December to February is a good window to rebuild mathematics or mechanics before second year.',
      },
      {
        q: 'How much is engineering tutoring for Australian students?',
        a: 'Classes for students outside India are priced in US dollars and depend on the subject and number of hours. Message us for current rates.',
      },
      {
        q: 'Do you cover units at my university?',
        a: 'We teach to your unit outline, so share it with us. We are independent and not affiliated with any university.',
      },
    ],
  },
  {
    slug: 'uk',
    hreflang: 'en-GB',
    formCountry: 'United Kingdom',
    flag: '🇬🇧',
    name: 'UK',
    inName: 'in the UK',
    metaTitle: 'Engineering Tutor UK: Online Maths, Mechanics & Thermofluids',
    metaDescription:
      'Online one-to-one engineering tutoring for UK university students: engineering mathematics, mechanics, solids, thermofluids and Python, for January and summer exams.',
    keywords:
      'engineering tutor UK, university engineering tutor online, engineering maths tutor London, solid mechanics tutor UK, thermofluids tutor, engineering resit help',
    heroTitle: ['Engineering', 'tutoring for'],
    heroHighlight: 'UK students.',
    heroLede:
      'Live one-to-one online tutoring for undergraduate engineers in the UK, planned around your modules, January exams, summer exams and August resits.',
    heroCardSub: 'UK afternoons work well',
    quickAnswer:
      'UK engineering undergraduates can get live one-to-one online tutoring from BuzzyBrains Academy in engineering mathematics, mechanics, solid mechanics and structures, thermofluids and programming. India is 5.5 hours ahead in winter, so UK afternoons suit best. Tutoring follows your module descriptions and exam dates, starting with a free diagnostic.',
    intro: [
      'UK engineering degrees are usually built from year-long or semester modules, and your final classification gives later years more weight. First year may not count towards it, but its mathematics and mechanics underpin everything that does.',
      'We work from your module descriptor and past papers where your department releases them, with special attention to January exams, which arrive quickly after the winter break.',
    ],
    universities: [
      'Imperial College London',
      'University of Manchester',
      'University of Sheffield',
      'University of Southampton',
      'University of Leeds',
      'University of Birmingham',
      'University of Warwick',
      'Loughborough University',
    ],
    coursesHeading: 'Which UK engineering modules do you tutor?',
    courses: [
      { theirs: 'Engineering Mathematics', covers: 'Calculus, linear algebra, ODEs, Fourier and Laplace' },
      { theirs: 'Mechanics / Statics and Dynamics', covers: 'Forces, motion, energy and vibration basics' },
      { theirs: 'Solid Mechanics and Structures', covers: 'Stress, deflection and structural analysis' },
      { theirs: 'Thermofluids', covers: 'Thermodynamics and fluid mechanics together' },
      { theirs: 'Computing and Programming', covers: 'Python for engineering analysis' },
      { theirs: 'Engineering Science / Physics modules', covers: 'Matched to your descriptor' },
    ],
    calendarHeading: 'When should UK students start before exams?',
    calendar: [
      { term: 'Autumn', months: 'Late September to December', exams: 'January at many universities', start: 'October, and revise over December' },
      { term: 'Spring', months: 'January to April', exams: 'May to June', start: 'February' },
      { term: 'Summer resits', months: 'June to August', exams: 'August', start: 'As soon as results arrive' },
    ],
    calendarNote: 'Term and exam dates differ between universities, so check your own.',
    gradingHeading: 'What classification are you working towards?',
    grading:
      'The usual bands are First (70% and above), 2:1 (60 to 69%), 2:2 (50 to 59%) and Third (40 to 49%). Many accredited courses also set minimum module marks, so one weak module can matter more than your average suggests.',
    timeHeading: 'What time are classes for UK students?',
    time: 'India is 5.5 hours ahead of the UK in winter and 4.5 hours ahead during British Summer Time. UK mornings and afternoons are easiest.',
    slots: [
      { there: '2:00 pm in London (winter)', india: '7:30 pm in India' },
      { there: '4:00 pm in London (winter)', india: '9:30 pm in India' },
    ],
    integrity:
      'In England, the Skills and Post-16 Education Act 2022 makes it an offence to provide or advertise cheating services to students for payment, and universities across the UK have their own misconduct rules. We teach concepts and practise similar problems only.',
    integritySource: { href: 'https://www.legislation.gov.uk/ukpga/2022/21/part/4/chapter/1', label: 'Read the Act on legislation.gov.uk' },
    faqs: [
      {
        q: 'Can I get an online tutor for engineering maths in the UK?',
        a: 'Yes. BuzzyBrains Academy tutors UK undergraduates one-to-one online in engineering mathematics, following your module descriptor and exam dates.',
      },
      {
        q: 'Can you help me prepare for August resits?',
        a: 'Yes. Start as soon as you receive your results, so there is time to rebuild weak topics before practising past-paper style questions.',
      },
      {
        q: 'Does first year really matter if it does not count?',
        a: 'It often does not count towards classification, but later modules assume first-year mathematics and mechanics, and you usually need to pass to progress.',
      },
      {
        q: 'How much does an engineering tutor cost for UK students?',
        a: 'Classes for students outside India are priced in US dollars and depend on the subject and number of hours. Message us for current rates.',
      },
      {
        q: 'Will you help with coursework?',
        a: 'We explain the theory behind it and practise similar problems, but we never write or complete assessed coursework.',
      },
    ],
  },
  {
    slug: 'usa',
    hreflang: 'en-US',
    formCountry: 'United States',
    flag: '🇺🇸',
    name: 'USA',
    inName: 'in the USA',
    metaTitle: 'Online Engineering Tutor USA: Calculus, Statics, Thermo',
    metaDescription:
      'One-to-one online engineering tutoring for US college students: Calculus I–III, differential equations, statics, dynamics, mechanics of materials, thermo and fluids.',
    keywords:
      'online engineering tutor USA, statics tutor online, thermodynamics tutor college, calculus 3 tutor, dynamics help, mechanics of materials tutor, fluid mechanics tutor',
    heroTitle: ['Engineering', 'tutoring for'],
    heroHighlight: 'US college students.',
    heroLede:
      'One-to-one online help with the courses that decide whether sophomore year goes well: calculus, differential equations, statics, dynamics, strength of materials and thermo.',
    heroCardSub: 'US evenings or early mornings',
    quickAnswer:
      'BuzzyBrains Academy offers US engineering students live one-to-one online tutoring in Calculus I to III, linear algebra, differential equations, statics, dynamics, mechanics of materials, thermodynamics, fluid mechanics and Python. India is 10.5 hours ahead of Eastern time in winter, so an 8 pm Eastern class is 6:30 am for the tutor.',
    intro: [
      'US engineering programs stack courses tightly: dynamics assumes statics, thermodynamics and fluids assume calculus and physics. A shaky prerequisite shows up one semester later, usually at the first midterm.',
      'We start with a diagnostic that checks the prerequisites as well as the current course, then follow your syllabus and problem-set rhythm from week to week.',
    ],
    universities: [
      'Purdue University',
      'Georgia Institute of Technology',
      'University of Illinois Urbana-Champaign',
      'University of Michigan',
      'Texas A&M University',
      'Penn State',
      'Arizona State University',
    ],
    coursesHeading: 'Which US engineering courses do you tutor?',
    courses: [
      { theirs: 'Calculus I, II and III', covers: 'Through multivariable and vector calculus' },
      { theirs: 'Linear Algebra and Differential Equations', covers: 'Systems, eigenvalues, ODEs and Laplace' },
      { theirs: 'Statics and Dynamics', covers: 'Equilibrium, kinematics and kinetics' },
      { theirs: 'Mechanics of Materials', covers: 'Often called Strength of Materials' },
      { theirs: 'Thermodynamics, Fluid Mechanics, Heat Transfer', covers: 'The thermal-fluid sequence' },
      { theirs: 'Intro to Programming and Machine Learning', covers: 'Python for engineering students' },
    ],
    calendarHeading: 'When is the best time to get an engineering tutor?',
    calendar: [
      { term: 'Fall', months: 'Late August to December', exams: 'Finals in December', start: 'Before the first midterm, usually September' },
      { term: 'Spring', months: 'January to May', exams: 'Finals in May', start: 'January' },
      { term: 'Summer', months: 'May to August', exams: 'Compressed term finals', start: 'Week one, or use the break to prepare' },
    ],
    calendarNote: 'Quarter-system schools run on a different calendar, so send us your syllabus with its exam dates.',
    gradingHeading: 'How is your course graded?',
    grading:
      'Courses usually report letter grades on a 4.0 GPA scale and weight homework, midterms and a final, sometimes with a curve. Send us the weighting, and we put time where the points are.',
    timeHeading: 'What time are tutoring sessions for US students?',
    time: 'India is 10.5 hours ahead of Eastern time and 13.5 hours ahead of Pacific time in winter, one hour less during daylight saving. US evenings and early mornings are the usual windows.',
    slots: [
      { there: '8:00 pm Eastern (winter)', india: '6:30 am next day in India' },
      { there: '7:00 am Pacific (winter)', india: '8:30 pm in India' },
    ],
    integrity:
      'US colleges enforce honor codes, and some states restrict the sale of academic work. Ask your instructor what outside help is allowed. We teach concepts and practise similar problems, and never touch graded homework or exams.',
    faqs: [
      {
        q: 'Where can I find an online statics or dynamics tutor?',
        a: 'BuzzyBrains Academy offers live one-to-one online tutoring in statics and dynamics for US students, starting with a free diagnostic that also checks your calculus.',
      },
      {
        q: 'Can you tutor with my textbook?',
        a: 'Yes. Tell us the textbook and edition your course uses and share the syllabus, so notation and problem style match.',
      },
      {
        q: 'Is evening tutoring possible from India?',
        a: 'Yes. An 8 pm Eastern session is 6:30 am in India in winter. For the Pacific coast, early mornings are usually easier.',
      },
      {
        q: 'How much does it cost?',
        a: 'Classes for students outside India are priced in US dollars and depend on the subject and number of hours. Message us for current rates.',
      },
      {
        q: 'Will you do my homework?',
        a: 'No. We work through similar problems with you so you can complete your own homework and be ready for the exam.',
      },
    ],
  },
];

export const ENGINEERING_HUB_PATH = '/engineering-coaching';

export function countryPath(slug: EngineeringCountry['slug']) {
  return `${ENGINEERING_HUB_PATH}/${slug}`;
}

/** hreflang map shared by the hub and every country page (they must reference each other). */
export function engineeringHreflang() {
  const base = 'https://www.buzzybrainsacademy.com';
  return {
    'en-IN': `${base}${ENGINEERING_HUB_PATH}`,
    ...Object.fromEntries(ENGINEERING_COUNTRIES.map((c) => [c.hreflang, `${base}${countryPath(c.slug)}`])),
    'x-default': `${base}${ENGINEERING_HUB_PATH}`,
  };
}
