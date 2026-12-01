import { useEffect, useState } from 'react';
import './Hero.css';
import { useI18n } from '../../i18n';
import { useTheme } from '../../hooks/useTheme';
import { getThemeScreenshotUrl } from '../../utils/screenshots';

function Hero() {
  const { text } = useI18n();
  const { resolvedTheme } = useTheme();
  const [typedIndex, setTypedIndex] = useState(0);
  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const items = text.hero.rotatingItems;
  const previewTabs = text.hero.previewTabs;
  const activePreview = previewTabs[activePreviewIndex] ?? previewTabs[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedIndex((prev) => (prev + 1) % items.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <section className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          {text.hero.badge}
        </div>

        <h1 className="hero__title">
          {text.hero.titlePrefix}{' '}
          <span className="hero__gradient-text">{text.hero.titleAccentPrimary}</span>{' '}
          {text.hero.titleMiddle}{' '}
          <span className="hero__gradient-text">{text.hero.titleAccentSecondary}</span>
        </h1>

        <p className="hero__subtitle">
          {text.hero.subtitlePrefix}{' '}
          <span className="hero__rotating-text">
            {items[typedIndex % items.length]}
          </span>
          {text.hero.subtitleSuffix}
        </p>

        <div className="hero__notice" role="note" aria-label={text.hero.noticeAriaLabel}>
          <span className="hero__notice-badge">{text.hero.noticeBadge}</span>
          <p className="hero__notice-text">
            {text.hero.noticeText}
          </p>
        </div>

        <div className="hero__actions">
          <a href="#showcase" className="hero__btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            {text.hero.primaryCta}
          </a>
          <a href="#agent-experience" className="hero__btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {text.hero.agentCta}
          </a>
          <a href="#quickstart" className="hero__btn-secondary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {text.hero.installCta}
          </a>
          <a href="#/docs" className="hero__btn-secondary hero__btn-docs">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
            </svg>
            {text.hero.docsCta}
          </a>
        </div>

        <div className="hero__preview">
          <div className="hero__preview-bar">
            <div className="hero__preview-dots" aria-hidden="true">
              <span className="hero__preview-dot hero__preview-dot--red" />
              <span className="hero__preview-dot hero__preview-dot--yellow" />
              <span className="hero__preview-dot hero__preview-dot--green" />
            </div>

            <div className="hero__preview-tabs" role="tablist" aria-label={text.hero.previewTabsAriaLabel}>
              {previewTabs.map((tab, index) => {
                const isSelected = index === activePreviewIndex;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`hero__preview-tab${isSelected ? ' hero__preview-tab--active' : ''}`}
                    onClick={() => setActivePreviewIndex(index)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="hero__preview-theme-pill">
              {resolvedTheme === 'dark' ? text.hero.themeDarkBadge : text.hero.themeLightBadge}
            </span>
          </div>

          <div className="hero__preview-stage">
            <img
              src={getThemeScreenshotUrl(activePreview.file, resolvedTheme)}
              alt={activePreview.alt}
              width={1280}
              height={800}
              loading="eager"
              decoding="async"
              className="hero__preview-image"
            />
            <div className="hero__preview-callout">
              <span className="hero__preview-callout-dot" aria-hidden="true" />
              <span>{activePreview.highlight}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__orb hero__orb--1" aria-hidden="true" />
      <div className="hero__orb hero__orb--2" aria-hidden="true" />
    </section>
  );
}

export default Hero;
