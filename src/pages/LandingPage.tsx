import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  Target
} from 'lucide-react';
import {
  HERO_ILLUSTRATION,
  INTERVIEW_ILLUSTRATION,
  LANGUAGE_BOOKS,
  LESSONS_BY_LANGUAGE
} from '../data/languages';
import { INTERVIEW_CATEGORIES } from '../data/interviews';
import { useProgress } from '../context/ProgressContext';
import { BookIllustration } from '../components/BookIllustration';
import { NavigationIntent } from '../types';

interface LandingPageProps {
  onNavigate: (intent: NavigationIntent) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const {
    progress,
    totalLessons,
    totalInterviews,
    completedLessonsCount
  } = useProgress();

  const features = [
    {
      number: '01',
      title: 'Illustrated Programming Books',
      description:
        'Four structured textbooks for C, C++, Java, and Python with syntax guides, working code, expected output, and quick self-checks.',
      icon: BookOpen,
      tint: '#EEF3FF',
      actionLabel: 'Browse Library',
      intent: { page: 'library' as const }
    },
    {
      number: '02',
      title: 'Interactive Practice Zone',
      description:
        'Test conceptual mastery and trace real code outputs across 48 curated questions with instant explanations after every submission.',
      icon: Code2,
      tint: '#FFF2E3',
      actionLabel: 'Launch Practice',
      intent: { page: 'practice' as const }
    },
    {
      number: '03',
      title: 'Guided Learning Journey',
      description:
        'Progress step by step through Beginner, Intermediate, and Advanced milestones—unlocking each topic as you master the previous one.',
      icon: Compass,
      tint: '#FFF7DC',
      actionLabel: 'View Roadmap',
      intent: { page: 'journey' as const }
    },
    {
      number: '04',
      title: 'Technical & HR Interview Prep',
      description:
        'Study 100 vetted questions across 10 core subjects with search, bookmarks, difficulty filters, and a dedicated flashcard Practice Mode.',
      icon: Briefcase,
      tint: '#ECF9F1',
      actionLabel: 'Prepare Interviews',
      intent: { page: 'interviews' as const }
    }
  ];

  return (
    <div className="animate-page-enter">
      {/* Hero Section */}
      <section className="paper-dots border-b-2 border-[#243047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#4169E1] mb-3 tracking-wide">
                CODEPATH · Interactive Programming Academy
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#243047] leading-[1.08] tracking-tight mb-5">
                Learn. Practice. Code. Get Career Ready.
              </h1>

              <p className="text-base sm:text-lg text-[#52607A] leading-relaxed max-w-xl mb-8">
                An illustrated textbook-inspired learning academy built for computer
                science students. Master C, C++, Java, and Python through readable
                chapters, output-tracing quizzes, guided milestones, and 100 placement
                interview questions—saved locally in your browser.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'library' })}
                  className="storybook-btn-primary px-6 py-3.5 rounded-xl text-base font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Learning</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'dashboard' })}
                  className="storybook-btn-secondary px-6 py-3.5 rounded-xl text-base font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Student Dashboard</span>
                </button>
              </div>

              {completedLessonsCount > 0 && (
                <p className="mt-5 text-sm font-medium text-[#243047]">
                  Welcome back—you have completed{' '}
                  <span className="font-bold text-[#4169E1] tabular-nums">
                    {completedLessonsCount} of {totalLessons}
                  </span>{' '}
                  programming lessons so far.
                </p>
              )}
            </div>

            {/* Right Illustration Column */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-3xl overflow-hidden border-2 border-[#243047] bg-white shadow-[8px_8px_0_rgba(36,48,71,0.14)] flex flex-col">
                <div className="aspect-[4/3] lg:flex-1 lg:min-h-[360px] w-full overflow-hidden bg-[#FFF3D4]">
                  <BookIllustration
                    src={HERO_ILLUSTRATION}
                    alt="Cartoon textbook illustration of a student learning programming with open books and laptop"
                    className="w-full h-full object-cover"
                    fallbackTitle="CODEPATH Illustrated Academy"
                  />
                </div>
                <div className="px-5 py-3.5 bg-[#FFFDF8] border-t-2 border-[#243047]/12 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#52607A]">
                  <span className="font-semibold text-[#243047]">
                    Interactive Illustrated Textbook
                  </span>
                  <span className="tabular-nums">
                    C · C++ · Java · Python
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Quantitative Academy Overview Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { value: `${totalLessons}`, label: 'Structured Lessons', detail: 'Across 4 core languages' },
              { value: '48', label: 'Practice Questions', detail: 'MCQs & code outputs' },
              { value: '13', label: 'Journey Milestones', detail: 'Beginner to Advanced' },
              { value: `${totalInterviews}`, label: 'Interview Questions', detail: '10 technical & HR tracks' }
            ].map((stat) => (
              <div
                key={stat.label}
                className="book-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#4169E1] tabular-nums">
                  {stat.value}
                </span>
                <div className="mt-2">
                  <div className="text-sm font-bold text-[#243047]">{stat.label}</div>
                  <div className="text-xs text-[#52607A] mt-0.5">{stat.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Programming Languages (Illustrated Bookshelf) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#E07A22] mb-2">
              Programming Library
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
              Explore Programming Languages
            </h2>
            <p className="text-base text-[#52607A] mt-2 max-w-2xl">
              Open any illustrated textbook to read student-friendly chapters, inspect
              real outputs, and check your understanding as you go.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'library' })}
            className="text-sm font-bold text-[#4169E1] hover:text-[#2E50B8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>View Full Shelf</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LANGUAGE_BOOKS.map((book) => {
            const lessons = LESSONS_BY_LANGUAGE[book.id];
            const doneCount = lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const pct = Math.round((doneCount / lessons.length) * 100);

            return (
              <article
                key={book.id}
                onClick={() => onNavigate({ page: 'library', languageId: book.id })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate({ page: 'library', languageId: book.id });
                  }
                }}
                tabIndex={0}
                role="button"
                className="book-cover-frame rounded-2xl bg-white overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4169E1]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden relative bg-[#F6ECD6]">
                  <BookIllustration
                    src={book.coverImage}
                    alt={`${book.name} illustrated textbook cover`}
                    className="w-full h-full object-cover"
                    fallbackTitle={book.name}
                    fallbackBg={book.surfaceTint}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#243047]/90 via-[#243047]/50 to-transparent p-4 pt-12 text-white">
                    <div className="text-xs font-medium text-[#FFD166]">
                      {book.levelLabel} · {book.totalChapters} Chapters
                    </div>
                    <h3 className="font-display text-xl font-extrabold leading-tight mt-0.5">
                      {book.name}
                    </h3>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                  <p className="text-sm text-[#52607A] leading-relaxed mb-4">
                    {book.description}
                  </p>
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#52607A] mb-1.5 tabular-nums">
                      <span>{doneCount}/{lessons.length} completed</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F6ECD6] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: book.accentHex
                        }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interview Preparation Spotlight */}
      <section className="bg-[#FFF2D6]/65 border-y-2 border-[#243047]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border-2 border-[#243047] bg-white shadow-[7px_7px_0_rgba(36,48,71,0.14)]">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EEF3FF]">
                  <BookIllustration
                    src={INTERVIEW_ILLUSTRATION}
                    alt="Two friendly software engineers discussing trees, databases, and networks at an interview study desk"
                    className="w-full h-full object-cover"
                    fallbackTitle="Interview Preparation Suite"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#4169E1] mb-2">
                Career Readiness · 10 Essential Tracks
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047] mb-4">
                Ace Technical and HR Interviews with Confidence
              </h2>
              <p className="text-base text-[#52607A] leading-relaxed mb-6">
                Browse 100 structured questions spanning C, C++, Java, Python, OOPs,
                DBMS &amp; SQL, Operating Systems, Computer Networks, DSA, and HR
                interviews—complete with clear explanations, practical tips,
                bookmarking, and a dedicated flashcard Practice Mode.
              </p>

              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#243047] mb-7">
                {INTERVIEW_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'interviews', interviewCategory: cat.id })
                    }
                    className="flex items-center gap-2 text-left py-1 hover:text-[#4169E1] transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4169E1] shrink-0" />
                    <span className="truncate font-medium">{cat.shortName}</span>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'interviews' })}
                  className="storybook-btn-primary px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Interview Bank</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'interviews',
                      startInterviewPractice: true
                    })
                  }
                  className="storybook-btn-warm px-5 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Launch Practice Mode</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#E07A22] mb-2">
            Built for Focused Study
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#243047]">
            Everything You Need in One Cohesive Academy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.number}
                className="book-card book-card-interactive rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl border-2 border-[#243047] flex items-center justify-center shadow-[0_3px_0_rgba(36,48,71,0.15)]"
                      style={{ backgroundColor: feat.tint }}
                    >
                      <Icon className="w-6 h-6 text-[#243047]" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-[#52607A] tabular-nums">
                      Module {feat.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#243047] mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52607A] leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(feat.intent)}
                  className="self-start text-sm font-bold text-[#4169E1] hover:text-[#2E50B8] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{feat.actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#243047] text-[#FFF8EA] border-t-4 border-[#FFD166]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-3">
                <GraduationCap className="w-6 h-6 text-[#FFD166]" />
                <span className="font-display text-xl font-extrabold tracking-tight">
                  CODEPATH
                </span>
              </div>
              <p className="text-sm text-[#FFF8EA]/80 leading-relaxed max-w-md">
                CODEPATH – Interactive Programming Academy. Learn. Practice. Code. Get
                Career Ready. Designed as a comprehensive MCA academic web platform
                running completely client-side with LocalStorage persistence.
              </p>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display text-sm font-bold text-[#FFD166] mb-3">
                Academy Modules
              </h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[
                  { label: 'Student Dashboard', page: 'dashboard' as const },
                  { label: 'Programming Library', page: 'library' as const },
                  { label: 'Practice Zone', page: 'practice' as const },
                  { label: 'Learning Journey', page: 'journey' as const },
                  { label: 'Interview Prep', page: 'interviews' as const },
                  { label: 'My Progress', page: 'progress' as const }
                ].map((link) => (
                  <button
                    key={link.page}
                    type="button"
                    onClick={() => onNavigate({ page: link.page })}
                    className="text-left text-[#FFF8EA]/80 hover:text-white transition-colors py-0.5 cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-sm font-bold text-[#FFD166] mb-3">
                Project Information
              </h4>
              <ul className="space-y-1.5 text-sm text-[#FFF8EA]/80">
                <li className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#FF9F43] shrink-0" />
                  <span>MCA Interactive Web Project</span>
                </li>
                <li className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#FF9F43] shrink-0" />
                  <span>100% Frontend · LocalStorage</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8EA]/65">
            <span>© {new Date().getFullYear()} CODEPATH – Interactive Programming Academy.</span>
            <span>Learn. Practice. Code. Get Career Ready.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
