import {
  BarChart3,
  BookMarked,
  CheckSquare,
  Compass,
  FileCheck2,
  Languages,
  Target,
} from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent } from '@/components/ui';
import { LEARNING_FEATURES } from '@/data/static/landing';
import { cn } from '@/lib/utils/cn';

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'guided-learning': Compass,
  'targeted-practice': Target,
  vocabulary: BookMarked,
  grammar: Languages,
  explanations: FileCheck2,
  progress: BarChart3,
  goals: CheckSquare,
};

export function LearningFeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-border bg-secondary/35 py-14 sm:py-16"
    >
      <PageContainer className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-accent-muted-foreground">
            Learning &amp; Practice System
          </p>
          <h2 id="features-heading" className="type-page-title text-foreground text-balance">
            Structured tools that turn daily study into measurable progress
          </h2>
          <p className="type-body text-foreground-secondary">
            Every study session combines clear method instruction, targeted drills, and
            evidence-backed answer explanations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {LEARNING_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.id] ?? Compass;
            const spanClass = feature.featured
              ? 'md:col-span-3'
              : index === 6
                ? 'md:col-span-6 lg:col-span-2'
                : 'md:col-span-3 lg:col-span-2';

            return (
              <Card key={feature.id} className={cn('h-full', spanClass)}>
                <CardContent className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6">
                  <div className="space-y-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="type-card-title text-foreground">{feature.title}</h3>
                      <p className="text-sm leading-relaxed text-foreground-secondary">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
