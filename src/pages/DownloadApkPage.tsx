import {
  BellRing,
  CheckCircle2,
  ChevronDown,
  Download,
  HardDrive,
  IdCard,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { APK_INSTALL_STEPS, COLLEGE_INFO } from '../data/mockData';

interface DownloadApkPageProps {
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

const APP_FEATURES = [
  {
    icon: WifiOff,
    title: 'Offline Practice Quizzes',
    desc: 'Download question banks once and practice anytime without mobile data.',
  },
  {
    icon: BellRing,
    title: 'Instant Exam Alerts',
    desc: 'Push notifications for hall tickets, timetable changes, and admission dates.',
  },
  {
    icon: IdCard,
    title: 'Digital Campus ID',
    desc: 'Keep your verified student ID card ready for library and campus entry.',
  },
];

export function DownloadApkPage({ onNotify }: DownloadApkPageProps) {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const [openStep, setOpenStep] = useState<number | null>(1);

  useEffect(() => {
    if (downloadState !== 'downloading') return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          setDownloadState('done');
          onNotify('Demo download complete: educational-guidance-v1.0.0.apk');
          return 100;
        }
        return Math.min(100, prev + 14);
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [downloadState, onNotify]);

  const startDemoDownload = () => {
    setProgress(0);
    setDownloadState('downloading');
    onNotify('Simulated APK download started (React Native app coming soon).', 'info');
  };

  return (
    <div className="space-y-8">
      {/* Main Hero Card */}
      <section className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-center lg:p-10">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogo size="lg" showText={false} />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success-soft px-2.5 py-0.5 text-[11px] font-semibold text-success">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified React Native Build (Preview)
                </span>
                <h2 className="mt-1 font-heading text-2xl font-bold leading-tight text-ink sm:text-3xl">
                  Educational Guidance Mobile App
                </h2>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Get admissions updates, practice quizzes, exam timetables, and your digital student ID
              in one fast, thumb-friendly Android app built natively with React Native.
            </p>

            {/* Metadata Pills */}
            <div className="grid grid-cols-3 gap-2.5 sm:max-w-md sm:gap-3">
              <div className="rounded-2xl border border-border bg-bg p-3">
                <div className="text-[11px] font-medium text-ink-subtle">Version</div>
                <div className="mt-0.5 font-heading text-sm font-bold text-ink">
                  {COLLEGE_INFO.appVersion}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-bg p-3">
                <div className="text-[11px] font-medium text-ink-subtle">File Size</div>
                <div className="mt-0.5 font-heading text-sm font-bold text-ink">
                  {COLLEGE_INFO.apkSize}
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-bg p-3">
                <div className="text-[11px] font-medium text-ink-subtle">Requires</div>
                <div className="mt-0.5 font-heading text-sm font-bold text-ink">
                  {COLLEGE_INFO.minAndroid}
                </div>
              </div>
            </div>

            {/* Download CTA + Progress */}
            <div className="space-y-3 pt-1 sm:max-w-md">
              <button
                type="button"
                onClick={startDemoDownload}
                disabled={downloadState === 'downloading'}
                className="pressable hover-primary flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-6 font-heading text-sm font-bold text-white shadow-sm disabled:opacity-80"
              >
                {downloadState === 'done' ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                    <span>Downloaded · Tap to Re-download</span>
                  </>
                ) : downloadState === 'downloading' ? (
                  <>
                    <Download className="h-5 w-5 animate-bounce" aria-hidden="true" />
                    <span>Downloading APK… {progress}%</span>
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download Android APK ({COLLEGE_INFO.apkSize})</span>
                  </>
                )}
              </button>

              {downloadState === 'downloading' && (
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full rounded-full bg-secondary transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-ink-subtle">
                <span className="flex items-center gap-1.5">
                  <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                  Updated {COLLEGE_INFO.lastUpdated}
                </span>
                <span>Demo button — no file saved</span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Phone Mockup + QR Card */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-full max-w-[260px] rounded-[2rem] border-4 border-ink bg-bg p-3 shadow-lg">
              <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-ink/20" />
              <div className="space-y-3 rounded-[1.25rem] bg-surface p-4 shadow-xs">
                <div className="flex items-center justify-between">
                  <BrandLogo size="sm" subtitle="Mobile App" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>

                {/* Stylized QR Code Block */}
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-border-strong bg-bg p-4">
                  <svg
                    width="116"
                    height="116"
                    viewBox="0 0 116 116"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Placeholder QR code to download the Android app"
                  >
                    <rect width="116" height="116" rx="12" fill="#FFFFFF" />
                    {/* Top-left finder */}
                    <rect x="10" y="10" width="28" height="28" rx="4" stroke="#1E3A5F" strokeWidth="5" />
                    <rect x="19" y="19" width="10" height="10" rx="2" fill="#1E3A5F" />
                    {/* Top-right finder */}
                    <rect x="78" y="10" width="28" height="28" rx="4" stroke="#1E3A5F" strokeWidth="5" />
                    <rect x="87" y="19" width="10" height="10" rx="2" fill="#1E3A5F" />
                    {/* Bottom-left finder */}
                    <rect x="10" y="78" width="28" height="28" rx="4" stroke="#1E3A5F" strokeWidth="5" />
                    <rect x="19" y="87" width="10" height="10" rx="2" fill="#1E3A5F" />
                    {/* Decorative data modules */}
                    <rect x="48" y="12" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="60" y="12" width="8" height="8" rx="1.5" fill="#2563EB" />
                    <rect x="48" y="24" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="48" y="48" width="8" height="8" rx="1.5" fill="#2563EB" />
                    <rect x="60" y="48" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="72" y="48" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="12" y="48" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="24" y="48" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="36" y="60" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="60" y="60" width="8" height="8" rx="1.5" fill="#F59E0B" />
                    <rect x="84" y="48" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="96" y="60" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="48" y="72" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="72" y="72" width="8" height="8" rx="1.5" fill="#2563EB" />
                    <rect x="48" y="88" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="64" y="88" width="8" height="8" rx="1.5" fill="#1E3A5F" />
                    <rect x="80" y="84" width="10" height="10" rx="2" fill="#1E3A5F" />
                    <rect x="96" y="96" width="10" height="10" rx="2" fill="#2563EB" />
                  </svg>
                  <span className="mt-2.5 flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                    <Smartphone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    Scan on Android phone
                  </span>
                </div>

                <div className="rounded-xl bg-primary-soft px-3 py-2 text-center text-[11px] font-semibold text-primary">
                  Direct APK · Demo QR Placeholder
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="grid gap-4 md:grid-cols-3">
        {APP_FEATURES.map((feat) => {
          const Icon = feat.icon;
          return (
            <article
              key={feat.title}
              className="rounded-2xl border border-border bg-surface p-5 shadow-xs"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-base font-bold text-ink">{feat.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{feat.desc}</p>
            </article>
          );
        })}
      </section>

      {/* Install Guide Accordion */}
      <section className="rounded-2xl border border-border bg-surface p-6">
        <h3 className="font-heading text-lg font-bold text-ink">How to Install the APK</h3>
        <p className="mt-1 text-sm text-ink-muted">
          Because the preview build installs outside the Play Store, follow these 3 quick steps.
        </p>

        <div className="mt-5 divide-y divide-border">
          {APK_INSTALL_STEPS.map((item) => {
            const isOpen = openStep === item.step;
            return (
              <div key={item.step} className="py-3 first:pt-0 last:pb-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenStep(isOpen ? null : item.step)}
                  className="pressable flex min-h-12 w-full items-center gap-3 text-left"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <span className="flex-1 font-heading text-sm font-semibold text-ink">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-ink-subtle transition-transform ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-1.5 pb-1 pl-11 text-sm leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
