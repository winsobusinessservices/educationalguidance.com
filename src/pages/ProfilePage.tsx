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
import { BrandLogo } from '../components/BrandLogo';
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
      <div className="mx-auto grid max-w-4xl gap-6 lg:grid-cols-[1fr_1.05fr] lg:items-stretch">
        {/* Left Informational Panel (Desktop-rich, compact on mobile) */}
        <section className="flex min-w-0 flex-col justify-between rounded-3xl bg-primary p-6 text-white sm:p-8">
          <div className="space-y-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
              <IdCard className="h-6 w-6 text-amber-300" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold leading-tight sm:text-3xl">
              Your Campus Identity, All in One Place
            </h2>
            <p className="text-sm leading-relaxed text-blue-100">
              Sign in to preview the digital student ID card, track submitted admission inquiries,
              check attendance, and review recent quiz scores.
            </p>
          </div>

          <div className="mt-8 space-y-2.5 border-t border-white/15 pt-5 text-xs text-blue-100">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>Demo credentials are pre-filled for instant preview.</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>No backend authentication — purely local session state.</span>
            </div>
          </div>
        </section>

        {/* Login Form Card */}
        <section className="min-w-0 rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-8">
          <div className="mb-6">
            <BrandLogo size="sm" subtitle="Student Portal Sign In" />
          </div>

          {/* Auth Mode Tabs */}
          <div
            role="tablist"
            aria-label="Sign in method"
            className="mb-5 grid grid-cols-2 rounded-2xl border border-border bg-surface-muted p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'password'}
              onClick={() => {
                setAuthMode('password');
                setAuthError('');
              }}
              className={`pressable min-h-10 rounded-xl text-sm font-semibold transition-all ${
                authMode === 'password'
                  ? 'bg-surface text-primary shadow-xs'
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
              className={`pressable min-h-10 rounded-xl text-sm font-semibold transition-all ${
                authMode === 'otp'
                  ? 'bg-surface text-primary shadow-xs'
                  : 'text-ink-muted'
              }`}
            >
              OTP Code
            </button>
          </div>

          {authError && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-200 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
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
                className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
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
                  className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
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
                  className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 tracking-widest text-ink placeholder:tracking-normal placeholder:text-ink-subtle focus:border-secondary"
                />
              </div>
            ) : (
              <p className="rounded-xl bg-bg px-3.5 py-2.5 text-xs text-ink-muted">
                We’ll simulate sending a one-time code to your registered mobile number.
              </p>
            )}

            <button
              type="submit"
              className="pressable hover-primary flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-white shadow-sm"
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
            className="pressable hover-surface flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-bg text-sm font-semibold text-primary"
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>One-Tap Demo Sign In</span>
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-6">
      {/* Top Profile Header + Digital ID */}
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
        {/* Student Summary Card */}
        <section className="min-w-0 overflow-hidden rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary font-heading text-lg font-bold text-white shadow-sm sm:h-16 sm:w-16 sm:text-xl">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                  Active Student · Demo
                </span>
                <h2 className="mt-1 truncate font-heading text-lg font-bold text-ink sm:text-xl">
                  {student.name}
                </h2>
                <p className="truncate text-sm text-ink-muted">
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
              className="pressable hover-surface flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-danger sm:self-start"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Contact Chips */}
          <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-medium text-ink-muted">
            <span className="flex max-w-full min-w-0 items-center gap-1.5 rounded-xl bg-bg px-3 py-2">
              <Mail className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              <span className="truncate">{student.email}</span>
            </span>
            <span className="flex max-w-full min-w-0 items-center gap-1.5 rounded-xl bg-bg px-3 py-2">
              <Phone className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              <span className="truncate">{student.phone}</span>
            </span>
          </div>

          {/* KPI Grid */}
          <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-2.5 sm:p-3.5">
              <div className="truncate text-[11px] font-medium text-ink-subtle">Attendance</div>
              <div className="mt-1 font-heading text-lg font-bold text-ink sm:text-xl">
                {student.attendancePercent}%
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-2.5 sm:p-3.5">
              <div className="truncate text-[11px] font-medium text-ink-subtle">Avg Quiz</div>
              <div className="mt-1 font-heading text-lg font-bold text-primary sm:text-xl">
                {student.avgQuizScore}%
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-2.5 sm:p-3.5">
              <div className="truncate text-[11px] font-medium text-ink-subtle">Applications</div>
              <div className="mt-1 font-heading text-lg font-bold text-secondary sm:text-xl">
                {applications.length}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Digital Student ID Card */}
        <section className="flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-primary p-5 text-white shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Digital Student ID
            </div>
            <button
              type="button"
              onClick={() => setShowIdBack((b) => !b)}
              className="pressable rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold text-white"
            >
              {showIdBack ? 'Show Front' : 'Show Back'}
            </button>
          </div>

          {!showIdBack ? (
            <div className="mt-6 space-y-4">
              <div>
                <div className="font-heading text-xl font-bold">{student.name}</div>
                <div className="text-xs text-blue-100">{student.program}</div>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white/12 p-3.5 text-xs">
                <div>
                  <div className="text-blue-100/80">Roll Number</div>
                  <div className="mt-0.5 font-heading font-bold">{student.rollNo}</div>
                </div>
                <div>
                  <div className="text-blue-100/80">Valid Thru</div>
                  <div className="mt-0.5 font-heading font-bold">{student.validTill}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-3 rounded-2xl bg-white/12 p-4 text-xs text-blue-50">
              <div className="flex justify-between">
                <span className="text-blue-100/80">Section</span>
                <span className="font-semibold text-white">{student.section}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100/80">Blood Group</span>
                <span className="font-semibold text-white">{student.bloodGroup}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-100/80">Credits Completed</span>
                <span className="font-semibold text-white">
                  {student.creditsCompleted} / {student.totalCredits}
                </span>
              </div>
              <div className="border-t border-white/15 pt-2.5 text-[11px] text-blue-100/80">
                Property of Educational Guidance. Demo preview card only.
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Applications & Quiz History Side by Side */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Applications */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold text-ink">My Applications</h3>
          </div>

          <div className="mt-4 space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-bg p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate font-heading text-sm font-semibold text-ink">
                    {app.programTitle}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-subtle">
                    {app.id} · {app.submittedOn}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    app.status === 'Shortlisted'
                      ? 'bg-success-soft text-success'
                      : app.status === 'Submitted'
                        ? 'bg-secondary-soft text-secondary'
                        : 'bg-warning-soft text-warning'
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Quiz Attempts */}
        <section className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold text-ink">Recent Quiz Attempts</h3>
          </div>

          <div className="mt-4 space-y-3">
            {quizAttempts.map((item) => {
              const pct = Math.round((item.score / item.total) * 100);
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-bg p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-heading text-sm font-semibold text-ink">
                      {item.topic}
                    </div>
                    <div className="mt-0.5 text-xs text-ink-subtle">{item.date}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-surface px-3 py-1.5 font-heading text-xs font-bold text-primary shadow-xs">
                    <Award className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>
                      {item.score}/{item.total} ({pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Preferences & Help */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold text-ink">Alert Preferences</h3>
          </div>
          <div className="mt-4 space-y-3">
            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3">
              <span className="text-sm text-ink-muted">Exam schedule reminders</span>
              <input
                type="checkbox"
                checked={notifExam}
                onChange={(e) => setNotifExam(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>
            <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3">
              <span className="text-sm text-ink-muted">Admission status updates</span>
              <input
                type="checkbox"
                checked={notifAdmission}
                onChange={(e) => setNotifAdmission(e.target.checked)}
                className="h-5 w-5 accent-primary"
              />
            </label>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-surface p-5">
          <div>
            <div className="flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="font-heading text-base font-bold text-ink">Need Help?</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Contact the Educational Guidance admissions desk for demo walkthrough support or scholarship
              questions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNotify('Support desk: admissions@educationalguidance.edu (Demo)', 'info')}
            className="pressable hover-surface mt-4 min-h-11 rounded-xl border border-border bg-bg px-4 text-sm font-semibold text-primary"
          >
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
}
