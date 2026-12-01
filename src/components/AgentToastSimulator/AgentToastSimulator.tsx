import { useEffect, useState } from 'react';
import './AgentToastSimulator.css';
import { useI18n } from '../../i18n';

const PAUSED_STORAGE_KEY = 'discoveryrmm-agent-toast-paused';

function isStoredPaused(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(PAUSED_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function ToastReasonIcon({ tone }: { tone: 'update' | 'chat' | 'remote' }) {
  if (tone === 'chat') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    );
  }
  if (tone === 'remote') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 11-2.64-6.36" />
      <polyline points="21 3 21 9 15 9" />
    </svg>
  );
}

function AgentToastSimulator() {
  const { text } = useI18n();
  const items = text.agentToast.items;
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(isStoredPaused);
  const [hovered, setHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [countdown, setCountdown] = useState(30);
  const [feedback, setFeedback] = useState<string | null>(null);

  const current = items[currentIndex % items.length];

  // Primeiro toast após 12s
  useEffect(() => {
    if (typeof window === 'undefined' || paused) {
      return undefined;
    }
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const initialTimer = window.setTimeout(() => {
      const idx = Math.floor(Math.random() * items.length);
      setCurrentIndex(idx);
      setCountdown(items[idx].countdownSeconds);
      setFeedback(null);
      setVisible(true);
    }, 12000);

    return () => window.clearTimeout(initialTimer);
  }, [paused, items]);

  // Auto-hide após 14s (pausa enquanto o mouse estiver em cima ou após feedback)
  useEffect(() => {
    if (typeof window === 'undefined' || paused || !visible || hovered) {
      return undefined;
    }

    const hideDelay = feedback ? 4000 : 14000;
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      setFeedback(null);
    }, hideDelay);

    return () => window.clearTimeout(hideTimer);
  }, [visible, currentIndex, paused, hovered, feedback]);

  // Próximo toast aleatório entre 35s e 55s
  useEffect(() => {
    if (typeof window === 'undefined' || paused || visible) {
      return undefined;
    }
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const nextDelay = 35000 + Math.floor(Math.random() * 20000);
    const nextTimer = window.setTimeout(() => {
      setCurrentIndex((prev) => {
        let next = Math.floor(Math.random() * items.length);
        if (next === prev) {
          next = (prev + 1) % items.length;
        }
        setCountdown(items[next].countdownSeconds);
        return next;
      });
      setFeedback(null);
      setVisible(true);
    }, nextDelay);

    return () => window.clearTimeout(nextTimer);
  }, [visible, paused, items]);

  // Contagem regressiva ao vivo (1s)
  useEffect(() => {
    if (typeof window === 'undefined' || !visible || hovered || feedback) {
      return undefined;
    }
    const tick = window.setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(tick);
  }, [visible, hovered, feedback]);

  // Suporte à tecla Escape (como o cartão real do Discovery Agent)
  useEffect(() => {
    if (typeof window === 'undefined' || !visible) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
        setFeedback(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  const handlePause = () => {
    setPaused(true);
    setVisible(false);
    setFeedback(null);
    try {
      window.sessionStorage.setItem(PAUSED_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions.
    }
  };

  if (paused || !visible) {
    return null;
  }

  const progressPercent = current.countdownSeconds > 0
    ? Math.max(4, Math.round((countdown / current.countdownSeconds) * 100))
    : 100;

  return (
    <aside
      className={`agent-toast agent-toast--${current.tone}`}
      role="status"
      aria-live="polite"
      aria-label={text.agentToast.regionLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="agent-toast__header">
        <div className="agent-toast__brand">
          <span className="agent-toast__app-icon" aria-hidden="true">D</span>
          <div className="agent-toast__headings">
            <p className="agent-toast__title">{current.title}</p>
            <span className="agent-toast__subtitle">{current.subtitle}</span>
          </div>
        </div>
        <div className="agent-toast__header-actions">
          <span className={`agent-toast__reason agent-toast__reason--${current.tone}`}>
            <ToastReasonIcon tone={current.tone} />
          </span>
          <button
            type="button"
            className="agent-toast__close"
            onClick={() => {
              setVisible(false);
              setFeedback(null);
            }}
            aria-label={text.agentToast.closeLabel}
          >
            ×
          </button>
        </div>
      </div>

      <p className="agent-toast__body">{current.body}</p>

      {current.processLine ? (
        <div className="agent-toast__process">
          <span className="agent-toast__process-dot" aria-hidden="true" />
          <span>{current.processLine}</span>
        </div>
      ) : null}

      <div className="agent-toast__countdown">
        <div className="agent-toast__countdown-row">
          <span>{text.agentToast.countdownLabel}</span>
          <strong>{formatSeconds(countdown)}</strong>
        </div>
        <div className="agent-toast__progress-track">
          <div
            className={`agent-toast__progress-fill agent-toast__progress-fill--${current.tone}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {feedback ? (
        <div className="agent-toast__feedback">{feedback}</div>
      ) : (
        <div className="agent-toast__actions">
          <button
            type="button"
            className="agent-toast__btn-outline"
            onClick={() => setFeedback(current.secondaryFeedback)}
          >
            {current.secondaryAction}
          </button>
          <button
            type="button"
            className="agent-toast__btn-primary"
            onClick={() => setFeedback(current.primaryFeedback)}
          >
            {current.primaryAction}
          </button>
        </div>
      )}

      <div className="agent-toast__footer">
        <span className="agent-toast__hint">{text.agentToast.hintLabel}</span>
        <div className="agent-toast__footer-right">
          <a
            href="#agent-experience"
            className="agent-toast__link"
            onClick={() => setVisible(false)}
          >
            {text.agentToast.actionLabel}
          </a>
          <button
            type="button"
            className="agent-toast__pause"
            onClick={handlePause}
          >
            {text.agentToast.pauseLabel}
          </button>
        </div>
      </div>
    </aside>
  );
}

export default AgentToastSimulator;
