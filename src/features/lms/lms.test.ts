import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyLessonCompletionTransition,
  calculateCourseProgressPercentage,
  DEFAULT_COURSE_FILTERS,
  filterAndSortCourses,
  getAdjacentLessons,
  getModuleCompletionSummary,
  getResumeLessonId,
  isLessonUnlocked,
  resolveContinueLearningCourse,
} from './utils/lms-logic';
import type { Course, LearnerCourseProgress } from './types/lms.types';

function makeCourse(overrides: Partial<Course> = {}): Course {
  return {
    id: 'course-1',
    slug: 'course-1',
    title: 'IELTS Reading Foundations',
    description: 'Core reading skills.',
    coverImage: 'reading',
    skill: 'reading',
    examType: 'both',
    level: 'beginner',
    durationMinutes: 90,
    moduleCount: 1,
    lessonCount: 3,
    learningObjectives: ['Skim passages'],
    whatStudentsWillLearn: ['True/False/Not Given'],
    prerequisites: [],
    tags: ['reading', 'scanning'],
    published: true,
    contentType: 'demo',
    recommendedRank: 1,
    createdAt: '2026-01-10T00:00:00.000Z',
    updatedAt: '2026-01-10T00:00:00.000Z',
    modules: [
      {
        id: 'mod-1',
        courseId: 'course-1',
        title: 'Module 1',
        description: 'Basics',
        order: 1,
        published: true,
        lessons: [
          {
            id: 'l-1',
            courseId: 'course-1',
            moduleId: 'mod-1',
            title: 'Lesson 1',
            description: 'Intro',
            order: 1,
            estimatedMinutes: 15,
            contentBlocks: [],
            lessonType: 'concept',
            prerequisiteLessonIds: [],
            published: true,
          },
          {
            id: 'l-2',
            courseId: 'course-1',
            moduleId: 'mod-1',
            title: 'Lesson 2',
            description: 'Practice',
            order: 2,
            estimatedMinutes: 20,
            contentBlocks: [],
            lessonType: 'strategy',
            prerequisiteLessonIds: ['l-1'],
            published: true,
          },
          {
            id: 'l-3',
            courseId: 'course-1',
            moduleId: 'mod-1',
            title: 'Lesson 3',
            description: 'Wrap-up',
            order: 3,
            estimatedMinutes: 25,
            contentBlocks: [],
            lessonType: 'walkthrough',
            prerequisiteLessonIds: ['l-2'],
            published: true,
          },
        ],
      },
    ],
    ...overrides,
  };
}

describe('LMS progress calculation & deduplication', () => {
  it('calculates progress accurately without counting duplicate lesson completions', () => {
    const pct = calculateCourseProgressPercentage(['l-1', 'l-1', 'l-2'], ['l-1', 'l-2', 'l-3', 'l-4']);
    assert.equal(pct, 50);

    const course = makeCourse();
    const firstPass = applyLessonCompletionTransition({
      userId: 'u1',
      course,
      lessonId: 'l-1',
      existingProgress: undefined,
      completed: true,
      timestampIso: '2026-02-01T10:00:00.000Z',
    });
    assert.deepEqual(firstPass.completedLessonIds, ['l-1']);
    assert.equal(firstPass.progressPercentage, 33);
    assert.equal(firstPass.completedAt, null);

    const duplicatePass = applyLessonCompletionTransition({
      userId: 'u1',
      course,
      lessonId: 'l-1',
      existingProgress: firstPass,
      completed: true,
      timestampIso: '2026-02-01T10:05:00.000Z',
    });
    assert.deepEqual(duplicatePass.completedLessonIds, ['l-1']);
    assert.equal(duplicatePass.progressPercentage, 33);

    const secondLesson = applyLessonCompletionTransition({
      userId: 'u1',
      course,
      lessonId: 'l-2',
      existingProgress: duplicatePass,
      completed: true,
      timestampIso: '2026-02-01T10:10:00.000Z',
    });
    const thirdLesson = applyLessonCompletionTransition({
      userId: 'u1',
      course,
      lessonId: 'l-3',
      existingProgress: secondLesson,
      completed: true,
      timestampIso: '2026-02-01T10:15:00.000Z',
    });
    assert.equal(thirdLesson.progressPercentage, 100);
    assert.equal(thirdLesson.completedAt, '2026-02-01T10:15:00.000Z');
  });

  it('tracks module summaries, prerequisite locking, and adjacent lesson navigation', () => {
    const course = makeCourse();
    const lesson1 = course.modules[0]!.lessons[0]!;
    const lesson2 = course.modules[0]!.lessons[1]!;

    assert.equal(isLessonUnlocked(lesson1, []), true);
    assert.equal(isLessonUnlocked(lesson2, []), false);
    assert.equal(isLessonUnlocked(lesson2, ['l-1']), true);

    const modSummary = getModuleCompletionSummary(course.modules[0]!, ['l-1', 'l-2']);
    assert.deepEqual(modSummary, { completed: 2, total: 3, isCompleted: false });

    const nav = getAdjacentLessons(course, 'l-2');
    assert.equal(nav.previous?.id, 'l-1');
    assert.equal(nav.current?.id, 'l-2');
    assert.equal(nav.next?.id, 'l-3');
  });
});

describe('LMS course catalogue filters, sorting, and continue-learning', () => {
  it('filters by exam type, skill, level, status, and search query cleanly', () => {
    const c1 = makeCourse({
      id: 'c1',
      title: 'IELTS Reading Foundations',
      skill: 'reading',
      examType: 'both',
      level: 'beginner',
      durationMinutes: 120,
      recommendedRank: 1,
    });
    const c2 = makeCourse({
      id: 'c2',
      title: 'IELTS Academic Writing Task 1',
      skill: 'writing',
      examType: 'academic',
      level: 'intermediate',
      durationMinutes: 80,
      recommendedRank: 2,
      tags: ['charts', 'academic'],
    });
    const c3 = makeCourse({
      id: 'c3',
      title: 'IELTS Speaking Fluency',
      skill: 'speaking',
      examType: 'general',
      level: 'advanced',
      durationMinutes: 60,
      recommendedRank: 3,
    });

    const progressMap: Record<string, LearnerCourseProgress> = {
      c2: {
        userId: 'u1',
        courseId: 'c2',
        completedLessonIds: ['l-1'],
        lastLessonId: 'l-2',
        progressPercentage: 33,
        startedAt: '2026-02-01T09:00:00.000Z',
        lastAccessedAt: '2026-02-02T09:00:00.000Z',
        completedAt: null,
      },
    };

    const bySkill = filterAndSortCourses([c1, c2, c3], progressMap, {
      ...DEFAULT_COURSE_FILTERS,
      skill: 'writing',
    });
    assert.deepEqual(bySkill.map((c) => c.id), ['c2']);

    const byExam = filterAndSortCourses([c1, c2, c3], progressMap, {
      ...DEFAULT_COURSE_FILTERS,
      examType: 'academic',
    });
    assert.deepEqual(byExam.map((c) => c.id), ['c1', 'c2']);

    const byStatus = filterAndSortCourses([c1, c2, c3], progressMap, {
      ...DEFAULT_COURSE_FILTERS,
      status: 'in_progress',
    });
    assert.deepEqual(byStatus.map((c) => c.id), ['c2']);

    const byDuration = filterAndSortCourses([c1, c2, c3], progressMap, {
      ...DEFAULT_COURSE_FILTERS,
      sortBy: 'duration',
    });
    assert.deepEqual(byDuration.map((c) => c.id), ['c3', 'c2', 'c1']);

    const resumed = resolveContinueLearningCourse([c1, c2, c3], progressMap);
    assert.equal(resumed?.course.id, 'c2');
    assert.equal(resumed?.resumeLessonId, 'l-2');
    assert.equal(getResumeLessonId(c1, undefined), 'l-1');
  });
});
