import type {
  ApplicationRecord,
  ApplicationStep,
  ExamItem,
  FaqItem,
  Program,
  QuizTopic,
  RecentQuizAttempt,
  StudentProfile,
} from '../types';

export const COLLEGE_INFO = {
  name: 'Educational Guidance',
  fullName: 'Educational Guidance',
  tagline: 'सफलता की ओर एक कदम',
  intakeLabel: '2026–27 Admissions Open',
  location: 'सफलता की ओर एक कदम · AICTE & NAAC A+ Partner Network',
  appVersion: 'v1.0.0',
  apkSize: '28.4 MB',
  minAndroid: 'Android 9.0+',
  lastUpdated: 'December 2026',
};

export const CAMPUS_STATS = [
  { label: 'Programs', value: '24+' },
  { label: 'Placement', value: '94%' },
  { label: 'Students', value: '4.8K+' },
  { label: 'Scholarships', value: '₹2.5 Cr' },
];

export const PROGRAMS: Program[] = [
  {
    id: 'btech-cse',
    code: 'BTECH-CS',
    title: 'B.Tech in Computer Science & AI',
    department: 'School of Computing',
    level: 'Undergraduate',
    duration: '4 Years · 8 Semesters',
    annualFee: '₹1,45,000 / yr',
    seatsLeft: 14,
    totalSeats: 120,
    deadline: '15 Jun 2026',
    eligibility: '10+2 with Physics & Maths (min. 60%)',
    highlights: ['AI & Cloud Labs', 'Paid Summer Internships', 'Global Hackathons'],
    featured: true,
  },
  {
    id: 'bba-analytics',
    code: 'BBA-BA',
    title: 'BBA in Business Analytics',
    department: 'School of Management',
    level: 'Undergraduate',
    duration: '3 Years · 6 Semesters',
    annualFee: '₹95,000 / yr',
    seatsLeft: 22,
    totalSeats: 60,
    deadline: '25 Jun 2026',
    eligibility: '10+2 in any stream (min. 55%)',
    highlights: ['Power BI & SQL Track', 'Live Industry Projects', 'Case Competitions'],
  },
  {
    id: 'bdes-product',
    code: 'BDES-UX',
    title: 'B.Des in Product & UI/UX Design',
    department: 'School of Design',
    level: 'Undergraduate',
    duration: '4 Years · 8 Semesters',
    annualFee: '₹1,30,000 / yr',
    seatsLeft: 8,
    totalSeats: 40,
    deadline: '10 Jun 2026',
    eligibility: '10+2 in any stream + Portfolio Review',
    highlights: ['Design Studio Access', 'Prototyping Lab', 'Mentor Critiques'],
  },
  {
    id: 'mba-tech',
    code: 'MBA-TM',
    title: 'MBA in Technology Management',
    department: 'School of Management',
    level: 'Postgraduate',
    duration: '2 Years · 4 Semesters',
    annualFee: '₹2,10,000 / yr',
    seatsLeft: 11,
    totalSeats: 60,
    deadline: '30 Jun 2026',
    eligibility: 'Graduation (min. 55%) + Entrance Score',
    highlights: ['Capstone Consulting', 'Leadership Coaching', 'Corporate Immersion'],
    featured: true,
  },
  {
    id: 'msc-data',
    code: 'MSC-DS',
    title: 'M.Sc in Data Science',
    department: 'School of Computing',
    level: 'Postgraduate',
    duration: '2 Years · 4 Semesters',
    annualFee: '₹1,25,000 / yr',
    seatsLeft: 16,
    totalSeats: 45,
    deadline: '20 Jun 2026',
    eligibility: 'B.Sc / BCA / B.Tech with Maths or CS',
    highlights: ['Research Publications', 'GPU Compute Cluster', 'MLOps Bootcamp'],
  },
  {
    id: 'dip-cloud',
    code: 'DIP-CC',
    title: 'Diploma in Cloud & Cybersecurity',
    department: 'Continuing Education',
    level: 'Diploma',
    duration: '1 Year · 2 Semesters',
    annualFee: '₹62,000 / yr',
    seatsLeft: 19,
    totalSeats: 50,
    deadline: '12 Jul 2026',
    eligibility: '10+2 or ITI / Equivalent',
    highlights: ['Hands-on SOC Labs', 'Certification Prep', 'Weekend Option'],
  },
];

export const ADMISSION_STEPS: ApplicationStep[] = [
  {
    step: 1,
    title: 'Submit Online Inquiry',
    description: 'Choose your preferred program and fill in basic academic details.',
    duration: '3 mins',
  },
  {
    step: 2,
    title: 'Entrance Quiz & Review',
    description: 'Complete the short aptitude test or upload your national exam score.',
    duration: '1–2 days',
  },
  {
    step: 3,
    title: 'Counselling Call',
    description: 'Speak with an admissions advisor about curriculum, hostel, and scholarships.',
    duration: '20 mins',
  },
  {
    step: 4,
    title: 'Seat Confirmation',
    description: 'Verify documents and confirm your seat to unlock your student portal ID.',
    duration: 'Same day',
  },
];

export const ADMISSION_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are merit scholarships available for 2026–27?',
    answer:
      'Yes. Students scoring 85% and above in qualifying exams or in the top 15% of the Educational Guidance Aptitude Quiz receive tuition waivers between 20% and 50%.',
  },
  {
    id: 'faq-2',
    question: 'Can I apply to more than one program?',
    answer:
      'Yes, you can submit up to three program preferences in the same admission cycle without paying any additional application fee.',
  },
  {
    id: 'faq-3',
    question: 'Is this demo saving my personal details?',
    answer:
      'No. This is a static client preview. Any form submissions or quiz attempts stay only inside your browser session and reset when refreshed.',
  },
  {
    id: 'faq-4',
    question: 'How does the hostel and transport allocation work?',
    answer:
      'Once your admission seat is confirmed, hostel room preferences and campus shuttle routes are allocated on a first-come, first-served basis inside the mobile app.',
  },
];

export const UPCOMING_EXAMS: ExamItem[] = [
  {
    id: 'ex-1',
    subject: 'Data Structures & Algorithms',
    code: 'CS-204',
    date: '14 Jan 2027',
    time: '09:30 AM – 11:30 AM',
    duration: '120 mins',
    venue: 'Block B · Hall 204',
    status: 'Live Soon',
    daysLeft: 3,
    syllabus: ['Trees & Binary Search Trees', 'Graph Traversal (BFS/DFS)', 'Dynamic Programming Basics', 'Time & Space Complexity'],
  },
  {
    id: 'ex-2',
    subject: 'Database Management Systems',
    code: 'CS-208',
    date: '18 Jan 2027',
    time: '09:30 AM – 11:30 AM',
    duration: '120 mins',
    venue: 'Block A · Auditorium 1',
    status: 'Upcoming',
    daysLeft: 7,
    syllabus: ['Normalization (1NF–BCNF)', 'SQL Joins & Indexing', 'ACID Transactions', 'Concurrency Control'],
  },
  {
    id: 'ex-3',
    subject: 'Operating Systems',
    code: 'CS-212',
    date: '22 Jan 2027',
    time: '02:00 PM – 04:00 PM',
    duration: '120 mins',
    venue: 'Block C · Lab 102',
    status: 'Upcoming',
    daysLeft: 11,
    syllabus: ['Process Scheduling', 'Deadlock Prevention', 'Virtual Memory & Paging', 'File Systems'],
  },
  {
    id: 'ex-4',
    subject: 'Engineering Mathematics III',
    code: 'MA-201',
    date: '08 Dec 2026',
    time: '09:30 AM – 11:30 AM',
    duration: '120 mins',
    venue: 'Main Hall · Wing D',
    status: 'Completed',
    syllabus: ['Laplace Transforms', 'Fourier Series', 'Partial Differential Equations', 'Complex Variables'],
  },
];

export const QUIZ_TOPICS: QuizTopic[] = [
  {
    id: 'aptitude',
    title: 'Admission Aptitude Warmup',
    category: 'General',
    difficulty: 'Beginner',
    durationMinutes: 5,
    questions: [
      {
        id: 'q-a1',
        question: 'If a train travels 180 km in 3 hours, what is its average speed?',
        options: ['45 km/h', '55 km/h', '60 km/h', '75 km/h'],
        correctIndex: 2,
        explanation: 'Average speed = Total distance ÷ Total time = 180 ÷ 3 = 60 km/h.',
      },
      {
        id: 'q-a2',
        question: 'Which number comes next in the sequence: 3, 6, 12, 24, ___?',
        options: ['36', '42', '48', '54'],
        correctIndex: 2,
        explanation: 'Each term doubles the previous number (24 × 2 = 48).',
      },
      {
        id: 'q-a3',
        question: 'A course fee of ₹10,000 has a 20% merit scholarship. What is the payable amount?',
        options: ['₹7,500', '₹8,000', '₹8,200', '₹9,000'],
        correctIndex: 1,
        explanation: '20% of ₹10,000 is ₹2,000, so ₹10,000 − ₹2,000 = ₹8,000.',
      },
      {
        id: 'q-a4',
        question: 'If ALL engineers are problem solvers and Priya is an engineer, which must be true?',
        options: [
          'Priya is a designer',
          'Priya is a problem solver',
          'All problem solvers are engineers',
          'None of the above',
        ],
        correctIndex: 1,
        explanation: 'Because Priya belongs to the set of engineers, she also belongs to problem solvers.',
      },
    ],
  },
  {
    id: 'cs-core',
    title: 'Computer Science Fundamentals',
    category: 'Core CS',
    difficulty: 'Intermediate',
    durationMinutes: 6,
    questions: [
      {
        id: 'q-c1',
        question: 'What is the worst-case time complexity of binary search on a sorted array of n elements?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 1,
        explanation: 'Binary search halves the remaining search interval on every comparison, yielding O(log n).',
      },
      {
        id: 'q-c2',
        question: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
        options: ['Queue', 'Stack', 'Linked List', 'Min Heap'],
        correctIndex: 1,
        explanation: 'A stack pushes and pops elements from the same end, making the newest item leave first.',
      },
      {
        id: 'q-c3',
        question: 'In relational databases, what does the "A" in ACID stand for?',
        options: ['Availability', 'Atomicity', 'Association', 'Accuracy'],
        correctIndex: 1,
        explanation: 'Atomicity guarantees that a transaction succeeds completely or rolls back completely.',
      },
      {
        id: 'q-c4',
        question: 'Which HTTP status code indicates a resource was successfully created?',
        options: ['200 OK', '201 Created', '204 No Content', '302 Found'],
        correctIndex: 1,
        explanation: '201 Created specifically signals that a request resulted in one or more new resources.',
      },
    ],
  },
  {
    id: 'design-ux',
    title: 'UI/UX & Mobile Basics',
    category: 'Design',
    difficulty: 'Beginner',
    durationMinutes: 5,
    questions: [
      {
        id: 'q-d1',
        question: 'What is the recommended minimum touch target size on Android for comfortable tapping?',
        options: ['24×24 dp', '32×32 dp', '48×48 dp', '72×72 dp'],
        correctIndex: 2,
        explanation: 'Material Design recommends 48×48 dp touch targets so thumbs can tap reliably without mis-clicks.',
      },
      {
        id: 'q-d2',
        question: 'Which contrast ratio is the WCAG AA minimum for normal body text?',
        options: ['2.5:1', '3.0:1', '4.5:1', '7.0:1'],
        correctIndex: 2,
        explanation: 'WCAG AA requires at least 4.5:1 contrast for normal-sized text and 3:1 for large text.',
      },
      {
        id: 'q-d3',
        question: 'Where should primary navigation live for one-handed thumb usage on phones?',
        options: ['Top-left corner', 'Bottom bar', 'Deep footer', 'Right edge drawer'],
        correctIndex: 1,
        explanation: 'A bottom tab bar sits directly inside the natural thumb arc on modern tall smartphones.',
      },
    ],
  },
];

export const DEFAULT_STUDENT: StudentProfile = {
  name: 'Aarav Kulkarni',
  rollNo: 'VIT-2025-CS042',
  email: 'aarav.kulkarni@educationalguidance.edu',
  phone: '+91 98450 22190',
  program: 'B.Tech in Computer Science & AI',
  semester: 'Semester 4',
  section: 'Section A',
  validTill: 'Jun 2028',
  bloodGroup: 'O+',
  attendancePercent: 91,
  avgQuizScore: 86,
  activeApplications: 2,
  creditsCompleted: 78,
  totalCredits: 160,
};

export const INITIAL_APPLICATIONS: ApplicationRecord[] = [
  {
    id: 'APP-2026-4812',
    programTitle: 'B.Tech in Computer Science & AI',
    submittedOn: '18 Dec 2026',
    status: 'Shortlisted',
  },
  {
    id: 'APP-2026-4890',
    programTitle: 'Diploma in Cloud & Cybersecurity',
    submittedOn: '24 Dec 2026',
    status: 'Under Review',
  },
];

export const RECENT_QUIZ_ATTEMPTS: RecentQuizAttempt[] = [
  { id: 'rq-1', topic: 'Computer Science Fundamentals', date: '26 Dec 2026', score: 4, total: 4 },
  { id: 'rq-2', topic: 'Admission Aptitude Warmup', date: '21 Dec 2026', score: 3, total: 4 },
  { id: 'rq-3', topic: 'UI/UX & Mobile Basics', date: '15 Dec 2026', score: 3, total: 3 },
];

export const APK_INSTALL_STEPS = [
  {
    step: 1,
    title: 'Download the APK file',
    detail: 'Tap the Download APK button above to save educational-guidance-v1.0.0.apk to your device.',
  },
  {
    step: 2,
    title: 'Allow unknown apps',
    detail: 'When prompted by Android, tap Settings and toggle on “Allow from this source” for your browser.',
  },
  {
    step: 3,
    title: 'Install & sign in',
    detail: 'Return to the prompt, tap Install, then open Educational Guidance and sign in with your portal ID.',
  },
];
