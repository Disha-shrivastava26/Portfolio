import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { experienceData } from '../data/portfolioData';

export function Experience({ onOpenCaseStudy }) {
  return (
    <section id="experience" className="section section--tinted" aria-labelledby="experience-heading" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          kicker="03 / Experience & UI/UX Case Study"
          title="Designing systems for institutional scale."
          subtitle="Applied product design experience mapping real academic workflows into structured, multi-role web interfaces."
          titleId="experience-heading"
        />

        <motion.article
          className="experience-feature"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="experience-feature__top">
            <div>
              <div className="experience-feature__meta">
                <span className="tag tag--accent">{experienceData.role}</span>
                <span className="tag">{experienceData.organization}</span>
              </div>
              <h3>{experienceData.title}</h3>
            </div>

            <button
              type="button"
              className="btn btn--accent"
              onClick={onOpenCaseStudy}
            >
              <Layers size={16} aria-hidden="true" />
              <span>Read Full UI/UX Case Study</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>

          <ul className="experience-highlights">
            {experienceData.metrics.map((item) => (
              <li key={item.value} className="experience-highlight-item">
                <span className="experience-highlight-item__metric">{item.value}</span>
                <p className="experience-highlight-item__text">{item.label}</p>
              </li>
            ))}
          </ul>

          <div className="tag-list" aria-label="Tools and methodologies used">
            {experienceData.tools.map((tool) => (
              <span key={tool} className="tag">
                {tool}
              </span>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
