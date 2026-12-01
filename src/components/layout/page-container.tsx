import * as React from 'react';
import { cn } from '@/lib/utils/cn';

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'standard' | 'reading';
}

export function PageContainer({
  className,
  size = 'standard',
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        size === 'reading' ? 'max-w-3xl' : 'max-w-6xl',
        className
      )}
      {...props}
    />
  );
}

interface SectionBlockProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function SectionBlock({
  title,
  description,
  action,
  className,
  children,
  ...props
}: SectionBlockProps) {
  const headingId = React.useId();
  return (
    <section
      aria-labelledby={headingId}
      className={cn('space-y-5', className)}
      {...props}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 id={headingId} className="type-section-title text-foreground">
            {title}
          </h2>
          {description ? (
            <p className="type-small text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}
