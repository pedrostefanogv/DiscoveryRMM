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

function AgentToastSimulator() {
  const { text } = useI18n();
  const items = text.agentToast.items;
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(isStoredPaused);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined' || paused) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const initialTimer = window.setTimeout(() => {
      setCurrentIndex(Math.floor(Math.random() * items.length));
      setVisible(true);
    }, 6000);

    return () => window.clearTimeout(initialTimer);
  }, [paused, items.length]);

  useEffect(() => {
    if (typeof window === 'undefined' || paused || !visible) {
      return undefined;
    }

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 7500);

    return () => window.clearTimeout(hideTimer);
  }, [visible, currentIndex, paused]);

  useEffect(() => {
    if (typeof window === 'undefined' || paused || visible) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const nextDelay = 14000 + Math.floor(Math.random() * 8000);
    const nextTimer = window.setTimeout(() => {
      setCurrentIndex((prev) => {
        if (items.length <= 1) return 0;
        let next = Math.floor(Math.random() * items.length);
        if (next === prev) {
          next = (prev + 1) % items.length;
        }
        return next;
      });
      setVisible(true);
    }, nextDelay);

    return () => window.clearTimeout(nextTimer);
  }, [visible, paused, items.length]);

  const handlePause = () => {
    setPaused(true);
    setVisible(false);
    try {
      window.sessionStorage.setItem(PAUSED_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions.
    }
  };

  if (paused || !visible) {
    return null;
  }

  const current = items[currentIndex % items.length];

  return (
    <aside
      className={`agent-toast agent-toast--${current.tone}`}
      role="status"
      aria-live="polite"
      aria-label={text.agentToast.regionLabel}
    >
      <div className="agent-toast__top">
        <span className="agent-toast__badge">{text.agentToast.badge}</span>
        <button
          type="button"
          className="agent-toast__close"
          onClick={() => setVisible(false)}
          aria-label={text.agentToast.closeLabel}
        >
          ×
        </button>
      </div>
      <p className="agent-toast__title">{current.title}</p>
      <p className="agent-toast__body">{current.body}</p>
      <div className="agent-toast__footer">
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
    </aside>
  );
}

export default AgentToastSimulator;
