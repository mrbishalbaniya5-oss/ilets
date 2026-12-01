import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent } from '@/components/ui';
import { LEARNING_ROADMAP_STEPS } from '@/data/static/landing';

export function LearningRoadmapSection() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="border-t border-border bg-background py-14 sm:py-16"
    >
      <PageContainer className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-accent-muted-foreground">
            7-Stage Preparation Flow
          </p>
          <h2 id="roadmap-heading" className="type-page-title text-foreground text-balance">
            A clear roadmap from diagnostic check to exam readiness
          </h2>
          <p className="type-body text-foreground-secondary">
            Follow a deliberate study sequence instead of jumping straight into timed tests
            without feedback.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_ROADMAP_STEPS.map((item) => (
            <li key={item.step} className="h-full">
              <Card className="h-full">
                <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
                  <div className="space-y-2">
                    <span className="type-metric text-xs font-semibold text-primary">
                      Step {item.step}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground-secondary">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}
