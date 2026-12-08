import { InterviewCategory, InterviewCategoryId, InterviewQuestion } from '../types';
import { INTERVIEWS_PART_1 } from './interviewsPart1';
import { INTERVIEWS_PART_2 } from './interviewsPart2';

export const INTERVIEW_CATEGORIES: InterviewCategory[] = [
  {
    id: 'c',
    name: 'C Programming Interview Questions',
    shortName: 'C Programming',
    description: 'Pointers, memory layout, storage classes, structs, and systems basics.',
    accentHex: '#4169E1',
    pastelBg: '#EEF3FF'
  },
  {
    id: 'cpp',
    name: 'C++ Programming Interview Questions',
    shortName: 'C++ Programming',
    description: 'Virtual tables, RAII, smart pointers, move semantics, and STL.',
    accentHex: '#E07A22',
    pastelBg: '#FFF1E3'
  },
  {
    id: 'java',
    name: 'Java Interview Questions',
    shortName: 'Java',
    description: 'JVM internals, HashMap, immutability, concurrency, and Streams.',
    accentHex: '#2D4EA6',
    pastelBg: '#ECF1FB'
  },
  {
    id: 'python',
    name: 'Python Interview Questions',
    shortName: 'Python',
    description: 'Mutable pitfalls, generators, decorators, GIL, and MRO.',
    accentHex: '#C78210',
    pastelBg: '#FFF7DB'
  },
  {
    id: 'oops',
    name: 'OOPs Interview Questions',
    shortName: 'OOPs',
    description: 'Four pillars, SOLID principles, composition, and design patterns.',
    accentHex: '#2F855A',
    pastelBg: '#ECF9F1'
  },
  {
    id: 'dbms',
    name: 'DBMS and SQL Interview Questions',
    shortName: 'DBMS & SQL',
    description: 'Keys, JOINs, normalization, ACID, indexing, and isolation levels.',
    accentHex: '#7B4FA2',
    pastelBg: '#F4EEFB'
  },
  {
    id: 'os',
    name: 'Operating System Interview Questions',
    shortName: 'Operating System',
    description: 'Processes, threads, deadlocks, scheduling, and virtual memory.',
    accentHex: '#C5483A',
    pastelBg: '#FDEEEB'
  },
  {
    id: 'cn',
    name: 'Computer Networks Interview Questions',
    shortName: 'Computer Networks',
    description: 'OSI layers, TCP/UDP, HTTPS/TLS, DNS, HTTP codes, and NAT.',
    accentHex: '#1F7A8C',
    pastelBg: '#E9F6F8'
  },
  {
    id: 'dsa',
    name: 'Data Structures and Algorithms Interview Questions',
    shortName: 'DSA',
    description: 'Big-O, trees, sorting, BFS/DFS, hashing, and dynamic programming.',
    accentHex: '#4169E1',
    pastelBg: '#EEF3FF'
  },
  {
    id: 'hr',
    name: 'HR Interview Questions',
    shortName: 'HR Interviews',
    description: 'Self-introduction, STAR behavioral stories, teamwork, and career goals.',
    accentHex: '#D97706',
    pastelBg: '#FFF4E0'
  }
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  ...INTERVIEWS_PART_1,
  ...INTERVIEWS_PART_2
];

export function getInterviewCategory(id: InterviewCategoryId): InterviewCategory {
  return INTERVIEW_CATEGORIES.find((c) => c.id === id) || INTERVIEW_CATEGORIES[0];
}
