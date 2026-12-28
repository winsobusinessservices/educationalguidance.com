export type PageId = 'admissions' | 'exams' | 'download' | 'profile';

export type ProgramLevel = 'All' | 'Undergraduate' | 'Postgraduate' | 'Diploma';

export interface Program {
  id: string;
  code: string;
  title: string;
  department: string;
  level: Exclude<ProgramLevel, 'All'>;
  duration: string;
  annualFee: string;
  seatsLeft: number;
  totalSeats: number;
  deadline: string;
  eligibility: string;
  highlights: string[];
  featured?: boolean;
}

export interface ApplicationStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ExamItem {
  id: string;
  subject: string;
  code: string;
  date: string;
  time: string;
  duration: string;
  venue: string;
  status: 'Upcoming' | 'Live Soon' | 'Completed';
  daysLeft?: number;
  syllabus: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizTopic {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface StudentProfile {
  name: string;
  rollNo: string;
  email: string;
  phone: string;
  program: string;
  semester: string;
  section: string;
  validTill: string;
  bloodGroup: string;
  attendancePercent: number;
  avgQuizScore: number;
  activeApplications: number;
  creditsCompleted: number;
  totalCredits: number;
}

export interface ApplicationRecord {
  id: string;
  programTitle: string;
  submittedOn: string;
  status: 'Under Review' | 'Shortlisted' | 'Submitted';
}

export interface RecentQuizAttempt {
  id: string;
  topic: string;
  date: string;
  score: number;
  total: number;
}
