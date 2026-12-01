import type { Metadata } from 'next';
import { DEMO_COURSES } from '@/data/static/courses';
import { CourseDetailView } from '@/features/lms/components';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string }>;
}): Promise<Metadata> {
  const { courseId } = await params;
  const course = DEMO_COURSES.find((item) => item.id === courseId || item.slug === courseId);
  if (!course) {
    return {
      title: 'Course Details',
      description: 'Inspect structured IELTS modules, objectives, and lessons.',
    };
  }
  return {
    title: course.title,
    description: course.description,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return <CourseDetailView courseId={courseId} />;
}
