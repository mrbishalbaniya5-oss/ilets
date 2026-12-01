import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  Headphones,
  Mic,
  PenTool,
} from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Button, Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui';
import { IELTS_SKILL_CARDS } from '@/data/static/landing';
import type { IeltsSkill } from '@/types/ielts';

const SKILL_ICONS: Record<IeltsSkill, React.ComponentType<{ className?: string }>> = {
  reading: BookOpen,
  listening: Headphones,
  writing: PenTool,
  speaking: Mic,
};

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-14 sm:py-16">
      <PageContainer className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-accent-muted-foreground">
            Four-Skill Curriculum
          </p>
          <h2 id="skills-heading" className="type-page-title text-foreground text-balance">
            Focused preparation for every IELTS paper
          </h2>
          <p className="type-body text-foreground-secondary">
            Build accuracy in Reading and Listening alongside structured Writing and Speaking
            practice designed around official band criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {IELTS_SKILL_CARDS.map((item) => {
            const Icon = SKILL_ICONS[item.skill];
            return (
              <Card
                key={item.skill}
                className="flex flex-col justify-between transition-colors duration-150 hover:border-primary/40"
              >
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {item.timingLabel} · Planned module
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <CardTitle className="type-section-title">{item.title}</CardTitle>
                    <p className="type-body text-foreground-secondary">{item.summary}</p>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-2 border-t border-border pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="pt-2">
                  <Button asChild variant="outline" className="w-full justify-between">
                    <Link href={item.href}>
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
