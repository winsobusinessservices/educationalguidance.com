import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Palette,
  Rocket,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ADMISSION_FAQS,
  ADMISSION_STEPS,
  PROGRAMS,
} from '../data/mockData';
import type { ApplicationRecord, Program, ProgramLevel } from '../types';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: '2026–27 Open',
    meta: 'Admissions · Apply in 3 mins',
    title: 'Start Your Degree at Educational Guidance',
    cta: 'Quick Apply',
  },
  {
    id: 'slide-2',
    badge: 'Scholarships',
    meta: 'Merit Pool · ₹2.5 Cr Available',
    title: 'Up to 50% Tuition Waivers for Top Scorers',
    cta: 'Check Eligibility',
  },
  {
    id: 'slide-3',
    badge: 'Practice Quiz',
    meta: 'Aptitude Test · 5 Min Warmup',
    title: 'Prepare Online with Interactive Mock Quizzes',
    cta: 'Take Quiz',
  },
];

const SCHOOL_TABS = ['All', 'Computing', 'Management', 'Design'] as const;
type SchoolTab = (typeof SCHOOL_TABS)[number];

interface AdmissionsPageProps {
  onApplicationSubmit: (record: ApplicationRecord) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
  activeProgram: Program | null;
  onSelectProgram: (program: Program | null) => void;
}

export function AdmissionsPage({
  onApplicationSubmit,
  onNotify,
  activeProgram,
  onSelectProgram,
}: AdmissionsPageProps) {
  const [heroSlide, setHeroSlide] = useState(0);
  const [selectedLevel, setSelectedLevel] = useState<ProgramLevel>('All');
  const [selectedSchool, setSelectedSchool] = useState<SchoolTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Inquiry form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formScore, setFormScore] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROGRAMS.filter((prog) => {
      const matchesLevel = selectedLevel === 'All' || prog.level === selectedLevel;
      const matchesSchool =
        selectedSchool === 'All' ||
        prog.department.toLowerCase().includes(selectedSchool.toLowerCase());
      const matchesQuery =
        !q ||
        prog.title.toLowerCase().includes(q) ||
        prog.department.toLowerCase().includes(q) ||
        prog.code.toLowerCase().includes(q);
      return matchesLevel && matchesSchool && matchesQuery;
    });
  }, [selectedLevel, selectedSchool, searchQuery]);

  const openInquiry = (program: Program) => {
    onSelectProgram(program);
    setSubmittedRef(null);
    setFormError('');
  };

  const closeInquiry = () => {
    onSelectProgram(null);
    setFormError('');
    setSubmittedRef(null);
  };

  // Lock background scroll and allow Escape to dismiss while dialog is open
  useEffect(() => {
    if (!activeProgram) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelectProgram(null);
        setFormError('');
        setSubmittedRef(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProgram, onSelectProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProgram) return;

    if (!formName.trim() || !formEmail.trim() || !formPhone.trim()) {
      setFormError('Please fill in your full name, email address, and phone number.');
      return;
    }
    if (!formEmail.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const refId = `APP-2026-${Math.floor(5000 + Math.random() * 4900)}`;
    setFormError('');
    setSubmittedRef(refId);

    onApplicationSubmit({
      id: refId,
      programTitle: activeProgram.title,
      submittedOn: 'Just now (Demo)',
      status: 'Submitted',
    });
    onNotify(`Demo application ${refId} created.`);

    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormScore('');
  };

  const activeSlide = HERO_SLIDES[heroSlide];

  const getProgramIcon = (dept: string) => {
    if (dept.includes('Computing')) return Briefcase;
    if (dept.includes('Design')) return Palette;
    if (dept.includes('Management')) return Award;
    return BookOpen;
  };

  return (
    <div className="space-y-6 lg:space-y-7">
      {/* Top Hero Row: Carousel Banner + Admissions Stats Card side-by-side on Desktop */}
      <section className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Hero Carousel Banner */}
        <div className="flex flex-col">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold tracking-tight text-ink">Admissions</h2>
            <a
              href="#programs-section"
              className="text-xs font-semibold text-primary hover:underline"
            >
              View all
            </a>
          </div>

          <div
            onClick={() => openInquiry(PROGRAMS[0])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') openInquiry(PROGRAMS[0]);
            }}
            className="pressable relative flex min-h-[210px] flex-1 flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#5270a3] via-[#3f5c8f] to-[#324a74] p-5 text-white shadow-sm sm:min-h-[235px] sm:p-7"
          >
            {/* Subtle decorative geometric circles matching the reference style */}
            <div
              className="pointer-events-none absolute -top-10 -right-8 h-48 w-48 rounded-full bg-white/10"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-20 -bottom-16 h-44 w-44 rounded-full bg-white/8"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute top-12 left-1/3 h-28 w-28 rounded-full bg-white/5"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {activeSlide.badge}
              </span>
              <span className="hidden rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-primary-deep sm:inline-flex">
                94% Placed
              </span>
            </div>

            <div className="relative mt-8 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-100">
                <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                <span>{activeSlide.meta}</span>
              </div>
              <h3 className="max-w-md font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-[26px]">
                {activeSlide.title}
              </h3>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show slide ${idx + 1}: ${slide.badge}`}
                onClick={() => setHeroSlide(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  heroSlide === idx ? 'w-5 bg-primary' : 'w-1.5 bg-border-strong'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Admissions Stats + Quick Category Switcher Card (Left Phone Style) */}
        <div className="flex flex-col">
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold tracking-tight text-ink">
              Academic Tracks
            </h2>
            <span className="text-xs font-medium text-ink-subtle">2026–27</span>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#4b689c] to-[#36507d] p-5 text-white shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                  <GraduationCap className="h-5 w-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-blue-100">Admissions Stats</div>
                  <div className="font-heading text-lg font-bold leading-tight">24+ Programs</div>
                </div>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary-deep shadow-xs">
                94% Placed
              </span>
            </div>

            {/* 4 Quick Filter Tiles */}
            <div className="mt-5 grid grid-cols-4 gap-2">
              {(
                [
                  { label: 'Undergrad', level: 'Undergraduate', icon: GraduationCap },
                  { label: 'Postgrad', level: 'Postgraduate', icon: Award },
                  { label: 'Diploma', level: 'Diploma', icon: BookOpen },
                  { label: 'Quick Apply', level: null, icon: Rocket },
                ] as const
              ).map((tile) => {
                const Icon = tile.icon;
                const active = tile.level !== null && selectedLevel === tile.level;
                return (
                  <button
                    key={tile.label}
                    type="button"
                    onClick={() => {
                      if (tile.level === null) {
                        openInquiry(PROGRAMS[0]);
                      } else {
                        setSelectedLevel(active ? 'All' : tile.level);
                        document
                          .getElementById('programs-section')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className={`pressable flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-2xl px-1.5 py-2 text-[11px] font-semibold transition-all ${
                      active
                        ? 'bg-white text-primary shadow-sm'
                        : 'bg-white/12 text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate leading-none">{tile.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships & Aid Horizontal Cards */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-heading text-base font-bold text-ink sm:text-lg">
            Scholarships &amp; Aid
          </h3>
          <Link to="/exams" className="text-xs font-semibold text-primary hover:underline">
            Aptitude Quiz →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Dark Navy Scholarship Card */}
          <div className="relative flex items-center gap-4 overflow-hidden rounded-2xl bg-primary-deep p-5 text-white shadow-xs">
            <div className="font-heading text-2xl font-extrabold tracking-tight text-mint sm:text-3xl">
              Save
            </div>
            <div className="min-w-0 flex-1 border-l border-white/15 pl-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading text-xl font-bold leading-tight text-white">
                  Up to 50%
                </span>
                <span className="text-[11px] font-medium text-slate-300">
                  ₹2.5 Cr Merit Pool
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Tuition waivers · 94% Placement Rate
              </p>
            </div>
          </div>

          {/* 2nd Highlight Card: Aptitude Quiz */}
          <Link
            to="/exams"
            className="pressable hover-lift flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-amber-700">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="truncate font-heading text-sm font-bold text-ink sm:text-base">
                  Scholarship Aptitude Quiz
                </div>
                <p className="truncate text-xs text-ink-subtle">
                  5-min demo warmup · Instant score ring
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-ink-subtle" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Programs Explorer (Clean Search + Underline School Tabs + Visual Card Grid) */}
      <section id="programs-section" className="scroll-mt-24 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-heading text-xl font-bold tracking-tight text-ink">Programs</h3>
            <p className="text-xs font-medium text-ink-subtle">
              Showing {filteredPrograms.length} of {PROGRAMS.length} tracks
              {selectedLevel !== 'All' ? ` · ${selectedLevel}` : ''}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search program or code..."
              aria-label="Search programs"
              enterKeyHint="search"
              className="h-11 w-full rounded-2xl border border-border bg-surface pr-9 pl-10 text-ink placeholder:text-ink-subtle focus:border-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="pressable absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-subtle"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Underline School Tabs */}
        <div
          className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-border"
          role="tablist"
          aria-label="Filter by school"
        >
          {SCHOOL_TABS.map((tab) => {
            const active = selectedSchool === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSchool(tab)}
                className={`pressable relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
                  active ? 'text-primary' : 'text-ink-subtle'
                }`}
              >
                {tab}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
          {selectedLevel !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedLevel('All')}
              className="pressable mb-2.5 ml-auto flex shrink-0 items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary"
            >
              <span>{selectedLevel}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* 2-Column Mobile / 3-Column Desktop Program Cards */}
        {filteredPrograms.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-strong bg-surface p-10 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-ink-subtle" aria-hidden="true" />
            <h4 className="mt-3 font-heading text-base font-semibold text-ink">
              No matching programs found
            </h4>
            <p className="mt-1 text-sm text-ink-muted">
              Try clearing your search or switching tabs.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedLevel('All');
                setSelectedSchool('All');
                setSearchQuery('');
              }}
              className="pressable mt-4 min-h-11 rounded-xl bg-primary px-5 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-3">
            {filteredPrograms.map((program) => {
              const Icon = getProgramIcon(program.department);
              const shortFee = program.annualFee.replace(' / yr', '/yr');
              return (
                <article
                  key={program.id}
                  onClick={() => openInquiry(program)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openInquiry(program);
                  }}
                  className="pressable hover-lift flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-3.5 shadow-xs transition-all sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary sm:h-11 sm:w-11">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="truncate rounded-md bg-surface-muted px-2 py-0.5 text-[10px] font-bold tracking-wide text-ink-muted uppercase sm:text-[11px]">
                      {program.code}
                    </span>
                  </div>

                  <div className="mt-3 flex-1">
                    <h4 className="line-clamp-2 font-heading text-sm font-bold leading-snug text-ink sm:text-base">
                      {program.title}
                    </h4>
                    <p className="mt-1 truncate text-[11px] font-medium text-ink-subtle sm:text-xs">
                      {program.duration.split('·')[0].trim()} · {shortFee}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary sm:px-2.5 sm:text-[11px]">
                      <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{program.seatsLeft} seats left</span>
                    </span>
                    <ChevronRight
                      className="hidden h-4 w-4 shrink-0 text-ink-subtle sm:block"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom Split: 4 Simple Steps Feature Card + Quick Answers List */}
      <section className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        {/* 4 Simple Steps Slate Card (Right Phone Style) */}
        <div className="min-w-0 rounded-[1.5rem] bg-gradient-to-br from-[#4b689c] to-[#36507d] p-5 text-white shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-lg font-extrabold text-primary-deep shadow-xs">
                4
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold leading-tight">Simple Steps</h3>
                <p className="text-xs text-blue-100">Online inquiry to campus</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openInquiry(PROGRAMS[0])}
              aria-label="Start Step 1 Online Inquiry"
              className="pressable flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 space-y-2.5">
            {/* Step 1 full width */}
            <div className="rounded-2xl bg-white/14 p-3.5 backdrop-blur-xs">
              <div className="text-[11px] font-medium text-blue-100">
                Step 1 · {ADMISSION_STEPS[0].duration}
              </div>
              <div className="mt-0.5 font-heading text-sm font-bold text-white">
                {ADMISSION_STEPS[0].title}
              </div>
            </div>

            {/* Steps 2 & 3 side-by-side */}
            <div className="grid grid-cols-2 gap-2.5">
              {ADMISSION_STEPS.slice(1, 3).map((step) => (
                <div key={step.step} className="rounded-2xl bg-white/14 p-3.5 backdrop-blur-xs">
                  <div className="text-[11px] font-medium text-blue-100">
                    Step {step.step} · {step.duration}
                  </div>
                  <div className="mt-0.5 font-heading text-sm font-bold leading-snug text-white">
                    {step.title}
                  </div>
                </div>
              ))}
            </div>

            {/* Step 4 full width */}
            <div className="rounded-2xl bg-white/10 p-3.5">
              <div className="text-[11px] font-medium text-blue-100">
                Step 4 · {ADMISSION_STEPS[3].duration}
              </div>
              <div className="mt-0.5 font-heading text-sm font-bold text-white">
                {ADMISSION_STEPS[3].title}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Answers List Cards */}
        <div className="min-w-0 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-bold text-ink">Quick Answers</h3>
            <span className="text-xs font-medium text-ink-subtle">Tap to expand</span>
          </div>

          <div className="space-y-2.5">
            {ADMISSION_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="pressable flex min-h-14 w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="font-heading text-sm font-semibold leading-snug text-ink">
                      {faq.question}
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform ${
                        isOpen ? 'rotate-90 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/70 bg-bg/60 px-4 py-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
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
                  <span className="text-xs font-semibold tracking-wide text-primary uppercase">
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
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold text-ink">
                      Application Submitted!
                    </h4>
                    <p className="mt-1 text-sm text-ink-muted">
                      This is a demo preview — no data left your device. Your temporary reference ID:
                    </p>
                    <div className="mt-3 inline-flex rounded-xl border border-border bg-bg px-4 py-2 font-heading text-base font-bold tracking-wide text-primary">
                      {submittedRef}
                    </div>
                  </div>
                  <p className="text-xs text-ink-subtle">
                    You can view this record under the Profile tab during this session.
                  </p>
                  <button
                    type="button"
                    onClick={closeInquiry}
                    className="pressable hover-primary min-h-12 w-full rounded-xl bg-primary text-sm font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div className="rounded-xl bg-primary-soft px-3.5 py-2.5 text-xs text-primary">
                    <strong>Eligibility:</strong> {activeProgram.eligibility}
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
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
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-primary"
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
                        className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-primary"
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
                        className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-primary"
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
                      className="h-12 w-full rounded-xl border border-border bg-surface px-3.5 text-ink placeholder:text-ink-subtle focus:border-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="pressable hover-primary min-h-12 w-full rounded-xl bg-primary text-sm font-bold text-white shadow-sm"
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
          document.body
        )}
    </div>
  );
}
