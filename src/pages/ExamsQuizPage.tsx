import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { QUIZ_TOPICS, UPCOMING_EXAMS } from '../data/mockData';
import type { ExamItem, QuizTopic, RecentQuizAttempt } from '../types';

type SubTab = 'schedule' | 'quiz';

interface ExamsQuizPageProps {
  onQuizComplete: (attempt: RecentQuizAttempt) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

export function ExamsQuizPage({ onQuizComplete, onNotify }: ExamsQuizPageProps) {
  const [subTab, setSubTab] = useState<SubTab>('quiz');
  const [expandedExamId, setExpandedExamId] = useState<string | null>(UPCOMING_EXAMS[0].id);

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

  const statusBadge = (exam: ExamItem) => {
    if (exam.status === 'Live Soon') {
      return 'bg-warning-soft text-warning';
    }
    if (exam.status === 'Completed') {
      return 'bg-surface-muted text-ink-subtle';
    }
    return 'bg-secondary-soft text-secondary';
  };

  // Active Quiz Runner View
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
      const scoreColor =
        percent >= 75 ? 'text-success' : percent >= 50 ? 'text-secondary' : 'text-warning';

      return (
        <div className="mx-auto max-w-3xl space-y-6">
          <section className="rounded-3xl border border-border bg-surface p-6 text-center shadow-sm sm:p-8">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Quiz Summary
            </div>

            <h2 className="mt-3 font-heading text-2xl font-bold text-ink">{activeTopic.title}</h2>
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
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  className={`${scoreColor} transition-all duration-500`}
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
                className="pressable hover-primary flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={exitQuiz}
                className="pressable hover-surface flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 text-sm font-semibold text-ink"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Topics</span>
              </button>
            </div>
          </section>

          {/* Answer Review */}
          <section className="space-y-3">
            <h3 className="font-heading text-lg font-bold text-ink">Answer Review</h3>
            {questions.map((q, idx) => {
              const userChoice = selectedAnswers[q.id];
              const isCorrect = userChoice === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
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
                      <p className="rounded-xl bg-bg p-3 text-xs leading-relaxed text-ink-muted">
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
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Quiz Top Bar */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={exitQuiz}
            className="pressable hover-surface flex min-h-11 items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 text-sm font-semibold text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Exit</span>
          </button>

          <div className="flex items-center gap-2 rounded-xl bg-primary-soft px-3.5 py-2 font-heading text-sm font-bold text-primary tabular-nums">
            <Timer className="h-4 w-4" aria-hidden="true" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-ink-muted">
            <span>{activeTopic.title}</span>
            <span>
              Question {questionIndex + 1} of {total}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <article className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-7">
          <h2 className="font-heading text-lg font-bold leading-snug text-ink sm:text-xl">
            {currentQ.question}
          </h2>

          <div className="mt-5 space-y-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = picked === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let classes =
                'border-border bg-surface text-ink hover-border';

              if (hasAnswered) {
                if (isCorrect) {
                  classes = 'border-teal-600 bg-success-soft text-teal-950';
                } else if (isSelected && !isCorrect) {
                  classes = 'border-red-500 bg-danger-soft text-red-950';
                } else {
                  classes = 'border-border bg-surface-muted/60 text-ink-subtle';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => selectOption(currentQ.id, idx)}
                  disabled={hasAnswered}
                  className={`pressable flex min-h-14 w-full items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-left text-sm font-medium transition-colors ${classes}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      hasAnswered && isCorrect
                        ? 'bg-success text-white'
                        : hasAnswered && isSelected && !isCorrect
                          ? 'bg-danger text-white'
                          : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 leading-snug">{opt}</span>
                  {hasAnswered && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  )}
                  {hasAnswered && isSelected && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback */}
          {hasAnswered && (
            <div className="mt-5 rounded-2xl border border-border bg-bg p-4 text-sm leading-relaxed text-ink-muted">
              <strong
                className={`block font-heading text-xs uppercase tracking-wide ${
                  picked === currentQ.correctIndex ? 'text-success' : 'text-danger'
                }`}
              >
                {picked === currentQ.correctIndex ? 'Correct Answer' : 'Not quite right'}
              </strong>
              <span className="mt-1 block">{currentQ.explanation}</span>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              disabled={!hasAnswered}
              onClick={isLast ? finishQuiz : () => setQuestionIndex((i) => i + 1)}
              className="pressable hover-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              <span>{isLast ? 'Finish & View Score' : 'Next Question'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header + Segmented Switcher */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold text-ink">Exams & Practice Quiz</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Check your semester exam schedule or test yourself with interactive quizzes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Exams view switcher"
          className="grid grid-cols-2 rounded-2xl border border-border bg-surface-muted p-1 sm:w-72"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'quiz'}
            onClick={() => setSubTab('quiz')}
            className={`pressable min-h-10 rounded-xl text-sm font-semibold transition-all ${
              subTab === 'quiz'
                ? 'bg-surface text-primary shadow-xs'
                : 'text-ink-muted'
            }`}
          >
            Practice Quiz
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'schedule'}
            onClick={() => setSubTab('schedule')}
            className={`pressable min-h-10 rounded-xl text-sm font-semibold transition-all ${
              subTab === 'schedule'
                ? 'bg-surface text-primary shadow-xs'
                : 'text-ink-muted'
            }`}
          >
            Exam Schedule
          </button>
        </div>
      </div>

      {subTab === 'quiz' ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {QUIZ_TOPICS.map((topic) => (
            <article
              key={topic.id}
              className="hover-lift flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-secondary-soft px-2.5 py-1 text-xs font-semibold text-secondary">
                  {topic.category}
                </span>
                <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-muted">
                  {topic.difficulty}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold text-ink">{topic.title}</h3>

              <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  {topic.questions.length} Questions
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
                  {topic.durationMinutes} min timer
                </span>
              </div>

              <div className="mt-6 pt-1">
                <button
                  type="button"
                  onClick={() => startQuiz(topic)}
                  className="pressable hover-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white"
                >
                  <span>Start Quiz</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {UPCOMING_EXAMS.map((exam) => {
            const expanded = expandedExamId === exam.id;
            return (
              <article
                key={exam.id}
                className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">
                      {exam.code}
                    </div>
                    <h3 className="mt-0.5 font-heading text-base font-bold text-ink">
                      {exam.subject}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${statusBadge(exam)}`}
                  >
                    {exam.daysLeft ? `${exam.daysLeft}d left` : exam.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-2 text-sm text-ink-muted sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                    <span>{exam.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                    <span>{exam.time}</span>
                  </div>
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <MapPin className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
                    <span>
                      {exam.venue} · {exam.duration}
                    </span>
                  </div>
                </div>

                <div className="mt-4 border-t border-border pt-3">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setExpandedExamId(expanded ? null : exam.id)}
                    className="pressable min-h-10 text-sm font-semibold text-secondary"
                  >
                    {expanded ? 'Hide Syllabus' : 'View Syllabus Topics'}
                  </button>

                  {expanded && (
                    <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                      {exam.syllabus.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 rounded-lg bg-bg px-3 py-2 text-xs font-medium text-ink-muted"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
