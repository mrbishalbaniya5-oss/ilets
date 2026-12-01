import type {
  Course,
  CourseFiltersState,
  CourseStatusFilter,
  LearnerCourseProgress,
  Lesson,
  LmsDifficulty,
  LmsExamType,
  LmsSkill,
  Module,
} from '../types/lms.types';

export const DEFAULT_COURSE_FILTERS: CourseFiltersState = {
  search: '',
  examType: 'all',
  skill: 'all',
  level: 'all',
  status: 'all',
  sortBy: 'recommended',
};

const LEVEL_ORDER: Record<LmsDifficulty, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export function getCourseOrderedLessons(course: Course): Lesson[] {
  return [...course.modules]
    .sort((a, b) => a.order - b.order)
    .flatMap((mod) => [...mod.lessons].sort((a, b) => a.order - b.order));
}

export function getCourseLessonIds(course: Course): string[] {
  return getCourseOrderedLessons(course).map((lesson) => lesson.id);
}

export function calculateCourseProgressPercentage(
  completedLessonIds: readonly string[],
  totalLessonIds: readonly string[]
): number {
  if (totalLessonIds.length === 0) {
    return 0;
  }
  const validLessonSet = new Set(totalLessonIds);
  const uniqueCompleted = new Set(
    completedLessonIds.filter((id) => validLessonSet.has(id))
  );
  return Math.min(100, Math.round((uniqueCompleted.size / totalLessonIds.length) * 100));
}

export function getCourseStatus(
  progress: LearnerCourseProgress | undefined
): Exclude<CourseStatusFilter, 'all'> {
  if (!progress) {
    return 'not_started';
  }
  if (progress.progressPercentage >= 100 || progress.completedAt !== null) {
    return 'completed';
  }
  if (progress.completedLessonIds.length > 0 || progress.lastLessonId !== null) {
    return 'in_progress';
  }
  return 'not_started';
}

export function getModuleCompletionSummary(
  mod: Module,
  completedLessonIds: readonly string[]
): { completed: number; total: number; isCompleted: boolean } {
  const completedSet = new Set(completedLessonIds);
  const total = mod.lessons.length;
  const completed = mod.lessons.filter((lesson) => completedSet.has(lesson.id)).length;
  return {
    completed,
    total,
    isCompleted: total > 0 && completed === total,
  };
}

export function isLessonUnlocked(
  lesson: Lesson,
  completedLessonIds: readonly string[]
): boolean {
  if (lesson.prerequisiteLessonIds.length === 0) {
    return true;
  }
  const completedSet = new Set(completedLessonIds);
  return lesson.prerequisiteLessonIds.every((prereqId) => completedSet.has(prereqId));
}

export function getAdjacentLessons(
  course: Course,
  lessonId: string
): { previous: Lesson | null; current: Lesson | null; next: Lesson | null } {
  const ordered = getCourseOrderedLessons(course);
  const idx = ordered.findIndex((item) => item.id === lessonId);
  if (idx === -1) {
    return { previous: null, current: null, next: null };
  }
  return {
    previous: idx > 0 ? ordered[idx - 1]! : null,
    current: ordered[idx]!,
    next: idx < ordered.length - 1 ? ordered[idx + 1]! : null,
  };
}

export function getResumeLessonId(
  course: Course,
  progress: LearnerCourseProgress | undefined
): string | null {
  const ordered = getCourseOrderedLessons(course);
  if (ordered.length === 0) {
    return null;
  }
  const completedSet = new Set(progress?.completedLessonIds ?? []);

  if (progress?.lastLessonId) {
    const lastExists = ordered.find((l) => l.id === progress.lastLessonId);
    if (lastExists && !completedSet.has(lastExists.id)) {
      return lastExists.id;
    }
  }

  const nextIncomplete = ordered.find((l) => !completedSet.has(l.id));
  if (nextIncomplete) {
    return nextIncomplete.id;
  }

  return ordered[0]!.id;
}

export function applyLessonCompletionTransition(params: {
  userId: string;
  course: Course;
  lessonId: string;
  existingProgress: LearnerCourseProgress | undefined;
  completed: boolean;
  timestampIso: string;
}): LearnerCourseProgress {
  const { userId, course, lessonId, existingProgress, completed, timestampIso } = params;
  const allLessonIds = getCourseLessonIds(course);
  const validSet = new Set(allLessonIds);

  const nextCompletedSet = new Set(
    (existingProgress?.completedLessonIds ?? []).filter((id) => validSet.has(id))
  );

  if (completed && validSet.has(lessonId)) {
    nextCompletedSet.add(lessonId);
  } else if (!completed) {
    nextCompletedSet.delete(lessonId);
  }

  const completedLessonIds = allLessonIds.filter((id) => nextCompletedSet.has(id));
  const progressPercentage = calculateCourseProgressPercentage(
    completedLessonIds,
    allLessonIds
  );
  const isFinished = allLessonIds.length > 0 && completedLessonIds.length === allLessonIds.length;

  return {
    userId,
    courseId: course.id,
    completedLessonIds,
    lastLessonId: lessonId,
    progressPercentage,
    startedAt: existingProgress?.startedAt ?? timestampIso,
    lastAccessedAt: timestampIso,
    completedAt: isFinished ? (existingProgress?.completedAt ?? timestampIso) : null,
  };
}

export function filterAndSortCourses(
  courses: readonly Course[],
  progressByCourseId: Record<string, LearnerCourseProgress | undefined>,
  filters: CourseFiltersState
): Course[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    if (!course.published) {
      return false;
    }
    if (filters.examType !== 'all') {
      if (filters.examType === 'academic' && course.examType === 'general') {
        return false;
      }
      if (filters.examType === 'general' && course.examType === 'academic') {
        return false;
      }
      if (filters.examType === 'both' && course.examType !== 'both') {
        return false;
      }
    }
    if (filters.skill !== 'all' && course.skill !== filters.skill) {
      return false;
    }
    if (filters.level !== 'all' && course.level !== filters.level) {
      return false;
    }
    if (filters.status !== 'all') {
      const status = getCourseStatus(progressByCourseId[course.id]);
      if (status !== filters.status) {
        return false;
      }
    }
    if (query.length > 0) {
      const searchable = [
        course.title,
        course.description,
        course.skill,
        course.examType,
        course.level,
        ...course.tags,
        ...course.learningObjectives,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sortBy) {
      case 'newest':
        return b.createdAt.localeCompare(a.createdAt);
      case 'duration':
        return a.durationMinutes - b.durationMinutes;
      case 'level':
        return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level];
      case 'recommended':
      default:
        return a.recommendedRank - b.recommendedRank;
    }
  });
}

export function resolveContinueLearningCourse(
  courses: readonly Course[],
  progressByCourseId: Record<string, LearnerCourseProgress | undefined>
): { course: Course; progress: LearnerCourseProgress; resumeLessonId: string } | null {
  const active = Object.values(progressByCourseId)
    .filter((entry): entry is LearnerCourseProgress => Boolean(entry))
    .filter((entry) => getCourseStatus(entry) === 'in_progress')
    .sort((a, b) => b.lastAccessedAt.localeCompare(a.lastAccessedAt));

  for (const progress of active) {
    const course = courses.find((c) => c.id === progress.courseId);
    if (!course) continue;
    const resumeLessonId = getResumeLessonId(course, progress);
    if (resumeLessonId) {
      return { course, progress, resumeLessonId };
    }
  }

  return null;
}

export function getRecentlyAccessedCourses(
  courses: readonly Course[],
  progressByCourseId: Record<string, LearnerCourseProgress | undefined>,
  maxCount = 3
): Array<{ course: Course; progress: LearnerCourseProgress }> {
  const entries = Object.values(progressByCourseId)
    .filter((entry): entry is LearnerCourseProgress => Boolean(entry))
    .sort((a, b) => b.lastAccessedAt.localeCompare(a.lastAccessedAt));

  const results: Array<{ course: Course; progress: LearnerCourseProgress }> = [];
  for (const progress of entries) {
    const course = courses.find((c) => c.id === progress.courseId);
    if (course) {
      results.push({ course, progress });
    }
    if (results.length >= maxCount) {
      break;
    }
  }
  return results;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs} hr${hrs > 1 ? 's' : ''}` : `${hrs}h ${mins}m`;
}

export function formatSkillLabel(skill: LmsSkill): string {
  return skill.charAt(0).toUpperCase() + skill.slice(1);
}

export function formatExamTypeLabel(examType: LmsExamType): string {
  if (examType === 'academic') return 'Academic';
  if (examType === 'general') return 'General Training';
  return 'Academic & General';
}

export function formatDifficultyLabel(level: LmsDifficulty): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}
