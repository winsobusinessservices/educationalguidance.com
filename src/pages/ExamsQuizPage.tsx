import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  RotateCcw,
  SlidersHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { QUIZ_TOPICS, UPCOMING_EXAMS } from '../data/mockData';
import type { ExamItem, QuizTopic, RecentQuizAttempt } from '../types';

type SubTab = 'quiz' | 'schedule';
type CategoryFilter = 'All' | 'General' | 'Core CS' | 'AI & Data' | 'Cloud & Sec' | 'Design';

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'General',
  'Core CS',
  'AI & Data',
  'Cloud & Sec',
  'Design',
];

const WEEK_DAYS = [
  { day: 'Mon', date: '15' },
  { day: 'Tue', date: '16' },
  { day: 'Wed', date: '17' },
  { day: 'Thu', date: '18' },
  { day: 'Fri', date: '19' },
];

const OPTION_BADGE_TINTS = [
  'bg-surface-muted text-ink-muted',
  'bg-mint-soft text-success',
  'bg-secondary-soft text-secondary',
  'bg-accent-soft text-warning',
];

const CATEGORY_BADGE_CLASS: Record<string, string> = {
  General: 'bg-accent text-warning',
  'Core CS': 'bg-secondary-soft text-secondary',
  'AI & Data': 'bg-mint-soft text-success',
  'Cloud & Sec': 'bg-accent-soft text-warning',
  Design: 'bg-mint-soft text-success',
};

interface ExamsQuizPageProps {
  onQuizComplete: (attempt: RecentQuizAttempt) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

export function ExamsQuizPage({ onQuizComplete, onNotify }: ExamsQuizPageProps) {
  const [subTab, setSubTab] = useState<SubTab>('quiz');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortByTime, setSortByTime] = useState(false);
  const [selectedDay, setSelectedDay] = useState('16');
  const [expandedExamId, setExpandedExamId] = useState<string | null>(null);

  // Interactive Quiz State
  const [activeTopic, setActiveTopic] = useState<QuizTopic | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  // Live countdown timer while quiz is active
  useEffect(() => {
    if (!activeTopic || showResults) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeTopic, showResults]);

  const filteredTopics = useMemo(() => {
    const list = QUIZ_TOPICS.filter(
      (topic) => selectedCategory === 'All' || topic.category === selectedCategory
    );
    if (sortByTime) {
      return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    return list;
  }, [selectedCategory, sortByTime]);

  const startQuiz = (topic: QuizTopic) => {
    setActiveTopic(topic);
    setQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setSecondsLeft(topic.durationMinutes * 60);
  };

  const exitQuiz = () => {
    setActiveTopic(null);
    setShowResults(false);
  };

  const selectOption = (questionId: string, optionIdx: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const finishQuiz = () => {
    if (!activeTopic) return;
    const correctCount = activeTopic.questions.reduce(
      (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setShowResults(true);
    onQuizComplete({
      id: `rq-${Date.now()}`,
      topic: activeTopic.title,
      date: 'Just now (Demo)',
      score: correctCount,
      total: activeTopic.questions.length,
    });
    onNotify(`Quiz completed: ${correctCount}/${activeTopic.questions.length} correct!`);
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const parseTimes = (timeRange: string) => {
    const parts = timeRange.split('–').map((s) => s.trim());
    return { start: parts[0] ?? timeRange, end: parts[1] ?? '' };
  };

  // Active Quiz Runner View (Screen 3 Style)
  if (subTab === 'quiz' && activeTopic) {
    const questions = activeTopic.questions;
    const total = questions.length;
    const score = questions.reduce(
      (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const percent = Math.round((score / total) * 100);

    if (showResults) {
      const circumference = 2 * Math.PI * 52;
      const strokeOffset = circumference - (percent / 100) * circumference;

      return (
        <div className="mx-auto max-w-3xl space-y-6">
          <section className="-mx-4 overflow-hidden bg-secondary pt-4 sm:mx-0 sm:rounded-[2rem] sm:pt-6">
            <div className="rounded-t-[2rem] bg-surface p-6 text-center sm:rounded-t-[2.25rem] sm:p-8">
              <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-secondary-soft px-3 py-1 text-xs font-semibold text-secondary">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Quiz Summary
              </div>

              <h2 className="mt-3 font-heading text-2xl font-bold text-ink">
                {activeTopic.title}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                {percent >= 75
                  ? 'Strong performance! You are ready for the next level.'
                  : percent >= 50
                    ? 'Good effort! Review the explanations below to boost your score.'
                    : 'Keep practicing — reviewing the concepts below will help quickly.'}
              </p>

              {/* Score Ring */}
              <div className="relative mx-auto my-6 h-36 w-36">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="#E5E2F0" strokeWidth="10" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke={percent >= 75 ? '#22C55E' : percent >= 50 ? '#8C7CF7' : '#F59E0B'}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-heading text-3xl font-bold text-ink">{percent}%</span>
                  <span className="text-xs font-semibold text-ink-subtle">
                    {score}/{total} right
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={() => startQuiz(activeTopic)}
                  className="pressable hover-primary flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={exitQuiz}
                  className="pressable hover-surface flex min-h-12 items-center justify-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Topics</span>
                </button>
              </div>
            </div>
          </section>

          {/* Answer Review */}
          <section className="space-y-3">
            <h3 className="font-heading text-lg font-bold text-ink">Answer Review</h3>
            {questions.map((q, idx) => {
              const userChoice = selectedAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div key={q.id} className="rounded-3xl border border-border bg-surface p-5">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-danger"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-2">
                      <h4 className="font-heading text-sm font-semibold text-ink">
                        Q{idx + 1}. {q.question}
                      </h4>
                      <div className="text-sm text-ink-muted">
                        <span className="font-semibold text-success">
                          Correct: {q.options[q.correctIndex]}
                        </span>
                        {!isCorrect && userChoice !== undefined && (
                          <span className="ml-3 font-medium text-danger">
                            Your answer: {q.options[userChoice]}
                          </span>
                        )}
                      </div>
                      <p className="rounded-2xl bg-bg p-3 text-xs leading-relaxed text-ink-muted">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      );
    }

    const currentQ = questions[questionIndex];
    const picked = selectedAnswers[currentQ.id];
    const hasAnswered = picked !== undefined;
    const isLast = questionIndex === total - 1;
    const progressPct = ((questionIndex + 1) / total) * 100;

    return (
      <div className="mx-auto max-w-2xl">
        {/* Seamless Violet Header + Curved White Sheet (Screen 3) */}
        <section className="-mx-4 overflow-hidden bg-secondary sm:mx-0 sm:rounded-[2rem]">
          {/* Top Violet Bar */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 text-white sm:px-6 sm:py-5">
            <h2 className="truncate font-heading text-lg font-bold tracking-tight">
              {activeTopic.title}
            </h2>

            <div className="flex shrink-0 items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-heading text-xs font-bold text-ink tabular-nums shadow-xs">
                <Clock className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>
              <button
                type="button"
                onClick={exitQuiz}
                aria-label="Exit quiz"
                className="pressable flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-xs"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Curved Pure White Quiz Sheet */}
          <div className="rounded-t-[2rem] bg-surface px-5 pt-6 pb-6 sm:px-7 sm:pt-7 sm:pb-7">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink-subtle">
                Question {questionIndex + 1} of {total}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                  CATEGORY_BADGE_CLASS[activeTopic.category] ?? 'bg-secondary-soft text-secondary'
                }`}
              >
                {activeTopic.category}
              </span>
            </div>

            {/* Signature Diagonal-Striped Mint Progress Bar */}
            <div className="striped-track mt-3 h-3.5 w-full overflow-hidden rounded-full border border-ink/25 p-0.5">
              <div
                className="striped-mint h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <h3 className="mt-6 font-heading text-lg font-bold leading-snug text-ink sm:text-xl">
              {currentQ.question}
            </h3>

            {/* Option Cards with Tinted Circular Letter Badges */}
            <div className="mt-5 space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = picked === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let cardStyle = 'border-border bg-surface text-ink hover-border';
                let badgeStyle = OPTION_BADGE_TINTS[idx % OPTION_BADGE_TINTS.length];

                if (hasAnswered) {
                  if (isCorrect) {
                    cardStyle = 'border-mint bg-mint-soft text-ink';
                    badgeStyle = 'bg-mint text-ink';
                  } else if (isSelected && !isCorrect) {
                    cardStyle = 'border-red-300 bg-danger-soft text-ink';
                    badgeStyle = 'bg-danger text-white';
                  } else {
                    cardStyle = 'border-border bg-surface/70 text-ink-subtle';
                    badgeStyle = 'bg-surface-muted text-ink-subtle';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectOption(currentQ.id, idx)}
                    disabled={hasAnswered}
                    className={`pressable flex min-h-[60px] w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors ${cardStyle}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-xs font-bold ${badgeStyle}`}
                    >
                      {hasAnswered && isCorrect ? (
                        <Check className="h-4 w-4" strokeWidth={2.8} aria-hidden="true" />
                      ) : (
                        String.fromCharCode(65 + idx)
                      )}
                    </span>
                    <span className="flex-1 leading-snug">{opt}</span>
                    {hasAnswered && isSelected && !isCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className="mt-4 rounded-2xl border border-border bg-bg p-4 text-xs leading-relaxed text-ink-muted sm:text-sm">
                <strong
                  className={`block font-heading text-[11px] font-bold tracking-wide uppercase ${
                    picked === currentQ.correctIndex ? 'text-success' : 'text-danger'
                  }`}
                >
                  {picked === currentQ.correctIndex ? 'Correct!' : 'Explanation'}
                </strong>
                <span className="mt-1 block">{currentQ.explanation}</span>
              </div>
            )}

            <button
              type="button"
              disabled={!hasAnswered}
              onClick={isLast ? finishQuiz : () => setQuestionIndex((i) => i + 1)}
              className="pressable hover-primary mt-6 flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 font-heading text-sm font-bold text-white shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{isLast ? 'Finish & View Score' : 'Next Question'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Category Filter Pills + Utility Switcher */}
      <div className="space-y-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Category Pills (Screen 1) */}
          <div
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Filter quiz categories"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSubTab('quiz');
                    setSelectedCategory(cat);
                  }}
                  className={`pressable min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                    active && subTab === 'quiz'
                      ? 'bg-primary text-white shadow-xs'
                      : 'border border-border bg-surface text-ink hover-border'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Mobile/Desktop Toggle between Practice Quiz & Exam Schedule */}
          <div
            role="tablist"
            aria-label="Exams view switcher"
            className="grid grid-cols-2 rounded-full border border-border bg-surface p-1 sm:w-64"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'quiz'}
              onClick={() => setSubTab('quiz')}
              className={`pressable min-h-9 rounded-full text-xs font-bold transition-all ${
                subTab === 'quiz' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted'
              }`}
            >
              Quizzes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subTab === 'schedule'}
              onClick={() => setSubTab('schedule')}
              className={`pressable min-h-9 rounded-full text-xs font-bold transition-all ${
                subTab === 'schedule' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted'
              }`}
            >
              Schedule
            </button>
          </div>
        </div>

        {/* Utility Row (Screen 1) */}
        {subTab === 'quiz' && (
          <div className="flex items-center justify-between px-0.5 text-xs font-semibold text-ink-muted">
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
              Filters · {filteredTopics.length} quizzes
            </span>
            <button
              type="button"
              onClick={() => setSortByTime((s) => !s)}
              className={`pressable flex items-center gap-1.5 rounded-lg px-2 py-1 ${
                sortByTime ? 'bg-secondary-soft text-secondary' : 'text-ink-muted'
              }`}
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sortByTime ? 'Shortest first' : 'Sort by'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Split on Desktop: Quizzes Left + Exam Schedule Timeline Right */}
      <div className="grid gap-7 xl:grid-cols-[1.18fr_0.95fr] xl:items-start">
        {/* Practice Quiz Cards (Screen 1 Style) */}
        <section
          className={`space-y-3.5 ${subTab === 'schedule' ? 'hidden xl:block' : 'block'}`}
        >
          <div className="hidden items-center justify-between xl:flex">
            <h2 className="font-heading text-xl font-bold tracking-tight text-ink">
              Practice Quizzes
            </h2>
            <span className="text-xs font-medium text-ink-subtle">
              {filteredTopics.length} available
            </span>
          </div>

          {filteredTopics.map((topic, idx) => {
            const demoFill = idx === 0 ? 52 : idx === 1 ? 66 : 38;
            return (
              <article
                key={topic.id}
                className="hover-lift rounded-3xl border border-border bg-surface p-5 shadow-xs transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      CATEGORY_BADGE_CLASS[topic.category] ?? 'bg-secondary-soft text-secondary'
                    }`}
                  >
                    {topic.category}
                  </span>
                  <span className="rounded-full bg-surface-muted px-3 py-1 text-[11px] font-semibold text-ink-muted">
                    {topic.difficulty}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-[17px] font-bold leading-snug text-ink">
                  {topic.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-ink-subtle">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {topic.questions.length} Questions
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {topic.durationMinutes} min timer
                  </span>
                </div>

                {/* Progress Bar + Start Pill Button */}
                <div className="mt-4 flex items-center gap-3.5">
                  <div className="striped-track h-4 flex-1 overflow-hidden rounded-full border border-ink/20 p-0.5">
                    <div
                      className="striped-mint h-full rounded-full"
                      style={{ width: `${demoFill}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => startQuiz(topic)}
                    className="pressable hover-primary flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 font-heading text-xs font-bold text-white"
                  >
                    <span>Start</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Exam Schedule Timeline (Screen 2 Style) */}
        <section
          className={`min-w-0 space-y-4 ${subTab === 'quiz' ? 'hidden xl:block' : 'block'}`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-xl font-bold tracking-tight text-ink">
              Exam Schedule
            </h2>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink-muted">
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          {/* 5-Day Horizontal Date Strip */}
          <div className="grid grid-cols-5 gap-2">
            {WEEK_DAYS.map((item) => {
              const active = selectedDay === item.date;
              return (
                <button
                  key={item.date}
                  type="button"
                  onClick={() => setSelectedDay(item.date)}
                  className={`pressable flex flex-col items-center justify-center rounded-2xl py-2.5 text-center transition-all ${
                    active
                      ? 'bg-secondary text-white shadow-sm'
                      : 'border border-border bg-surface text-ink'
                  }`}
                >
                  <span
                    className={`text-[11px] font-medium ${
                      active ? 'text-violet-100' : 'text-ink-subtle'
                    }`}
                  >
                    {item.day}
                  </span>
                  <span className="mt-0.5 font-heading text-base font-bold leading-none">
                    {item.date}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vertical Timeline Exam Cards */}
          <div className="space-y-3">
            {UPCOMING_EXAMS.map((exam: ExamItem) => {
              const isNext = exam.status === 'Live Soon';
              const expanded = expandedExamId === exam.id;
              const { start, end } = parseTimes(exam.time);
              return (
                <div key={exam.id}>
                  {isNext && (
                    <div className="mb-1.5 px-1 text-xs font-semibold text-ink-subtle">Next</div>
                  )}
                  <article
                    className={`overflow-hidden rounded-3xl shadow-xs transition-colors ${
                      isNext
                        ? 'bg-mint text-ink'
                        : 'border border-border bg-surface text-ink'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedExamId(expanded ? null : exam.id)}
                      className="pressable flex w-full gap-4 p-4 text-left sm:p-5"
                    >
                      <div className="flex w-16 shrink-0 flex-col items-center justify-between text-center">
                        <span className="font-heading text-xs font-bold leading-none">
                          {start}
                        </span>
                        <span
                          className={`my-2 h-6 w-px border-l border-dashed ${
                            isNext ? 'border-ink/40' : 'border-border-strong'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[11px] font-medium leading-none ${
                            isNext ? 'text-ink/80' : 'text-ink-subtle'
                          }`}
                        >
                          {end}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 py-0.5">
                        <h3 className="font-heading text-[15px] font-bold leading-snug text-ink sm:text-base">
                          {exam.subject}
                        </h3>
                        <p
                          className={`mt-1 truncate text-xs font-medium ${
                            isNext ? 'text-ink/80' : 'text-ink-subtle'
                          }`}
                        >
                          {exam.venue} · {exam.code} · {exam.duration}
                        </p>
                      </div>
                    </button>

                    {expanded && (
                      <div
                        className={`border-t px-5 py-3.5 ${
                          isNext ? 'border-ink/15 bg-white/35' : 'border-border/70 bg-bg/60'
                        }`}
                      >
                        <div className="mb-2 text-[11px] font-bold tracking-wide text-ink-muted uppercase">
                          Syllabus Topics
                        </div>
                        <ul className="grid gap-1.5 sm:grid-cols-2">
                          {exam.syllabus.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-center gap-2 text-xs font-medium text-ink"
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0 text-success"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
