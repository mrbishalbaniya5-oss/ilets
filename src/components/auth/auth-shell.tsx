'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpenCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/shared/brand-logo';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Card, CardContent } from '@/components/ui';
import { brandConfig } from '@/config/brand';
import { cn } from '@/lib/utils/cn';

interface AuthShellProps {
  title: string;
  subtitle: string;
  asideHeading?: string;
  asideSummary?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const STUDY_PRINCIPLES = [
  {
    icon: BookOpenCheck,
    title: 'Academic & General Training',
    description: 'Tailored study modules, vocabulary builders, and exam-paced drills.',
  },
  {
    icon: CheckCircle2,
    title: 'Real-Time Progress Continuity',
    description: 'Your target band, module preference, and sessions sync securely.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Student Accounts',
    description: 'Protected by Firebase Authentication and owner-scoped Firestore rules.',
  },
] as const;

export function AuthShell({
  title,
  subtitle,
  asideHeading = 'Focused preparation from Foundation to Band 8+',
  asideSummary = 'Sign in or create a student account to organize your IELTS Academic or General Training path.',
  children,
  footer,
}: AuthShellProps) {
  const pathname = usePathname() ?? '/';

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <BrandLogo />
          </Link>

          <nav
            aria-label="Account navigation"
            className="hidden sm:flex items-center gap-6 type-nav text-muted-foreground"
          >
            <Link
              href="/"
              className={cn(
                'transition-colors hover:text-foreground whitespace-nowrap shrink-0',
                pathname === '/' && 'font-semibold text-foreground'
              )}
            >
              Overview
            </Link>
            <Link
              href="/login"
              className={cn(
                'transition-colors hover:text-foreground whitespace-nowrap shrink-0',
                pathname === '/login' && 'font-semibold text-foreground'
              )}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className={cn(
                'transition-colors hover:text-foreground whitespace-nowrap shrink-0',
                pathname === '/register' && 'font-semibold text-foreground'
              )}
            >
              Create account
            </Link>
          </nav>

          <div className="flex items-center shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <section className="order-2 space-y-6 lg:order-1 lg:col-span-5 lg:pt-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-accent-muted-foreground">
                {brandConfig.name} Learner Access
              </p>
              <h2 className="type-section-title text-foreground text-balance">
                {asideHeading}
              </h2>
              <p className="type-body text-foreground-secondary">{asideSummary}</p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {STUDY_PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5 py-4">
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="order-1 lg:order-2 lg:col-span-7">
            <Card className="w-full">
              <CardContent className="space-y-6 p-6 sm:p-8">
                <div className="space-y-1.5">
                  <h1 className="type-page-title text-foreground text-balance">{title}</h1>
                  <p className="type-body text-foreground-secondary">{subtitle}</p>
                </div>

                {children}

                {footer ? (
                  <div className="border-t border-border pt-5 text-sm text-foreground-secondary">
                    {footer}
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {brandConfig.name} · {brandConfig.disclaimer}
        </div>
      </footer>
    </div>
  );
}
