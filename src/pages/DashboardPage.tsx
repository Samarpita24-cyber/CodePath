import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Flame,
  TrendingUp
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import {
  getLanguageBook,
  LANGUAGE_BOOKS,
  LESSONS_BY_LANGUAGE
} from '../data/languages';
import { NavigationIntent } from '../types';

interface DashboardPageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const {
    progress,
    totalLessons,
    completedLessonsCount,
    lessonProgressPercent,
    totalQuizzesAttempted,
    averageQuizScore,
    totalInterviews,
    completedInterviewsCount,
    interviewProgressPercent,
    overallProgressPercent,
    learningStreak,
    currentLevel,
    achievements
  } = useProgress();

  const unlockedBadges = achievements.filter((a) => a.unlocked).length;

  const stats = [
    {
      label: 'Learning Progress',
      value: `${overallProgressPercent}%`,
      subtext: `Lessons ${lessonProgressPercent}% · Interviews ${interviewProgressPercent}%`,
      accent: '#4169E1',
      tint: '#EEF3FF'
    },
    {
      label: 'Completed Lessons',
      value: `${completedLessonsCount} / ${totalLessons}`,
      subtext:
        completedLessonsCount === 0
          ? 'Start your first chapter'
          : `${totalLessons - completedLessonsCount} chapters remaining`,
      accent: '#2F855A',
      tint: '#ECF9F1'
    },
    {
      label: 'Quizzes Attempted',
      value: `${totalQuizzesAttempted}`,
      subtext:
        totalQuizzesAttempted === 0
          ? 'Try a language quiz'
          : `Average score: ${averageQuizScore}%`,
      accent: '#E07A22',
      tint: '#FFF2E3'
    },
    {
      label: 'Average Quiz Score',
      value: totalQuizzesAttempted > 0 ? `${averageQuizScore}%` : '—',
      subtext:
        totalQuizzesAttempted > 0
          ? 'Calculated across all attempts'
          : 'Complete a quiz to track accuracy',
      accent: '#7B4FA2',
      tint: '#F4EEFB'
    },
    {
      label: 'Interview Prep Progress',
      value: `${completedInterviewsCount} / ${totalInterviews}`,
      subtext: `${interviewProgressPercent}% completed · ${progress.bookmarkedInterviews.length} bookmarked`,
      accent: '#2D4EA6',
      tint: '#ECF1FB'
    },
    {
      label: 'Learning Streak',
      value: `${learningStreak} ${learningStreak === 1 ? 'Day' : 'Days'}`,
      subtext:
        learningStreak > 0
          ? 'Keep studying daily to extend streak'
          : 'Complete any lesson or quiz today',
      accent: '#D97706',
      tint: '#FFF7DB'
    }
  ];

  const quickModules = [
    {
      title: 'Programming Library',
      description: 'Read illustrated lessons in C, C++, Java, and Python.',
      icon: BookOpen,
      tint: '#EEF3FF',
      intent: { page: 'library' as const }
    },
    {
      title: 'Practice Zone',
      description: 'Solve MCQs and trace code output with instant feedback.',
      icon: Code2,
      tint: '#FFF2E3',
      intent: { page: 'practice' as const }
    },
    {
      title: 'Learning Journey',
      description: 'Unlock structured Beginner, Intermediate, and Advanced stages.',
      icon: Compass,
      tint: '#FFF7DB',
      intent: { page: 'journey' as const }
    },
    {
      title: 'Interview Preparation',
      description: 'Search 100 Q&As or launch flashcard Practice Mode.',
      icon: Briefcase,
      tint: '#ECF9F1',
      intent: { page: 'interviews' as const }
    },
    {
      title: 'My Progress & Badges',
      description: `Track ${unlockedBadges}/${achievements.length} badges, bookmarks, and history.`,
      icon: Award,
      tint: '#F4EEFB',
      intent: { page: 'progress' as const }
    }
  ];

  return (
    <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Welcome Banner */}
      <section className="book-card rounded-3xl p-6 sm:p-8 bg-white mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#4169E1] mb-1">
              Student Dashboard · Current Level: {currentLevel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
              Welcome back, Learner!
            </h1>
            <p className="text-sm sm:text-base text-[#52607A] mt-2 max-w-2xl">
              Track your real-time progress across lessons, practice quizzes, learning
              milestones, and interview readiness. Every action is automatically saved
              in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                const latest = progress.recentTopics[0];
                if (latest) {
                  onNavigate({
                    page: 'library',
                    languageId: latest.languageId,
                    lessonId: latest.lessonId
                  });
                } else {
                  onNavigate({ page: 'library' });
                }
              }}
              className="storybook-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>
                {progress.recentTopics.length > 0 ? 'Continue Studying' : 'Open First Lesson'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'practice' })}
              className="storybook-btn-secondary px-5 py-3 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer"
            >
              Take a Practice Quiz
            </button>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mt-6 pt-6 border-t border-[#243047]/10">
          <div className="flex items-center justify-between text-sm font-semibold text-[#243047] mb-2">
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#4169E1]" />
              Overall Academy Mastery
            </span>
            <span className="font-mono font-bold text-[#4169E1] tabular-nums">
              {overallProgressPercent}%
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#F6ECD6] overflow-hidden border border-[#243047]/12">
            <div
              className="h-full rounded-full bg-[#4169E1] transition-all duration-300"
              style={{ width: `${Math.max(overallProgressPercent, 2)}%` }}
            />
          </div>
        </div>
      </section>

      {/* 6 Core Dashboard Statistics */}
      <section aria-label="Learning statistics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {stats.map((item) => (
          <div key={item.label} className="book-card rounded-2xl p-5 bg-white">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#52607A]">
                {item.label}
              </span>
              {item.label === 'Learning Streak' && (
                <Flame className="w-4 h-4 text-[#E07A22]" />
              )}
            </div>
            <div
              className="font-display text-3xl font-extrabold tabular-nums"
              style={{ color: item.accent }}
            >
              {item.value}
            </div>
            <p className="text-xs text-[#52607A] mt-1.5">{item.subtext}</p>
          </div>
        ))}
      </section>

      {/* Main Split: Recently Studied Topics + Language Books Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Recently Studied */}
        <section className="lg:col-span-6 book-card rounded-2xl p-6 bg-white flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-xl font-bold text-[#243047]">
              Recently Studied Topics
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'library' })}
              className="text-xs font-bold text-[#4169E1] hover:underline whitespace-nowrap cursor-pointer"
            >
              Browse All
            </button>
          </div>

          {progress.recentTopics.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 rounded-xl bg-[#FFF8EA] border border-dashed border-[#243047]/20">
              <BookOpen className="w-9 h-9 text-[#4169E1] mb-3" />
              <p className="font-display text-base font-bold text-[#243047]">
                No chapters opened yet
              </p>
              <p className="text-sm text-[#52607A] mt-1 max-w-xs mb-4">
                Open any lesson in C, C++, Java, or Python and it will appear here
                for quick one-click resume.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'library', languageId: 'c' })}
                className="storybook-btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Start with C Programming
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#243047]/10">
              {progress.recentTopics.map((topic) => {
                const book = getLanguageBook(topic.languageId);
                const isDone = progress.completedLessons.includes(topic.lessonId);
                return (
                  <li key={topic.lessonId} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'library',
                          languageId: topic.languageId,
                          lessonId: topic.lessonId
                        })
                      }
                      className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#243047] group-hover:text-[#4169E1] transition-colors truncate">
                          {topic.title}
                        </div>
                        <div className="text-xs text-[#52607A] mt-0.5">
                          {book.name} ·{' '}
                          {isDone ? 'Completed' : 'In progress'}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {isDone && (
                          <CheckCircle2 className="w-4 h-4 text-[#2F855A]" />
                        )}
                        <ArrowRight className="w-4 h-4 text-[#52607A] group-hover:text-[#4169E1] group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Language Progress Breakdown */}
        <section className="lg:col-span-6 book-card rounded-2xl p-6 bg-white">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-xl font-bold text-[#243047]">
              Language Handbook Progress
            </h2>
            <span className="text-xs text-[#52607A] tabular-nums">
              4 Books · {totalLessons} Chapters
            </span>
          </div>

          <div className="space-y-4">
            {LANGUAGE_BOOKS.map((book) => {
              const lessons = LESSONS_BY_LANGUAGE[book.id];
              const done = lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;
              const pct = Math.round((done / lessons.length) * 100);

              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onNavigate({ page: 'library', languageId: book.id })}
                  className="w-full text-left p-3.5 rounded-xl bg-[#FFFDF8] hover:bg-[#FFF8EA] border border-[#243047]/12 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-display text-base font-bold text-[#243047]">
                      {book.name}
                    </span>
                    <span className="text-xs font-semibold text-[#52607A] tabular-nums">
                      {done} / {lessons.length} lessons ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: book.accentHex
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Quick Access to All Modules */}
      <section>
        <h2 className="font-display text-2xl font-extrabold text-[#243047] mb-5">
          Quick Access to Academy Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {quickModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.title}
                type="button"
                onClick={() => onNavigate(mod.intent)}
                className="book-card book-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div
                    className="w-10 h-10 rounded-xl border-2 border-[#243047] flex items-center justify-center mb-3"
                    style={{ backgroundColor: mod.tint }}
                  >
                    <Icon className="w-5 h-5 text-[#243047]" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#243047] mb-1">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-[#52607A] leading-relaxed">
                    {mod.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#4169E1]">
                  Open <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
