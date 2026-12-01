import type { IeltsSkill } from '@/types/ielts';

export interface SkillCardItem {
  skill: IeltsSkill;
  title: string;
  href: string;
  timingLabel: string;
  summary: string;
  highlights: readonly string[];
  ctaLabel: string;
}

export const IELTS_SKILL_CARDS: readonly SkillCardItem[] = [
  {
    skill: 'reading',
    title: 'Reading',
    href: '/reading',
    timingLabel: '60 min · 40 questions',
    summary:
      'Build precision with academic and workplace texts using structured passage strategies.',
    highlights: [
      'Improve comprehension across long-form passages',
      'Practise True/False/Not Given, Headings, and Matching',
      'Learn targeted scanning and skimming techniques',
    ],
    ctaLabel: 'Explore Reading',
  },
  {
    skill: 'listening',
    title: 'Listening',
    href: '/listening',
    timingLabel: '30 min + review · 4 parts',
    summary:
      'Train attention to detail across everyday conversations, monologues, and academic talks.',
    highlights: [
      'Improve listening accuracy across four progressive parts',
      'Practise form completion, multiple choice, and map tasks',
      'Learn from annotated transcripts and answer explanations',
    ],
    ctaLabel: 'Explore Listening',
  },
  {
    skill: 'writing',
    title: 'Writing',
    href: '/writing',
    timingLabel: '60 min · Task 1 & Task 2',
    summary:
      'Develop clear structure, cohesive arguments, and accurate task response under exam pacing.',
    highlights: [
      'Practise Academic charts, General letters, and Task 2 essays',
      'Understand the four official assessment criteria clearly',
      'Receive structured feedback as AI review tools launch',
    ],
    ctaLabel: 'Explore Writing',
  },
  {
    skill: 'speaking',
    title: 'Speaking',
    href: '/speaking',
    timingLabel: '11–14 min · Parts 1–3',
    summary:
      'Gain fluency and natural phrasing across interview prompts, cue cards, and discussions.',
    highlights: [
      'Practise Parts 1, 2, and 3 with structured prompt banks',
      'Build fluency and coherence without memorised scripts',
      'Develop topic-specific vocabulary and speaking confidence',
    ],
    ctaLabel: 'Explore Speaking',
  },
] as const;

export interface LearningFeatureItem {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const LEARNING_FEATURES: readonly LearningFeatureItem[] = [
  {
    id: 'guided-learning',
    title: 'Guided learning',
    description:
      'Step-by-step lessons break down Academic and General Training formats before you attempt timed tasks.',
    featured: true,
  },
  {
    id: 'targeted-practice',
    title: 'Targeted skill practice',
    description:
      'Isolate specific question types—from Matching Headings to Writing Task 1 overviews—rather than guessing blindly.',
    featured: true,
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary building',
    description:
      'Academic collocations, register awareness, and topic lexis organized by IELTS themes.',
  },
  {
    id: 'grammar',
    title: 'Grammar improvement',
    description:
      'Focused practice on complex sentences, clause variety, tense accuracy, and common Band 6–7 errors.',
  },
  {
    id: 'explanations',
    title: 'Question explanations',
    description:
      'Clear evidence-based rationales explain why an answer is right and why distractors fail.',
  },
  {
    id: 'progress',
    title: 'Progress tracking',
    description:
      'Keep your target band, study track, and completed sessions organized in one learner profile.',
  },
  {
    id: 'goals',
    title: 'Personalised learning goals',
    description:
      'Set your Academic or General Training target band and focus study time on the skills that matter most.',
  },
] as const;

export interface MockPreviewQuestion {
  number: number;
  typeLabel: string;
  prompt: string;
  options: readonly string[];
  correctAnswer: string;
  explanation: string;
}

export const MOCK_PREVIEW_QUESTIONS: readonly MockPreviewQuestion[] = [
  {
    number: 1,
    typeLabel: 'True / False / Not Given',
    prompt:
      'Early municipal cooling trials in Singapore relied exclusively on mechanical air conditioning.',
    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
    correctAnswer: 'FALSE',
    explanation:
      'Paragraph A notes that shaded arcades and cross-ventilation corridors were paired alongside low-energy cooling.',
  },
  {
    number: 2,
    typeLabel: 'True / False / Not Given',
    prompt:
      'Reflective roof coatings lowered indoor humidity consistently across every climate zone.',
    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
    correctAnswer: 'FALSE',
    explanation:
      'Paragraph B states that humid coastal regions experienced surface condensation, contradicting "every climate zone".',
  },
  {
    number: 3,
    typeLabel: 'Multiple Choice',
    prompt:
      'Which factor most limited night-time heat dissipation in dense brick districts?',
    options: [
      'A. Narrow street geometry trapping stored thermal energy',
      'B. Shortage of reflective window glazing',
      'C. Seasonal rainfall variation',
    ],
    correctAnswer: 'A. Narrow street geometry trapping stored thermal energy',
    explanation:
      'Section 3 attributes slow overnight cooling directly to narrow canyon streets retaining daytime heat.',
  },
] as const;

export const AI_LEARNING_FEATURES = [
  {
    title: 'Writing feedback',
    description:
      'Criteria-aligned notes covering Task Achievement, Coherence, Lexical Resource, and Grammar.',
  },
  {
    title: 'Grammar suggestions',
    description:
      'Sentence-level clarity improvements highlighting recurring punctuation or agreement slips.',
  },
  {
    title: 'Vocabulary recommendations',
    description:
      'Context-appropriate academic alternatives for repetitive phrasing in essays and talks.',
  },
  {
    title: 'Speaking practice',
    description:
      'Structured Part 1–3 prompt rehearsal with pacing and coherence observations.',
  },
  {
    title: 'Reading explanations',
    description:
      'Walkthroughs showing where paraphrase evidence appears inside the passage.',
  },
  {
    title: 'Personalised study focus',
    description:
      'Next-step module suggestions guided by your practice history and target band.',
  },
] as const;

export const LEARNING_ROADMAP_STEPS = [
  {
    step: '01',
    title: 'Assess your current English level',
    description: 'Establish a realistic starting point across Listening, Reading, Writing, and Speaking.',
  },
  {
    step: '02',
    title: 'Identify weaknesses',
    description: 'Spot recurring timing bottlenecks and specific question types costing marks.',
  },
  {
    step: '03',
    title: 'Learn strategies',
    description: 'Study clear methods for skimming, paraphrasing, essay planning, and cue-card structure.',
  },
  {
    step: '04',
    title: 'Practise specific question types',
    description: 'Build accuracy with focused drills before combining sections.',
  },
  {
    step: '05',
    title: 'Complete mock tests',
    description: 'Rehearse under realistic timing, question navigation, and review-flagging rules.',
  },
  {
    step: '06',
    title: 'Track progress',
    description: 'Review accuracy trends, study consistency, and readiness across modules.',
  },
  {
    step: '07',
    title: 'Work towards your target band',
    description: 'Refine high-impact habits systematically as exam day approaches.',
  },
] as const;

export const CAPABILITY_INDICATORS = [
  {
    value: '4 Skills',
    label: 'Reading, Listening, Writing & Speaking',
  },
  {
    value: '2 Formats',
    label: 'IELTS Academic & General Training',
  },
  {
    value: '0.5 Steps',
    label: 'Aligned to Band 4.0–9.0 descriptors',
  },
  {
    value: 'Self-Paced',
    label: 'Structured lessons + timed mock practice',
  },
] as const;

export const WHY_IELTS_PATH_BENEFITS = [
  {
    title: 'All four skills in one platform',
    description: 'Switch smoothly between Reading, Listening, Writing, and Speaking without scattered tools.',
  },
  {
    title: 'Academic and General Training',
    description: 'Choose the exact exam track matching university admission or migration goals.',
  },
  {
    title: 'Structured learning',
    description: 'Follow clear foundations and task strategies instead of random unguided quizzes.',
  },
  {
    title: 'Practice at your own pace',
    description: 'Study in short focused sessions or full timed blocks on your schedule.',
  },
  {
    title: 'Accessible across devices',
    description: 'Clean responsive layouts designed for desktop study and mobile review.',
  },
  {
    title: 'Clear explanations',
    description: 'Understand the reasoning behind answers so mistakes translate into lasting skill.',
  },
  {
    title: 'Progress tracking',
    description: 'Keep target band goals and preparation history tied to your learner profile.',
  },
  {
    title: 'AI-assisted feedback as features roll out',
    description: 'Upcoming Writing and Speaking review tools designed to support independent revision.',
  },
] as const;

export const JOURNEY_PROFILES = [
  {
    audience: 'Beginner to Band 6.0',
    title: 'Build reliable core grammar and task familiarity',
    summary:
      'Start with structured lesson sequences, foundational vocabulary, and untimed question walkthroughs before adding strict exam clocks.',
  },
  {
    audience: 'Band 6.5 to 7.5 Candidates',
    title: 'Eliminate recurring traps under timed pressure',
    summary:
      'Focus on Reading paraphrase accuracy, Listening distractor awareness, and cohesive Writing Task 2 paragraphing.',
  },
  {
    audience: 'Band 8.0+ Precision',
    title: 'Refine register, nuance, and full-length endurance',
    summary:
      'Rehearse full exam pacing, review flagged items systematically, and polish complex grammatical range.',
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'what-is-ielts-path',
    question: 'What is IELTS Path?',
    answer:
      'IELTS Path is an independent preparation platform designed to help learners prepare for IELTS Academic and IELTS General Training through structured study modules, targeted skill practice, computer-based mock simulations, and upcoming AI-assisted feedback.',
  },
  {
    id: 'what-is-academic',
    question: 'What is IELTS Academic?',
    answer:
      'IELTS Academic is intended for students applying to universities, higher education institutions, or professional registration bodies where academic reading passages and data/process description (Writing Task 1) are assessed.',
  },
  {
    id: 'what-is-general-training',
    question: 'What is IELTS General Training?',
    answer:
      'IELTS General Training focuses on everyday workplace and social contexts, using practical reading texts and letter-writing tasks in Writing Task 1, commonly required for migration or secondary/vocational pathways.',
  },
  {
    id: 'all-four-skills',
    question: 'Can I practise all four skills?',
    answer:
      'Yes. The platform is organized around Reading, Listening, Writing, and Speaking, along with supporting Vocabulary and Grammar modules. Individual practice engines are being rolled out progressively.',
  },
  {
    id: 'timed-mock-tests',
    question: 'Are mock tests timed?',
    answer:
      'Mock test experiences are designed around official computer-delivered timing, question navigation strips, and review-flagging workflows. Practice simulations are independent study aids and are not official IELTS examinations.',
  },
  {
    id: 'how-ai-works',
    question: 'How does AI feedback work?',
    answer:
      'Upcoming AI-assisted tools will evaluate practice writing and speaking responses against IELTS criteria—such as cohesion, vocabulary range, and grammar accuracy—to offer revision suggestions. AI estimates are learning aids, not official examiner scores.',
  },
  {
    id: 'affiliation',
    question: 'Is IELTS Path affiliated with IELTS?',
    answer:
      'No. IELTS Path is a completely independent preparation platform and is not affiliated with, endorsed by, or connected to Cambridge University Press & Assessment, the British Council, or IDP Education.',
  },
  {
    id: 'is-it-free',
    question: 'Is the platform free?',
    answer:
      'Creating an account and setting up your learner profile is free during this initial release. Future plans and any optional paid tiers have not yet been finalised and will be communicated transparently when introduced.',
  },
] as const;
