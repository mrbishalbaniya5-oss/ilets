'use client';

import * as React from 'react';
import { ChevronDown } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { FAQ_ITEMS } from '@/data/static/landing';
import { cn } from '@/lib/utils/cn';

export function FaqSection() {
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border bg-background py-14 sm:py-16"
    >
      <PageContainer className="max-w-4xl space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold text-accent-muted-foreground">
            Frequently Asked Questions
          </p>
          <h2 id="faq-heading" className="type-page-title text-foreground text-balance">
            Clear answers about IELTS Path and exam formats
          </h2>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-6 sm:text-base cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150',
                        isOpen && 'rotate-180 text-primary'
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 pt-0 text-sm leading-relaxed text-foreground-secondary sm:px-6"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
