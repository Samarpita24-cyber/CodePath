import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Trash2
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { LANGUAGE_BOOKS, LESSONS_BY_LANGUAGE } from '../data/languages';
import {
  getInterviewCategory,
  INTERVIEW_CATEGORIES,
  INTERVIEW_QUESTIONS
} from '../data/interviews';
import { AchievementMedal } from '../components/BookIllustration';
import { ConfirmModal } from '../components/ConfirmModal';
import { NavigationIntent } from '../types';

interface MyProgressPageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function MyProgressPage({ onNavigate }: MyProgressPageProps) {
  const {
    progress,
    totalLessons,
    completedLessonsCount,
    totalQuizzesAttempted,
    averageQuizScore,
    totalInterviews,
    completedInterviewsCount,
    currentLevel,
    learningStreak,
    achievements,
    toggleInterviewBookmark,
    resetAllProgress
  } = useProgress();

  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [expandedBookmarkId, setExpandedBookmarkId] = useState<string | null>(
    null
  );

  const bookmarkedQuestions = INTERVIEW_QUESTIONS.filter((q) =>
    progress.bookmarkedInterviews.includes(q.id)
  );
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const handleConfirmReset = () => {
    resetAllProgress();
    setResetModalOpen(false);
  };

  return (
    <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-semibold text-[#4169E1] mb-1">
            My Learning Dashboard · Current Level: {currentLevel}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
            My Progress &amp; Achievements
          </h1>
          <p className="text-sm sm:text-base text-[#52607A] mt-1.5 max-w-2xl">
            Your complete learning record saved automatically in browser LocalStorage—
            including completed chapters, quiz attempts, bookmarked interview
            questions, and earned badges.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setResetModalOpen(true)}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-[#C5483A] bg-white hover:bg-[#FDEEEB] border-2 border-[#C5483A]/40 inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start md:self-auto transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Progress</span>
        </button>
      </div>

      {/* Top Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
        {[
          { label: 'Current Level', value: currentLevel, color: '#4169E1' },
          {
            label: 'Lessons Done',
            value: `${completedLessonsCount}/${totalLessons}`,
            color: '#2F855A'
          },
          {
            label: 'Quiz Attempts',
            value: `${totalQuizzesAttempted}`,
            color: '#E07A22'
          },
          {
            label: 'Avg Quiz Score',
            value: totalQuizzesAttempted > 0 ? `${averageQuizScore}%` : '—',
            color: '#7B4FA2'
          },
          {
            label: 'Interviews Done',
            value: `${completedInterviewsCount}/${totalInterviews}`,
            color: '#2D4EA6'
          },
          {
            label: 'Study Streak',
            value: `${learningStreak}d`,
            color: '#D97706'
          }
        ].map((metric) => (
          <div key={metric.label} className="book-card rounded-2xl p-4 bg-white">
            <div className="text-xs font-semibold text-[#52607A] mb-1">
              {metric.label}
            </div>
            <div
              className="font-display text-2xl font-extrabold tabular-nums"
              style={{ color: metric.color }}
            >
              {metric.value}
            </div>
          </div>
        ))}
      </section>

      {/* Achievement Badges */}
      <section className="mb-10">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2 className="font-display text-2xl font-extrabold text-[#243047]">
            Learning Achievements
          </h2>
          <span className="text-xs font-semibold text-[#52607A] tabular-nums">
            {unlockedCount} of {achievements.length} badges earned
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((badge) => {
            const pct = Math.round(
              (badge.progressCurrent / badge.progressTarget) * 100
            );
            return (
              <div
                key={badge.id}
                className={`book-card rounded-2xl p-5 flex items-start gap-4 ${
                  badge.unlocked ? 'bg-white' : 'bg-[#FFFDF8]/80'
                }`}
              >
                <AchievementMedal
                  id={badge.id}
                  unlocked={badge.unlocked}
                  accentHex={badge.accentHex}
                />

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#243047]">
                      {badge.title}
                    </h3>
                    <span
                      className={`text-[11px] font-bold whitespace-nowrap ${
                        badge.unlocked ? 'text-[#2F855A]' : 'text-[#52607A]'
                      }`}
                    >
                      {badge.unlocked ? 'Unlocked' : 'Locked'}
                    </span>
                  </div>
                  <p className="text-xs text-[#52607A] mt-1 leading-relaxed">
                    {badge.description}
                  </p>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#52607A] mb-1 tabular-nums">
                      <span>{badge.requirementText}</span>
                      <span>
                        {badge.progressCurrent}/{badge.progressTarget}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#F6ECD6] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: badge.unlocked
                            ? badge.accentHex
                            : '#9AA5B8'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Completed Lessons + Quiz History Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Completed Lessons Breakdown */}
        <section className="lg:col-span-6 book-card rounded-2xl p-6 bg-white">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-xl font-bold text-[#243047]">
              Completed Programming Lessons
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'library' })}
              className="text-xs font-bold text-[#4169E1] hover:underline cursor-pointer"
            >
              Open Library
            </button>
          </div>

          <div className="space-y-4">
            {LANGUAGE_BOOKS.map((book) => {
              const lessons = LESSONS_BY_LANGUAGE[book.id];
              const doneLessons = lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              );
              const pct = Math.round((doneLessons.length / lessons.length) * 100);

              return (
                <div
                  key={book.id}
                  className="p-4 rounded-xl bg-[#FFFDF8] border border-[#243047]/12"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'library', languageId: book.id })
                      }
                      className="font-display text-base font-bold text-[#243047] hover:text-[#4169E1] cursor-pointer"
                    >
                      {book.name}
                    </button>
                    <span className="text-xs font-mono font-bold text-[#52607A] tabular-nums">
                      {doneLessons.length}/{lessons.length} ({pct}%)
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#F6ECD6] overflow-hidden mb-2.5">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: book.accentHex
                      }}
                    />
                  </div>

                  {doneLessons.length === 0 ? (
                    <p className="text-xs text-[#52607A]">
                      No chapters completed yet.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#2F855A] font-medium">
                      {doneLessons.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() =>
                            onNavigate({
                              page: 'library',
                              languageId: book.id,
                              lessonId: l.id
                            })
                          }
                          className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <CheckCircle2 className="w-3 h-3 shrink-0" />
                          <span>{l.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Quiz Attempts Table */}
        <section className="lg:col-span-6 book-card rounded-2xl p-6 bg-white flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-xl font-bold text-[#243047]">
              Quiz Attempt History
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'practice' })}
              className="text-xs font-bold text-[#4169E1] hover:underline cursor-pointer"
            >
              Take New Quiz
            </button>
          </div>

          {progress.quizHistory.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 rounded-xl bg-[#FFF8EA] border border-dashed border-[#243047]/20">
              <p className="font-display text-base font-bold text-[#243047]">
                No quiz attempts recorded yet
              </p>
              <p className="text-xs sm:text-sm text-[#52607A] mt-1 mb-4 max-w-xs">
                Complete any quiz in the Practice Zone to unlock the Quiz Explorer
                badge and track your score progression.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'practice' })}
                className="storybook-btn-primary px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                Go to Practice Zone
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#243047]/12 text-xs text-[#52607A]">
                    <th className="py-2 pr-3 font-semibold">Language</th>
                    <th className="py-2 pr-3 font-semibold">Topic</th>
                    <th className="py-2 pr-3 font-semibold">Score</th>
                    <th className="py-2 font-semibold text-right">%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#243047]/8">
                  {progress.quizHistory.slice(0, 10).map((q) => (
                    <tr key={q.id}>
                      <td className="py-3 pr-3 font-semibold text-[#243047] whitespace-nowrap">
                        {q.languageLabel}
                      </td>
                      <td className="py-3 pr-3 text-[#52607A] text-xs">
                        {q.topicLabel}
                      </td>
                      <td className="py-3 pr-3 font-mono tabular-nums text-[#243047] whitespace-nowrap">
                        {q.score}/{q.totalQuestions}
                      </td>
                      <td className="py-3 text-right font-mono font-bold tabular-nums text-[#4169E1]">
                        {q.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Bookmarked Interview Questions + Interview Category Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Bookmarked Questions */}
        <section className="lg:col-span-7 book-card rounded-2xl p-6 bg-white">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="font-display text-xl font-bold text-[#243047] flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-[#D98A12]" />
              <span>Bookmarked Interview Questions ({bookmarkedQuestions.length})</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'interviews' })}
              className="text-xs font-bold text-[#4169E1] hover:underline whitespace-nowrap cursor-pointer"
            >
              Interview Bank
            </button>
          </div>

          {bookmarkedQuestions.length === 0 ? (
            <div className="py-8 px-4 rounded-xl bg-[#FFF8EA] border border-dashed border-[#243047]/20 text-center">
              <p className="font-display text-base font-bold text-[#243047]">
                No bookmarked questions yet
              </p>
              <p className="text-xs sm:text-sm text-[#52607A] mt-1 mb-4">
                Bookmark important interview questions while studying to build your
                personal last-minute revision list.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'interviews' })}
                className="storybook-btn-secondary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Browse Interview Questions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedQuestions.map((q) => {
                const cat = getInterviewCategory(q.categoryId);
                const open = expandedBookmarkId === q.id;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[#243047]/14 bg-[#FFFDF8] overflow-hidden"
                  >
                    <div className="p-4 flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedBookmarkId(open ? null : q.id)
                        }
                        className="text-left flex-1 cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-[#52607A] mb-0.5">
                          {cat.shortName} · {q.difficulty}
                        </div>
                        <div className="text-sm font-bold text-[#243047] hover:text-[#4169E1]">
                          {q.question}
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedBookmarkId(open ? null : q.id)
                          }
                          aria-label={open ? 'Collapse answer' : 'Expand answer'}
                          className="p-1.5 rounded-lg text-[#52607A] hover:bg-[#F6ECD6] cursor-pointer"
                        >
                          {open ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleInterviewBookmark(q.id)}
                          aria-label="Remove bookmark"
                          className="p-1.5 rounded-lg text-[#C5483A] hover:bg-[#FDEEEB] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {open && (
                      <div className="px-4 pb-4 pt-3 border-t border-[#243047]/10 text-xs sm:text-sm text-[#243047]/90 leading-relaxed bg-white">
                        <p className="mb-2">{q.answer}</p>
                        <p className="text-[#52607A]">
                          <strong>Tip:</strong> {q.interviewTip}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Interview Prep by Category */}
        <section className="lg:col-span-5 book-card rounded-2xl p-6 bg-white">
          <h2 className="font-display text-xl font-bold text-[#243047] mb-5">
            Interview Prep by Subject
          </h2>
          <div className="space-y-3">
            {INTERVIEW_CATEGORIES.map((cat) => {
              const catQs = INTERVIEW_QUESTIONS.filter(
                (q) => q.categoryId === cat.id
              );
              const done = catQs.filter((q) =>
                progress.completedInterviews.includes(q.id)
              ).length;
              const pct = Math.round((done / catQs.length) * 100);

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'interviews', interviewCategory: cat.id })
                  }
                  className="w-full text-left group cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-[#243047] group-hover:text-[#4169E1] transition-colors">
                      {cat.shortName}
                    </span>
                    <span className="text-[#52607A] font-mono tabular-nums">
                      {done}/{catQs.length}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F6ECD6] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: cat.accentHex
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Reset Progress Confirmation Dialog */}
      <ConfirmModal
        isOpen={resetModalOpen}
        title="Reset All Learning Progress?"
        message="This will permanently clear all completed lessons, quiz scores, journey milestones, bookmarked and completed interview questions, your learning streak, and unlocked achievement badges from LocalStorage."
        confirmLabel="Yes, Reset Progress"
        cancelLabel="Keep My Progress"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />
    </div>
  );
}
