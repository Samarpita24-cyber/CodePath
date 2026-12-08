import { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { LibraryPage } from './pages/LibraryPage';
import { PracticePage } from './pages/PracticePage';
import { JourneyPage } from './pages/JourneyPage';
import { InterviewPage } from './pages/InterviewPage';
import { MyProgressPage } from './pages/MyProgressPage';
import {
  InterviewCategoryId,
  LanguageId,
  NavigationIntent,
  PageId
} from './types';

function AcademyApp() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [libraryLang, setLibraryLang] = useState<LanguageId | undefined>(
    undefined
  );
  const [libraryLesson, setLibraryLesson] = useState<string | undefined>(
    undefined
  );
  const [practiceLang, setPracticeLang] = useState<LanguageId | 'all'>('all');
  const [practiceTopic, setPracticeTopic] = useState<string>('all');
  const [interviewCategory, setInterviewCategory] = useState<
    InterviewCategoryId | 'all'
  >('all');
  const [autoStartInterviewPractice, setAutoStartInterviewPractice] =
    useState(false);

  const navigateWithIntent = (intent: NavigationIntent) => {
    if (intent.page === 'library') {
      setLibraryLang(intent.languageId);
      setLibraryLesson(intent.lessonId);
    }
    if (intent.page === 'practice') {
      setPracticeLang(intent.practiceLanguage ?? 'all');
      setPracticeTopic(intent.practiceTopic ?? 'all');
    }
    if (intent.page === 'interviews') {
      setInterviewCategory(intent.interviewCategory ?? 'all');
      setAutoStartInterviewPractice(Boolean(intent.startInterviewPractice));
    } else {
      setAutoStartInterviewPractice(false);
    }

    setCurrentPage(intent.page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTopNav = (page: PageId) => {
    if (page === 'library') {
      setLibraryLang(undefined);
      setLibraryLesson(undefined);
    }
    if (page === 'practice') {
      setPracticeLang('all');
      setPracticeTopic('all');
    }
    if (page === 'interviews') {
      setInterviewCategory('all');
      setAutoStartInterviewPractice(false);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8EA] text-[#243047]">
      <Navbar currentPage={currentPage} onNavigate={handleTopNav} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <LandingPage onNavigate={navigateWithIntent} />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage onNavigate={navigateWithIntent} />
        )}
        {currentPage === 'library' && (
          <LibraryPage
            initialLanguageId={libraryLang}
            initialLessonId={libraryLesson}
            onNavigate={navigateWithIntent}
          />
        )}
        {currentPage === 'practice' && (
          <PracticePage
            initialLanguage={practiceLang}
            initialTopic={practiceTopic}
          />
        )}
        {currentPage === 'journey' && (
          <JourneyPage onNavigate={navigateWithIntent} />
        )}
        {currentPage === 'interviews' && (
          <InterviewPage
            initialCategory={interviewCategory}
            autoStartPractice={autoStartInterviewPractice}
          />
        )}
        {currentPage === 'progress' && (
          <MyProgressPage onNavigate={navigateWithIntent} />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AcademyApp />
    </ProgressProvider>
  );
}
