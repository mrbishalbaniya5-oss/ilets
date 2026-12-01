import type { Metadata } from 'next';
import { DEMO_COURSES } from '@/data/static/courses';
import { LessonReaderView } from '@/features/lms/components';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}): Promise<Metadata> {
  const { lessonId } = await params;
  for (const course of DEMO_COURSES) {
    for (const mod of course.modules) {
      const lesson = mod.lessons.find((item) => item.id === lessonId);
      if (lesson) {
        return {
          title: `${lesson.title} · ${course.title}`,
          description: lesson.description,
        };
      }
    }
  }
  return {
    title: 'Lesson Reader',
    description: 'Distraction-free structured IELTS lesson reader.',
  };
}

export default async function LessonReaderPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  return <LessonReaderView lessonId={lessonId} />;
}
