'use client';

import * as React from 'react';
import { DEMO_COURSES } from '@/data/static/courses';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { isFirebaseConfigured } from '@/lib/firebase';
import {
  fetchCoursesCatalog,
  fetchUserLmsProgress,
  persistLessonProgressToFirestore,
  readLocalPreviewProgress,
  writeLocalPreviewProgress,
  type LocalLmsProgressSnapshot,
} from '../services/lms-repository';
import { applyLessonCompletionTransition } from '../utils/lms-logic';
import type {
  Course,
  LearnerCourseProgress,
  LessonProgress,
  LmsDataSource,
  ProgressPersistenceMode,
} from '../types/lms.types';

const PROGRESS_SYNC_EVENT = 'ielts-path:lms-progress-updated';

export function useLmsProgress() {
  const { currentUser, isAuthenticated, isEmailVerified, loading: authLoading } = useAuth();
  const [courses, setCourses] = React.useState<readonly Course[]>(DEMO_COURSES);
  const [dataSource, setDataSource] = React.useState<LmsDataSource>('demo');
  const [snapshot, setSnapshot] = React.useState<LocalLmsProgressSnapshot>({
    courseProgress: {},
    lessonProgress: {},
  });
  const [loading, setLoading] = React.useState(true);
  const [savingLessonId, setSavingLessonId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const canWriteFirestore =
    Boolean(currentUser?.uid) && isAuthenticated && isEmailVerified && isFirebaseConfigured();

  const persistenceMode: ProgressPersistenceMode = canWriteFirestore
    ? 'firestore'
    : 'local-preview';

  const loadState = React.useCallback(async () => {
    setError(null);

    try {
      const catalog = await fetchCoursesCatalog();
      setCourses(catalog.courses);
      setDataSource(catalog.dataSource);

      if (canWriteFirestore && currentUser) {
        try {
          const firestoreProgress = await fetchUserLmsProgress(currentUser.uid);
          setSnapshot(firestoreProgress);
        } catch {
          setSnapshot(readLocalPreviewProgress());
          setError(
            'Unable to reach your saved cloud progress right now. Showing local session progress.'
          );
        }
      } else {
        setSnapshot(readLocalPreviewProgress());
      }
    } finally {
      setLoading(false);
    }
  }, [canWriteFirestore, currentUser]);

  React.useEffect(() => {
    if (authLoading) return;
    let cancelled = false;

    const run = async () => {
      try {
        const catalog = await fetchCoursesCatalog();
        if (cancelled) return;
        setCourses(catalog.courses);
        setDataSource(catalog.dataSource);

        if (canWriteFirestore && currentUser) {
          try {
            const firestoreProgress = await fetchUserLmsProgress(currentUser.uid);
            if (!cancelled) {
              setSnapshot(firestoreProgress);
              setError(null);
            }
          } catch {
            if (!cancelled) {
              setSnapshot(readLocalPreviewProgress());
              setError(
                'Unable to reach your saved cloud progress right now. Showing local session progress.'
              );
            }
          }
        } else {
          setSnapshot(readLocalPreviewProgress());
          setError(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [authLoading, canWriteFirestore, currentUser]);

  React.useEffect(() => {
    const handleSync = () => {
      if (!canWriteFirestore) {
        setSnapshot(readLocalPreviewProgress());
      } else {
        void loadState();
      }
    };
    window.addEventListener(PROGRESS_SYNC_EVENT, handleSync);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, handleSync);
  }, [canWriteFirestore, loadState]);

  const applyMutation = React.useCallback(
    async (params: {
      course: Course;
      lessonId: string;
      completed: boolean;
      bookmarked: boolean;
    }) => {
      const { course, lessonId, completed, bookmarked } = params;
      const userId = currentUser?.uid ?? 'local-preview';
      const existingCourse = snapshot.courseProgress[course.id];
      const existingLesson = snapshot.lessonProgress[lessonId];
      const nowIso = new Date().toISOString();

      setSavingLessonId(lessonId);
      setError(null);

      try {
        if (canWriteFirestore && currentUser) {
          const saved = await persistLessonProgressToFirestore({
            uid: currentUser.uid,
            course,
            lessonId,
            existingCourseProgress: existingCourse,
            existingLessonProgress: existingLesson,
            completed,
            bookmarked,
          });
          setSnapshot((prev) => ({
            courseProgress: {
              ...prev.courseProgress,
              [course.id]: saved.courseProgress,
            },
            lessonProgress: {
              ...prev.lessonProgress,
              [lessonId]: saved.lessonProgress,
            },
          }));
        } else {
          const nextCourseProgress = applyLessonCompletionTransition({
            userId,
            course,
            lessonId,
            existingProgress: existingCourse,
            completed,
            timestampIso: nowIso,
          });
          const nextLessonProgress: LessonProgress = {
            userId,
            lessonId,
            courseId: course.id,
            completed,
            completedAt: completed ? (existingLesson?.completedAt ?? nowIso) : null,
            bookmarked,
            lastViewedAt: nowIso,
          };
          const nextSnapshot: LocalLmsProgressSnapshot = {
            courseProgress: {
              ...snapshot.courseProgress,
              [course.id]: nextCourseProgress,
            },
            lessonProgress: {
              ...snapshot.lessonProgress,
              [lessonId]: nextLessonProgress,
            },
          };
          writeLocalPreviewProgress(nextSnapshot);
          setSnapshot(nextSnapshot);
        }

        window.dispatchEvent(new CustomEvent(PROGRESS_SYNC_EVENT));
      } catch {
        setError('Could not save your lesson update right now. Please try again.');
      } finally {
        setSavingLessonId(null);
      }
    },
    [canWriteFirestore, currentUser, snapshot]
  );

  const setLessonCompleted = React.useCallback(
    async (course: Course, lessonId: string, completed: boolean) => {
      const existingLesson = snapshot.lessonProgress[lessonId];
      await applyMutation({
        course,
        lessonId,
        completed,
        bookmarked: existingLesson?.bookmarked ?? false,
      });
    },
    [applyMutation, snapshot.lessonProgress]
  );

  const setLessonBookmarked = React.useCallback(
    async (course: Course, lessonId: string, bookmarked: boolean) => {
      const existingLesson = snapshot.lessonProgress[lessonId];
      await applyMutation({
        course,
        lessonId,
        completed: existingLesson?.completed ?? false,
        bookmarked,
      });
    },
    [applyMutation, snapshot.lessonProgress]
  );

  const recordLessonView = React.useCallback(
    async (course: Course, lessonId: string) => {
      const existingLesson = snapshot.lessonProgress[lessonId];
      await applyMutation({
        course,
        lessonId,
        completed: existingLesson?.completed ?? false,
        bookmarked: existingLesson?.bookmarked ?? false,
      });
    },
    [applyMutation, snapshot.lessonProgress]
  );

  return {
    courses,
    courseProgressById: snapshot.courseProgress as Record<
      string,
      LearnerCourseProgress | undefined
    >,
    lessonProgressById: snapshot.lessonProgress as Record<
      string,
      LessonProgress | undefined
    >,
    dataSource,
    persistenceMode,
    loading: loading || authLoading,
    savingLessonId,
    error,
    setLessonCompleted,
    setLessonBookmarked,
    recordLessonView,
    refresh: loadState,
  };
}
