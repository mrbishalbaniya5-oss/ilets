import Link from 'next/link';
import { BrandLogo } from '@/components/shared/brand-logo';
import { brandConfig } from '@/config/brand';

const PRODUCT_LINKS = [
  { label: 'Learning Hub', href: '/learn' },
  { label: 'Courses', href: '/courses' },
  { label: 'Practice Hub', href: '/practice' },
  { label: 'Mock Tests', href: '/mock-tests' },
  { label: 'Vocabulary', href: '/vocabulary' },
  { label: 'Grammar', href: '/grammar' },
] as const;

const LEARNING_LINKS = [
  { label: 'Reading', href: '/reading' },
  { label: 'Listening', href: '/listening' },
  { label: 'Writing', href: '/writing' },
  { label: 'Speaking', href: '/speaking' },
] as const;

const COMPANY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-foreground-secondary">
              An independent IELTS Academic and General Training preparation platform offering
              structured learning, skill practice, mock test simulations, and upcoming
              AI-assisted feedback.
            </p>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              Product
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              Skills
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {LEARNING_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              Company &amp; Legal
            </h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {brandConfig.name}. All rights reserved.
          </p>
          <p>{brandConfig.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
