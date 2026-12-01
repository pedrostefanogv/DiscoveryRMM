import { useEffect, useState } from 'react';
import './AgentExperience.css';
import { useI18n } from '../../i18n';
import { useTheme } from '../../hooks/useTheme';
import { getThemeScreenshotUrl } from '../../utils/screenshots';

const CAPABILITY_ICONS = [
  <svg key="store" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l1-5h16l1 5" />
    <path d="M5 9v11h14V9" />
    <path d="M9 20v-6h6v6" />
  </svg>,
  <svg key="ai" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    <path d="M8 9h8" />
    <path d="M8 13h5" />
  </svg>,
  <svg key="notif" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>,
  <svg key="banner" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>,
];

function AgentExperience() {
  const { text } = useI18n();
  const { resolvedTheme } = useTheme();
  const scenarios = text.agentExperience.scenarios;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [countdown, setCountdown] = useState(45);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeScenario = scenarios[activeIndex] ?? scenarios[0];

  useEffect(() => {
    setCountdown(activeScenario?.initialCountdown ?? 45);
    setFeedback(null);
  }, [activeIndex, activeScenario?.initialCountdown]);

  useEffect(() => {
    if (typeof window === 'undefined' || !isAutoPlaying) {
      return undefined;
    }
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return undefined;
    }

    const delayMs = 6500 + Math.floor(Math.random() * 3500);
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => {
        if (scenarios.length <= 1) return 0;
        let next = Math.floor(Math.random() * scenarios.length);
        if (next === prev) {
          next = (prev + 1) % scenarios.length;
        }
        return next;
      });
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isAutoPlaying, scenarios.length]);

  useEffect(() => {
    if (typeof window === 'undefined' || !activeScenario?.hasCountdown || feedback) {
      return undefined;
    }
    const tick = window.setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? activeScenario.initialCountdown : prev - 1));
    }, 1000);
    return () => window.clearInterval(tick);
  }, [activeScenario, feedback]);

  const handleSelectScenario = (index: number) => {
    setActiveIndex(index);
    setFeedback(null);
  };

  const handleNextRandom = () => {
    setActiveIndex((prev) => (prev + 1) % scenarios.length);
    setFeedback(null);
  };

  const progressPercent = activeScenario?.hasCountdown && activeScenario.initialCountdown > 0
    ? Math.max(8, Math.round((countdown / activeScenario.initialCountdown) * 100))
    : 100;

  return (
    <section id="agent-experience" tabIndex={-1} className="agent-exp">
      <div className="agent-exp__inner">
        <div className="agent-exp__header">
          <span className="agent-exp__label">{text.agentExperience.label}</span>
          <h2 className="agent-exp__title">
            {text.agentExperience.titlePrefix}{' '}
            <span className="agent-exp__title-accent">{text.agentExperience.titleAccent}</span>
          </h2>
          <p className="agent-exp__desc">{text.agentExperience.description}</p>
        </div>

        <div className="agent-exp__layout">
          <div className="agent-exp__capabilities">
            {text.agentExperience.capabilities.map((cap, index) => (
              <article key={cap.title} className="agent-exp__cap-card">
                <div className="agent-exp__cap-icon" aria-hidden="true">
                  {CAPABILITY_ICONS[index % CAPABILITY_ICONS.length]}
                </div>
                <div>
                  <h3 className="agent-exp__cap-title">{cap.title}</h3>
                  <p className="agent-exp__cap-desc">{cap.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="agent-exp__simulator">
            <div className="agent-exp__sim-header">
              <div>
                <span className="agent-exp__sim-badge">{text.agentExperience.simulatorBadge}</span>
                <h3 className="agent-exp__sim-title">{text.agentExperience.simulatorTitle}</h3>
              </div>
              <div className="agent-exp__sim-controls">
                <button
                  type="button"
                  className="agent-exp__sim-ctrl-btn"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-pressed={!isAutoPlaying}
                >
                  {isAutoPlaying ? text.agentExperience.pauseLabel : text.agentExperience.resumeLabel}
                </button>
                <button
                  type="button"
                  className="agent-exp__sim-ctrl-btn"
                  onClick={handleNextRandom}
                >
                  {text.agentExperience.nextLabel}
                </button>
              </div>
            </div>

            <div className="agent-exp__chips" role="tablist" aria-label={text.agentExperience.simulatorTabsLabel}>
              {scenarios.map((scenario, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`agent-exp__chip${isSelected ? ' agent-exp__chip--active' : ''}`}
                    onClick={() => handleSelectScenario(index)}
                  >
                    {scenario.chipLabel}
                  </button>
                );
              })}
            </div>

            <div className="agent-exp__desktop-stage">
              <div className={`agent-exp__toast-card agent-exp__toast-card--${activeScenario.tone}`}>
                <div className="agent-exp__toast-top">
                  <span className="agent-exp__toast-source">{activeScenario.sourceTag}</span>
                  <span className="agent-exp__toast-host">WS-FIN-042 · Marina Silva</span>
                </div>

                <h4 className="agent-exp__toast-title">{activeScenario.title}</h4>
                <p className="agent-exp__toast-body">{activeScenario.message}</p>

                <div className="agent-exp__toast-meta">
                  {activeScenario.details.map((row) => (
                    <div key={row.label} className="agent-exp__toast-meta-row">
                      <span className="agent-exp__toast-meta-label">{row.label}</span>
                      <strong className="agent-exp__toast-meta-value">{row.value}</strong>
                    </div>
                  ))}
                </div>

                {activeScenario.hasCountdown ? (
                  <div className="agent-exp__countdown">
                    <div className="agent-exp__countdown-label">
                      <span>{text.agentExperience.countdownPrefix}</span>
                      <strong>{countdown}s</strong>
                    </div>
                    <div className="agent-exp__progress-track">
                      <div
                        className="agent-exp__progress-fill"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>
                ) : null}

                {feedback ? (
                  <div className="agent-exp__feedback" role="status" aria-live="polite">
                    {feedback}
                  </div>
                ) : (
                  <div className="agent-exp__toast-actions">
                    {activeScenario.secondaryAction ? (
                      <button
                        type="button"
                        className="agent-exp__btn-secondary"
                        onClick={() => setFeedback(activeScenario.secondaryFeedback)}
                      >
                        {activeScenario.secondaryAction}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className="agent-exp__btn-primary"
                      onClick={() => setFeedback(activeScenario.primaryFeedback)}
                    >
                      {activeScenario.primaryAction}
                    </button>
                  </div>
                )}
              </div>

              <div className="agent-exp__preview-strip">
                <img
                  src={getThemeScreenshotUrl(activeScenario.previewFile, resolvedTheme)}
                  alt={activeScenario.previewAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="agent-exp__preview-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AgentExperience;
