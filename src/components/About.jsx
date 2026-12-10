import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { aboutData } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="section section--tinted" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          kicker="01 / About"
          title="Engineering rigor paired with product craft."
          titleId="about-heading"
        />

        <div className="about-grid">
          <motion.div
            className="about-narrative prose-limit"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {aboutData.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {aboutData.highlights.map((item) => (
              <div
                key={item.label}
                className={`stat-card${item.span ? ' stat-card--span' : ''}`}
              >
                <span className="stat-card__label">{item.label}</span>
                <span className="stat-card__value">{item.value}</span>
                <span className="stat-card__detail">{item.detail}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
