'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { HeaderAuthAction } from '@/components/auth/header-auth-action';
import { BrandLogo } from '@/components/shared/brand-logo';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Button } from '@/components/ui';
import { useLmsProgress } from '@/features/lms/hooks/use-lms-progress';
import { resolveContinueLearningCourse } from '@/features/lms/utils/lms-logic';
import { cn } from '@/lib/utils/cn';

const NAV_LINKS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Learn', href: '/learn' },
  { label: 'Courses', href: '/courses' },
  { label: 'Profile', href: '/profile' },
] as const;

export function StudentHeader() {
  const pathname = usePathname() ?? '/';
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { courses, courseProgressById } = useLmsProgress();

  const resumeItem = React.useMemo(
    () => resolveContinueLearningCourse(courses, courseProgressById),
    [courses, courseProgressById]
  );

  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <BrandLogo />
        </Link>

        <nav
          aria-label="Learning navigation"
          className="hidden lg:flex items-center gap-6 type-nav text-muted-foreground"
        >
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap shrink-0 rounded-sm px-1 py-0.5 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  active && 'font-semibold text-foreground'
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {resumeItem ? (
            <Link
              href={`/lessons/${resumeItem.resumeLessonId}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-accent-muted-foreground font-medium hover:underline underline-offset-4"
            >
              <span>Continue Learning</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <HeaderAuthAction />
        </div>

        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <ThemeToggle />
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-expanded={mobileOpen}
            aria-controls="student-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="student-mobile-menu" className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
            <nav aria-label="Mobile learning navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'rounded-lg px-3 py-2.5 text-sm font-medium text-foreground-secondary transition-colors hover:bg-secondary hover:text-foreground',
                      active && 'bg-secondary font-semibold text-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              {resumeItem ? (
                <Link
                  href={`/lessons/${resumeItem.resumeLessonId}`}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-between rounded-lg bg-accent-subtle px-3 py-2.5 text-sm font-medium text-accent-muted-foreground"
                >
                  <span>Continue Learning · {resumeItem.course.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ) : null}
            </nav>

            <div className="border-t border-border pt-4">
              <HeaderAuthAction />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
