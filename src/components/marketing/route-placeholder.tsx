import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { MarketingNavbar } from './navbar';
import { SiteFooter } from './footer';
import { Alert, AlertDescription, AlertTitle, Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';

interface RoutePlaceholderProps {
  title: string;
  description: string;
  statusLabel?: string;
  details: string;
  primaryHref?: string;
  primaryLabel?: string;
}

export function RoutePlaceholder({
  title,
  description,
  statusLabel = 'Planned Module',
  details,
  primaryHref = '/register',
  primaryLabel = 'Create Free Account',
}: RoutePlaceholderProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MarketingNavbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader className="space-y-2">
              <p className="text-xs font-semibold text-accent-muted-foreground">
                {statusLabel}
              </p>
              <CardTitle className="type-page-title">{title}</CardTitle>
              <p className="type-body text-foreground-secondary">{description}</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <Alert variant="info">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <AlertTitle>In upcoming release stage</AlertTitle>
                <AlertDescription>{details}</AlertDescription>
              </Alert>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild>
                  <Link href={primaryHref}>{primaryLabel}</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back to homepage</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
