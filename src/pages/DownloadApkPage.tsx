import {
  BellRing,
  CheckCircle2,
  Download,
  HelpCircle,
  IdCard,
  QrCode,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { APK_INSTALL_STEPS, COLLEGE_INFO } from '../data/mockData';

interface DownloadApkPageProps {
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

const APP_FEATURES = [
  {
    icon: WifiOff,
    tint: 'bg-secondary-soft text-secondary',
    title: 'Offline Practice Quizzes',
    desc: 'Download question banks once and practice anytime without mobile data.',
  },
  {
    icon: BellRing,
    tint: 'bg-mint-soft text-success',
    title: 'Instant Exam Alerts',
    desc: 'Push notifications for hall tickets, timetable changes, and admission dates.',
  },
  {
    icon: IdCard,
    tint: 'bg-accent-soft text-warning',
    title: 'Digital Campus ID',
    desc: 'Keep your verified student ID card ready for library and campus entry.',
  },
];

const STEP_STYLES = [
  { circle: 'bg-primary text-white', badge: 'bg-accent text-warning' },
  { circle: 'bg-mint text-ink', badge: 'bg-mint-soft text-success' },
  { circle: 'bg-secondary text-white', badge: 'bg-secondary-soft text-secondary' },
];

export function DownloadApkPage({ onNotify }: DownloadApkPageProps) {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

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
    <div className="space-y-6 lg:space-y-8">
      {/* Top Split on Desktop: Download Hero Left + App Features & QR Right */}
      <div className="grid gap-6 xl:grid-cols-[1.08fr_1fr] xl:items-start">
        {/* Main Download Card (Screen 1 Style) */}
        <section className="min-w-0 rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-7">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3 py-1 text-xs font-semibold text-success">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Verified React Native Build (Preview)</span>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-1.5 shadow-[0_2px_10px_-4px_rgba(24,24,27,0.12)] sm:h-[72px] sm:w-[72px]">
              <img
                src="/logo.png"
                alt="Educational Guidance logo"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <h2 className="font-heading text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
              Educational Guidance Mobile App
            </h2>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Get admissions updates, practice quizzes, exam timetables, and your digital student ID
            in one fast, native Android app.
          </p>

          {/* 3 Metadata Boxes */}
          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-3">
              <div className="truncate text-[11px] font-medium text-ink-subtle">Version</div>
              <div className="mt-0.5 truncate font-heading text-sm font-bold text-ink sm:text-base">
                {COLLEGE_INFO.appVersion}
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-3">
              <div className="truncate text-[11px] font-medium text-ink-subtle">File Size</div>
              <div className="mt-0.5 truncate font-heading text-sm font-bold text-ink sm:text-base">
                {COLLEGE_INFO.apkSize}
              </div>
            </div>
            <div className="min-w-0 rounded-2xl border border-border bg-bg p-3">
              <div className="truncate text-[11px] font-medium text-ink-subtle">Requires</div>
              <div className="mt-0.5 truncate font-heading text-sm font-bold text-ink sm:text-base">
                {COLLEGE_INFO.minAndroid}
              </div>
            </div>
          </div>

          {/* Primary Download Button */}
          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={startDemoDownload}
              disabled={downloadState === 'downloading'}
              className="pressable hover-primary flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-5 font-heading text-sm font-bold text-white shadow-sm disabled:opacity-85"
            >
              {downloadState === 'done' ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-mint" aria-hidden="true" />
                  <span>Downloaded · Tap to Re-download</span>
                </>
              ) : downloadState === 'downloading' ? (
                <>
                  <Download className="h-5 w-5 animate-bounce" aria-hidden="true" />
                  <span>Downloading APK… {progress}%</span>
                </>
              ) : (
                <>
                  <span>Download Android APK ({COLLEGE_INFO.apkSize})</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>

            {downloadState === 'downloading' && (
              <div className="striped-track h-3.5 w-full overflow-hidden rounded-full border border-ink/20 p-0.5">
                <div
                  className="striped-mint h-full rounded-full transition-all duration-150"
                  style={{ width: `${Math.max(8, progress)}%` }}
                />
              </div>
            )}

            <p className="text-center text-xs font-medium text-ink-subtle">
              Updated {COLLEGE_INFO.lastUpdated} · Demo build
            </p>
          </div>
        </section>

        {/* App Features + QR Banner Card (Screen 2 Style) */}
        <section className="min-w-0 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-xl font-bold tracking-tight text-ink">
              App Features
            </h3>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink-muted">
              <QrCode className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="space-y-3">
            {APP_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="hover-lift rounded-3xl border border-border bg-surface p-4 shadow-xs transition-all sm:p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${feat.tint}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h4 className="font-heading text-base font-bold text-ink">{feat.title}</h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                    {feat.desc}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Direct APK QR Scan Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#dce6fc] via-[#e7ebfe] to-[#d9e4fb] p-4 shadow-xs sm:p-5">
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-2xl bg-white p-2.5 shadow-xs">
                <svg
                  width="76"
                  height="76"
                  viewBox="0 0 116 116"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Placeholder QR code to download the Android app"
                >
                  <rect width="116" height="116" rx="8" fill="#FFFFFF" />
                  <rect x="8" y="8" width="28" height="28" rx="5" stroke="#18181B" strokeWidth="6" />
                  <rect x="17" y="17" width="10" height="10" rx="2" fill="#18181B" />
                  <rect x="80" y="8" width="28" height="28" rx="5" stroke="#18181B" strokeWidth="6" />
                  <rect x="89" y="17" width="10" height="10" rx="2" fill="#18181B" />
                  <rect x="8" y="80" width="28" height="28" rx="5" stroke="#18181B" strokeWidth="6" />
                  <rect x="17" y="89" width="10" height="10" rx="2" fill="#18181B" />
                  <rect x="48" y="12" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="61" y="12" width="9" height="9" rx="2" fill="#8C7CF7" />
                  <rect x="48" y="26" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="48" y="48" width="9" height="9" rx="2" fill="#8C7CF7" />
                  <rect x="61" y="48" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="74" y="48" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="12" y="48" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="26" y="48" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="35" y="61" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="61" y="61" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="88" y="48" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="97" y="61" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="48" y="74" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="74" y="74" width="9" height="9" rx="2" fill="#8C7CF7" />
                  <rect x="48" y="90" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="65" y="90" width="9" height="9" rx="2" fill="#18181B" />
                  <rect x="82" y="84" width="11" height="11" rx="2" fill="#18181B" />
                  <rect x="97" y="97" width="10" height="10" rx="2" fill="#8C7CF7" />
                </svg>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                  <Smartphone className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                  Scan on Android phone
                </span>
                <h4 className="mt-1 font-heading text-base font-bold leading-snug text-ink sm:text-lg">
                  Direct APK · Scan to Install
                </h4>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Install Guide Vertical Timeline Card (Screen 3 Style) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-xl font-bold tracking-tight text-ink">Install Guide</h3>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink-muted">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-7">
          <h4 className="font-heading text-lg font-bold text-ink">How to Install the APK</h4>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            Because the preview build installs outside the Play Store, follow these 3 quick steps.
          </p>

          <ol className="mt-6 space-y-6">
            {APK_INSTALL_STEPS.map((item, idx) => {
              const style = STEP_STYLES[idx % STEP_STYLES.length];
              const isLast = idx === APK_INSTALL_STEPS.length - 1;
              return (
                <li key={item.step} className="relative flex gap-4">
                  {/* Connecting vertical line */}
                  {!isLast && (
                    <span
                      className="absolute top-10 -bottom-6 left-[17px] w-px bg-border"
                      aria-hidden="true"
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold shadow-xs ${style.circle}`}
                  >
                    {item.step}
                  </span>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="font-heading text-base font-bold text-ink">{item.title}</h5>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                      >
                        Step {item.step}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
