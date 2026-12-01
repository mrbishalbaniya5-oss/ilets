'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import {
  AnswerFeedbackState,
  ExamSectionHeader,
  PracticeQuestionContainer,
  QuestionNavigationStrip,
  type QuestionNavItem,
} from '@/components/learning';
import { Button, RadioGroup, RadioGroupItem } from '@/components/ui';
import { MOCK_PREVIEW_QUESTIONS } from '@/data/static/landing';

const EXAM_CAPABILITIES = [
  'Timed section and full-length exam pacing',
  'Exam-style questions across Reading, Listening, Writing, and Speaking',
  'Clickable question navigation strip showing answered status',
  'Review flagging to return to uncertain items before submitting',
  'Section-specific warm-up drills or full test rehearsals',
] as const;

export function MockTestSection() {
  const [activeQuestion, setActiveQuestion] = React.useState(2);
  const [answers, setAnswers] = React.useState<Record<number, string>>({
    1: 'FALSE',
    2: 'FALSE',
  });
  const [flaggedNumbers, setFlaggedNumbers] = React.useState<number[]>([2, 5]);

  const currentQuestion =
    MOCK_PREVIEW_QUESTIONS.find((item) => item.number === activeQuestion) ??
    MOCK_PREVIEW_QUESTIONS[0]!;

  const selectedAnswer = answers[currentQuestion.number] ?? '';
  const isFlagged = flaggedNumbers.includes(currentQuestion.number);

  const navItems: QuestionNavItem[] = [1, 2, 3, 4, 5, 6].map((num) => ({
    number: num,
    answered: Boolean(answers[num]),
    flagged: flaggedNumbers.includes(num),
  }));

  const handleToggleFlag = () => {
    setFlaggedNumbers((prev) =>
      prev.includes(currentQuestion.number)
        ? prev.filter((item) => item !== currentQuestion.number)
        : [...prev, currentQuestion.number]
    );
  };

  const handleSelectQuestion = (num: number) => {
    const target = MOCK_PREVIEW_QUESTIONS.some((item) => item.number === num)
      ? num
      : 1;
    setActiveQuestion(target);
  };

  const feedbackStatus: 'correct' | 'incorrect' | 'pending' = !selectedAnswer
    ? 'pending'
    : selectedAnswer === currentQuestion.correctAnswer
      ? 'correct'
      : 'incorrect';

  return (
    <section
      id="mock-tests"
      aria-labelledby="mock-tests-heading"
      className="border-t border-border bg-background py-14 sm:py-16"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-accent-muted-foreground">
                Computer-Based Exam Simulation
              </p>
              <h2
                id="mock-tests-heading"
                className="type-page-title text-foreground text-balance"
              >
                Practice like the real exam.
              </h2>
              <p className="type-body text-foreground-secondary">
                Rehearse with realistic timing, numbered question navigation, and review
                flagging so computer-delivered exam controls feel second nature on test day.
              </p>
            </div>

            <ul className="space-y-2.5 border-y border-border py-5">
              {EXAM_CAPABILITIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
              <Button asChild size="lg">
                <Link href="/mock-tests">
                  <span>Explore Mock Tests</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground">
                Illustrative sample interface. IELTS Path simulations are independent study
                tools and are not official IELTS examination tests.
              </p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <ExamSectionHeader
              moduleLabel="Illustrative Academic Reading Preview"
              sectionTitle="Passage 2: Urban Microclimates & Passive Cooling"
              questionRange="Questions 1–6"
              remainingSeconds={23 * 60 + 40}
            />

            <PracticeQuestionContainer
              questionNumber={currentQuestion.number}
              questionTypeLabel={currentQuestion.typeLabel}
              prompt={currentQuestion.prompt}
              isFlagged={isFlagged}
              onToggleFlag={handleToggleFlag}
              footer={
                <AnswerFeedbackState
                  status={feedbackStatus}
                  title={
                    feedbackStatus === 'correct'
                      ? `Correct — ${currentQuestion.correctAnswer}`
                      : feedbackStatus === 'incorrect'
                        ? `Selected option differs from sample key (${currentQuestion.correctAnswer})`
                        : 'Select an option to preview explanation feedback'
                  }
                  explanation={currentQuestion.explanation}
                />
              }
            >
              <RadioGroup
                value={selectedAnswer}
                onValueChange={(value) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [currentQuestion.number]: value,
                  }))
                }
                aria-label={`Sample question ${currentQuestion.number} choices`}
                className="gap-2.5"
              >
                {currentQuestion.options.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground cursor-pointer transition-colors hover:bg-secondary/60"
                  >
                    <RadioGroupItem value={option} />
                    <span>{option}</span>
                  </label>
                ))}
              </RadioGroup>
            </PracticeQuestionContainer>

            <div className="space-y-1.5">
              <QuestionNavigationStrip
                items={navItems}
                currentNumber={currentQuestion.number}
                onSelect={handleSelectQuestion}
              />
              <p className="text-xs text-muted-foreground">
                Illustrative demo: click questions 1–3, switch answers, or toggle the Flag
                control above.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
