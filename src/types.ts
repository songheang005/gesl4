export type ExamType = 'Midterm' | 'Final';
export type Textbook = 'Connectivity 1b' | 'Four Corners 1b' | 'Both (GESL4 Combined)';

export type QuestionCategory = 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'writing';
export type QuestionType = 'multiple-choice' | 'fill-blank' | 'matching' | 'true-false' | 'short-answer' | 'writing';

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface Question {
  id: string;
  category: QuestionCategory;
  type: QuestionType;
  sectionTitle: string;
  prompt: string;
  contextText?: string; // E.g., Reading passage or shared context
  audioScript?: string;  // E.g., Listening script for teacher & TTS
  options?: string[];    // For multiple choice
  matchingPairs?: MatchingPair[]; // For matching type
  correctAnswer: string | string[]; // Single string or array of acceptable answers
  points: number;
  explanation?: string;  // Answer explanation for Teacher Key
  curriculumSource: 'Connectivity 1b' | 'Connectivity 1B' | 'Four Corners 1b' | 'Four Corners 2B' | 'GESL4 General' | string;
  unitReference?: string; // E.g. "Connectivity Unit 6: Food & Dining"
}

export interface ReadingPassage {
  title: string;
  content: string;
  wordCount?: number;
}

export interface ExamConfig {
  title: string;
  subtitle: string;
  schoolName: string;
  examType: ExamType;
  textbook: Textbook;
  durationMinutes: number;
  passingScore: number;
  totalPoints: number;
  includeListening: boolean;
  includeReading: boolean;
  includeWriting: boolean;
  useAiGenerator?: boolean;
  aiTopicPrompt?: string;
}

export interface Exam {
  id: string;
  config: ExamConfig;
  readingPassage?: ReadingPassage;
  listeningScript?: string;
  listeningPassageTitle?: string;
  questions: Question[];
  createdAt: string;
}

export interface StudentSubmission {
  id: string;
  examId: string;
  studentName: string;
  studentId: string;
  className: string;
  submittedAt: string;
  answers: Record<string, string | Record<string, string>>; // questionId -> answer string or object for matching
  autoScore: number;
  maxAutoScore: number;
  manualScore: number;
  maxManualScore: number;
  totalScore: number;
  totalMaxScore: number;
  percentage: number;
  gradeLetter: string;
  teacherFeedback: Record<string, { points: number; comment: string }>; // questionId -> manual score & comment
  timeSpentSeconds: number;
  isFullyGraded: boolean;
}

export interface CategoryScore {
  category: QuestionCategory;
  earned: number;
  max: number;
  percentage: number;
}

export interface ExamTemplate {
  id: string;
  name: string;
  description: string;
  category: 'Official' | 'Midterm' | 'Final' | 'Quiz' | 'Custom';
  config: ExamConfig;
  readingPassage?: ReadingPassage;
  listeningScript?: string;
  listeningPassageTitle?: string;
  questions: Question[];
  isBuiltIn?: boolean;
  createdAt: string;
}

