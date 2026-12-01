import { Check } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent } from '@/components/ui';
import {
  CAPABILITY_INDICATORS,
  JOURNEY_PROFILES,
  WHY_IELTS_PATH_BENEFITS,
} from '@/data/static/landing';

export function BenefitsAndJourneySection() {
  return (
    <section
      id="why-ielts-path"
      aria-labelledby="why-heading"
      className="border-t border-border bg-secondary/35 py-14 sm:py-16"
    >
      <PageContainer className="space-y-14">
        <div
          aria-label="Platform capabilities overview"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {CAPABILITY_INDICATORS.map((stat) => (
            <Card key={stat.value}>
              <CardContent className="space-y-1 p-5">
                <p className="type-metric text-2xl font-bold text-primary">{stat.value}</p>
                <p className="text-xs leading-relaxed text-foreground-secondary">
                  {stat.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-accent-muted-foreground">
              Why IELTS Path
            </p>
            <h2 id="why-heading" className="type-page-title text-foreground text-balance">
              Calm, structured preparation built around real study habits
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_IELTS_PATH_BENEFITS.map((benefit) => (
              <div key={benefit.title} className="space-y-1.5 border-t border-border pt-4">
                <div className="flex items-start gap-2">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-foreground">{benefit.title}</h3>
                </div>
                <p className="pl-6 text-xs leading-relaxed text-foreground-secondary">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 border-t border-border pt-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-accent-muted-foreground">
              Designed Around Your IELTS Journey
            </p>
            <h2 className="type-section-title text-foreground text-balance">
              Whether you are building fundamentals or targeting Band 8+
            </h2>
            <p className="type-body text-foreground-secondary">
              Study paths adapt to different preparation starting points without exaggerated
              guarantees or invented student claims.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {JOURNEY_PROFILES.map((profile) => (
              <Card key={profile.audience} className="h-full">
                <CardContent className="space-y-2.5 p-5 sm:p-6">
                  <p className="text-xs font-semibold text-primary">{profile.audience}</p>
                  <h3 className="text-base font-semibold leading-snug text-foreground">
                    {profile.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {profile.summary}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
