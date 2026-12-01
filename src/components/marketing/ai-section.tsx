import { CheckCircle2, Sparkles } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent } from '@/components/ui';
import { AI_LEARNING_FEATURES } from '@/data/static/landing';

const SAMPLE_RUBRIC_ITEMS = [
  { criterion: 'Task Response', bandNote: '7.0 (Illustrative)', note: 'Clear thesis; expand counter-argument example in paragraph 3.' },
  { criterion: 'Coherence & Cohesion', bandNote: '7.0 (Illustrative)', note: 'Logical paragraph progression; vary sentence openers.' },
  { criterion: 'Lexical Resource', bandNote: '6.5 (Illustrative)', note: 'Replace repeated "big problem" with "pressing urban challenge".' },
  { criterion: 'Grammatical Range', bandNote: '7.0 (Illustrative)', note: 'Accurate complex clauses; check comma splice in conclusion.' },
] as const;

export function AiLearningSection() {
  return (
    <section
      id="ai-learning"
      aria-labelledby="ai-learning-heading"
      className="border-t border-border bg-secondary/35 py-14 sm:py-16"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Card aria-label="Illustrative upcoming AI Writing feedback preview">
              <CardContent className="space-y-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span className="text-sm font-semibold text-foreground">
                      Task 2 Essay Review Preview
                    </span>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    Upcoming AI Feature · Illustrative
                  </span>
                </div>

                <div className="rounded-lg bg-secondary/70 p-4 text-sm leading-relaxed text-foreground-secondary">
                  <p className="font-serif italic text-foreground">
                    &ldquo;While expanding public transit requires substantial upfront
                    investment, reducing private car dependency remains a big problem for
                    mid-sized cities.&rdquo;
                  </p>
                  <p className="mt-2.5 text-xs text-accent-muted-foreground">
                    Suggested revision: replace &ldquo;a big problem&rdquo; with &ldquo;a
                    critical policy priority&rdquo; for academic register.
                  </p>
                </div>

                <div className="divide-y divide-border border-t border-border">
                  {SAMPLE_RUBRIC_ITEMS.map((item) => (
                    <div key={item.criterion} className="space-y-1 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-foreground">
                          {item.criterion}
                        </span>
                        <span className="type-metric text-xs text-foreground-secondary">
                          {item.bandNote}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="border-t border-border pt-3 text-xs text-muted-foreground">
                  AI-assisted feedback tools are planned for upcoming release. Automated band
                  estimates are study guidance only, not official IELTS examiner scores.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="order-1 space-y-6 lg:order-2 lg:col-span-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-accent-muted-foreground">
                Upcoming AI-Assisted Study Support
              </p>
              <h2
                id="ai-learning-heading"
                className="type-page-title text-foreground text-balance"
              >
                Actionable feedback between study sessions
              </h2>
              <p className="type-body text-foreground-secondary">
                When practising independently, it is hard to spot recurring grammar slips or
                cohesion gaps alone. Upcoming AI-powered study tools are designed to highlight
                concrete revisions aligned to IELTS criteria.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {AI_LEARNING_FEATURES.map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="pl-6 text-xs leading-relaxed text-foreground-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
