'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Info,
  XCircle,
} from 'lucide-react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui';
import {
  AnswerFeedbackState,
  BandScoreDisplay,
  CompletionIndicator,
  CourseCard,
  DifficultyLabel,
  ExamSectionHeader,
  LessonCard,
  PracticeQuestionContainer,
  QuestionNavigationStrip,
  SkillBadge,
  SkillProgressIndicator,
  StudyStreakIndicator,
  TimerDisplay,
  type QuestionNavItem,
} from '@/components/learning';
import {
  foundationCheckSchema,
  type FoundationCheckInput,
} from '@/lib/validations/common';

export function DesignSystemShowcase() {
  const [lastAction, setLastAction] = React.useState('Ready');
  const [selectedTrack, setSelectedTrack] = React.useState('Academic');
  const [selectedBandTarget, setSelectedBandTarget] = React.useState('7.5');
  const [agreePacing, setAgreePacing] = React.useState(true);
  const [radioSample, setRadioSample] = React.useState('false');
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [submittedGoal, setSubmittedGoal] =
    React.useState<FoundationCheckInput | null>(null);

  const [currentQuestion, setCurrentQuestion] = React.useState(2);
  const [flaggedQuestions, setFlaggedQuestions] = React.useState<number[]>([2, 5]);
  const [selectedAnswer, setSelectedAnswer] = React.useState<string>('FALSE');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FoundationCheckInput>({
    resolver: zodResolver(foundationCheckSchema),
    defaultValues: {
      targetBand: '',
      studyNotes: '',
    },
  });

  const onSubmit = (data: FoundationCheckInput) => {
    setSubmittedGoal(data);
  };

  const navItems: QuestionNavItem[] = [1, 2, 3, 4, 5, 6].map((num) => ({
    number: num,
    answered: num === 1 || (num === 2 && Boolean(selectedAnswer)) || num === 3,
    flagged: flaggedQuestions.includes(num),
  }));

  const toggleFlag = (qNum: number) => {
    setFlaggedQuestions((prev) =>
      prev.includes(qNum) ? prev.filter((n) => n !== qNum) : [...prev, qNum]
    );
  };

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons, Sizes, Dropdown, Tooltip & Dialog</CardTitle>
            <CardDescription>
              Primary indigo, teal accent, secondary, outline, ghost, and destructive actions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button onClick={() => setLastAction('Primary clicked')}>Primary</Button>
              <Button variant="accent" onClick={() => setLastAction('Accent clicked')}>
                Accent
              </Button>
              <Button
                variant="secondary"
                onClick={() => setLastAction('Secondary clicked')}
              >
                Secondary
              </Button>
              <Button variant="outline" onClick={() => setLastAction('Outline clicked')}>
                Outline
              </Button>
              <Button variant="ghost" onClick={() => setLastAction('Ghost clicked')}>
                Ghost
              </Button>
              <Button
                variant="destructive"
                onClick={() => setLastAction('Destructive clicked')}
              >
                Destructive
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button size="sm" variant="outline" onClick={() => setLastAction('Small size')}>
                Small
              </Button>
              <Button
                size="default"
                variant="outline"
                onClick={() => setLastAction('Medium size')}
              >
                Medium
              </Button>
              <Button size="lg" variant="outline" onClick={() => setLastAction('Large size')}>
                Large
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <span>Track: {selectedTrack}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel>Exam Track</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setSelectedTrack('Academic')}>
                    IELTS Academic
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSelectedTrack('General Training')}>
                    IELTS General Training
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="secondary">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Mock Exam Rules Preview</DialogTitle>
                    <DialogDescription>
                      Timed sections submit automatically when the countdown expires. Flagged
                      questions remain accessible in the bottom navigator.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setDialogOpen(false)}>
                      Close
                    </Button>
                    <Button
                      onClick={() => {
                        setLastAction('Dialog confirmed');
                        setDialogOpen(false);
                      }}
                    >
                      Understood
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Show band score help">
                    <Info className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Overall bands round to the nearest 0.5 (.25 and .75 round up).
                </TooltipContent>
              </Tooltip>
            </div>
          </CardContent>
          <CardFooter className="border-t border-border pt-4 text-xs text-muted-foreground">
            <span>Last interaction: {lastAction}</span>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Form Controls: Input, Textarea, Select, Checkbox & Radio</CardTitle>
            <CardDescription>
              Accessible form primitives backed by Zod validation and keyboard navigation.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="goal-input" className="type-label block text-foreground">
                    Study Objective
                  </label>
                  <Input
                    id="goal-input"
                    placeholder="e.g. Band 7.5 Academic"
                    aria-invalid={Boolean(errors.targetBand)}
                    {...register('targetBand')}
                  />
                  {errors.targetBand ? (
                    <p className="text-xs font-medium text-destructive" role="alert">
                      {errors.targetBand.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="band-select" className="type-label block text-foreground">
                    Target Band
                  </label>
                  <Select value={selectedBandTarget} onValueChange={setSelectedBandTarget}>
                    <SelectTrigger id="band-select" aria-label="Target Band">
                      <SelectValue placeholder="Choose target band" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6.5">Band 6.5 (Competent+)</SelectItem>
                      <SelectItem value="7.0">Band 7.0 (Good User)</SelectItem>
                      <SelectItem value="7.5">Band 7.5 (Very Good)</SelectItem>
                      <SelectItem value="8.0">Band 8.0+ (Expert Track)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="notes-textarea" className="type-label block text-foreground">
                  Diagnostic Notes (Optional)
                </label>
                <Textarea
                  id="notes-textarea"
                  placeholder="e.g. Improve cohesion in Task 2 body paragraphs"
                  rows={2}
                  aria-invalid={Boolean(errors.studyNotes)}
                  {...register('studyNotes')}
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="inline-flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
                  <Checkbox
                    checked={agreePacing}
                    onCheckedChange={(checked) => setAgreePacing(Boolean(checked))}
                  />
                  <span>Enable strict exam timing alerts</span>
                </label>

                <RadioGroup
                  value={radioSample}
                  onValueChange={setRadioSample}
                  className="flex items-center gap-4"
                  aria-label="Reading answer choice preview"
                >
                  <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <RadioGroupItem value="true" />
                    <span>TRUE</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <RadioGroupItem value="false" />
                    <span>FALSE</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <RadioGroupItem value="ng" />
                    <span>NOT GIVEN</span>
                  </label>
                </RadioGroup>
              </div>

              <div className="flex items-center gap-2.5">
                <Button type="submit">Validate Form</Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => {
                    reset();
                    setSubmittedGoal(null);
                  }}
                >
                  Reset
                </Button>
              </div>
            </form>

            {submittedGoal ? (
              <Alert variant="success">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Validated</AlertTitle>
                <AlertDescription>
                  {submittedGoal.targetBand} · Target {selectedBandTarget}
                </AlertDescription>
              </Alert>
            ) : null}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Badges & Semantic Alerts</CardTitle>
            <CardDescription>
              Status indicators always pair color with explicit text or icon cues.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">Primary</Badge>
              <Badge variant="accent">Teal Accent</Badge>
              <Badge variant="secondary">Neutral</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Verified</Badge>
              <Badge variant="warning">Flagged</Badge>
              <Badge variant="destructive">Needs Review</Badge>
              <Badge variant="info">Academic</Badge>
            </div>

            <div className="space-y-2.5">
              <Alert variant="info">
                <Info className="h-4 w-4" />
                <AlertTitle>Information State</AlertTitle>
                <AlertDescription>
                  Computer-delivered Reading allows highlighting directly within passages.
                </AlertDescription>
              </Alert>
              <Alert variant="warning">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Warning State</AlertTitle>
                <AlertDescription>
                  Five minutes remaining in Listening review window.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error State</AlertTitle>
                <AlertDescription>
                  Task 2 response is below the 250-word minimum requirement.
                </AlertDescription>
              </Alert>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <div>
              <CardTitle>Tabs, Progress, Avatar & Skeleton</CardTitle>
              <CardDescription>
                Restrained loading skeletons and tabular progress tracking.
              </CardDescription>
            </div>
            <Avatar>
              <AvatarFallback>IP</AvatarFallback>
            </Avatar>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="progress">
              <TabsList>
                <TabsTrigger value="progress">Skill Progress</TabsTrigger>
                <TabsTrigger value="skeleton">Skeleton Preview</TabsTrigger>
              </TabsList>
              <TabsContent value="progress" className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Primary Track Progress</span>
                    <span className="type-metric text-muted-foreground">82%</span>
                  </div>
                  <Progress value={82} tone="primary" aria-label="Primary progress" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Teal Learning Accent</span>
                    <span className="type-metric text-muted-foreground">68%</span>
                  </div>
                  <Progress value={68} tone="accent" aria-label="Teal progress" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Completed Checkpoint</span>
                    <span className="type-metric text-muted-foreground">100%</span>
                  </div>
                  <Progress value={100} tone="success" aria-label="Completed progress" />
                </div>
              </TabsContent>
              <TabsContent value="skeleton" className="space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full" />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <section id="learning-ui" aria-labelledby="learning-ui-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="learning-ui-heading" className="type-section-title text-foreground">
            Learning-Specific Visual Primitives
          </h2>
          <p className="type-small text-muted-foreground">
            Presentational showcase of Band scorecards, skill progress, course/lesson cards,
            practice containers, and exam navigation indicators.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <BandScoreDisplay
            label="Estimated Overall Band"
            band={7.0}
            subtitle="Good User · Target 7.5"
            emphasis="primary"
          />
          <BandScoreDisplay
            label="Academic Reading"
            band={7.5}
            subtitle="33 / 40 raw equivalent"
          />
          <BandScoreDisplay
            label="Writing Task 1 & 2"
            band={6.5}
            subtitle="Cohesion & Lexical focus"
          />
          <StudyStreakIndicator
            streakDays={12}
            weeklyGoalCompleted={4}
            weeklyGoalTarget={5}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Skill Progress, Skill Badges, Difficulty & Completion States</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <SkillProgressIndicator skill="listening" percent={84} estimatedBand={7.5} />
              <SkillProgressIndicator skill="reading" percent={76} estimatedBand={7.0} />
              <SkillProgressIndicator skill="writing" percent={62} estimatedBand={6.5} />
              <SkillProgressIndicator skill="speaking" percent={70} estimatedBand={7.0} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <SkillBadge skill="listening" />
                <SkillBadge skill="reading" />
                <SkillBadge skill="writing" />
                <SkillBadge skill="speaking" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <DifficultyLabel level="foundation" />
                <DifficultyLabel level="intermediate" />
                <DifficultyLabel level="advanced" />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <CompletionIndicator status="completed" />
                <CompletionIndicator status="in_progress" />
                <CompletionIndicator status="not_started" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <CourseCard
            title="Academic Reading: Precision & Evidence"
            description="Master True/False/Not Given, Matching Headings, and paraphrase recognition under 60-minute pacing."
            skill="reading"
            difficulty="intermediate"
            lessonCount={12}
            estimatedHours={6}
            progressPercent={58}
          />
          <LessonCard
            lessonNumber={4}
            title="Distinguishing FALSE from NOT GIVEN"
            summary="Identify direct factual contradictions versus unstated assumptions in scientific texts."
            durationMinutes={18}
            status="in_progress"
            onSelect={() => setLastAction('Lesson 04 preview clicked')}
          />
        </div>

        <div className="space-y-4">
          <ExamSectionHeader
            moduleLabel="IELTS Academic Reading"
            sectionTitle="Passage 2: Urban Microclimates & Passive Cooling"
            questionRange="Questions 14–26"
            remainingSeconds={265}
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PracticeQuestionContainer
                questionNumber={currentQuestion}
                questionTypeLabel="True / False / Not Given"
                prompt="Reflective roof materials consistently lower indoor humidity across every climate zone."
                isFlagged={flaggedQuestions.includes(currentQuestion)}
                onToggleFlag={() => toggleFlag(currentQuestion)}
                footer={
                  <AnswerFeedbackState
                    status={
                      selectedAnswer === 'FALSE'
                        ? 'correct'
                        : selectedAnswer === 'TRUE' || selectedAnswer === 'NOT GIVEN'
                          ? 'incorrect'
                          : 'pending'
                    }
                    title={
                      selectedAnswer === 'FALSE'
                        ? 'Correct — FALSE'
                        : selectedAnswer
                          ? 'Incorrect Choice'
                          : 'Select an answer'
                    }
                    explanation="Paragraph B notes that humid coastal cities saw condensation issues, directly contradicting 'across every climate zone'."
                  />
                }
              >
                <RadioGroup
                  value={selectedAnswer}
                  onValueChange={setSelectedAnswer}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                  aria-label="Practice question choices"
                >
                  {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm font-medium transition-colors hover:bg-secondary cursor-pointer"
                    >
                      <RadioGroupItem value={opt} />
                      <span>{opt}</span>
                    </label>
                  ))}
                </RadioGroup>
              </PracticeQuestionContainer>
            </div>

            <div className="space-y-4">
              <Card padding="sm">
                <CardContent className="p-0 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="type-label text-foreground">Question Navigator</p>
                    <TimerDisplay remainingSeconds={1420} />
                  </div>
                  <QuestionNavigationStrip
                    items={navItems}
                    currentNumber={currentQuestion}
                    onSelect={setCurrentQuestion}
                  />
                  <p className="text-xs text-muted-foreground">
                    Click numbers to switch active question or toggle the flag button above.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
