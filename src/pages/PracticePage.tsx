import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Play,
  RotateCcw,
  Trophy,
  XCircle
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { getLanguageBook, LANGUAGE_BOOKS } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { LanguageId, QuizQuestion } from '../types';

interface PracticePageProps {
  initialLanguage?: LanguageId | 'all';
  initialTopic?: string;
}

type Stage = 'setup' | 'active' | 'summary';

export function PracticePage({
  initialLanguage = 'all',
  initialTopic = 'all'
}: PracticePageProps) {
  const { progress, addQuizAttempt } = useProgress();

  const [selectedLang, setSelectedLang] = useState<LanguageId | 'all'>(
    initialLanguage
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [stage, setStage] = useState<Stage>('setup');

  // Active quiz session state
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setSelectedLang(initialLanguage);
    setSelectedTopic(initialTopic);
    setStage('setup');
  }, [initialLanguage, initialTopic]);

  const availableTopics = useMemo(() => {
    const filtered =
      selectedLang === 'all'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.languageId === selectedLang);
    return Array.from(new Set(filtered.map((q) => q.topic)));
  }, [selectedLang]);

  const matchingQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const langOk = selectedLang === 'all' || q.languageId === selectedLang;
      const topicOk = selectedTopic === 'all' || q.topic === selectedTopic;
      return langOk && topicOk;
    });
  }, [selectedLang, selectedTopic]);

  const handleLanguageChange = (lang: LanguageId | 'all') => {
    setSelectedLang(lang);
    setSelectedTopic('all');
  };

  const startQuiz = () => {
    if (matchingQuestions.length === 0) return;
    // Cap mixed "all languages" quiz to 12 balanced questions, or all matching for specific language/topic
    const quizSet =
      selectedLang === 'all' && selectedTopic === 'all'
        ? matchingQuestions.slice(0, 12)
        : matchingQuestions;
    setSessionQuestions(quizSet);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setUserAnswers({});
    setStage('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitCurrentAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    const currentQ = sessionQuestions[currentIndex];
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: selectedOption
    }));
    setIsAnswerSubmitted(true);
  };

  const handleNextOrFinish = () => {
    if (!isAnswerSubmitted) return;
    if (currentIndex < sessionQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Calculate final score and persist attempt in LocalStorage
      const correctCount = sessionQuestions.reduce((acc, q) => {
        return acc + (userAnswers[q.id] === q.correctIndex ? 1 : 0);
      }, 0);
      const percentage = Math.round(
        (correctCount / sessionQuestions.length) * 100
      );
      const languageLabel =
        selectedLang === 'all'
          ? 'All Languages'
          : getLanguageBook(selectedLang).name;
      const topicLabel =
        selectedTopic === 'all' ? 'All Topics' : selectedTopic;

      addQuizAttempt({
        languageLabel,
        topicLabel,
        score: correctCount,
        totalQuestions: sessionQuestions.length,
        percentage
      });

      setStage('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // ================= STAGE 1: SETUP =================
  if (stage === 'setup') {
    const quizCount =
      selectedLang === 'all' && selectedTopic === 'all'
        ? Math.min(12, matchingQuestions.length)
        : matchingQuestions.length;

    return (
      <div className="animate-page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#E07A22] mb-1">
            Practice Zone · Interactive Quiz Arena
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
            Practice MCQs &amp; Code Output Challenges
          </h1>
          <p className="text-base text-[#52607A] mt-2 max-w-2xl">
            Pick a programming language and topic to start a focused quiz. Correct
            answers and detailed explanations are revealed strictly after you submit
            each answer.
          </p>
        </div>

        <div className="book-card rounded-3xl p-6 sm:p-8 bg-white mb-8">
          {/* Language Selection */}
          <div className="mb-6">
            <label className="block font-display text-base font-bold text-[#243047] mb-3">
              1. Select Programming Language
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleLanguageChange('all')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors whitespace-nowrap cursor-pointer ${
                  selectedLang === 'all'
                    ? 'bg-[#4169E1] text-white border-[#243047] shadow-[0_2px_0_#243047]'
                    : 'bg-[#FFFDF8] text-[#243047] border-[#243047]/15 hover:border-[#4169E1]'
                }`}
              >
                All Languages
              </button>
              {LANGUAGE_BOOKS.map((book) => (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => handleLanguageChange(book.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors whitespace-nowrap cursor-pointer ${
                    selectedLang === book.id
                      ? 'bg-[#4169E1] text-white border-[#243047] shadow-[0_2px_0_#243047]'
                      : 'bg-[#FFFDF8] text-[#243047] border-[#243047]/15 hover:border-[#4169E1]'
                  }`}
                >
                  {book.name}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Selection */}
          <div className="mb-7">
            <label
              htmlFor="topic-select"
              className="block font-display text-base font-bold text-[#243047] mb-3"
            >
              2. Select Topic
            </label>
            <select
              id="topic-select"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full sm:w-96 px-4 py-3 rounded-xl bg-[#FFFDF8] border-2 border-[#243047]/20 text-sm font-semibold text-[#243047] focus:border-[#4169E1] focus:outline-none cursor-pointer"
            >
              <option value="all">
                All Topics ({matchingQuestions.length} available)
              </option>
              {availableTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          {/* Quiz Preview & Launch */}
          <div className="pt-6 border-t border-[#243047]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-[#52607A]">
              <span className="font-bold text-[#243047] tabular-nums">
                {quizCount} questions
              </span>{' '}
              ready · Mix of Conceptual MCQs &amp; Output Prediction
            </div>
            <button
              type="button"
              onClick={startQuiz}
              disabled={quizCount === 0}
              className="storybook-btn-primary px-6 py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-45"
            >
              <Play className="w-4 h-4" />
              <span>Start Quiz</span>
            </button>
          </div>
        </div>

        {/* Recent Quiz Attempts Preview */}
        {progress.quizHistory.length > 0 && (
          <section className="book-card rounded-2xl p-6 bg-white">
            <h2 className="font-display text-lg font-bold text-[#243047] mb-4">
              Your Recent Quiz Scores
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#243047]/12 text-xs text-[#52607A]">
                    <th className="py-2.5 pr-4 font-semibold">Language</th>
                    <th className="py-2.5 pr-4 font-semibold">Topic</th>
                    <th className="py-2.5 pr-4 font-semibold">Score</th>
                    <th className="py-2.5 font-semibold text-right">Accuracy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#243047]/8">
                  {progress.quizHistory.slice(0, 5).map((attempt) => (
                    <tr key={attempt.id}>
                      <td className="py-3 pr-4 font-semibold text-[#243047]">
                        {attempt.languageLabel}
                      </td>
                      <td className="py-3 pr-4 text-[#52607A]">
                        {attempt.topicLabel}
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-[#243047]">
                        {attempt.score} / {attempt.totalQuestions}
                      </td>
                      <td className="py-3 text-right font-mono font-bold tabular-nums text-[#4169E1]">
                        {attempt.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  // ================= STAGE 2: ACTIVE QUIZ =================
  if (stage === 'active') {
    const q = sessionQuestions[currentIndex];
    const book = getLanguageBook(q.languageId);
    const isLast = currentIndex === sessionQuestions.length - 1;
    const isCorrect = isAnswerSubmitted && selectedOption === q.correctIndex;
    const progressPct = Math.round(
      ((currentIndex + (isAnswerSubmitted ? 1 : 0)) / sessionQuestions.length) *
        100
    );

    return (
      <div className="animate-page-enter max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Progress Header */}
        <div className="flex items-center justify-between gap-4 mb-3 text-sm">
          <span className="font-semibold text-[#52607A] tabular-nums">
            Question {currentIndex + 1} of {sessionQuestions.length}
          </span>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="text-xs font-bold text-[#52607A] hover:text-[#243047] cursor-pointer"
          >
            Exit Quiz
          </button>
        </div>
        <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden mb-7 border border-[#243047]/10">
          <div
            className="h-full rounded-full bg-[#4169E1] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="book-card rounded-3xl p-6 sm:p-8 bg-white">
          <div className="text-xs font-semibold text-[#52607A] mb-3">
            {book.name} · {q.topic} ·{' '}
            {q.type === 'output' ? 'Output Prediction' : 'Conceptual MCQ'} ·{' '}
            {q.difficulty}
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#243047] leading-snug mb-5">
            {q.question}
          </h2>

          {q.codeSnippet && (
            <div className="mb-6">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#52607A] mb-2">
                <Code2 className="w-4 h-4 text-[#4169E1]" />
                <span>Trace this {book.shortName} snippet carefully:</span>
              </div>
              <pre className="rounded-2xl bg-[#1C2538] text-[#F8FAFC] p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed font-mono border-2 border-[#243047]">
                <code>{q.codeSnippet}</code>
              </pre>
            </div>
          )}

          {/* Four Answer Options */}
          <div className="space-y-3 mb-7">
            {q.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              let styleClasses =
                'bg-[#FFFDF8] border-[#243047]/18 text-[#243047] hover:border-[#4169E1] hover:bg-[#EEF3FF]/40';

              if (isAnswerSubmitted) {
                if (idx === q.correctIndex) {
                  styleClasses =
                    'bg-[#ECF9F1] border-[#2F855A] text-[#1D5439] font-semibold';
                } else if (isSelected && idx !== q.correctIndex) {
                  styleClasses =
                    'bg-[#FDEEEB] border-[#C5483A] text-[#8E2A1F] font-semibold';
                } else {
                  styleClasses =
                    'bg-white border-[#243047]/10 text-[#52607A]/70';
                }
              } else if (isSelected) {
                styleClasses =
                  'bg-[#EEF3FF] border-[#4169E1] text-[#243047] font-semibold';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswerSubmitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm sm:text-base flex items-start justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${styleClasses}`}
                >
                  <span className="flex items-start gap-3">
                    <span className="font-mono font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </span>
                  {isAnswerSubmitted && idx === q.correctIndex && (
                    <CheckCircle2 className="w-5 h-5 text-[#2F855A] shrink-0 mt-0.5" />
                  )}
                  {isAnswerSubmitted && isSelected && idx !== q.correctIndex && (
                    <XCircle className="w-5 h-5 text-[#C5483A] shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback (Shown ONLY after submitting an answer) */}
          {isAnswerSubmitted && (
            <div
              className={`p-4 sm:p-5 rounded-2xl mb-6 border-2 ${
                isCorrect
                  ? 'bg-[#ECF9F1] border-[#2F855A]/40'
                  : 'bg-[#FDEEEB] border-[#C5483A]/40'
              }`}
            >
              <div className="flex items-center gap-2 font-display text-base font-bold mb-1.5">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-[#2F855A]" />
                    <span className="text-[#1D5439]">Correct Answer!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-[#C5483A]" />
                    <span className="text-[#8E2A1F]">
                      Not quite—the right option is{' '}
                      {String.fromCharCode(65 + q.correctIndex)}.
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm text-[#243047]/90 leading-relaxed">
                {q.explanation}
              </p>
            </div>
          )}

          {/* Action Row */}
          <div className="flex items-center justify-end gap-3">
            {!isAnswerSubmitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitCurrentAnswer}
                className="storybook-btn-primary px-6 py-3 rounded-xl text-sm font-bold disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextOrFinish}
                className="storybook-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{isLast ? 'Submit Quiz & View Score' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ================= STAGE 3: QUIZ SUMMARY =================
  const correctCount = sessionQuestions.reduce(
    (sum, q) => sum + (userAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const incorrectCount = sessionQuestions.length - correctCount;
  const pct = Math.round((correctCount / sessionQuestions.length) * 100);

  return (
    <div className="animate-page-enter max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="book-card rounded-3xl p-6 sm:p-10 bg-white text-center mb-8">
        <div className="w-16 h-16 rounded-2xl bg-[#FFD166] border-2 border-[#243047] shadow-[0_4px_0_#243047] flex items-center justify-center mx-auto mb-5">
          <Trophy className="w-8 h-8 text-[#243047]" />
        </div>

        <p className="text-sm font-semibold text-[#4169E1] mb-1">
          Quiz Completed · Result Saved
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047] mb-3">
          You Scored {correctCount} / {sessionQuestions.length} ({pct}%)
        </h1>
        <p className="text-sm sm:text-base text-[#52607A] max-w-xl mx-auto mb-7">
          {pct >= 80
            ? 'Outstanding work! Your conceptual clarity and output tracing are sharp.'
            : pct >= 50
            ? 'Solid progress! Review the missed explanations below to lock in 100% mastery.'
            : 'Great warm-up! Read the chapter notes and retry to strengthen your foundation.'}
        </p>

        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
          <div className="p-4 rounded-2xl bg-[#ECF9F1] border border-[#2F855A]/25">
            <div className="font-display text-2xl font-extrabold text-[#2F855A] tabular-nums">
              {correctCount}
            </div>
            <div className="text-xs font-semibold text-[#1D5439]">Correct</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#FDEEEB] border border-[#C5483A]/25">
            <div className="font-display text-2xl font-extrabold text-[#C5483A] tabular-nums">
              {incorrectCount}
            </div>
            <div className="text-xs font-semibold text-[#8E2A1F]">Incorrect</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#EEF3FF] border border-[#4169E1]/25">
            <div className="font-display text-2xl font-extrabold text-[#4169E1] tabular-nums">
              {pct}%
            </div>
            <div className="text-xs font-semibold text-[#243047]">Score</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={startQuiz}
            className="storybook-btn-primary px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Quiz</span>
          </button>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="storybook-btn-secondary px-6 py-3 rounded-xl text-sm font-bold cursor-pointer"
          >
            Choose Another Language / Topic
          </button>
        </div>
      </div>

      {/* Answer Breakdown Review */}
      <section>
        <h2 className="font-display text-2xl font-extrabold text-[#243047] mb-5">
          Answer Review &amp; Explanations
        </h2>
        <div className="space-y-4">
          {sessionQuestions.map((q, idx) => {
            const chosenIdx = userAnswers[q.id];
            const right = chosenIdx === q.correctIndex;
            return (
              <div key={q.id} className="book-card rounded-2xl p-5 bg-white">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-semibold text-sm sm:text-base text-[#243047]">
                    {idx + 1}. {q.question}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                      right ? 'text-[#2F855A]' : 'text-[#C5483A]'
                    }`}
                  >
                    {right ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" /> Incorrect
                      </>
                    )}
                  </span>
                </div>

                <div className="text-xs sm:text-sm space-y-1 mb-2.5">
                  <div>
                    <span className="text-[#52607A]">Your answer: </span>
                    <span
                      className={`font-semibold ${
                        right ? 'text-[#2F855A]' : 'text-[#C5483A]'
                      }`}
                    >
                      {chosenIdx !== undefined
                        ? `${String.fromCharCode(65 + chosenIdx)}. ${q.options[chosenIdx]}`
                        : 'Not answered'}
                    </span>
                  </div>
                  {!right && (
                    <div>
                      <span className="text-[#52607A]">Correct answer: </span>
                      <span className="font-semibold text-[#2F855A]">
                        {String.fromCharCode(65 + q.correctIndex)}.{' '}
                        {q.options[q.correctIndex]}
                      </span>
                    </div>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#52607A] leading-relaxed pt-2 border-t border-[#243047]/8">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
