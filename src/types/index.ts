export type PageId =
  | 'home'
  | 'dashboard'
  | 'library'
  | 'practice'
  | 'journey'
  | 'interviews'
  | 'progress';

export type LanguageId = 'c' | 'cpp' | 'java' | 'python';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface RelatedPracticeQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  languageId: LanguageId;
  chapterNumber: number;
  title: string;
  readTime: string;
  introduction: string;
  explanation: string;
  syntax: string;
  codeExample: string;
  expectedOutput: string;
  importantPoints: string[];
  relatedQuestions: RelatedPracticeQuestion[];
}

export interface LanguageBook {
  id: LanguageId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  coverImage: string;
  accentHex: string;
  surfaceTint: string;
  levelLabel: string;
  totalChapters: number;
}

export interface QuizQuestion {
  id: string;
  languageId: LanguageId;
  topic: string;
  type: 'mcq' | 'output';
  difficulty: DifficultyLevel;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  languageLabel: string;
  topicLabel: string;
  score: number;
  totalQuestions: number;
  percentage: number;
}

export interface JourneyNode {
  id: string;
  level: DifficultyLevel;
  order: number;
  title: string;
  summary: string;
  duration: string;
  concepts: string[];
  explanation: string;
  codePreview: string;
  codeLanguage: string;
  recommendedLessonIds: string[];
  checkQuestion: {
    prompt: string;
    options: [string, string, string, string];
    correctIndex: number;
    explanation: string;
  };
}

export type InterviewCategoryId =
  | 'c'
  | 'cpp'
  | 'java'
  | 'python'
  | 'oops'
  | 'dbms'
  | 'os'
  | 'cn'
  | 'dsa'
  | 'hr';

export interface InterviewCategory {
  id: InterviewCategoryId;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
  pastelBg: string;
}

export interface InterviewQuestion {
  id: string;
  categoryId: InterviewCategoryId;
  difficulty: DifficultyLevel;
  question: string;
  answer: string;
  explanation: string;
  interviewTip: string;
}

export interface RecentTopic {
  lessonId: string;
  languageId: LanguageId;
  title: string;
  visitedAt: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  requirementText: string;
  unlocked: boolean;
  progressCurrent: number;
  progressTarget: number;
  accentHex: string;
}

export interface UserProgressState {
  completedLessons: string[];
  quizHistory: QuizAttempt[];
  bookmarkedInterviews: string[];
  completedInterviews: string[];
  completedJourneyNodes: string[];
  recentTopics: RecentTopic[];
  activityDates: string[]; // ISO YYYY-MM-DD dates for streak calculation
}

export interface NavigationIntent {
  page: PageId;
  languageId?: LanguageId;
  lessonId?: string;
  practiceLanguage?: LanguageId | 'all';
  practiceTopic?: string;
  interviewCategory?: InterviewCategoryId | 'all';
  startInterviewPractice?: boolean;
}
