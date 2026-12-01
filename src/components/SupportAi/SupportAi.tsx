import { useState } from 'react';
import './SupportAi.css';
import { useI18n } from '../../i18n';
import { useTheme } from '../../hooks/useTheme';
import { getThemeScreenshotUrl } from '../../utils/screenshots';

type Perspective = 'employee' | 'technician';

function SupportAi() {
  const { text } = useI18n();
  const { resolvedTheme } = useTheme();
  const [perspective, setPerspective] = useState<Perspective>('employee');

  const activeView = perspective === 'employee'
    ? text.supportAi.perspectives.employee
    : text.supportAi.perspectives.technician;

  return (
    <section id="support-ai" tabIndex={-1} className="support-ai">
      <div className="support-ai__inner">
        <div className="support-ai__header">
          <span className="support-ai__label">{text.supportAi.label}</span>
          <h2 className="support-ai__title">
            {text.supportAi.titlePrefix}{' '}
            <span className="support-ai__title-accent">{text.supportAi.titleAccent}</span>
          </h2>
          <p className="support-ai__desc">{text.supportAi.description}</p>
        </div>

        <div className="support-ai__stages">
          {text.supportAi.stages.map((stage) => (
            <article key={stage.step} className="support-ai__stage">
              <div className="support-ai__stage-top">
                <span className="support-ai__stage-step">{stage.step}</span>
                <span className="support-ai__stage-badge">{stage.badge}</span>
              </div>
              <h3 className="support-ai__stage-title">{stage.title}</h3>
              <p className="support-ai__stage-desc">{stage.description}</p>
            </article>
          ))}
        </div>

        <div className="support-ai__showcase">
          <div className="support-ai__toggle-bar" role="tablist" aria-label={text.supportAi.perspectiveLabel}>
            <button
              type="button"
              role="tab"
              aria-selected={perspective === 'employee'}
              className={`support-ai__toggle-btn${perspective === 'employee' ? ' support-ai__toggle-btn--active' : ''}`}
              onClick={() => setPerspective('employee')}
            >
              {text.supportAi.perspectives.employee.tabLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={perspective === 'technician'}
              className={`support-ai__toggle-btn${perspective === 'technician' ? ' support-ai__toggle-btn--active' : ''}`}
              onClick={() => setPerspective('technician')}
            >
              {text.supportAi.perspectives.technician.tabLabel}
            </button>
          </div>

          <div className="support-ai__viewer">
            <div className="support-ai__viewer-info">
              <span className="support-ai__viewer-tag">{activeView.badge}</span>
              <h3 className="support-ai__viewer-title">{activeView.title}</h3>
              <p className="support-ai__viewer-desc">{activeView.description}</p>
              <ul className="support-ai__viewer-bullets">
                {activeView.highlights.map((item) => (
                  <li key={item}>
                    <span className="support-ai__check" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="support-ai__viewer-media">
              <img
                src={getThemeScreenshotUrl(activeView.file, resolvedTheme)}
                alt={activeView.alt}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="support-ai__viewer-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SupportAi;
