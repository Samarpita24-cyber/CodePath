import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Trophy,
  X
} from 'lucide-react';
import {
  getInterviewCategory,
  INTERVIEW_CATEGORIES,
  INTERVIEW_QUESTIONS
} from '../data/interviews';
import { INTERVIEW_ILLUSTRATION } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { BookIllustration } from '../components/BookIllustration';
import {
  DifficultyLevel,
  InterviewCategoryId,
  InterviewQuestion
} from '../types';

interface InterviewPageProps {
  initialCategory?: InterviewCategoryId | 'all';
  autoStartPractice?: boolean;
}

type StatusFilter = 'all' | 'bookmarked' | 'completed' | 'remaining';

export function InterviewPage({
  initialCategory = 'all',
  autoStartPractice = false
}: InterviewPageProps) {
  const {
    progress,
    toggleInterviewBookmark,
    toggleInterviewComplete,
    markInterviewComplete,
    totalInterviews,
    completedInterviewsCount,
    interviewProgressPercent
  } = useProgress();

  // Browse & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    InterviewCategoryId | 'all'
  >(initialCategory);
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    DifficultyLevel | 'all'
  >('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Dedicated Interview Practice Mode state
  const [practiceActive, setPracticeActive] = useState(false);
  const [practiceDeck, setPracticeDeck] = useState<InterviewQuestion[]>([]);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [understoodMap, setUnderstoodMap] = useState<Record<string, boolean>>({});
  const [practiceComplete, setPracticeComplete] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (selectedCategory !== 'all' && item.categoryId !== selectedCategory) {
        return false;
      }
      if (
        selectedDifficulty !== 'all' &&
        item.difficulty !== selectedDifficulty
      ) {
        return false;
      }
      if (
        statusFilter === 'bookmarked' &&
        !progress.bookmarkedInterviews.includes(item.id)
      ) {
        return false;
      }
      if (
        statusFilter === 'completed' &&
        !progress.completedInterviews.includes(item.id)
      ) {
        return false;
      }
      if (
        statusFilter === 'remaining' &&
        progress.completedInterviews.includes(item.id)
      ) {
        return false;
      }
      if (q) {
        const catName = getInterviewCategory(item.categoryId).name.toLowerCase();
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          item.explanation.toLowerCase().includes(q) ||
          catName.includes(q)
        );
      }
      return true;
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    statusFilter,
    progress.bookmarkedInterviews,
    progress.completedInterviews
  ]);

  const launchPracticeMode = (deckSource: InterviewQuestion[]) => {
    const deck =
      deckSource.length > 0 ? deckSource : INTERVIEW_QUESTIONS.slice(0, 10);
    setPracticeDeck(deck);
    setPracticeIndex(0);
    setAnswerRevealed(false);
    setUnderstoodMap({});
    setPracticeComplete(false);
    setPracticeActive(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (autoStartPractice) {
      launchPracticeMode(INTERVIEW_QUESTIONS.slice(0, 10));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartPractice]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = {};
    filteredQuestions.forEach((q) => {
      next[q.id] = true;
    });
    setExpandedIds(next);
  };

  const collapseAll = () => setExpandedIds({});

  // ================= INTERVIEW PRACTICE MODE =================
  if (practiceActive) {
    if (practiceComplete) {
      const understoodCount = practiceDeck.filter(
        (q) => understoodMap[q.id]
      ).length;
      const reviewItems = practiceDeck.filter((q) => !understoodMap[q.id]);
      const readinessPct = Math.round(
        (understoodCount / practiceDeck.length) * 100
      );

      return (
        <div className="animate-page-enter max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="book-card rounded-3xl p-6 sm:p-10 bg-white text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#FFD166] border-2 border-[#243047] shadow-[0_4px_0_#243047] flex items-center justify-center mx-auto mb-5">
              <Trophy className="w-8 h-8 text-[#243047]" />
            </div>

            <p className="text-sm font-semibold text-[#4169E1] mb-1">
              Interview Practice Session Complete
            </p>
            <h1 className="font-display text-3xl font-extrabold text-[#243047] mb-3">
              {understoodCount} of {practiceDeck.length} Marked Understood ({readinessPct}%)
            </h1>
            <p className="text-sm sm:text-base text-[#52607A] max-w-lg mx-auto mb-7">
              All questions marked as understood have been saved to your completed
              interview progress automatically.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => launchPracticeMode(practiceDeck)}
                className="storybook-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Practice Deck Again</span>
              </button>
              <button
                type="button"
                onClick={() => setPracticeActive(false)}
                className="storybook-btn-secondary px-5 py-3 rounded-xl text-sm font-bold cursor-pointer"
              >
                Back to Interview Bank
              </button>
            </div>
          </div>

          {reviewItems.length > 0 && (
            <section className="book-card rounded-2xl p-6 bg-white">
              <h2 className="font-display text-lg font-bold text-[#243047] mb-3">
                Topics to Revise ({reviewItems.length})
              </h2>
              <ul className="divide-y divide-[#243047]/10">
                {reviewItems.map((item) => {
                  const cat = getInterviewCategory(item.categoryId);
                  return (
                    <li key={item.id} className="py-3">
                      <div className="text-xs font-semibold text-[#52607A] mb-0.5">
                        {cat.shortName} · {item.difficulty}
                      </div>
                      <div className="text-sm font-bold text-[#243047]">
                        {item.question}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      );
    }

    const currentQ = practiceDeck[practiceIndex];
    const currentCat = getInterviewCategory(currentQ.categoryId);
    const isUnderstood = !!understoodMap[currentQ.id];
    const isBookmarked = progress.bookmarkedInterviews.includes(currentQ.id);
    const deckPct = Math.round(((practiceIndex + 1) / practiceDeck.length) * 100);

    const handleMarkUnderstood = () => {
      setUnderstoodMap((prev) => ({ ...prev, [currentQ.id]: true }));
      markInterviewComplete(currentQ.id);
    };

    const handleNavigateCard = (delta: number) => {
      const next = practiceIndex + delta;
      if (next >= 0 && next < practiceDeck.length) {
        setPracticeIndex(next);
        setAnswerRevealed(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    return (
      <div className="animate-page-enter max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4 mb-3">
          <button
            type="button"
            onClick={() => setPracticeActive(false)}
            className="text-sm font-bold text-[#52607A] hover:text-[#243047] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Exit Practice Mode</span>
          </button>
          <span className="text-sm font-semibold text-[#243047] tabular-nums">
            Card {practiceIndex + 1} of {practiceDeck.length}
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden mb-7 border border-[#243047]/10">
          <div
            className="h-full rounded-full bg-[#FF9F43] transition-all duration-300"
            style={{ width: `${deckPct}%` }}
          />
        </div>

        <div className="book-card rounded-3xl p-6 sm:p-9 bg-white">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="text-xs font-semibold text-[#52607A]">
              {currentCat.shortName} · {currentQ.difficulty}
            </div>
            <button
              type="button"
              onClick={() => toggleInterviewBookmark(currentQ.id)}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-[#FFF7DB] border-[#D98A12] text-[#243047]'
                  : 'bg-white border-[#243047]/15 text-[#52607A] hover:text-[#243047]'
              }`}
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={isBookmarked ? '#D98A12' : 'none'}
              />
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#243047] leading-snug mb-6">
            {currentQ.question}
          </h2>

          {!answerRevealed ? (
            <div className="py-10 px-6 rounded-2xl bg-[#FFF8EA] border-2 border-dashed border-[#243047]/20 text-center mb-7">
              <p className="text-sm text-[#52607A] mb-4">
                Try explaining your answer out loud first—just like a real interview
                round—then reveal the model answer to check key points.
              </p>
              <button
                type="button"
                onClick={() => setAnswerRevealed(true)}
                className="storybook-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>Reveal Answer</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4 mb-7">
              <div className="p-5 rounded-2xl bg-[#EEF3FF]/60 border border-[#4169E1]/25">
                <div className="text-xs font-bold text-[#4169E1] mb-1">
                  Model Answer
                </div>
                <p className="text-sm sm:text-base text-[#243047] leading-relaxed">
                  {currentQ.answer}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#243047]/12">
                <div className="text-xs font-bold text-[#243047] mb-1">
                  Simple Explanation
                </div>
                <p className="text-sm text-[#52607A] leading-relaxed">
                  {currentQ.explanation}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF7DB]/70 border border-[#D98A12]/30 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#D98A12] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-[#243047] mb-0.5">
                    Interview Tip
                  </div>
                  <p className="text-sm text-[#243047]/85 leading-relaxed">
                    {currentQ.interviewTip}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="pt-5 border-t border-[#243047]/12 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={practiceIndex === 0}
              onClick={() => handleNavigateCard(-1)}
              className="storybook-btn-secondary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleMarkUnderstood}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border-2 border-[#243047] transition-all cursor-pointer ${
                  isUnderstood
                    ? 'bg-[#2F855A] text-white shadow-[0_2px_0_#243047]'
                    : 'bg-[#ECF9F1] text-[#1D5439] hover:bg-[#D7F3E2]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isUnderstood ? 'Marked Understood' : 'Mark as Understood'}
                </span>
              </button>

              {practiceIndex < practiceDeck.length - 1 ? (
                <button
                  type="button"
                  onClick={() => handleNavigateCard(1)}
                  className="storybook-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPracticeComplete(true)}
                  className="storybook-btn-warm px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Finish &amp; View Summary</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= MAIN INTERVIEW PREPARATION BANK =================
  return (
    <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Top Header Banner with Illustration */}
      <section className="book-card rounded-3xl overflow-hidden bg-white mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-[#4169E1] mb-1">
                Interview Preparation · 10 Categories · {totalInterviews} Curated Q&amp;As
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047] mb-3">
                Technical &amp; HR Interview Vault
              </h1>
              <p className="text-sm sm:text-base text-[#52607A] leading-relaxed mb-6">
                Search, filter by difficulty, bookmark tough concepts, and rehearse
                one question at a time in Interview Practice Mode.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#243047] mb-1.5 tabular-nums">
                <span>
                  Prepared {completedInterviewsCount} of {totalInterviews} questions ·{' '}
                  {progress.bookmarkedInterviews.length} bookmarked
                </span>
                <span className="font-bold text-[#4169E1]">
                  {interviewProgressPercent}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden mb-5">
                <div
                  className="h-full rounded-full bg-[#4169E1] transition-all duration-300"
                  style={{ width: `${Math.max(interviewProgressPercent, 2)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    launchPracticeMode(
                      filteredQuestions.length > 0
                        ? filteredQuestions.slice(0, 15)
                        : INTERVIEW_QUESTIONS.slice(0, 10)
                    )
                  }
                  className="storybook-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    Start Interview Practice Mode (
                    {Math.min(filteredQuestions.length || 10, 15)} Qs)
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border-t-2 lg:border-t-0 lg:border-l-2 border-[#243047]/12 bg-[#EEF3FF] min-h-[210px]">
            <BookIllustration
              src={INTERVIEW_ILLUSTRATION}
              alt="Cartoon illustration of technical interview preparation with whiteboard diagrams"
              className="w-full h-full object-cover"
              fallbackTitle="Interview Preparation Suite"
            />
          </div>
        </div>
      </section>

      {/* Category Quick Selector Strip */}
      <section aria-label="Interview categories" className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#243047] text-white border-[#243047]'
                : 'bg-white text-[#243047] border-[#243047]/15 hover:border-[#4169E1]'
            }`}
          >
            All Categories ({INTERVIEW_QUESTIONS.length})
          </button>

          {INTERVIEW_CATEGORIES.map((cat) => {
            const catQs = INTERVIEW_QUESTIONS.filter(
              (q) => q.categoryId === cat.id
            );
            const catDone = catQs.filter((q) =>
              progress.completedInterviews.includes(q.id)
            ).length;
            const active = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#4169E1] text-white border-[#243047] shadow-[0_2px_0_#243047]'
                    : 'bg-white text-[#243047] border-[#243047]/15 hover:border-[#4169E1]'
                }`}
              >
                {cat.shortName} ({catDone}/{catQs.length})
              </button>
            );
          })}
        </div>
      </section>

      {/* Search & Secondary Filter Bar */}
      <section className="book-card rounded-2xl p-4 sm:p-5 bg-white mb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#52607A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, keywords (e.g., ACID, deadlock, pointer)..."
              aria-label="Search interview questions"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#243047]/16 text-sm text-[#243047] placeholder:text-[#52607A]/70 focus:border-[#4169E1] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52607A] hover:text-[#243047] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Difficulty Filter */}
          <div className="md:col-span-4 flex items-center gap-1 p-1 bg-[#F6ECD6] rounded-xl overflow-x-auto">
            {(['all', 'Beginner', 'Intermediate', 'Advanced'] as const).map(
              (diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`flex-1 px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedDifficulty === diff
                      ? 'bg-white text-[#4169E1] shadow-xs'
                      : 'text-[#52607A] hover:text-[#243047]'
                  }`}
                >
                  {diff === 'all' ? 'All Levels' : diff}
                </button>
              )
            )}
          </div>

          {/* Status Filter */}
          <div className="md:col-span-3">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border-2 border-[#243047]/16 text-xs font-bold text-[#243047] focus:border-[#4169E1] focus:outline-none cursor-pointer"
            >
              <option value="all">Status: All Questions</option>
              <option value="bookmarked">
                Bookmarked Only ({progress.bookmarkedInterviews.length})
              </option>
              <option value="completed">
                Completed Only ({progress.completedInterviews.length})
              </option>
              <option value="remaining">Remaining Only</option>
            </select>
          </div>
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#243047]/8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#52607A]">
          <span className="tabular-nums font-medium">
            Showing <strong className="text-[#243047]">{filteredQuestions.length}</strong>{' '}
            of {INTERVIEW_QUESTIONS.length} questions
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={expandAllVisible}
              className="font-bold text-[#4169E1] hover:underline cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="font-bold text-[#52607A] hover:text-[#243047] cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>
      </section>

      {/* Questions Accordion List */}
      {filteredQuestions.length === 0 ? (
        <div className="book-card rounded-3xl p-10 bg-white text-center">
          <p className="font-display text-xl font-bold text-[#243047] mb-2">
            No matching interview questions found
          </p>
          <p className="text-sm text-[#52607A] mb-5">
            Try clearing your search keyword or switching category/difficulty filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
              setStatusFilter('all');
            }}
            className="storybook-btn-secondary px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((item) => {
            const cat = getInterviewCategory(item.categoryId);
            const isOpen = !!expandedIds[item.id];
            const isBookmarked = progress.bookmarkedInterviews.includes(item.id);
            const isDone = progress.completedInterviews.includes(item.id);

            return (
              <article
                key={item.id}
                className="book-card rounded-2xl bg-white overflow-hidden"
              >
                <div className="p-5 sm:p-6">
                  {/* Quiet Unboxed Metadata + Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="text-xs font-semibold text-[#52607A]">
                      <span style={{ color: cat.accentHex }}>{cat.shortName}</span>
                      {' · '}
                      <span>{item.difficulty}</span>
                      {isDone && (
                        <>
                          {' · '}
                          <span className="text-[#2F855A]">Completed</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleInterviewBookmark(item.id)}
                        aria-label={
                          isBookmarked ? 'Remove bookmark' : 'Bookmark question'
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-[#FFF7DB] border-[#D98A12] text-[#243047]'
                            : 'bg-white border-[#243047]/15 text-[#52607A] hover:text-[#243047]'
                        }`}
                      >
                        <Bookmark
                          className="w-3.5 h-3.5"
                          fill={isBookmarked ? '#D98A12' : 'none'}
                        />
                        <span className="hidden sm:inline">
                          {isBookmarked ? 'Saved' : 'Bookmark'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleInterviewComplete(item.id)}
                        aria-label={
                          isDone ? 'Mark incomplete' : 'Mark completed'
                        }
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-[#ECF9F1] border-[#2F855A] text-[#1D5439]'
                            : 'bg-white border-[#243047]/15 text-[#52607A] hover:text-[#243047]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">
                          {isDone ? 'Done' : 'Mark Done'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Expandable Question Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                  >
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#243047] group-hover:text-[#4169E1] transition-colors leading-snug">
                      {item.question}
                    </h2>
                    <span className="w-8 h-8 rounded-lg bg-[#FFF8EA] border border-[#243047]/12 flex items-center justify-center shrink-0 text-[#243047] mt-0.5">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </div>

                {/* Expanded Answer Details */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#243047]/10 bg-[#FFFDF8] space-y-4">
                    <div>
                      <h3 className="text-xs font-bold text-[#4169E1] mb-1">
                        Clear Answer
                      </h3>
                      <p className="text-sm sm:text-base text-[#243047] leading-relaxed">
                        {item.answer}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-[#243047] mb-1">
                        Simple Explanation
                      </h3>
                      <p className="text-sm text-[#52607A] leading-relaxed">
                        {item.explanation}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#FFF7DB]/70 border border-[#D98A12]/30 flex items-start gap-2.5">
                      <Lightbulb className="w-4 h-4 text-[#D98A12] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-[#243047]/90 leading-relaxed">
                        <strong className="text-[#243047]">Interview Tip: </strong>
                        {item.interviewTip}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
