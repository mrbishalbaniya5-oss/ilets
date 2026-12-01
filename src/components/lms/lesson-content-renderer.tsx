import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lightbulb,
  Quote,
} from 'lucide-react';
import type { LessonContentBlock } from '@/features/lms/types/lms.types';
import { cn } from '@/lib/utils/cn';

export interface LessonContentRendererProps {
  blocks: readonly LessonContentBlock[];
}

function DiagramGraphic({
  variant,
  title,
  caption,
}: {
  variant: 'skimming_flow' | 'essay_structure' | 'speaking_part2' | 'listening_signposts';
  title: string;
  caption: string;
}) {
  return (
    <figure className="rounded-xl border border-border bg-card p-5 space-y-3">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
          Visual Framework
        </p>
        <figcaption className="text-sm font-semibold text-foreground">{title}</figcaption>
      </div>

      {variant === 'skimming_flow' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            {
              step: '01 · 90s',
              label: 'Skim Structure',
              detail: 'Read title, opening & topic sentences to build a mental map.',
            },
            {
              step: '02 · Anchor',
              label: 'Scan Names & Numbers',
              detail: 'Jump directly to dates, proper nouns, or technical terms in the prompt.',
            },
            {
              step: '03 · Verify',
              label: 'Paraphrase Check',
              detail: 'Confirm exact logical match before selecting True, False, or Not Given.',
            },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-border bg-secondary/40 p-3.5 space-y-1"
            >
              <span className="text-xs font-semibold text-accent-muted-foreground type-metric">
                {node.step}
              </span>
              <p className="text-sm font-semibold text-foreground">{node.label}</p>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      ) : variant === 'essay_structure' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
          {[
            {
              step: 'Para 1 · ~45w',
              label: 'Introduction',
              detail: 'Paraphrase the prompt and state a clear, unambiguous thesis.',
            },
            {
              step: 'Para 2 · ~95w',
              label: 'Body Paragraph 1',
              detail: 'One central claim + logical cause/effect + specific example.',
            },
            {
              step: 'Para 3 · ~95w',
              label: 'Body Paragraph 2',
              detail: 'Second claim or qualified counter-perspective + development.',
            },
            {
              step: 'Para 4 · ~40w',
              label: 'Conclusion',
              detail: 'Synthesize both arguments without introducing new claims.',
            },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-border bg-secondary/40 p-3.5 space-y-1"
            >
              <span className="text-xs font-semibold text-accent-muted-foreground type-metric">
                {node.step}
              </span>
              <p className="text-sm font-semibold text-foreground">{node.label}</p>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      ) : variant === 'speaking_part2' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
          {[
            { step: '0–15s', label: 'Frame Context', detail: 'Who / what / when in crisp natural sentences.' },
            { step: '15–45s', label: 'Core Story', detail: 'Sensory detail & specific event sequence.' },
            { step: '45–85s', label: 'Why It Mattered', detail: 'Personal reflection & comparative language.' },
            { step: '85–120s', label: 'Future Impact', detail: 'Wrap up smoothly if examiner lets you finish.' },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-border bg-secondary/40 p-3.5 space-y-1"
            >
              <span className="text-xs font-semibold text-accent-muted-foreground type-metric">
                {node.step}
              </span>
              <p className="text-sm font-semibold text-foreground">{node.label}</p>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {[
            {
              step: 'Signal 1',
              label: 'Topic Shift',
              detail: '"Now let us turn to...", "Turning next to the funding model..."',
            },
            {
              step: 'Signal 2',
              label: 'Self-Correction',
              detail: '"Actually, wait...", "On second thoughts, make that..."',
            },
            {
              step: 'Signal 3',
              label: 'Contrast Pivot',
              detail: '"Although early trials failed, subsequent data showed..."',
            },
          ].map((node) => (
            <div
              key={node.step}
              className="rounded-lg border border-border bg-secondary/40 p-3.5 space-y-1"
            >
              <span className="text-xs font-semibold text-accent-muted-foreground type-metric">
                {node.step}
              </span>
              <p className="text-sm font-semibold text-foreground">{node.label}</p>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-muted-foreground">{caption}</p>
    </figure>
  );
}

export function LessonContentRenderer({ blocks }: LessonContentRendererProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block) => {
        switch (block.type) {
          case 'heading':
            return block.level === 2 ? (
              <h2
                key={block.id}
                className="type-section-title pt-2 text-foreground scroll-mt-24"
              >
                {block.text}
              </h2>
            ) : (
              <h3 key={block.id} className="type-card-title pt-1 text-foreground">
                {block.text}
              </h3>
            );

          case 'paragraph':
            return (
              <p
                key={block.id}
                className="text-base leading-[1.7] text-foreground-secondary"
              >
                {block.text}
              </p>
            );

          case 'rich_text':
            return (
              <p
                key={block.id}
                className="text-base leading-[1.7] text-foreground-secondary"
              >
                {block.segments.map((segment, idx) => (
                  <span
                    key={`${block.id}-${idx}`}
                    className={cn(
                      segment.bold && 'font-semibold text-foreground',
                      segment.italic && 'italic',
                      segment.code &&
                        'rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.9em] text-foreground',
                      segment.accent && 'font-semibold text-accent-muted-foreground'
                    )}
                  >
                    {segment.text}
                  </span>
                ))}
              </p>
            );

          case 'bullet_list':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                {block.title ? (
                  <h3 className="text-sm font-semibold text-foreground">{block.title}</h3>
                ) : null}
                <ul className="space-y-2.5 text-sm leading-relaxed text-foreground-secondary">
                  {block.items.map((item, idx) => (
                    <li key={`${block.id}-item-${idx}`} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'numbered_list':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                {block.title ? (
                  <h3 className="text-sm font-semibold text-foreground">{block.title}</h3>
                ) : null}
                <ol className="space-y-3 text-sm leading-relaxed text-foreground-secondary">
                  {block.items.map((item, idx) => (
                    <li key={`${block.id}-num-${idx}`} className="flex items-start gap-3">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border bg-secondary text-xs font-semibold text-foreground type-metric">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );

          case 'callout': {
            const isWarning = block.variant === 'warning';
            const isAdvice = block.variant === 'advice';
            const Icon = isWarning
              ? AlertTriangle
              : isAdvice
                ? Compass
                : Lightbulb;

            return (
              <div
                key={block.id}
                className={cn(
                  'rounded-xl border p-4 sm:p-5 flex items-start gap-3.5',
                  isWarning
                    ? 'border-warning/35 bg-warning-subtle'
                    : isAdvice
                      ? 'border-primary/25 bg-secondary/45'
                      : 'border-accent/25 bg-accent-subtle'
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border',
                    isWarning
                      ? 'border-warning/30 bg-background text-warning'
                      : isAdvice
                        ? 'border-border bg-background text-primary'
                        : 'border-accent/25 bg-background text-accent-muted-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">{block.title}</p>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {block.text}
                  </p>
                </div>
              </div>
            );
          }

          case 'example':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
                  <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{block.label}</span>
                </div>
                <blockquote className="rounded-lg border border-border bg-secondary/35 px-4 py-3 font-serif text-base leading-relaxed text-foreground">
                  {block.prompt}
                </blockquote>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  <span className="font-semibold text-foreground">Analysis: </span>
                  {block.analysis}
                </p>
              </div>
            );

          case 'vocabulary_card':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-lg font-semibold text-foreground">
                      <BookMarked className="h-4 w-4 text-primary" aria-hidden="true" />
                      {block.term}
                    </span>
                    <span className="text-xs italic text-muted-foreground">
                      {block.partOfSpeech}
                    </span>
                  </div>
                  <span className="rounded-md border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-accent-muted-foreground type-metric">
                    {block.bandLevel}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {block.definition}
                </p>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-foreground">Collocations:</span>
                  {block.collocations.map((collocation) => (
                    <span
                      key={collocation}
                      className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-foreground-secondary"
                    >
                      {collocation}
                    </span>
                  ))}
                </div>

                <p className="rounded-lg border border-border bg-secondary/30 px-3.5 py-2.5 font-serif text-sm leading-relaxed text-foreground">
                  {block.exampleSentence}
                </p>
              </div>
            );

          case 'diagram':
            return (
              <DiagramGraphic
                key={block.id}
                variant={block.variant}
                title={block.title}
                caption={block.caption}
              />
            );

          case 'table':
            return (
              <div
                key={block.id}
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                {block.caption ? (
                  <div className="border-b border-border bg-secondary/35 px-4 py-2.5 text-xs font-semibold text-foreground">
                    {block.caption}
                  </div>
                ) : null}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-border bg-secondary/20">
                        {block.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {block.rows.map((row, rowIdx) => (
                        <tr key={`${block.id}-row-${rowIdx}`} className="hover:bg-secondary/20">
                          {row.map((cell, cellIdx) => (
                            <td
                              key={`${block.id}-cell-${rowIdx}-${cellIdx}`}
                              className={cn(
                                'px-4 py-3 align-top text-sm leading-relaxed text-foreground-secondary',
                                cellIdx === 0 && 'font-medium text-foreground type-metric'
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'key_takeaway':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-success/30 bg-success-subtle p-5 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  <span>{block.title}</span>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground-secondary">
                  {block.points.map((point, idx) => (
                    <li key={`${block.id}-pt-${idx}`} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

          case 'reflection_question':
            return (
              <div
                key={block.id}
                className="rounded-xl border border-border bg-secondary/35 p-5 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-muted-foreground">
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Self-Check Prompt</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{block.question}</p>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {block.guidance}
                </p>
              </div>
            );
        }
      })}
    </div>
  );
}
