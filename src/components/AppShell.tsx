import {
  Bell,
  BookOpen,
  Download,
  GraduationCap,
  LogIn,
  Search,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { COLLEGE_INFO } from '../data/mockData';
import type { PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavItem {
  id: PageId;
  path: string;
  label: string;
  shortLabel: string;
  description: string;
  icon: typeof GraduationCap;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'admissions',
    path: '/admissions',
    label: 'Admissions',
    shortLabel: 'Apply',
    description: 'Programs & intake',
    icon: GraduationCap,
  },
  {
    id: 'exams',
    path: '/exams',
    label: 'Exams & Quiz',
    shortLabel: 'Exams',
    description: 'Schedule & practice',
    icon: BookOpen,
  },
  {
    id: 'download',
    path: '/download',
    label: 'Get APK',
    shortLabel: 'App',
    description: 'Android download',
    icon: Download,
  },
  {
    id: 'profile',
    path: '/profile',
    label: 'Profile',
    shortLabel: 'Profile',
    description: 'Student portal',
    icon: UserCircle2,
  },
];

interface AppShellProps {
  onQuickApply: () => void;
  isSignedIn: boolean;
  studentName: string;
  studentRollNo: string;
  children: ReactNode;
}

export function AppShell({
  onQuickApply,
  isSignedIn,
  studentName,
  studentRollNo,
  children,
}: AppShellProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentMeta =
    NAV_ITEMS.find((item) => pathname.startsWith(item.path)) ?? NAV_ITEMS[0];

  const initials = studentName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const handleHeaderSearch = () => {
    navigate('/admissions');
    window.setTimeout(() => {
      document.getElementById('programs-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <div className="flex min-h-dvh bg-bg text-ink">
      {/* Desktop Left Sidebar Rail (>= 1024px) */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex xl:w-72">
        <div className="flex h-20 items-center px-6">
          <Link
            to="/admissions"
            className="pressable rounded-xl text-left"
            aria-label="Go to Educational Guidance Admissions"
          >
            <BrandLogo subtitle="College Admissions App" />
          </Link>
        </div>

        <nav className="flex-1 space-y-1.5 px-4 py-2" aria-label="Primary navigation">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
            Navigation
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `pressable flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-colors ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-ink-muted hover-surface'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-5 w-5 shrink-0 ${isActive ? 'text-white' : 'text-ink-subtle'}`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-heading text-sm font-semibold leading-tight">
                        {item.label}
                      </div>
                      <div
                        className={`truncate text-xs ${
                          isActive ? 'text-blue-100' : 'text-ink-subtle'
                        }`}
                      >
                        {item.description}
                      </div>
                    </div>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Sidebar Footer */}
        <div className="space-y-3 border-t border-border p-4">
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-accent-soft px-3 py-2.5 text-xs leading-relaxed text-amber-950">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Interactive demo.</strong> No data is saved to a
              server.
            </span>
          </div>

          <Link
            to="/profile"
            className="pressable hover-surface flex w-full items-center gap-3 rounded-2xl border border-border bg-bg p-3 text-left"
          >
            {isSignedIn ? (
              <>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-xs font-bold text-white">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">{studentName}</div>
                  <div className="truncate text-xs text-ink-subtle">{studentRollNo}</div>
                </div>
              </>
            ) : (
              <>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <LogIn className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">Student Sign In</div>
                  <div className="truncate text-xs text-ink-subtle">Access ID &amp; records</div>
                </div>
              </>
            )}
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Mobile Header (< 1024px) */}
        <header className="pt-safe sticky top-0 z-30 border-b border-border/70 bg-surface/95 backdrop-blur-md lg:hidden">
          <div className="flex h-16 items-center justify-between px-4">
            <Link
              to="/admissions"
              className="pressable flex min-w-0 items-center gap-3 rounded-xl text-left"
              aria-label="Go to Educational Guidance Admissions"
            >
              <img
                src="/logo.png"
                alt="Educational Guidance logo"
                className="h-10 w-10 shrink-0 rounded-full object-contain shadow-xs"
              />
              <div className="min-w-0 leading-tight">
                <div className="text-[11px] font-medium text-ink-subtle">
                  {isSignedIn ? `Hi, ${studentName.split(' ')[0]}` : 'Welcome'}
                </div>
                <div className="truncate font-heading text-[15px] font-bold tracking-tight text-ink">
                  Educational Guidance
                </div>
              </div>
            </Link>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleHeaderSearch}
                aria-label="Search programs"
                className="pressable flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg text-ink"
              >
                <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
              <Link
                to="/profile"
                aria-label="Notifications and profile"
                className="pressable relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg text-ink"
              >
                <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
                <span
                  className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-danger ring-2 ring-surface"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </header>

        {/* Desktop Top Header (>= 1024px) */}
        <header className="sticky top-0 z-20 hidden h-20 items-center justify-between border-b border-border bg-surface/95 px-8 backdrop-blur-md lg:flex">
          <div>
            <h1 className="font-heading text-xl font-bold tracking-tight text-ink">
              {currentMeta.label}
            </h1>
            <p className="text-xs text-ink-subtle">{COLLEGE_INFO.location}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/download"
              className="pressable hover-border flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-ink"
            >
              <Download className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Android APK ({COLLEGE_INFO.appVersion})</span>
            </Link>
            <button
              type="button"
              onClick={onQuickApply}
              className="pressable hover-primary flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white shadow-xs"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Apply Now</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="pb-nav-safe mx-auto w-full max-w-6xl flex-1 px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
          <div key={pathname} className="animate-page-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Thumb Bottom Navigation Bar (< 1024px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/98 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-[var(--bottom-nav-height)] max-w-lg grid-cols-4 px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                aria-label={item.label}
                className="pressable flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl"
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-[22px] w-[22px] transition-colors ${
                        isActive ? 'text-primary' : 'text-ink-subtle'
                      }`}
                      strokeWidth={isActive ? 2.3 : 1.75}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[11px] leading-none font-semibold ${
                        isActive ? 'text-primary' : 'text-ink-subtle'
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
