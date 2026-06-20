import type { WorkshopDetail, FaqItem } from '../types';

export const workshop = {
  title: 'AI & Robotics Summer Workshop',
  tagline: 'Build, code and command real robots — from the living room.',
  description:
    "A hands-on, live online program where kids learn the basics of artificial intelligence and robotics by building real projects: line-following bots, voice-controlled gadgets and simple AI models. No prior coding experience needed — just curiosity.",
  ageGroup: '8–14 Years',
  duration: '4 Weeks',
  mode: 'Online (Live, Instructor-led)',
  fee: '₹2,999',
  startDate: '15 July 2026',
};

export const workshopDetails: WorkshopDetail[] = [
  { label: 'Age Group', value: '8–14 Years', icon: 'age' },
  { label: 'Duration', value: '4 Weeks', icon: 'duration' },
  { label: 'Mode', value: 'Online', icon: 'mode' },
  { label: 'Fee', value: '₹2,999', icon: 'fee' },
  { label: 'Start Date', value: '15 July 2026', icon: 'calendar' },
];

export const learningOutcomes: string[] = [
  'Understand the core building blocks of AI — how machines "see", "hear" and make decisions.',
  'Assemble and program a working robot using a beginner-friendly robotics kit and block-based code.',
  'Write simple Python logic to control sensors, motors and lights.',
  'Train a basic image-recognition model and use it inside a mini project.',
  'Debug code confidently and present a completed robotics project to an audience.',
  'Develop problem-solving and computational thinking skills through weekly challenges.',
];

export const faqs: FaqItem[] = [
  {
    question: 'Does my child need any prior coding experience?',
    answer:
      'No. The workshop starts from the basics and uses a block-based coding tool before introducing simple Python, so it is suitable for complete beginners aged 8–14.',
  },
  {
    question: 'What equipment or kit is required?',
    answer:
      'Just a laptop or desktop with an internet connection and a webcam. A beginner robotics kit is recommended for the hands-on sessions — details and ordering links are shared after enrollment.',
  },
  {
    question: 'Will live sessions be recorded?',
    answer:
      'Yes. Every live class is recorded and shared with enrolled students within 24 hours, so your child never misses a concept even if they skip a session.',
  },
  {
    question: 'How many students are there per batch?',
    answer:
      'Batches are kept small — typically under 20 students — so each child gets individual attention and timely feedback from the instructor.',
  },
  {
    question: 'Is there a certificate at the end of the workshop?',
    answer:
      'Yes, every student who completes the 4-week program and final project receives a certificate of completion from Kidrove.',
  },
];
