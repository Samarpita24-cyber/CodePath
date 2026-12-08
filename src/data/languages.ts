import { LanguageBook, LanguageId, Lesson } from '../types';
import { C_LESSONS } from './lessonsC';
import { CPP_LESSONS } from './lessonsCpp';
import { JAVA_LESSONS } from './lessonsJava';
import { PYTHON_LESSONS } from './lessonsPython';

export const HERO_ILLUSTRATION =
  '/src/assets/images/hero_student_coding_1796721801409.jpg';

export const INTERVIEW_ILLUSTRATION =
  '/src/assets/images/interview_prep_desk_1796721806775.jpg';

export const LANGUAGE_BOOKS: LanguageBook[] = [
  {
    id: 'c',
    name: 'C Programming',
    shortName: 'C',
    subtitle: 'Foundations of Systems & Memory',
    description:
      'Master procedural logic, pointers, structures, and low-level memory mastery with crystal-clear illustrated chapters.',
    coverImage: '/src/assets/images/book_cover_c_1796721802136.jpg',
    accentHex: '#4169E1',
    surfaceTint: '#EEF3FF',
    levelLabel: 'Core Systems',
    totalChapters: C_LESSONS.length
  },
  {
    id: 'cpp',
    name: 'C++ Programming',
    shortName: 'C++',
    subtitle: 'Object-Oriented Power & STL',
    description:
      'Build rock-solid OOP architecture, explore polymorphism and overloading, and solve problems quickly with STL.',
    coverImage: '/src/assets/images/book_cover_cpp_1796721803338.jpg',
    accentHex: '#FF9F43',
    surfaceTint: '#FFF2E3',
    levelLabel: 'OOP & Performance',
    totalChapters: CPP_LESSONS.length
  },
  {
    id: 'java',
    name: 'Java Programming',
    shortName: 'Java',
    subtitle: 'Enterprise OOP & Concurrency',
    description:
      'Learn portable JVM fundamentals, interfaces, exception handling, Collections, and real multithreaded design.',
    coverImage: '/src/assets/images/book_cover_java_1796721807995.jpg',
    accentHex: '#2D4EA6',
    surfaceTint: '#ECF1FB',
    levelLabel: 'Enterprise Ready',
    totalChapters: JAVA_LESSONS.length
  },
  {
    id: 'python',
    name: 'Python Programming',
    shortName: 'Python',
    subtitle: 'Expressive Problem Solving',
    description:
      'Write clean, readable Python covering lists, dictionaries, functions, object-oriented design, and file streams.',
    coverImage: '/src/assets/images/book_cover_python_1796721806787.jpg',
    accentHex: '#D98A12',
    surfaceTint: '#FFF7DC',
    levelLabel: 'Rapid Development',
    totalChapters: PYTHON_LESSONS.length
  }
];

export const LESSONS_BY_LANGUAGE: Record<LanguageId, Lesson[]> = {
  c: C_LESSONS,
  cpp: CPP_LESSONS,
  java: JAVA_LESSONS,
  python: PYTHON_LESSONS
};

export const ALL_LESSONS: Lesson[] = [
  ...C_LESSONS,
  ...CPP_LESSONS,
  ...JAVA_LESSONS,
  ...PYTHON_LESSONS
];

export function getLanguageBook(id: LanguageId): LanguageBook {
  return LANGUAGE_BOOKS.find((b) => b.id === id) || LANGUAGE_BOOKS[0];
}

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
