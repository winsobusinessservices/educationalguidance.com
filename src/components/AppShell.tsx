import {
  Bell,
  Calendar,
  Download,
  FileText,
  GraduationCap,
  LayoutGrid,
  LogIn,
  ShieldCheck,
  User,
} from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { COLLEGE_INFO } from "../data/mockData";
import type { PageId } from "../types";
import { BrandLogo } from "./BrandLogo";

interface NavItem {
  id: PageId;
  path: string;
  label: string;
  description: string;
  icon: typeof LayoutGrid;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "admissions",
    path: "/admissions",
    label: "Admissions",
    description: "Programs & intake",
    icon: LayoutGrid,
  },
  {
    id: "exams",
    path: "/exams",
    label: "Exams & Quiz",
    description: "Schedule & practice",
    icon: Calendar,
  },
  {
    id: "download",
    path: "/download",
    label: "Get APK",
    description: "Android download",
    icon: FileText,
  },
  {
    id: "profile",
    path: "/profile",
    label: "Profile",
    description: "Student portal",
    icon: User,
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
  const currentMeta =
    NAV_ITEMS.find((item) => pathname.startsWith(item.path)) ?? NAV_ITEMS[0];
  const isAdmissions = pathname.startsWith('/admissions');
  const isProfile = pathname.startsWith('/profile');
  const hasVioletHeader = isAdmissions || isProfile;

  const initials = studentName
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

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
            <BrandLogo subtitle="2026–27 Intake Demo" />
          </Link>
        </div>

        <nav
          className="flex-1 space-y-1.5 px-4 py-2"
          aria-label="Primary navigation"
        >
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
            Menu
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
                      ? "bg-primary text-white shadow-sm"
                      : "text-ink-muted hover-surface"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        isActive
                          ? "bg-white text-primary"
                          : "bg-surface-muted text-ink-subtle"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-heading text-sm font-semibold leading-tight">
                        {item.label}
                      </div>
                      <div
                        className={`truncate text-xs ${
                          isActive ? "text-zinc-300" : "text-ink-subtle"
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
          <div className="flex items-start gap-2.5 rounded-2xl border border-violet-200 bg-secondary-soft px-3 py-2.5 text-xs leading-relaxed text-ink">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
              aria-hidden="true"
            />
            <span>
              <strong className="font-semibold">Interactive demo.</strong> No
              data is saved to a server.
            </span>
          </div>

          <Link
            to="/profile"
            className="pressable hover-surface flex w-full items-center gap-3 rounded-2xl border border-border bg-bg p-3 text-left"
          >
            {isSignedIn ? (
              <>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary font-heading text-xs font-bold text-white">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">
                    {studentName}
                  </div>
                  <div className="truncate text-xs text-ink-subtle">
                    {studentRollNo}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-soft text-secondary">
                  <LogIn className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">
                    Student Sign In
                  </div>
                  <div className="truncate text-xs text-ink-subtle">
                    Access ID &amp; records
                  </div>
                </div>
              </>
            )}
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Mobile Header (< 1024px) — matches reference style (violet on Admissions) */}
        <header
          className={`pt-safe sticky top-0 z-30 transition-colors lg:hidden ${
            hasVioletHeader
              ? "bg-secondary text-white"
              : "border-b border-border/70 bg-bg/95 text-ink backdrop-blur-md"
          }`}
        >
          <div className="flex h-16 items-center justify-between px-4">
            <h1 className="font-heading text-xl font-bold tracking-tight">
              {currentMeta.label}
            </h1>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onQuickApply}
                aria-label="Quick apply"
                className="pressable flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-xs"
              >
                <GraduationCap
                  className="h-[18px] w-[18px]"
                  aria-hidden="true"
                />
              </button>
              <Link
                to="/profile"
                aria-label="Notifications and profile"
                className="pressable relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-xs"
              >
                <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
                <span
                  className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-secondary"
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
              className="pressable hover-border flex h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-ink"
            >
              <Download className="h-4 w-4 text-secondary" aria-hidden="true" />
              <span>Android APK ({COLLEGE_INFO.appVersion})</span>
            </Link>
            <button
              type="button"
              onClick={onQuickApply}
              className="pressable hover-primary flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-xs"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Apply Now</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main
          className={`pb-nav-safe mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8 lg:pt-8 ${
            hasVioletHeader ? "pt-0" : "pt-4 sm:pt-6"
          }`}
        >
          <div key={pathname} className="animate-page-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Signature Floating Dark Charcoal Pill Dock (< 1024px) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(0.85rem+var(--safe-bottom))] z-40 flex justify-center px-4 lg:hidden"
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-[#18181b] p-2 shadow-[0_14px_32px_-8px_rgba(24,24,27,0.45)]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.id}
                to={item.path}
                aria-label={item.label}
                className="pressable flex items-center justify-center rounded-full"
              >
                {({ isActive }) => (
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-all ${
                      isActive
                        ? "bg-white text-[#18181b] shadow-sm"
                        : "text-zinc-300"
                    }`}
                  >
                    <Icon
                      className="h-5 w-5"
                      strokeWidth={isActive ? 2.2 : 1.8}
                      aria-hidden="true"
                    />
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
