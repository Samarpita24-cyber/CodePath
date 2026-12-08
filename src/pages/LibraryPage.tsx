import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  HelpCircle,
  Lightbulb,
  Terminal
} from 'lucide-react';
import {
  getLanguageBook,
  LANGUAGE_BOOKS,
  LESSONS_BY_LANGUAGE
} from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { BookIllustration } from '../components/BookIllustration';
import { LanguageId, NavigationIntent } from '../types';

interface LibraryPageProps {
  initialLanguageId?: LanguageId;
  initialLessonId?: string;
  onNavigate: (intent: NavigationIntent) => void;
}

export function LibraryPage({
  initialLanguageId,
  initialLessonId,
  onNavigate
}: LibraryPageProps) {
  const { progress, toggleLessonComplete, recordRecentTopic } = useProgress();
  const [selectedLang, setSelectedLang] = useState<LanguageId | null>(
    initialLanguageId ?? null
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId ??
      (initialLanguageId ? LESSONS_BY_LANGUAGE[initialLanguageId][0].id : '')
  );
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive related practice questions state per lesson
  const [pickedOption, setPickedOption] = useState<Record<string, number>>({});
  const [submittedQ, setSubmittedQ] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialLanguageId) {
      setSelectedLang(initialLanguageId);
      const langLessons = LESSONS_BY_LANGUAGE[initialLanguageId];
      if (
        initialLessonId &&
        langLessons.some((l) => l.id === initialLessonId)
      ) {
        setSelectedLessonId(initialLessonId);
      } else {
        setSelectedLessonId(langLessons[0].id);
      }
    } else {
      setSelectedLang(null);
      setSelectedLessonId('');
    }
  }, [initialLanguageId, initialLessonId]);

  // Record recently studied whenever a lesson is opened
  useEffect(() => {
    if (!selectedLang || !selectedLessonId) return;
    const lesson = LESSONS_BY_LANGUAGE[selectedLang].find(
      (l) => l.id === selectedLessonId
    );
    if (lesson) {
      recordRecentTopic(lesson.id, selectedLang, lesson.title);
    }
    setCopiedCode(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLang, selectedLessonId]);

  const handleOpenBook = (langId: LanguageId) => {
    setSelectedLang(langId);
    const lessons = LESSONS_BY_LANGUAGE[langId];
    // Open first incomplete lesson, or chapter 1 if all done
    const nextUnread =
      lessons.find((l) => !progress.completedLessons.includes(l.id)) ||
      lessons[0];
    setSelectedLessonId(nextUnread.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  // ================= SHELF VIEW (ALL 4 LANGUAGES) =================
  if (!selectedLang) {
    return (
      <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#4169E1] mb-1">
              Programming Library · 4 Illustrated Handbooks
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
              Choose Your Programming Book
            </h1>
            <p className="text-base text-[#52607A] mt-2 max-w-2xl">
              Every language comes with 10 step-by-step illustrated chapters featuring
              plain-English explanations, syntax guides, executable examples, expected
              outputs, and quick self-check questions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'practice' })}
            className="storybook-btn-secondary px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            Go to Practice Zone
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LANGUAGE_BOOKS.map((book) => {
            const lessons = LESSONS_BY_LANGUAGE[book.id];
            const completed = lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const pct = Math.round((completed / lessons.length) * 100);

            return (
              <div
                key={book.id}
                className="book-card book-card-interactive rounded-3xl overflow-hidden flex flex-col sm:flex-row"
              >
                <div className="sm:w-48 md:w-52 shrink-0 aspect-[3/4] sm:aspect-auto bg-[#F6ECD6] border-b-2 sm:border-b-0 sm:border-r-2 border-[#243047]/15 overflow-hidden">
                  <BookIllustration
                    src={book.coverImage}
                    alt={`${book.name} cover illustration`}
                    className="w-full h-full object-cover"
                    fallbackTitle={book.name}
                    fallbackBg={book.surfaceTint}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#52607A] mb-1">
                      {book.levelLabel} · {book.totalChapters} Chapters
                    </div>
                    <h2 className="font-display text-2xl font-extrabold text-[#243047]">
                      {book.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#4169E1] mt-0.5 mb-3">
                      {book.subtitle}
                    </p>
                    <p className="text-sm text-[#52607A] leading-relaxed mb-5">
                      {book.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#52607A] mb-1.5 tabular-nums">
                      <span>
                        {completed} of {lessons.length} lessons completed
                      </span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden mb-5">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: book.accentHex
                        }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenBook(book.id)}
                        className="storybook-btn-primary px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>{completed > 0 ? 'Continue Book' : 'Open Book'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            page: 'practice',
                            practiceLanguage: book.id
                          })
                        }
                        className="text-sm font-bold text-[#243047] hover:text-[#4169E1] px-2 py-2 whitespace-nowrap cursor-pointer"
                      >
                        Practice {book.shortName} Quiz
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ================= DEDICATED BOOK READER VIEW =================
  const book = getLanguageBook(selectedLang);
  const lessons = LESSONS_BY_LANGUAGE[selectedLang];
  const currentIndex = Math.max(
    0,
    lessons.findIndex((l) => l.id === selectedLessonId)
  );
  const lesson = lessons[currentIndex];
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const bookCompletedCount = lessons.filter((l) =>
    progress.completedLessons.includes(l.id)
  ).length;
  const bookPercent = Math.round((bookCompletedCount / lessons.length) * 100);

  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  return (
    <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Book Context Bar */}
      <div className="book-card rounded-2xl p-4 sm:p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setSelectedLang(null)}
            className="storybook-btn-secondary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Books</span>
          </button>

          <div className="w-11 h-14 rounded-lg overflow-hidden border border-[#243047]/30 shrink-0 hidden sm:block">
            <BookIllustration
              src={book.coverImage}
              alt={`${book.name} thumbnail`}
              className="w-full h-full object-cover"
              fallbackTitle={book.shortName}
            />
          </div>

          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#243047]">
              {book.name}
            </h1>
            <div className="text-xs text-[#52607A] tabular-nums">
              {bookCompletedCount} of {lessons.length} chapters completed ({bookPercent}%)
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Language Switcher */}
          <div className="flex items-center gap-1 p-1 bg-[#F6ECD6] rounded-xl">
            {LANGUAGE_BOOKS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleOpenBook(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  b.id === selectedLang
                    ? 'bg-white text-[#4169E1] shadow-xs'
                    : 'text-[#52607A] hover:text-[#243047]'
                }`}
              >
                {b.shortName}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'practice', practiceLanguage: selectedLang })
            }
            className="storybook-btn-warm px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Practice {book.shortName} Quiz
          </button>
        </div>
      </div>

      {/* Main Split: Chapter Sidebar + Open Lesson Page */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chapter List Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 book-card rounded-2xl p-4 bg-white lg:sticky lg:top-20">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#243047]/10">
            <h2 className="font-display text-base font-bold text-[#243047]">
              Table of Contents
            </h2>
            <span className="text-xs font-mono text-[#52607A] tabular-nums">
              {bookCompletedCount}/{lessons.length}
            </span>
          </div>

          <nav aria-label={`${book.name} chapters`} className="space-y-1">
            {lessons.map((item) => {
              const active = item.id === lesson.id;
              const done = progress.completedLessons.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedLessonId(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EEF3FF] text-[#4169E1] font-bold'
                      : 'text-[#243047] hover:bg-[#FFF8EA] font-medium'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#2F855A] shrink-0" />
                  ) : (
                    <Circle
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#4169E1]' : 'text-[#52607A]/45'
                      }`}
                    />
                  )}
                  <span className="text-sm leading-snug truncate">
                    {String(item.chapterNumber).padStart(2, '0')}. {item.title}
                  </span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Open Textbook Reader Sheet */}
        <article className="lg:col-span-8 xl:col-span-9 book-card rounded-3xl p-6 sm:p-8 lg:p-10 bg-white">
          {/* Chapter Header */}
          <div className="pb-6 mb-7 border-b border-[#243047]/12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div className="text-xs font-semibold text-[#52607A]">
                Chapter {lesson.chapterNumber} of {lessons.length} · {book.name} ·{' '}
                {lesson.readTime}
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2F855A]">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </span>
              )}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#243047]">
              {lesson.title}
            </h2>
          </div>

          {/* 1. Topic Introduction */}
          <section className="mb-8">
            <h3 className="font-display text-lg font-bold text-[#243047] mb-2">
              1. Topic Introduction
            </h3>
            <p className="text-base text-[#243047]/90 leading-relaxed">
              {lesson.introduction}
            </p>
          </section>

          {/* 2. Simple Explanation */}
          <section className="mb-8 p-5 rounded-2xl bg-[#FFF8EA] border border-[#243047]/12">
            <h3 className="font-display text-lg font-bold text-[#243047] mb-2 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#E07A22]" />
              <span>2. Simple Explanation</span>
            </h3>
            <p className="text-sm sm:text-base text-[#243047]/90 leading-relaxed">
              {lesson.explanation}
            </p>
          </section>

          {/* 3. Syntax */}
          <section className="mb-8">
            <h3 className="font-display text-lg font-bold text-[#243047] mb-3">
              3. Syntax
            </h3>
            <pre className="rounded-2xl bg-[#243047] text-[#FFF8EA] p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed font-mono border-2 border-[#243047]">
              <code>{lesson.syntax}</code>
            </pre>
          </section>

          {/* 4. Working Code Example */}
          <section className="mb-8">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 className="font-display text-lg font-bold text-[#243047] flex items-center gap-2">
                <Code2 className="w-5 h-5 text-[#4169E1]" />
                <span>4. Working Code Example</span>
              </h3>
              <button
                type="button"
                onClick={() => handleCopyCode(lesson.codeExample)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#243047] bg-[#F6ECD6] hover:bg-[#FFD166]/60 transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2F855A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="rounded-2xl bg-[#1C2538] text-[#F8FAFC] p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed font-mono border-2 border-[#243047]">
              <code>{lesson.codeExample}</code>
            </pre>
          </section>

          {/* 5. Expected Output */}
          <section className="mb-8">
            <h3 className="font-display text-lg font-bold text-[#243047] mb-3 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#2F855A]" />
              <span>5. Expected Output</span>
            </h3>
            <pre className="rounded-2xl bg-[#F4F7F2] text-[#1F3A2C] p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed font-mono border border-[#2F855A]/30">
              <code>{lesson.expectedOutput}</code>
            </pre>
          </section>

          {/* 6. Important Points */}
          <section className="mb-9">
            <h3 className="font-display text-lg font-bold text-[#243047] mb-3">
              6. Important Points to Remember
            </h3>
            <ul className="space-y-2.5">
              {lesson.importantPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#243047]/90 leading-relaxed"
                >
                  <span className="font-mono text-xs font-bold text-[#4169E1] bg-[#EEF3FF] w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Mark as Completed + Chapter Navigation */}
          <section className="py-6 border-y border-[#243047]/12 mb-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => toggleLessonComplete(lesson.id)}
              className={`px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-all border-2 border-[#243047] ${
                isCompleted
                  ? 'bg-[#2F855A] text-white shadow-[0_3px_0_#243047]'
                  : 'storybook-btn-primary'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {isCompleted ? 'Completed (Click to Undo)' : 'Mark as Completed'}
              </span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={!prevLesson}
                onClick={() => {
                  if (prevLesson) {
                    setSelectedLessonId(prevLesson.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="storybook-btn-secondary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={!nextLesson}
                onClick={() => {
                  if (nextLesson) {
                    setSelectedLessonId(nextLesson.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="storybook-btn-secondary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>Next Chapter</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* 8. Related Practice Questions */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-display text-lg font-bold text-[#243047] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#E07A22]" />
                  <span>Related Practice Questions</span>
                </h3>
                <p className="text-xs text-[#52607A] mt-0.5">
                  Select an option and submit to verify your understanding of this
                  chapter.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: 'practice',
                    practiceLanguage: selectedLang
                  })
                }
                className="text-xs font-bold text-[#4169E1] hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <span>Full {book.shortName} Quiz Arena</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-5">
              {lesson.relatedQuestions.map((rq, qIdx) => {
                const chosen = pickedOption[rq.id];
                const isSubmitted = !!submittedQ[rq.id];
                const isRight = isSubmitted && chosen === rq.correctIndex;

                return (
                  <div
                    key={rq.id}
                    className="p-5 rounded-2xl bg-[#FFFDF8] border border-[#243047]/15"
                  >
                    <p className="font-semibold text-sm sm:text-base text-[#243047] mb-3">
                      Q{qIdx + 1}. {rq.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                      {rq.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        let optionClass =
                          'bg-white border-[#243047]/18 text-[#243047] hover:border-[#4169E1]';
                        if (isSubmitted) {
                          if (optIdx === rq.correctIndex) {
                            optionClass =
                              'bg-[#ECF9F1] border-[#2F855A] text-[#1E563B] font-semibold';
                          } else if (selected && optIdx !== rq.correctIndex) {
                            optionClass =
                              'bg-[#FDEEEB] border-[#C5483A] text-[#8E2A1F]';
                          } else {
                            optionClass =
                              'bg-white/60 border-[#243047]/10 text-[#52607A]';
                          }
                        } else if (selected) {
                          optionClass =
                            'bg-[#EEF3FF] border-[#4169E1] text-[#243047] font-semibold';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={isSubmitted}
                            onClick={() =>
                              setPickedOption((prev) => ({
                                ...prev,
                                [rq.id]: optIdx
                              }))
                            }
                            className={`text-left px-3.5 py-2.5 rounded-xl border-2 text-sm transition-colors cursor-pointer disabled:cursor-default ${optionClass}`}
                          >
                            <span className="font-mono font-bold mr-2">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {!isSubmitted ? (
                      <button
                        type="button"
                        disabled={chosen === undefined}
                        onClick={() =>
                          setSubmittedQ((prev) => ({ ...prev, [rq.id]: true }))
                        }
                        className="storybook-btn-primary px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <div className="text-sm leading-relaxed pt-2 border-t border-[#243047]/10">
                        <span
                          className={`font-bold mr-2 ${
                            isRight ? 'text-[#2F855A]' : 'text-[#C5483A]'
                          }`}
                        >
                          {isRight ? 'Correct!' : 'Incorrect.'}
                        </span>
                        <span className="text-[#52607A]">{rq.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
