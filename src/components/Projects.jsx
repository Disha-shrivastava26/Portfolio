import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, BookOpen } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PlaceholderFrame } from './PlaceholderFrame';
import { projectsData } from '../data/portfolioData';

export function Projects({ onSelectProject }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          kicker="04 / Selected Work"
          title="Featured Projects"
          subtitle="Products spanning AI-augmented meal planning, workflow organization, REST API integration, and responsive web engineering."
          titleId="projects-heading"
        />

        <div className="projects-grid">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="project-card__media">
                {project.thumbnail.type === 'image' ? (
                  <img
                    src={project.thumbnail.src}
                    alt={project.thumbnail.alt}
                    width={project.thumbnail.width}
                    height={project.thumbnail.height}
                    loading="lazy"
                    className="project-card__img"
                  />
                ) : (
                  <PlaceholderFrame
                    badge={project.thumbnail.badge}
                    title={project.thumbnail.title}
                    note={project.thumbnail.note}
                  />
                )}
              </div>

              <div className="project-card__body">
                <div>
                  <span className="project-card__category">{project.category}</span>
                  <div className="project-card__header">
                    <h3>{project.title}</h3>
                  </div>
                </div>

                <p className="project-card__desc">{project.description}</p>

                {project.problem && project.solution && (
                  <dl className="project-card__details">
                    <div>
                      <dt>Problem: </dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>Solution: </dt>
                      <dd>{project.solution}</dd>
                    </div>
                  </dl>
                )}

                {project.purpose && (
                  <dl className="project-card__details">
                    <div>
                      <dt>Purpose: </dt>
                      <dd>{project.purpose}</dd>
                    </div>
                  </dl>
                )}

                <ul className="tag-list" aria-label={`${project.title} tech stack`}>
                  {project.techStack.map((tech) => (
                    <li key={tech} className="tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span className="btn btn--ghost btn--sm" aria-disabled="true" title={project.liveNote}>
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Demo Pending</span>
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="btn btn--ghost btn--sm" aria-disabled="true" title={project.githubNote}>
                      <Github size={14} aria-hidden="true" />
                      <span>Repo Placeholder</span>
                    </span>
                  )}

                  {project.hasCaseStudy && (
                    <button
                      type="button"
                      className="btn btn--accent btn--sm"
                      onClick={() => onSelectProject(project)}
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>View Case Study</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
