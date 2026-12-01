import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  type Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import { DEMO_COURSES, findDemoLessonContext, getDemoCourseById } from '@/data/static/courses';
import {
  getFirebaseFirestore,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '@/lib/firebase';
import { applyLessonCompletionTransition } from '../utils/lms-logic';
import type {
  Course,
  LearnerCourseProgress,
  Lesson,
  LessonProgress,
  LmsDataSource,
  Module,
} from '../types/lms.types';

const LOCAL_PREVIEW_STORAGE_KEY = 'ielts-path:lms-preview-progress:v1';

export interface LocalLmsProgressSnapshot {
  courseProgress: Record<string, LearnerCourseProgress>;
  lessonProgress: Record<string, LessonProgress>;
}

function emptyProgressSnapshot(): LocalLmsProgressSnapshot {
  return { courseProgress: {}, lessonProgress: {} };
}

function normalizeTimestampToIso(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && 'toDate' in value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString();
  }
  return null;
}

export function readLocalPreviewProgress(): LocalLmsProgressSnapshot {
  if (typeof window === 'undefined') {
    return emptyProgressSnapshot();
  }
  try {
    const raw = window.localStorage.getItem(LOCAL_PREVIEW_STORAGE_KEY);
    if (!raw) {
      return emptyProgressSnapshot();
    }
    const parsed = JSON.parse(raw) as Partial<LocalLmsProgressSnapshot>;
    return {
      courseProgress: parsed.courseProgress ?? {},
      lessonProgress: parsed.lessonProgress ?? {},
    };
  } catch {
    return emptyProgressSnapshot();
  }
}

export function writeLocalPreviewProgress(snapshot: LocalLmsProgressSnapshot): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LOCAL_PREVIEW_STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

export async function fetchCoursesCatalog(): Promise<{
  courses: readonly Course[];
  dataSource: LmsDataSource;
}> {
  if (typeof window === 'undefined' || !isFirebaseConfigured()) {
    return { courses: DEMO_COURSES, dataSource: 'demo' };
  }

  try {
    const db = getFirebaseFirestore();
    const q = query(collection(db, 'courses'), where('published', '==', true));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return { courses: DEMO_COURSES, dataSource: 'demo' };
    }

    const loadedCourses: Course[] = [];
    for (const courseDoc of snapshot.docs) {
      const raw = courseDoc.data();
      const modulesSnap = await getDocs(
        query(
          collection(db, 'courses', courseDoc.id, 'modules'),
          where('published', '==', true),
          where('courseId', '==', courseDoc.id)
        )
      );
      const lessonsSnap = await getDocs(
        query(
          collection(db, 'courses', courseDoc.id, 'lessons'),
          where('published', '==', true),
          where('courseId', '==', courseDoc.id)
        )
      );

      const lessonsByModule = new Map<string, Lesson[]>();
      for (const lDoc of lessonsSnap.docs) {
        const lRaw = lDoc.data();
        const lesson: Lesson = {
          id: lDoc.id,
          courseId: courseDoc.id,
          moduleId: String(lRaw.moduleId ?? ''),
          title: String(lRaw.title ?? 'Lesson'),
          description: String(lRaw.description ?? ''),
          order: Number(lRaw.order ?? 1),
          estimatedMinutes: Number(lRaw.estimatedMinutes ?? 15),
          contentBlocks: Array.isArray(lRaw.contentBlocks) ? lRaw.contentBlocks : [],
          lessonType: lRaw.lessonType ?? 'concept',
          prerequisiteLessonIds: Array.isArray(lRaw.prerequisiteLessonIds)
            ? lRaw.prerequisiteLessonIds
            : [],
          published: Boolean(lRaw.published),
        };
        const existingList = lessonsByModule.get(lesson.moduleId) ?? [];
        existingList.push(lesson);
        lessonsByModule.set(lesson.moduleId, existingList);
      }

      const modules: Module[] = modulesSnap.docs
        .map((mDoc) => {
          const mRaw = mDoc.data();
          const modLessons = (lessonsByModule.get(mDoc.id) ?? []).sort(
            (a, b) => a.order - b.order
          );
          return {
            id: mDoc.id,
            courseId: courseDoc.id,
            title: String(mRaw.title ?? 'Module'),
            description: String(mRaw.description ?? ''),
            order: Number(mRaw.order ?? 1),
            published: Boolean(mRaw.published),
            lessons: modLessons,
          };
        })
        .sort((a, b) => a.order - b.order);

      const fallbackMatch = getDemoCourseById(courseDoc.id);
      loadedCourses.push({
        id: courseDoc.id,
        slug: String(raw.slug ?? courseDoc.id),
        title: String(raw.title ?? fallbackMatch?.title ?? 'IELTS Course'),
        description: String(raw.description ?? ''),
        coverImage: String(raw.coverImage ?? fallbackMatch?.coverImage ?? 'reading'),
        skill: raw.skill ?? 'reading',
        examType: raw.examType ?? 'both',
        level: raw.level ?? 'beginner',
        durationMinutes: Number(raw.durationMinutes ?? 60),
        moduleCount: Number(raw.moduleCount ?? modules.length),
        lessonCount: Number(raw.lessonCount ?? lessonsSnap.size),
        learningObjectives: Array.isArray(raw.learningObjectives)
          ? raw.learningObjectives
          : [],
        whatStudentsWillLearn: Array.isArray(raw.whatStudentsWillLearn)
          ? raw.whatStudentsWillLearn
          : [],
        prerequisites: Array.isArray(raw.prerequisites) ? raw.prerequisites : [],
        tags: Array.isArray(raw.tags) ? raw.tags : [],
        published: Boolean(raw.published),
        contentType: raw.contentType === 'published' ? 'published' : 'demo',
        recommendedRank: Number(raw.recommendedRank ?? 99),
        createdAt: normalizeTimestampToIso(raw.createdAt) ?? new Date().toISOString(),
        updatedAt: normalizeTimestampToIso(raw.updatedAt) ?? new Date().toISOString(),
        modules: modules.length > 0 ? modules : (fallbackMatch?.modules ?? []),
      });
    }

    return { courses: loadedCourses, dataSource: 'firestore' };
  } catch {
    return { courses: DEMO_COURSES, dataSource: 'demo' };
  }
}

export async function fetchUserLmsProgress(
  uid: string
): Promise<LocalLmsProgressSnapshot> {
  if (!isFirebaseConfigured()) {
    return readLocalPreviewProgress();
  }

  const db = getFirebaseFirestore();
  const courseProgressPath = `users/${uid}/courseProgress`;
  const lessonProgressPath = `users/${uid}/lessonProgress`;

  let courseDocs;
  try {
    courseDocs = await getDocs(
      query(collection(db, courseProgressPath), where('userId', '==', uid))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, courseProgressPath);
  }

  let lessonDocs;
  try {
    lessonDocs = await getDocs(
      query(collection(db, lessonProgressPath), where('userId', '==', uid))
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, lessonProgressPath);
  }

  const courseProgress: Record<string, LearnerCourseProgress> = {};
  for (const docSnap of courseDocs.docs) {
    const raw = docSnap.data();
    courseProgress[docSnap.id] = {
      userId: uid,
      courseId: String(raw.courseId ?? docSnap.id),
      completedLessonIds: Array.isArray(raw.completedLessonIds)
        ? raw.completedLessonIds
        : [],
      lastLessonId: typeof raw.lastLessonId === 'string' ? raw.lastLessonId : null,
      progressPercentage: Number(raw.progressPercentage ?? 0),
      startedAt: normalizeTimestampToIso(raw.startedAt) ?? new Date().toISOString(),
      lastAccessedAt:
        normalizeTimestampToIso(raw.lastAccessedAt) ?? new Date().toISOString(),
      completedAt: normalizeTimestampToIso(raw.completedAt),
    };
  }

  const lessonProgress: Record<string, LessonProgress> = {};
  for (const docSnap of lessonDocs.docs) {
    const raw = docSnap.data();
    lessonProgress[docSnap.id] = {
      userId: uid,
      lessonId: String(raw.lessonId ?? docSnap.id),
      courseId: String(raw.courseId ?? ''),
      completed: Boolean(raw.completed),
      completedAt: normalizeTimestampToIso(raw.completedAt),
      bookmarked: Boolean(raw.bookmarked),
      lastViewedAt: normalizeTimestampToIso(raw.lastViewedAt) ?? new Date().toISOString(),
    };
  }

  return { courseProgress, lessonProgress };
}

export async function persistLessonProgressToFirestore(params: {
  uid: string;
  course: Course;
  lessonId: string;
  existingCourseProgress: LearnerCourseProgress | undefined;
  existingLessonProgress: LessonProgress | undefined;
  completed: boolean;
  bookmarked: boolean;
}): Promise<{
  courseProgress: LearnerCourseProgress;
  lessonProgress: LessonProgress;
}> {
  const {
    uid,
    course,
    lessonId,
    existingCourseProgress,
    existingLessonProgress,
    completed,
    bookmarked,
  } = params;
  const nowIso = new Date().toISOString();

  const nextCourseProgress = applyLessonCompletionTransition({
    userId: uid,
    course,
    lessonId,
    existingProgress: existingCourseProgress,
    completed,
    timestampIso: nowIso,
  });

  const nextLessonProgress: LessonProgress = {
    userId: uid,
    lessonId,
    courseId: course.id,
    completed,
    completedAt: completed ? (existingLessonProgress?.completedAt ?? nowIso) : null,
    bookmarked,
    lastViewedAt: nowIso,
  };

  const db = getFirebaseFirestore();
  const batch = writeBatch(db);
  const courseRef = doc(db, 'users', uid, 'courseProgress', course.id);
  const lessonRef = doc(db, 'users', uid, 'lessonProgress', lessonId);

  const courseWritePayload = {
    userId: uid,
    courseId: course.id,
    completedLessonIds: [...nextCourseProgress.completedLessonIds].slice(0, 500),
    lastLessonId: nextCourseProgress.lastLessonId,
    progressPercentage: nextCourseProgress.progressPercentage,
    startedAt: existingCourseProgress ? undefined : serverTimestamp(),
    lastAccessedAt: serverTimestamp(),
    completedAt:
      nextCourseProgress.completedAt === null
        ? null
        : existingCourseProgress?.completedAt
          ? undefined
          : serverTimestamp(),
  };

  if (!existingCourseProgress) {
    batch.set(courseRef, {
      userId: courseWritePayload.userId,
      courseId: courseWritePayload.courseId,
      completedLessonIds: courseWritePayload.completedLessonIds,
      lastLessonId: courseWritePayload.lastLessonId,
      progressPercentage: courseWritePayload.progressPercentage,
      startedAt: serverTimestamp(),
      lastAccessedAt: serverTimestamp(),
      completedAt: nextCourseProgress.completedAt ? serverTimestamp() : null,
    });
  } else {
    const updateCourseFields: Record<string, unknown> = {
      completedLessonIds: courseWritePayload.completedLessonIds,
      lastLessonId: courseWritePayload.lastLessonId,
      progressPercentage: courseWritePayload.progressPercentage,
      lastAccessedAt: serverTimestamp(),
    };
    if (nextCourseProgress.completedAt === null) {
      updateCourseFields.completedAt = null;
    } else if (!existingCourseProgress.completedAt) {
      updateCourseFields.completedAt = serverTimestamp();
    }
    batch.update(courseRef, updateCourseFields);
  }

  if (!existingLessonProgress) {
    batch.set(lessonRef, {
      userId: uid,
      lessonId,
      courseId: course.id,
      completed,
      completedAt: completed ? serverTimestamp() : null,
      bookmarked,
      lastViewedAt: serverTimestamp(),
    });
  } else {
    const updateLessonFields: Record<string, unknown> = {
      completed,
      bookmarked,
      lastViewedAt: serverTimestamp(),
    };
    if (!completed) {
      updateLessonFields.completedAt = null;
    } else if (!existingLessonProgress.completedAt) {
      updateLessonFields.completedAt = serverTimestamp();
    }
    batch.update(lessonRef, updateLessonFields);
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}/courseProgress/${course.id}`);
  }

  return {
    courseProgress: nextCourseProgress,
    lessonProgress: nextLessonProgress,
  };
}

export { findDemoLessonContext, getDemoCourseById };
