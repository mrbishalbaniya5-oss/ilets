'use client';

import { Search, X } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { cn } from '@/lib/utils/cn';

export interface CourseSearchProps {
  value: string;
  onChange: (nextValue: string) => void;
  placeholder?: string;
  className?: string;
}

export function CourseSearch({
  value,
  onChange,
  placeholder = 'Search courses, skills, or IELTS task types...',
  className,
}: CourseSearchProps) {
  return (
    <div className={cn('relative flex-1', className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search courses"
        className="pl-9 pr-9"
      />
      {value.trim().length > 0 ? (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Clear search query"
          onClick={() => onChange('')}
          className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
