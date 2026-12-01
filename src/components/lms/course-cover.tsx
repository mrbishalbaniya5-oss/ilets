'use client';

import * as React from 'react';
import Image, { type StaticImageData } from 'next/image';
import { BookOpen, Headphones, Layers, Mic, PenTool } from 'lucide-react';
import listeningCover from '@/assets/images/course_listening_cover_1796120170408.jpg';
import readingCover from '@/assets/images/course_reading_cover_1796120170250.jpg';
import speakingCover from '@/assets/images/course_speaking_cover_1796120172119.jpg';
import vocabCover from '@/assets/images/course_vocab_grammar_cover_1796120173436.jpg';
import writingTask1Cover from '@/assets/images/course_writing_task1_cover_1796120172665.jpg';
import writingTask2Cover from '@/assets/images/course_writing_task2_cover_1796120172032.jpg';
import type { LmsSkill } from '@/features/lms/types/lms.types';
import { cn } from '@/lib/utils/cn';

const COVER_MAP: Record<string, StaticImageData> = {
  reading: readingCover,
  listening: listeningCover,
  writing1: writingTask1Cover,
  writing2: writingTask2Cover,
  speaking: speakingCover,
  vocab: vocabCover,
};

const FALLBACK_ICON: Record<LmsSkill, React.ComponentType<{ className?: string }>> = {
  reading: BookOpen,
  listening: Headphones,
  writing: PenTool,
  speaking: Mic,
  grammar: Layers,
  vocabulary: Layers,
};

export interface CourseCoverProps {
  coverKey: string;
  skill: LmsSkill;
  title: string;
  className?: string;
  priority?: boolean;
}

export function CourseCover({
  coverKey,
  skill,
  title,
  className,
  priority = false,
}: CourseCoverProps) {
  const [failed, setFailed] = React.useState(false);
  const src = COVER_MAP[coverKey] ?? COVER_MAP[skill] ?? readingCover;
  const Icon = FALLBACK_ICON[skill];

  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-border bg-secondary',
        className
      )}
    >
      {!failed ? (
        <Image
          src={src}
          alt={`${title} course illustration`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
          referrerPolicy="no-referrer"
          priority={priority}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-secondary via-background to-accent-subtle p-4 text-center">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-primary">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xs font-medium text-foreground-secondary">{title}</span>
        </div>
      )}
    </div>
  );
}
