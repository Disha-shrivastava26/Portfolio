import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Users, GitBranch } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export function CaseStudyPage({ onBack }) {
  const headingRef = useRef(null);
  const { title, role, organization, tools, caseStudy } = experienceData;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus();
  }, []);

  return (
    <article className="case-study-page" aria-labelledby="case-study-title">
      <div className="container">
        <div className="case-study-topbar">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onBack}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>
          <span className="mono-label">UI/UX Case Study · 01</span>
        </div>

        <header className="case-study-hero">
          <div className="tag-list">
            <span className="tag tag--accent">{role}</span>
            <span className="tag">{organization}</span>
          </div>

          <h1 id="case-study-title" ref={headingRef} tabIndex={-1}>
            {title}
          </h1>

          <p className="section-header__subtitle">{caseStudy.subtitle}</p>

          <div className="case-study-meta-bar">
            <div>
              <span className="stat-card__label">Scope</span>
              <p>55+ Designed Pages</p>
            </div>
            <div>
              <span className="stat-card__label">User Base Mapped</span>
              <p>160+ Faculty Members</p>
            </div>
            <div>
              <span className="stat-card__label">Modules</span>
              <p>Admin, Super Admin, PI, Visiting Faculty</p>
            </div>
            <div>
              <span className="stat-card__label">Design Stack</span>
              <p>{tools.join(', ')}</p>
            </div>
          </div>
        </header>

        <div className="case-study-sections">
          {/* 1. Problem Statement */}
          <section className="case-study-block" aria-labelledby="cs-problem">
            <span className="section-header__kicker">01 / Problem Statement</span>
            <h2 id="cs-problem">Bringing structure to multi-role academic coordination</h2>
            <p className="prose-limit">{caseStudy.problemStatement}</p>
          </section>

          {/* 2. User Roles */}
          <section className="case-study-block" aria-labelledby="cs-roles">
            <span className="section-header__kicker">02 / User Roles</span>
            <h2 id="cs-roles">Four distinct modules tailored to institutional responsibilities</h2>
            <div className="roles-grid">
              {caseStudy.userRoles.map((item) => (
                <div key={item.role} className="role-card">
                  <div className="skill-group__head">
                    <span className="skill-group__icon" aria-hidden="true">
                      <Users size={16} />
                    </span>
                    <h3 className="skill-group__title">{item.role}</h3>
                  </div>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Design Process */}
          <section className="case-study-block" aria-labelledby="cs-process">
            <span className="section-header__kicker">03 / Design Process</span>
            <h2 id="cs-process">From faculty journey mapping to engineering handoff</h2>
            <ol className="process-steps">
              {caseStudy.designProcess.map((phase) => (
                <li key={phase.step} className="process-step">
                  <span className="process-step__num">STEP {phase.step}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 4. User Flows */}
          <section className="case-study-block" aria-labelledby="cs-flows">
            <span className="section-header__kicker">04 / User Flows</span>
            <h2 id="cs-flows">Role-based operational pathways</h2>
            <p className="prose-limit">
              Conceptual flow diagram illustrating how tasks progress across each module for 160+ visiting faculty members.
            </p>
            <div className="flow-diagram" role="region" aria-label="Role-based user flow diagram" tabIndex={0}>
              <div className="flow-lanes">
                {caseStudy.userFlows.map((lane) => (
                  <div key={lane.role} className="flow-lane">
                    <span className="flow-lane__role">
                      <GitBranch size={14} style={{ display: 'inline', marginInlineEnd: '0.35rem' }} aria-hidden="true" />
                      {lane.role}
                    </span>
                    <div className="flow-lane__nodes">
                      {lane.nodes.map((node, idx) => (
                        <React.Fragment key={node}>
                          <span className="flow-node">{node}</span>
                          {idx < lane.nodes.length - 1 && (
                            <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Final Interface Screens */}
          <section className="case-study-block" aria-labelledby="cs-screenshots">
            <span className="section-header__kicker">05 / Final Interface Screens</span>
            <h2 id="cs-screenshots">Final interface screens</h2>
            <div className="case-screen-grid">
              {caseStudy.finalScreens.map((shot) => (
                <figure key={shot.title} className="case-screen-figure">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    className="case-screen-figure__img"
                  />
                  <figcaption>
                    <span className="case-screen-figure__title">{shot.title}</span>
                    <span className="case-screen-figure__caption">{shot.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* 6. Design Decisions and Learnings */}
          <section className="case-study-block" aria-labelledby="cs-learnings">
            <span className="section-header__kicker">06 / Design Decisions &amp; Learnings</span>
            <h2 id="cs-learnings">Reflections from designing a 55+ page application</h2>
            <div className="roles-grid">
              {caseStudy.decisionsAndLearnings.map((item) => (
                <div key={item.title} className="role-card">
                  <div className="skill-group__head">
                    <span className="skill-group__icon" aria-hidden="true">
                      <CheckCircle2 size={16} />
                    </span>
                    <h3 className="skill-group__title">{item.title}</h3>
                  </div>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
