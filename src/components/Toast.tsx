import { CheckCircle2, Info, X } from 'lucide-react';
import { useEffect } from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 3400);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.tone !== 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(var(--bottom-nav-height)+var(--safe-bottom)+0.75rem)] z-50 flex justify-center lg:inset-x-auto lg:right-6 lg:bottom-6 lg:justify-end"
    >
      <div className="pointer-events-auto animate-page-enter flex w-full max-w-sm items-center gap-3 rounded-2xl border border-border bg-ink px-4 py-3 text-sm font-medium text-white shadow-lg">
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
        ) : (
          <Info className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
        )}
        <span className="flex-1 leading-snug">{toast.text}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="pressable -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-300"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
