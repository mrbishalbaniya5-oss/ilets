import Link from 'next/link';
import { HeaderAuthAction } from '@/components/auth/header-auth-action';
import { BrandLogo } from '@/components/shared/brand-logo';
import { ThemeToggle } from '@/components/shared/theme-toggle';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav
          aria-label="Design system sections"
          className="hidden md:flex items-center gap-6 type-nav text-muted-foreground"
        >
          <a
            href="#colors"
            className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
          >
            Colors
          </a>
          <a
            href="#typography"
            className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
          >
            Typography
          </a>
          <a
            href="#spacing"
            className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
          >
            Spacing
          </a>
          <a
            href="#components"
            className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
          >
            Components
          </a>
          <a
            href="#learning-ui"
            className="transition-colors hover:text-foreground whitespace-nowrap shrink-0"
          >
            Learning UI
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          <HeaderAuthAction />
        </div>
      </div>
    </header>
  );
}
