import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Lock,
  Sparkles,
  Unlock
} from 'lucide-react';
import { JOURNEY_NODES } from '../data/journey';
import { getLessonById } from '../data/languages';
import { useProgress } from '../context/ProgressContext';
import { DifficultyLevel, NavigationIntent } from '../types';

interface JourneyPageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

const LEVEL_META: {
  level: DifficultyLevel;
  subtitle: string;
  accent: string;
  tint: string;
}[] = [
  {
    level: 'Beginner',
    subtitle: 'Build rock-solid programming foundations from first principles.',
    accent: '#4169E1',
    tint: '#EEF3FF'
  },
  {
    level: 'Intermediate',
    subtitle: 'Structure real software with functions, collections, OOP, and error handling.',
    accent: '#E07A22',
    tint: '#FFF2E3'
  },
  {
    level: 'Advanced',
    subtitle: 'Master data structures, algorithms, architecture, and interview problem solving.',
    accent: '#2F855A',
    tint: '#ECF9F1'
  }
];

export function JourneyPage({ onNavigate }: JourneyPageProps) {
  const {
    progress,
    completeJourneyNode,
    isJourneyNodeUnlocked,
    journeyProgressPercent,
    currentLevel
  } = useProgress();

  // Select first unlocked incomplete node by default
  const initialActiveId = useMemo(() => {
    const firstPending = JOURNEY_NODES.find(
      (n) =>
        isJourneyNodeUnlocked(n.id) &&
        !progress.completedJourneyNodes.includes(n.id)
    );
    return firstPending ? firstPending.id : JOURNEY_NODES[JOURNEY_NODES.length - 1].id;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [selectedNodeId, setSelectedNodeId] = useState<string>(initialActiveId);
  const [selectedCheckOpt, setSelectedCheckOpt] = useState<Record<string, number>>({});
  const [checkSubmitted, setCheckSubmitted] = useState<Record<string, boolean>>({});

  const activeNode =
    JOURNEY_NODES.find((n) => n.id === selectedNodeId) || JOURNEY_NODES[0];
  const isActiveCompleted = progress.completedJourneyNodes.includes(activeNode.id);
  const isActiveUnlocked = isJourneyNodeUnlocked(activeNode.id);

  const handleSelectNode = (nodeId: string) => {
    if (!isJourneyNodeUnlocked(nodeId)) return;
    setSelectedNodeId(nodeId);
  };

  const handleCompleteAndAdvance = () => {
    completeJourneyNode(activeNode.id);
    const currentIndex = JOURNEY_NODES.findIndex((n) => n.id === activeNode.id);
    if (currentIndex >= 0 && currentIndex < JOURNEY_NODES.length - 1) {
      setSelectedNodeId(JOURNEY_NODES[currentIndex + 1].id);
    }
  };

  const chosenOpt = selectedCheckOpt[activeNode.id];
  const hasChecked = !!checkSubmitted[activeNode.id];
  const checkCorrect =
    hasChecked && chosenOpt === activeNode.checkQuestion.correctIndex;

  return (
    <div className="animate-page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header Banner */}
      <div className="book-card rounded-3xl p-6 sm:p-8 bg-white mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#4169E1] mb-1">
              Learning Journey · Current Level: {currentLevel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
              Structured Programming Roadmap
            </h1>
            <p className="text-sm sm:text-base text-[#52607A] mt-2 max-w-2xl">
              Follow the illustrated milestone path from Beginner fundamentals to
              Advanced problem solving. Complete each topic to unlock the next stage
              and track your journey automatically.
            </p>
          </div>

          <div className="shrink-0 min-w-[210px] p-4 rounded-2xl bg-[#FFF8EA] border border-[#243047]/12">
            <div className="flex items-center justify-between text-xs font-semibold text-[#52607A] mb-1.5 tabular-nums">
              <span>Path Completion</span>
              <span className="font-bold text-[#4169E1]">
                {progress.completedJourneyNodes.length} / {JOURNEY_NODES.length}
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#F6ECD6] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#4169E1] transition-all duration-300"
                style={{ width: `${Math.max(journeyProgressPercent, 3)}%` }}
              />
            </div>
            <div className="text-xs text-[#52607A] mt-1.5 tabular-nums">
              {journeyProgressPercent}% unlocked &amp; mastered
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Left Illustrated Path + Right Active Topic Study Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Winding Illustrated Roadmap */}
        <div className="lg:col-span-5 space-y-7">
          {LEVEL_META.map((tier) => {
            const tierNodes = JOURNEY_NODES.filter((n) => n.level === tier.level);
            const tierDone = tierNodes.filter((n) =>
              progress.completedJourneyNodes.includes(n.id)
            ).length;

            return (
              <section
                key={tier.level}
                className="book-card rounded-3xl p-5 sm:p-6 bg-white"
              >
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[#243047]/10">
                  <div>
                    <h2
                      className="font-display text-lg font-extrabold"
                      style={{ color: tier.accent }}
                    >
                      {tier.level} Level
                    </h2>
                    <p className="text-xs text-[#52607A] mt-0.5">{tier.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#243047] tabular-nums shrink-0">
                    {tierDone}/{tierNodes.length}
                  </span>
                </div>

                {/* Connected Vertical Storybook Path */}
                <div className="relative pl-5 space-y-3">
                  {/* Connecting Path Line */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[19px] top-4 bottom-4 w-0.5 border-l-2 border-dashed border-[#243047]/20"
                  />

                  {tierNodes.map((node) => {
                    const completed = progress.completedJourneyNodes.includes(
                      node.id
                    );
                    const unlocked = isJourneyNodeUnlocked(node.id);
                    const isSelected = node.id === activeNode.id;

                    return (
                      <div key={node.id} className="relative flex items-start gap-3.5">
                        {/* Node Circle Marker */}
                        <div
                          className={`relative z-10 w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-transform ${
                            completed
                              ? 'bg-[#2F855A] border-[#243047] text-white'
                              : unlocked
                              ? isSelected
                                ? 'bg-[#4169E1] border-[#243047] text-white scale-105'
                                : 'bg-[#FFD166] border-[#243047] text-[#243047]'
                              : 'bg-[#EFE8D8] border-[#243047]/25 text-[#52607A]'
                          }`}
                        >
                          {completed ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : unlocked ? (
                            <span className="font-mono text-xs font-bold tabular-nums">
                              {node.order}
                            </span>
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </div>

                        {/* Node Button Card */}
                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => handleSelectNode(node.id)}
                          className={`flex-1 text-left p-3.5 rounded-2xl border-2 transition-all ${
                            isSelected
                              ? 'bg-[#EEF3FF] border-[#4169E1] shadow-[0_3px_0_rgba(65,105,225,0.2)]'
                              : unlocked
                              ? 'bg-[#FFFDF8] border-[#243047]/14 hover:border-[#4169E1] cursor-pointer'
                              : 'bg-[#F8F3E6] border-[#243047]/10 opacity-70 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm sm:text-base font-bold text-[#243047]">
                              {node.title}
                            </span>
                            <span className="text-[11px] font-semibold text-[#52607A] whitespace-nowrap shrink-0">
                              {completed
                                ? 'Completed'
                                : unlocked
                                ? 'Unlocked'
                                : 'Locked'}
                            </span>
                          </div>
                          <p className="text-xs text-[#52607A] mt-1 leading-relaxed">
                            {unlocked
                              ? node.summary
                              : 'Complete the previous milestone to unlock this topic.'}
                          </p>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Right Guided Milestone Study Sheet */}
        <article className="lg:col-span-7 book-card rounded-3xl p-6 sm:p-8 bg-white lg:sticky lg:top-20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#243047]/12">
            <div>
              <div className="text-xs font-semibold text-[#52607A]">
                Step {activeNode.order} of {JOURNEY_NODES.length} ·{' '}
                {activeNode.level} Level · {activeNode.duration}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#243047] mt-1">
                {activeNode.title}
              </h2>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                isActiveCompleted ? 'text-[#2F855A]' : 'text-[#4169E1]'
              }`}
            >
              {isActiveCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Completed
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" /> Ready to Study
                </>
              )}
            </span>
          </div>

          {/* Core Explanation */}
          <div className="mb-6">
            <h3 className="font-display text-base font-bold text-[#243047] mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#4169E1]" />
              <span>Concept Overview</span>
            </h3>
            <p className="text-sm sm:text-base text-[#243047]/90 leading-relaxed">
              {activeNode.explanation}
            </p>
          </div>

          {/* Key Topics Covered */}
          <div className="mb-6">
            <h3 className="font-display text-base font-bold text-[#243047] mb-2.5">
              Key Concepts in This Stage
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeNode.concepts.map((concept) => (
                <div
                  key={concept}
                  className="px-3.5 py-2.5 rounded-xl bg-[#FFF8EA] border border-[#243047]/12 text-xs sm:text-sm font-semibold text-[#243047]"
                >
                  {concept}
                </div>
              ))}
            </div>
          </div>

          {/* Code Illustration */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-[#52607A] mb-2">
              Example Snippet ({activeNode.codeLanguage})
            </div>
            <pre className="rounded-2xl bg-[#1C2538] text-[#F8FAFC] p-4 overflow-x-auto text-sm leading-relaxed font-mono border-2 border-[#243047]">
              <code>{activeNode.codePreview}</code>
            </pre>
          </div>

          {/* Recommended Library Lessons */}
          <div className="mb-7">
            <h3 className="font-display text-sm font-bold text-[#243047] mb-2.5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#E07A22]" />
              <span>Recommended Chapters in Programming Library</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {activeNode.recommendedLessonIds.map((lessonId) => {
                const lesson = getLessonById(lessonId);
                if (!lesson) return null;
                return (
                  <button
                    key={lessonId}
                    type="button"
                    onClick={() =>
                      onNavigate({
                        page: 'library',
                        languageId: lesson.languageId,
                        lessonId: lesson.id
                      })
                    }
                    className="storybook-btn-secondary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{lesson.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Milestone Quick Check */}
          <div className="p-5 rounded-2xl bg-[#FFFDF8] border-2 border-[#243047]/14 mb-6">
            <p className="text-xs font-bold text-[#4169E1] mb-1">
              Milestone Check Question
            </p>
            <p className="font-semibold text-sm sm:text-base text-[#243047] mb-3.5">
              {activeNode.checkQuestion.prompt}
            </p>

            <div className="space-y-2 mb-4">
              {activeNode.checkQuestion.options.map((opt, idx) => {
                const selected = chosenOpt === idx;
                let cls =
                  'bg-white border-[#243047]/16 text-[#243047] hover:border-[#4169E1]';
                if (hasChecked) {
                  if (idx === activeNode.checkQuestion.correctIndex) {
                    cls =
                      'bg-[#ECF9F1] border-[#2F855A] text-[#1D5439] font-semibold';
                  } else if (selected) {
                    cls = 'bg-[#FDEEEB] border-[#C5483A] text-[#8E2A1F]';
                  } else {
                    cls = 'bg-white/60 border-[#243047]/10 text-[#52607A]';
                  }
                } else if (selected) {
                  cls =
                    'bg-[#EEF3FF] border-[#4169E1] text-[#243047] font-semibold';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasChecked}
                    onClick={() =>
                      setSelectedCheckOpt((prev) => ({
                        ...prev,
                        [activeNode.id]: idx
                      }))
                    }
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-mono font-bold mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {!hasChecked ? (
              <button
                type="button"
                disabled={chosenOpt === undefined}
                onClick={() =>
                  setCheckSubmitted((prev) => ({
                    ...prev,
                    [activeNode.id]: true
                  }))
                }
                className="storybook-btn-secondary px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-45 cursor-pointer"
              >
                Verify Answer
              </button>
            ) : (
              <p className="text-xs sm:text-sm text-[#52607A] leading-relaxed">
                <span
                  className={`font-bold mr-1.5 ${
                    checkCorrect ? 'text-[#2F855A]' : 'text-[#C5483A]'
                  }`}
                >
                  {checkCorrect ? 'Great job!' : 'Review tip:'}
                </span>
                {activeNode.checkQuestion.explanation}
              </p>
            )}
          </div>

          {/* Unlock Next Milestone CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#243047]/10">
            <span className="text-xs text-[#52607A]">
              {isActiveCompleted
                ? 'This milestone is saved in your journey progress.'
                : 'Completing this topic unlocks the next milestone immediately.'}
            </span>

            {isActiveUnlocked && (
              <button
                type="button"
                onClick={handleCompleteAndAdvance}
                className="storybook-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                {isActiveCompleted ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {activeNode.order < JOURNEY_NODES.length
                        ? 'Go to Next Milestone'
                        : 'All Milestones Completed!'}
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {activeNode.order < JOURNEY_NODES.length
                        ? 'Complete Topic & Unlock Next'
                        : 'Complete Final Milestone'}
                    </span>
                  </>
                )}
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
