import {
  Award,
  Bell,
  BookOpenCheck,
  FileText,
  HelpCircle,
  IdCard,
  LogIn,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import type { ApplicationRecord, RecentQuizAttempt, StudentProfile } from '../types';

interface ProfilePageProps {
  isSignedIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  student: StudentProfile;
  applications: ApplicationRecord[];
  quizAttempts: RecentQuizAttempt[];
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

type AuthMode = 'password' | 'otp';

export function ProfilePage({
  isSignedIn,
  onSignIn,
  onSignOut,
  student,
  applications,
  quizAttempts,
  onNotify,
}: ProfilePageProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('password');
  const [identifier, setIdentifier] = useState('VIT-2025-CS042');
  const [password, setPassword] = useState('demo1234');
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [authError, setAuthError] = useState('');
  const [showIdBack, setShowIdBack] = useState(false);
  const [notifExam, setNotifExam] = useState(true);
  const [notifAdmission, setNotifAdmission] = useState(true);

  const initials = student.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const creditPct = Math.round((student.creditsCompleted / student.totalCredits) * 100);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setAuthError('Please enter your Student ID or email address.');
      return;
    }
    if (authMode === 'password' && !password.trim()) {
      setAuthError('Please enter your password.');
      return;
    }
    if (authMode === 'otp' && !otpSent) {
      setAuthError('');
      setOtpSent(true);
      onNotify('Demo OTP sent: enter any 4–6 digits to sign in.', 'info');
      return;
    }
    if (authMode === 'otp' && otpValue.trim().length < 4) {
      setAuthError('Enter at least 4 digits for the demo OTP.');
      return;
    }
    setAuthError('');
    onSignIn();
    onNotify(`Signed in as ${student.name} (Demo).`);
  };

  if (!isSignedIn) {
    return (
      <div className="mx-auto max-w-4xl">
        {/* Seamless Violet Banner + Curved White Sheet */}
        <section className="-mx-4 -mt-px bg-secondary pt-3 sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-[2rem] sm:border sm:border-border sm:bg-surface sm:pt-0 sm:shadow-xs">
          <div className="grid sm:grid-cols-1 lg:grid-cols-[0.95fr_1.1fr]">
            {/* Left Info Panel (Desktop Violet Panel, subtle banner on Mobile) */}
            <div className="hidden flex-col justify-between bg-secondary p-8 text-white lg:flex">
              <div className="space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                  <IdCard className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-3xl font-bold leading-tight">
                  Your Campus Identity, All in One Place
                </h2>
                <p className="text-sm leading-relaxed text-violet-100">
                  Sign in to preview the digital student ID card, track submitted admission
                  inquiries, check attendance, and review recent quiz scores.
                </p>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/20 pt-5 text-xs text-violet-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-mint" aria-hidden="true" />
                  <span>Demo credentials are pre-filled for instant preview.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>No backend authentication — purely local session state.</span>
                </div>
              </div>
            </div>

            {/* Login Form Sheet */}
            <div className="min-w-0 rounded-t-[2rem] bg-surface px-5 pt-6 pb-7 sm:rounded-t-none sm:p-8">
              <div className="mb-6 flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-1.5 shadow-[0_2px_10px_-4px_rgba(24,24,27,0.12)]">
                  <img
                    src="/logo.png"
                    alt="Educational Guidance logo"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-heading text-xl font-bold tracking-tight text-ink">
                    Student Sign In
                  </h2>
                  <p className="truncate text-xs font-medium text-ink-subtle">
                    Educational Guidance Portal · Demo
                  </p>
                </div>
              </div>

              {/* Pill Auth Mode Switcher */}
              <div
                role="tablist"
                aria-label="Sign in method"
                className="mb-5 grid grid-cols-2 rounded-full border border-border bg-bg p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'password'}
                  onClick={() => {
                    setAuthMode('password');
                    setAuthError('');
                  }}
                  className={`pressable min-h-10 rounded-full text-sm font-semibold transition-all ${
                    authMode === 'password'
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-ink-muted'
                  }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'otp'}
                  onClick={() => {
                    setAuthMode('otp');
                    setAuthError('');
                  }}
                  className={`pressable min-h-10 rounded-full text-sm font-semibold transition-all ${
                    authMode === 'otp' ? 'bg-primary text-white shadow-xs' : 'text-ink-muted'
                  }`}
                >
                  OTP Code
                </button>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="mb-4 rounded-2xl border border-red-200 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
                >
                  {authError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="login-id"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Student ID or Email
                  </label>
                  <input
                    id="login-id"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="VIT-2025-CS042"
                    className="h-12 w-full rounded-2xl border border-border bg-surface px-4 text-ink placeholder:text-ink-subtle focus:border-secondary"
                  />
                </div>

                {authMode === 'password' ? (
                  <div>
                    <label
                      htmlFor="login-password"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Password
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="h-12 w-full rounded-2xl border border-border bg-surface px-4 text-ink placeholder:text-ink-subtle focus:border-secondary"
                    />
                  </div>
                ) : otpSent ? (
                  <div>
                    <label
                      htmlFor="login-otp"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Enter Demo OTP
                    </label>
                    <input
                      id="login-otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={otpValue}
                      onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                      placeholder="e.g. 123456"
                      className="h-12 w-full rounded-2xl border border-border bg-surface px-4 tracking-widest text-ink placeholder:tracking-normal placeholder:text-ink-subtle focus:border-secondary"
                    />
                  </div>
                ) : (
                  <p className="rounded-2xl bg-secondary-soft px-4 py-3 text-xs font-medium text-ink">
                    We’ll simulate sending a one-time code to your registered mobile number.
                  </p>
                )}

                <button
                  type="submit"
                  className="pressable hover-primary flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-primary font-heading text-sm font-bold text-white shadow-sm"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {authMode === 'otp' && !otpSent ? 'Send Demo OTP' : 'Sign In to Portal'}
                  </span>
                </button>
              </form>

              <div className="my-5 flex items-center gap-3 text-xs text-ink-subtle">
                <span className="h-px flex-1 bg-border" />
                <span>or quick preview</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <button
                type="button"
                onClick={() => {
                  onSignIn();
                  onNotify(`Signed in as ${student.name} (Demo).`);
                }}
                className="pressable hover-surface flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f2f2f7] font-heading text-sm font-semibold text-ink"
              >
                <Sparkles className="h-4 w-4 text-secondary" aria-hidden="true" />
                <span>One-Tap Demo Sign In</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Seamless Violet Banner + Curved White Student Identity Sheet */}
      <section className="-mx-4 -mt-px bg-secondary pt-3 sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-[2rem] sm:pt-8">
        <div className="min-w-0 rounded-t-[2rem] bg-surface px-5 pt-6 pb-6 sm:rounded-t-[2.25rem] sm:px-7 sm:pt-7 sm:pb-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary font-heading text-xl font-bold text-white shadow-xs">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex rounded-full bg-mint-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                  Active Student · Demo
                </span>
                <h2 className="mt-1 truncate font-heading text-xl font-bold text-ink">
                  {student.name}
                </h2>
                <p className="truncate text-xs font-medium text-ink-subtle sm:text-sm">
                  {student.rollNo} · {student.semester}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onSignOut();
                onNotify('Signed out of demo profile.', 'info');
              }}
              className="pressable hover-surface flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#f2f2f7] px-5 text-sm font-semibold text-danger sm:self-center"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Contact Chips */}
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-medium text-ink-muted">
            <span className="flex max-w-full min-w-0 items-center gap-1.5 rounded-full bg-bg px-3.5 py-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              <span className="truncate">{student.email}</span>
            </span>
            <span className="flex max-w-full min-w-0 items-center gap-1.5 rounded-full bg-bg px-3.5 py-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              <span className="truncate">{student.phone}</span>
            </span>
          </div>
        </div>
      </section>

      {/* 4-Column Stat Pills (Matching Admissions & Exams style) */}
      <section className="grid grid-cols-4 gap-2.5 sm:gap-4">
        <div className="min-w-0 rounded-2xl border border-border bg-surface px-2 py-3.5 text-center shadow-xs sm:px-4">
          <div className="truncate text-[10px] font-medium text-ink-subtle sm:text-xs">
            Attend.
          </div>
          <div className="mt-1 truncate font-heading text-base font-bold text-ink sm:text-xl">
            {student.attendancePercent}%
          </div>
        </div>
        <div className="min-w-0 rounded-2xl bg-secondary px-2 py-3.5 text-center text-white shadow-xs sm:px-4">
          <div className="truncate text-[10px] font-medium text-violet-100 sm:text-xs">
            Avg Quiz
          </div>
          <div className="mt-1 truncate font-heading text-base font-bold sm:text-xl">
            {student.avgQuizScore}%
          </div>
        </div>
        <div className="min-w-0 rounded-2xl border border-border bg-surface px-2 py-3.5 text-center shadow-xs sm:px-4">
          <div className="truncate text-[10px] font-medium text-ink-subtle sm:text-xs">Apps</div>
          <div className="mt-1 truncate font-heading text-base font-bold text-ink sm:text-xl">
            {applications.length}
          </div>
        </div>
        <div className="min-w-0 rounded-2xl border border-border bg-surface px-2 py-3.5 text-center shadow-xs sm:px-4">
          <div className="truncate text-[10px] font-medium text-ink-subtle sm:text-xs">
            Credits
          </div>
          <div className="mt-1 truncate font-heading text-base font-bold text-ink sm:text-xl">
            {student.creditsCompleted}
          </div>
        </div>
      </section>

      {/* Interactive Digital Student ID Card */}
      <section className="min-w-0 overflow-hidden rounded-3xl bg-primary p-5 text-white shadow-sm sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-warning">
            Digital Student ID
          </span>
          <button
            type="button"
            onClick={() => setShowIdBack((b) => !b)}
            className="pressable rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            {showIdBack ? 'Show Front' : 'Show Back'}
          </button>
        </div>

        {!showIdBack ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-[1.2fr_1fr] sm:items-end">
            <div className="min-w-0">
              <div className="truncate font-heading text-xl font-bold sm:text-2xl">
                {student.name}
              </div>
              <div className="mt-0.5 truncate text-xs text-zinc-300 sm:text-sm">
                {student.program}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white/10 p-3.5 text-xs">
              <div>
                <div className="text-zinc-400">Roll Number</div>
                <div className="mt-0.5 truncate font-heading font-bold">{student.rollNo}</div>
              </div>
              <div>
                <div className="text-zinc-400">Valid Thru</div>
                <div className="mt-0.5 truncate font-heading font-bold">{student.validTill}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-3 gap-3 rounded-2xl bg-white/10 p-4 text-xs">
              <div>
                <div className="text-zinc-400">Section</div>
                <div className="mt-0.5 font-heading font-bold text-white">{student.section}</div>
              </div>
              <div>
                <div className="text-zinc-400">Blood Group</div>
                <div className="mt-0.5 font-heading font-bold text-white">
                  {student.bloodGroup}
                </div>
              </div>
              <div>
                <div className="text-zinc-400">Credits</div>
                <div className="mt-0.5 font-heading font-bold text-white">
                  {student.creditsCompleted}/{student.totalCredits}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-semibold text-zinc-300">
                <span>Degree Progress</span>
                <span>{creditPct}%</span>
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded-full border border-white/25 bg-white/10 p-0.5">
                <div
                  className="striped-mint h-full rounded-full"
                  style={{ width: `${creditPct}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Applications & Quiz History Side by Side */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Applications */}
        <section className="min-w-0 space-y-3">
          <h3 className="font-heading text-lg font-bold tracking-tight text-ink">
            My Applications
          </h3>

          <div className="space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="flex items-center gap-3.5 rounded-3xl border border-border bg-surface p-4 shadow-xs"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-heading text-sm font-bold text-ink">
                    {app.programTitle}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-ink-subtle">
                    {app.id} · {app.submittedOn}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    app.status === 'Shortlisted'
                      ? 'bg-mint-soft text-success'
                      : app.status === 'Submitted'
                        ? 'bg-secondary-soft text-secondary'
                        : 'bg-accent-soft text-warning'
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Quiz Attempts */}
        <section className="min-w-0 space-y-3">
          <h3 className="font-heading text-lg font-bold tracking-tight text-ink">
            Recent Quiz Attempts
          </h3>

          <div className="space-y-3">
            {quizAttempts.map((item) => {
              const pct = Math.round((item.score / item.total) * 100);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 rounded-3xl border border-border bg-surface p-4 shadow-xs"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint-soft text-success">
                    <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-heading text-sm font-bold text-ink">
                      {item.topic}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-ink-subtle">{item.date}</div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-3 py-1 font-heading text-[11px] font-bold text-warning">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.score}/{item.total} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Alert Preferences & Help */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="min-w-0 rounded-3xl border border-border bg-surface p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-warning">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-base font-bold text-ink">Alert Preferences</h3>
          </div>
          <div className="mt-4 space-y-2.5">
            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl bg-bg px-3.5">
              <span className="text-sm font-medium text-ink">Exam schedule reminders</span>
              <input
                type="checkbox"
                checked={notifExam}
                onChange={(e) => setNotifExam(e.target.checked)}
                className="h-5 w-5 accent-secondary"
              />
            </label>
            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-2xl bg-bg px-3.5">
              <span className="text-sm font-medium text-ink">Admission status updates</span>
              <input
                type="checkbox"
                checked={notifAdmission}
                onChange={(e) => setNotifAdmission(e.target.checked)}
                className="h-5 w-5 accent-secondary"
              />
            </label>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-border bg-surface p-5 shadow-xs">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-base font-bold text-ink">Need Help?</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Contact the Educational Guidance admissions desk for demo walkthrough support or
              scholarship questions.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNotify('Support desk: admissions@educationalguidance.edu (Demo)', 'info')
            }
            className="pressable hover-surface mt-4 min-h-11 rounded-full bg-[#f2f2f7] px-5 font-heading text-sm font-semibold text-ink"
          >
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
}
