export type LmsSkill =
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'grammar'
  | 'vocabulary';

export type LmsExamType = 'academic' | 'general' | 'both';

export type LmsDifficulty = 'beginner' | 'intermediate' | 'advanced';

export type LmsLessonType =
  | 'concept'
  | 'strategy'
  | 'walkthrough'
  | 'practice'
  | 'reference';

export type LmsContentType = 'demo' | 'published';

export type CourseStatusFilter = 'all' | 'not_started' | 'in_progress' | 'completed';

export type CourseSortOption = 'recommended' | 'newest' | 'duration' | 'level';

export interface RichTextSegment {
  text: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  accent?: boolean;
}

export type LessonContentBlock =
  | {
      id: string;
      type: 'heading';
      level: 2 | 3;
      text: string;
    }
  | {
      id: string;
      type: 'paragraph';
      text: string;
    }
  | {
      id: string;
      type: 'rich_text';
      segments: readonly RichTextSegment[];
    }
  | {
      id: string;
      type: 'bullet_list';
      title?: string;
      items: readonly string[];
    }
  | {
      id: string;
      type: 'numbered_list';
      title?: string;
      items: readonly string[];
    }
  | {
      id: string;
      type: 'callout';
      variant: 'tip' | 'advice' | 'warning';
      title: string;
      text: string;
    }
  | {
      id: string;
      type: 'example';
      label: string;
      prompt: string;
      analysis: string;
    }
  | {
      id: string;
      type: 'vocabulary_card';
      term: string;
      partOfSpeech: string;
      bandLevel: string;
      definition: string;
      collocations: readonly string[];
      exampleSentence: string;
    }
  | {
      id: string;
      type: 'diagram';
      title: string;
      caption: string;
      variant: 'skimming_flow' | 'essay_structure' | 'speaking_part2' | 'listening_signposts';
    }
  | {
      id: string;
      type: 'table';
      caption?: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | {
      id: string;
      type: 'key_takeaway';
      title: string;
      points: readonly string[];
    }
  | {
      id: string;
      type: 'reflection_question';
      question: string;
      guidance: string;
    };

export interface Lesson {
  id: string;
  courseId: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
  estimatedMinutes: number;
  contentBlocks: readonly LessonContentBlock[];
  lessonType: LmsLessonType;
  prerequisiteLessonIds: readonly string[];
  published: boolean;
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  published: boolean;
  lessons: readonly Lesson[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string;
  skill: LmsSkill;
  examType: LmsExamType;
  level: LmsDifficulty;
  durationMinutes: number;
  moduleCount: number;
  lessonCount: number;
  learningObjectives: readonly string[];
  whatStudentsWillLearn: readonly string[];
  prerequisites: readonly string[];
  tags: readonly string[];
  published: boolean;
  contentType: LmsContentType;
  recommendedRank: number;
  createdAt: string;
  updatedAt: string;
  modules: readonly Module[];
}

export interface LearnerCourseProgress {
  userId: string;
  courseId: string;
  completedLessonIds: readonly string[];
  lastLessonId: string | null;
  progressPercentage: number;
  startedAt: string;
  lastAccessedAt: string;
  completedAt: string | null;
}

export interface LessonProgress {
  userId: string;
  lessonId: string;
  courseId: string;
  completed: boolean;
  completedAt: string | null;
  bookmarked: boolean;
  lastViewedAt: string;
}

export interface CourseFiltersState {
  search: string;
  examType: 'all' | LmsExamType;
  skill: 'all' | LmsSkill;
  level: 'all' | LmsDifficulty;
  status: CourseStatusFilter;
  sortBy: CourseSortOption;
}

export type LmsDataSource = 'firestore' | 'demo';
export type ProgressPersistenceMode = 'firestore' | 'local-preview';
