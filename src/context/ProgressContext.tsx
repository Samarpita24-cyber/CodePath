import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AchievementBadge,
  DifficultyLevel,
  LanguageId,
  QuizAttempt,
  UserProgressState
} from '../types';
import { ALL_LESSONS } from '../data/languages';
import { INTERVIEW_QUESTIONS } from '../data/interviews';
import { JOURNEY_NODES } from '../data/journey';

const STORAGE_KEY = 'codepath_academy_progress_v1';

const DEFAULT_PROGRESS: UserProgressState = {
  completedLessons: [],
  quizHistory: [],
  bookmarkedInterviews: [],
  completedInterviews: [],
  completedJourneyNodes: [],
  recentTopics: [],
  activityDates: []
};

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysIso(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + deltaDays);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function computeStreak(dates: string[]): number {
  if (!dates.length) return 0;
  const uniqueSet = new Set(dates);
  const today = getTodayIso();
  const yesterday = addDaysIso(today, -1);

  let cursor = uniqueSet.has(today) ? today : uniqueSet.has(yesterday) ? yesterday : '';
  if (!cursor) return 0;

  let streak = 0;
  while (uniqueSet.has(cursor)) {
    streak += 1;
    cursor = addDaysIso(cursor, -1);
  }
  return streak;
}

function loadFromStorage(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      bookmarkedInterviews: Array.isArray(parsed.bookmarkedInterviews)
        ? parsed.bookmarkedInterviews
        : [],
      completedInterviews: Array.isArray(parsed.completedInterviews)
        ? parsed.completedInterviews
        : [],
      completedJourneyNodes: Array.isArray(parsed.completedJourneyNodes)
        ? parsed.completedJourneyNodes
        : [],
      recentTopics: Array.isArray(parsed.recentTopics) ? parsed.recentTopics : [],
      activityDates: Array.isArray(parsed.activityDates) ? parsed.activityDates : []
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

interface ProgressContextValue {
  progress: UserProgressState;
  toggleLessonComplete: (lessonId: string) => void;
  recordRecentTopic: (lessonId: string, languageId: LanguageId, title: string) => void;
  addQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'date'>) => void;
  toggleInterviewBookmark: (questionId: string) => void;
  toggleInterviewComplete: (questionId: string) => void;
  markInterviewComplete: (questionId: string) => void;
  completeJourneyNode: (nodeId: string) => void;
  isJourneyNodeUnlocked: (nodeId: string) => boolean;
  resetAllProgress: () => void;

  // Derived Statistics
  totalLessons: number;
  completedLessonsCount: number;
  lessonProgressPercent: number;
  totalQuizzesAttempted: number;
  averageQuizScore: number;
  totalInterviews: number;
  completedInterviewsCount: number;
  interviewProgressPercent: number;
  journeyProgressPercent: number;
  overallProgressPercent: number;
  learningStreak: number;
  currentLevel: DifficultyLevel;
  achievements: AchievementBadge[];
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgressState>(() => loadFromStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [progress]);

  const withTodayActivity = (dates: string[]): string[] => {
    const today = getTodayIso();
    return dates.includes(today) ? dates : [...dates, today];
  };

  const toggleLessonComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return {
        ...prev,
        completedLessons,
        activityDates: exists ? prev.activityDates : withTodayActivity(prev.activityDates)
      };
    });
  };

  const recordRecentTopic = (lessonId: string, languageId: LanguageId, title: string) => {
    setProgress((prev) => {
      const filtered = prev.recentTopics.filter((item) => item.lessonId !== lessonId);
      const updated = [
        {
          lessonId,
          languageId,
          title,
          visitedAt: new Date().toISOString()
        },
        ...filtered
      ].slice(0, 6);

      return {
        ...prev,
        recentTopics: updated,
        activityDates: withTodayActivity(prev.activityDates)
      };
    });
  };

  const addQuizAttempt = (attempt: Omit<QuizAttempt, 'id' | 'date'>) => {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString()
    };
    setProgress((prev) => ({
      ...prev,
      quizHistory: [newAttempt, ...prev.quizHistory].slice(0, 40),
      activityDates: withTodayActivity(prev.activityDates)
    }));
  };

  const toggleInterviewBookmark = (questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedInterviews.includes(questionId);
      return {
        ...prev,
        bookmarkedInterviews: exists
          ? prev.bookmarkedInterviews.filter((id) => id !== questionId)
          : [...prev.bookmarkedInterviews, questionId]
      };
    });
  };

  const toggleInterviewComplete = (questionId: string) => {
    setProgress((prev) => {
      const exists = prev.completedInterviews.includes(questionId);
      return {
        ...prev,
        completedInterviews: exists
          ? prev.completedInterviews.filter((id) => id !== questionId)
          : [...prev.completedInterviews, questionId],
        activityDates: exists ? prev.activityDates : withTodayActivity(prev.activityDates)
      };
    });
  };

  const markInterviewComplete = (questionId: string) => {
    setProgress((prev) => {
      if (prev.completedInterviews.includes(questionId)) return prev;
      return {
        ...prev,
        completedInterviews: [...prev.completedInterviews, questionId],
        activityDates: withTodayActivity(prev.activityDates)
      };
    });
  };

  const completeJourneyNode = (nodeId: string) => {
    setProgress((prev) => {
      if (prev.completedJourneyNodes.includes(nodeId)) return prev;
      return {
        ...prev,
        completedJourneyNodes: [...prev.completedJourneyNodes, nodeId],
        activityDates: withTodayActivity(prev.activityDates)
      };
    });
  };

  const isJourneyNodeUnlocked = (nodeId: string): boolean => {
    const index = JOURNEY_NODES.findIndex((node) => node.id === nodeId);
    if (index <= 0) return true;
    const previousNode = JOURNEY_NODES[index - 1];
    return progress.completedJourneyNodes.includes(previousNode.id);
  };

  const resetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const derived = useMemo(() => {
    const totalLessons = ALL_LESSONS.length;
    const completedLessonsCount = progress.completedLessons.length;
    const lessonProgressPercent =
      totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

    const totalQuizzesAttempted = progress.quizHistory.length;
    const averageQuizScore =
      totalQuizzesAttempted > 0
        ? Math.round(
            progress.quizHistory.reduce((sum, item) => sum + item.percentage, 0) /
              totalQuizzesAttempted
          )
        : 0;

    const totalInterviews = INTERVIEW_QUESTIONS.length;
    const completedInterviewsCount = progress.completedInterviews.length;
    const interviewProgressPercent =
      totalInterviews > 0 ? Math.round((completedInterviewsCount / totalInterviews) * 100) : 0;

    const totalJourneyNodes = JOURNEY_NODES.length;
    const completedJourneyCount = progress.completedJourneyNodes.length;
    const journeyProgressPercent =
      totalJourneyNodes > 0 ? Math.round((completedJourneyCount / totalJourneyNodes) * 100) : 0;

    // Weighted overall academy progress across lessons, journey milestones, and interviews
    const overallProgressPercent = Math.round(
      lessonProgressPercent * 0.45 +
        journeyProgressPercent * 0.25 +
        interviewProgressPercent * 0.3
    );

    const learningStreak = computeStreak(progress.activityDates);

    const beginnerNodes = JOURNEY_NODES.filter((n) => n.level === 'Beginner');
    const intermediateNodes = JOURNEY_NODES.filter((n) => n.level === 'Intermediate');
    const finishedBeginner = beginnerNodes.every((n) =>
      progress.completedJourneyNodes.includes(n.id)
    );
    const finishedIntermediate = intermediateNodes.every((n) =>
      progress.completedJourneyNodes.includes(n.id)
    );

    let currentLevel: DifficultyLevel = 'Beginner';
    if ((finishedBeginner && finishedIntermediate) || completedLessonsCount >= 24) {
      currentLevel = 'Advanced';
    } else if (finishedBeginner || completedLessonsCount >= 10) {
      currentLevel = 'Intermediate';
    }

    const combinedMilestones =
      completedLessonsCount + completedJourneyCount + completedInterviewsCount;

    const achievements: AchievementBadge[] = [
      {
        id: 'first-lesson',
        title: 'First Lesson',
        description: 'Opened your first programming handbook and completed a chapter.',
        requirementText: 'Complete 1 programming lesson',
        unlocked: completedLessonsCount >= 1,
        progressCurrent: Math.min(completedLessonsCount, 1),
        progressTarget: 1,
        accentHex: '#4169E1'
      },
      {
        id: 'quiz-explorer',
        title: 'Quiz Explorer',
        description: 'Tested your knowledge in the interactive Practice Zone.',
        requirementText: 'Complete 1 practice quiz',
        unlocked: totalQuizzesAttempted >= 1,
        progressCurrent: Math.min(totalQuizzesAttempted, 1),
        progressTarget: 1,
        accentHex: '#FF9F43'
      },
      {
        id: 'programming-learner',
        title: 'Programming Learner',
        description: 'Built consistent coding foundations across multiple textbook lessons.',
        requirementText: 'Complete 5 programming lessons',
        unlocked: completedLessonsCount >= 5,
        progressCurrent: Math.min(completedLessonsCount, 5),
        progressTarget: 5,
        accentHex: '#2F855A'
      },
      {
        id: 'interview-ready',
        title: 'Interview Ready',
        description: 'Prepared structured technical and HR answers for placement rounds.',
        requirementText: 'Complete 10 interview questions',
        unlocked: completedInterviewsCount >= 10,
        progressCurrent: Math.min(completedInterviewsCount, 10),
        progressTarget: 10,
        accentHex: '#7B4FA2'
      },
      {
        id: 'knowledge-champion',
        title: 'Knowledge Champion',
        description: 'Achieved mastery across lessons, quizzes, journey steps, and interviews.',
        requirementText: 'Complete 20 total milestones & 2 quizzes',
        unlocked: combinedMilestones >= 20 && totalQuizzesAttempted >= 2,
        progressCurrent: Math.min(combinedMilestones, 20),
        progressTarget: 20,
        accentHex: '#D98A12'
      }
    ];

    return {
      totalLessons,
      completedLessonsCount,
      lessonProgressPercent,
      totalQuizzesAttempted,
      averageQuizScore,
      totalInterviews,
      completedInterviewsCount,
      interviewProgressPercent,
      journeyProgressPercent,
      overallProgressPercent,
      learningStreak,
      currentLevel,
      achievements
    };
  }, [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleLessonComplete,
        recordRecentTopic,
        addQuizAttempt,
        toggleInterviewBookmark,
        toggleInterviewComplete,
        markInterviewComplete,
        completeJourneyNode,
        isJourneyNodeUnlocked,
        resetAllProgress,
        ...derived
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
