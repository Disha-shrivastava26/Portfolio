import React, { useEffect, useRef } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import { PlaceholderFrame } from './PlaceholderFrame';

/**
 * Native <dialog> modal following modern-web-guidance `dialog`:
 * - Uses native showModal() (browser manages top layer, inert background, Esc, focus return).
 * - Uses `closedby="any"` with pointer fallback for Safari.
 * - Single <h1> inside dialog window scope, visible close button, no redundant ARIA modal/focus traps.
 */
export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for browsers without native `closedby="any"`
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleCloseEvent = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-modal-title"
      onClose={handleCloseEvent}
      {...({ closedby: 'any' })}
    >
      {project && (
        <>
          <header className="project-dialog__header">
            <div>
              <span className="mono-label">{project.category}</span>
              <h1 id="project-modal-title" className="project-dialog__title">
                {project.title}
              </h1>
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                className="btn btn--secondary btn--sm"
                aria-label={`Close ${project.title} case study`}
              >
                <X size={16} aria-hidden="true" />
                <span>Close</span>
              </button>
            </form>
          </header>

          <div className="project-dialog__body">
            <p className="section-header__subtitle">{project.description}</p>

            {project.problem && (
              <div>
                <h2>Problem</h2>
                <p style={{ marginBlockStart: '0.45rem' }}>{project.problem}</p>
              </div>
            )}

            {project.solution && (
              <div>
                <h2>Solution</h2>
                <p style={{ marginBlockStart: '0.45rem' }}>{project.solution}</p>
              </div>
            )}

            {project.purpose && (
              <div>
                <h2>Purpose</h2>
                <p style={{ marginBlockStart: '0.45rem' }}>{project.purpose}</p>
              </div>
            )}

            {project.features && project.features.length > 0 && (
              <div>
                <h2>Core Features</h2>
                <ul style={{ paddingInlineStart: '1.25rem', marginBlockStart: '0.5rem', display: 'grid', gap: '0.4rem' }}>
                  {project.features.map((feat) => (
                    <li key={feat} style={{ color: 'var(--ink-secondary)' }}>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2>Tech Stack</h2>
              <ul className="tag-list" style={{ marginBlockStart: '0.6rem' }}>
                {project.techStack.map((tech) => (
                  <li key={tech} className="tag tag--accent">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Interface Previews</h2>
              <div className="project-dialog__gallery" style={{ marginBlockStart: '0.75rem' }}>
                {project.gallery ? (
                  project.gallery.map((shot) => (
                    <figure key={shot.src} className="project-dialog__figure">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                      />
                      <figcaption>{shot.caption}</figcaption>
                    </figure>
                  ))
                ) : (
                  <PlaceholderFrame
                    badge="Preview Placeholder"
                    title={`${project.title} — Interface Screens`}
                    note="Project screenshots are unavailable in this workspace and have not been fabricated."
                  />
                )}
              </div>
            </div>

            <div className="project-card__actions">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <Github size={14} aria-hidden="true" />
                  <span>View GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
