import {
  ArrowUpDown,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MoreVertical,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ADMISSION_FAQS,
  ADMISSION_STEPS,
  CAMPUS_STATS,
  COLLEGE_INFO,
  PROGRAMS,
} from "../data/mockData";
import type { ApplicationRecord, Program, ProgramLevel } from "../types";

const FILTER_LEVELS: ProgramLevel[] = [
  "All",
  "Undergraduate",
  "Postgraduate",
  "Diploma",
];

const FAQ_TINTS = [
  "bg-mint-soft text-success",
  "bg-secondary-soft text-secondary",
  "bg-accent-soft text-warning",
  "bg-surface-muted text-ink-muted",
];

interface AdmissionsPageProps {
  onApplicationSubmit: (record: ApplicationRecord) => void;
  onNotify: (text: string, tone?: "success" | "info") => void;
  activeProgram: Program | null;
  onSelectProgram: (program: Program | null) => void;
}

export function AdmissionsPage({
  onApplicationSubmit,
  onNotify,
  activeProgram,
  onSelectProgram,
}: AdmissionsPageProps) {
  const [selectedLevel, setSelectedLevel] = useState<ProgramLevel>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [sortBySeats, setSortBySeats] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Inquiry form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formScore, setFormScore] = useState("");
  const [formError, setFormError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PROGRAMS.filter((prog) => {
      const matchesLevel =
        selectedLevel === "All" || prog.level === selectedLevel;
      const matchesQuery =
        !q ||
        prog.title.toLowerCase().includes(q) ||
        prog.department.toLowerCase().includes(q) ||
        prog.code.toLowerCase().includes(q);
      return matchesLevel && matchesQuery;
    });

    if (sortBySeats) {
      return [...list].sort((a, b) => a.seatsLeft - b.seatsLeft);
    }
    return list;
  }, [selectedLevel, searchQuery, sortBySeats]);

  const openInquiry = (program: Program) => {
    onSelectProgram(program);
    setSubmittedRef(null);
    setFormError("");
  };

  const closeInquiry = () => {
    onSelectProgram(null);
    setFormError("");
    setSubmittedRef(null);
  };

  // Lock background scroll and allow Escape to dismiss while dialog is open
  useEffect(() => {
    if (!activeProgram) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onSelectProgram(null);
        setFormError("");
        setSubmittedRef(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProgram, onSelectProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProgram) return;

    if (!formName.trim() || !formEmail.trim() || !formPhone.trim()) {
      setFormError(
        "Please fill in your full name, email address, and phone number.",
      );
      return;
    }
    if (!formEmail.includes("@")) {
      setFormError("Please enter a valid email address.");
      return;
    }

    const refId = `APP-2026-${Math.floor(5000 + Math.random() * 4900)}`;
    setFormError("");
    setSubmittedRef(refId);

    onApplicationSubmit({
      id: refId,
      programTitle: activeProgram.title,
      submittedOn: "Just now (Demo)",
      status: "Submitted",
    });
    onNotify(`Demo application ${refId} created.`);

    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormScore("");
  };

  const getSeatBadgeClass = (seats: number) => {
    if (seats <= 10) return "bg-secondary-soft text-secondary";
    if (seats <= 16) return "bg-accent text-warning";
    return "bg-secondary-soft text-secondary";
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Seamless Blended Top Banner + Full-Bleed Curved White Sheet */}
      <section className="-mx-4 -mt-px bg-secondary pt-3 sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-[2rem] sm:pt-8">
        <div className="rounded-t-[2rem] bg-surface px-5 pt-6 pb-6 sm:rounded-t-[2.25rem] sm:px-7 sm:pt-7 sm:pb-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-1.5 shadow-[0_2px_10px_-4px_rgba(24,24,27,0.12)] sm:h-[72px] sm:w-[72px]">
                <img
                  src="/logo.png"
                  alt="Educational Guidance logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate font-heading text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {COLLEGE_INFO.name}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-ink-subtle sm:text-sm">
                  2026–27 Intake · Demo
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:shrink-0">
              <button
                type="button"
                onClick={() => openInquiry(PROGRAMS[0])}
                className="pressable hover-surface min-h-12 rounded-full bg-[#f2f2f7] px-6 font-heading text-sm font-semibold text-ink transition-colors"
              >
                Quick Apply
              </button>
              <a
                href="#programs-section"
                className="pressable hover-surface flex min-h-12 items-center justify-center rounded-full bg-[#f2f2f7] px-6 font-heading text-sm font-semibold text-ink transition-colors"
              >
                Browse Tracks
              </a>
            </div>
          </div>

          {/* About Snippet */}
          <div className="mt-6 space-y-1">
            <h3 className="font-heading text-sm font-bold text-ink">About</h3>
            <h4 className="font-heading text-sm font-semibold text-ink">Start Your Degree</h4>
            <p className="max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
              Explore industry-aligned UG, PG, and diploma programs. Apply in under 3 minutes — no
              paperwork required for this demo.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Explorer + Admission Steps side-by-side on Desktop */}
      <div className="grid gap-7 xl:grid-cols-[1.25fr_0.95fr] xl:items-start">
        {/* Programs Column (Screen 1 Style) */}
        <section
          id="programs-section"
          className="min-w-0 scroll-mt-24 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-xl font-bold tracking-tight text-ink">
              Programs
            </h3>
            <button
              type="button"
              onClick={() => setShowSearch((v) => !v)}
              aria-label="Toggle program search"
              className={`pressable flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                showSearch || searchQuery
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-ink"
              }`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {showSearch && (
            <div className="relative animate-page-enter">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search program name or code..."
                aria-label="Search programs"
                enterKeyHint="search"
                className="h-12 w-full rounded-2xl border border-border bg-surface pr-10 pl-10 text-ink placeholder:text-ink-subtle focus:border-secondary"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="pressable absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-subtle"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* Pill Filter Chips */}
          <div
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-0.5 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Filter programs by degree level"
          >
            {FILTER_LEVELS.map((level) => {
              const active = selectedLevel === level;
              const shortLabel =
                level === "Undergraduate"
                  ? "Undergrad"
                  : level === "Postgraduate"
                    ? "Postgrad"
                    : level;
              return (
                <button
                  key={level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLevel(level)}
                  className={`pressable min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-primary text-white shadow-xs"
                      : "border border-border bg-surface text-ink hover-border"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {/* Utility Row: Filters | Sort by */}
          <div className="flex items-center justify-between px-0.5 text-xs font-semibold text-ink-muted">
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-ink-subtle"
                aria-hidden="true"
              />
              {filteredPrograms.length} tracks
            </span>
            <button
              type="button"
              onClick={() => setSortBySeats((s) => !s)}
              className={`pressable flex items-center gap-1.5 rounded-lg px-2 py-1 ${
                sortBySeats
                  ? "bg-secondary-soft text-secondary"
                  : "text-ink-muted"
              }`}
            >
              <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{sortBySeats ? "Filling fastest" : "Sort by seats"}</span>
            </button>
          </div>

          {/* Rounded Program Cards with Diagonal-Striped Mint Progress Bar */}
          {filteredPrograms.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border-strong bg-surface p-10 text-center">
              <GraduationCap
                className="mx-auto h-10 w-10 text-ink-subtle"
                aria-hidden="true"
              />
              <h4 className="mt-3 font-heading text-base font-semibold text-ink">
                No matching programs found
              </h4>
              <p className="mt-1 text-sm text-ink-muted">
                Try clearing your search or switching to “All” tracks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedLevel("All");
                  setSearchQuery("");
                }}
                className="pressable mt-4 min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredPrograms.map((program) => {
                const filledPercent = Math.round(
                  ((program.totalSeats - program.seatsLeft) /
                    program.totalSeats) *
                    100,
                );
                return (
                  <article
                    key={program.id}
                    onClick={() => openInquiry(program)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ")
                        openInquiry(program);
                    }}
                    className="pressable hover-lift min-w-0 rounded-3xl border border-border bg-surface p-5 shadow-xs transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${getSeatBadgeClass(
                          program.seatsLeft,
                        )}`}
                      >
                        {program.seatsLeft} seats left
                      </span>
                      <span className="text-[11px] font-semibold text-ink-subtle">
                        {filledPercent}% filled
                      </span>
                    </div>

                    <h4 className="mt-3 font-heading text-[17px] font-bold leading-snug text-ink">
                      {program.title}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-ink-subtle">
                      {program.code} · {program.department}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-ink-muted">
                      <span className="flex items-center gap-1.5">
                        <Calendar
                          className="h-3.5 w-3.5 text-ink-subtle"
                          aria-hidden="true"
                        />
                        Due {program.deadline}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Award
                          className="h-3.5 w-3.5 text-ink-subtle"
                          aria-hidden="true"
                        />
                        {program.annualFee}
                      </span>
                    </div>

                    {/* Signature Diagonal-Striped Mint Progress Bar */}
                    <div className="striped-track mt-4 h-4 w-full overflow-hidden rounded-full border border-ink/25 p-0.5">
                      <div
                        className="striped-mint h-full rounded-full transition-all duration-300"
                        style={{ width: `${Math.max(18, filledPercent)}%` }}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Right Column: Admission Steps Timeline (Screen 2 Style) */}
        <section className="min-w-0 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-xl font-bold tracking-tight text-ink">
              Admission Steps
            </h3>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-ink-muted">
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          {/* 4-Column Stat Pills (Screen 2 Style — 2nd card highlighted in Violet) */}
          <section className="grid grid-cols-4 gap-2.5 sm:gap-4">
            {CAMPUS_STATS.map((stat, idx) => {
              const isHighlight = idx === 1;
              return (
                <div
                  key={stat.label}
                  className={`min-w-0 rounded-2xl px-2 py-3.5 text-center shadow-xs sm:px-4 sm:py-4 ${
                    isHighlight
                      ? "bg-secondary text-white"
                      : "border border-border bg-surface text-ink"
                  }`}
                >
                  <div
                    className={`truncate text-[10px] font-medium sm:text-xs ${
                      isHighlight ? "text-violet-100" : "text-ink-subtle"
                    }`}
                  >
                    {stat.label === "Programs"
                      ? "Tracks"
                      : stat.label === "Scholarships"
                        ? "Aid Pool"
                        : stat.label === "Placement"
                          ? "Placed"
                          : stat.label}
                  </div>
                  <div className="mt-1 truncate font-heading text-base font-bold tracking-tight sm:text-xl">
                    {stat.value}
                  </div>
                </div>
              );
            })}
          </section>

          <div className="space-y-3">
            {ADMISSION_STEPS.map((step) => {
              const isHighlighted = step.step === 2;
              return (
                <div key={step.step}>
                  {isHighlighted && (
                    <div className="mb-1.5 px-1 text-xs font-semibold text-ink-subtle">
                      Next
                    </div>
                  )}
                  <div
                    className={`flex gap-4 rounded-3xl p-5 shadow-xs ${
                      isHighlighted
                        ? "bg-mint text-ink"
                        : "border border-border bg-surface text-ink"
                    }`}
                  >
                    <div className="flex w-14 shrink-0 flex-col items-center">
                      <span className="font-heading text-xs font-bold">
                        Step {step.step}
                      </span>
                      <span
                        className={`my-1.5 w-px flex-1 border-l border-dashed ${
                          isHighlighted
                            ? "border-ink/40"
                            : "border-border-strong"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-[11px] font-medium ${
                          isHighlighted ? "text-ink/80" : "text-ink-subtle"
                        }`}
                      >
                        {step.duration}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 py-0.5">
                      <h4 className="font-heading text-base font-bold leading-snug">
                        {step.title}
                      </h4>
                      <p
                        className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                          isHighlighted ? "text-ink/80" : "text-ink-muted"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Quick Answers List (Screen 3 Style with Tinted Circle Icons) */}
      <section className="space-y-3.5">
        <h3 className="font-heading text-lg font-bold tracking-tight text-ink">
          Quick Answers
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {ADMISSION_FAQS.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            const Icon = idx % 2 === 0 ? Award : BookOpen;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-3xl border border-border bg-surface shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="pressable flex min-h-16 w-full items-center gap-3.5 p-4 text-left"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                      FAQ_TINTS[idx % FAQ_TINTS.length]
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-heading text-sm font-bold text-ink">
                      {faq.question}
                    </div>
                    <div className="truncate text-xs text-ink-subtle">
                      {isOpen ? "Tap to collapse" : "Tap to read details"}
                    </div>
                  </div>
                  <MoreVertical
                    className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform ${
                      isOpen ? "rotate-90 text-secondary" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-border/70 bg-bg/60 px-5 py-3.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Sheet (mobile) / Centered Modal (desktop) rendered in portal */}
      {activeProgram &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-title"
          >
            <div
              className="animate-backdrop fixed inset-0 bg-ink/50 backdrop-blur-[2px]"
              onClick={closeInquiry}
              aria-hidden="true"
            />

            <div className="animate-sheet-enter sheet-scroll relative z-10 max-h-[90dvh] w-full rounded-t-3xl bg-surface p-5 pb-[calc(1.25rem+var(--safe-bottom))] shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-6">
              <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-border-strong sm:hidden" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold tracking-wide text-secondary uppercase">
                    Demo Application · {activeProgram.code}
                  </span>
                  <h3
                    id="inquiry-title"
                    className="mt-0.5 font-heading text-lg font-bold leading-snug text-ink"
                  >
                    {activeProgram.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeInquiry}
                  aria-label="Close application form"
                  className="pressable hover-surface flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {submittedRef ? (
                <div className="mt-6 space-y-4 py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint-soft text-success">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold text-ink">
                      Application Submitted!
                    </h4>
                    <p className="mt-1 text-sm text-ink-muted">
                      This is a demo preview — no data left your device. Your
                      temporary reference ID:
                    </p>
                    <div className="mt-3 inline-flex rounded-xl border border-border bg-bg px-4 py-2 font-heading text-base font-bold tracking-wide text-secondary">
                      {submittedRef}
                    </div>
                  </div>
                  <p className="text-xs text-ink-subtle">
                    You can view this record under the Profile tab during this
                    session.
                  </p>
                  <button
                    type="button"
                    onClick={closeInquiry}
                    className="pressable hover-primary min-h-12 w-full rounded-full bg-primary text-sm font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-5 space-y-4"
                  noValidate
                >
                  <div className="rounded-2xl bg-secondary-soft px-3.5 py-2.5 text-xs text-ink">
                    <strong>Eligibility:</strong> {activeProgram.eligibility}
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-red-200 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
                    >
                      {formError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="app-name"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      autoComplete="name"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Riya Sharma"
                      className="h-12 w-full rounded-2xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="app-email"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        placeholder="riya@example.com"
                        className="h-12 w-full rounded-2xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="app-phone"
                        className="mb-1.5 block text-sm font-semibold text-ink"
                      >
                        Mobile Number <span className="text-danger">*</span>
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="h-12 w-full rounded-2xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="app-score"
                      className="mb-1.5 block text-sm font-semibold text-ink"
                    >
                      Latest Academic Score (Optional)
                    </label>
                    <input
                      id="app-score"
                      type="text"
                      value={formScore}
                      onChange={(e) => setFormScore(e.target.value)}
                      placeholder="e.g. 88% in 12th Grade"
                      className="h-12 w-full rounded-2xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-secondary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="pressable hover-primary min-h-12 w-full rounded-full bg-primary text-sm font-bold text-white shadow-sm"
                  >
                    Submit Demo Inquiry
                  </button>
                  <p className="text-center text-xs text-ink-subtle">
                    Static preview mode — nothing is sent or stored externally.
                  </p>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
