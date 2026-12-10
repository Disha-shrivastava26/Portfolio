import React from 'react';
import { motion } from 'framer-motion';
import { Layout, PenTool, Code2, Wrench, Cpu } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { skillGroups } from '../data/portfolioData';

const iconMap = {
  Layout,
  PenTool,
  Code2,
  Wrench,
  Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading" tabIndex={-1}>
      <div className="container">
        <SectionHeader
          kicker="02 / Capabilities"
          title="Skills & Technical Toolkit"
          subtitle="Structured across frontend engineering, interface design, programming fundamentals, and collaborative tooling."
          titleId="skills-heading"
        />

        <div className="skills-grid">
          {skillGroups.map((group, idx) => {
            const IconComponent = iconMap[group.icon] || Code2;
            return (
              <motion.article
                key={group.id}
                className="skill-group"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="skill-group__head">
                  <span className="skill-group__icon" aria-hidden="true">
                    <IconComponent size={18} />
                  </span>
                  <h3 className="skill-group__title">{group.title}</h3>
                </div>

                <ul className="tag-list">
                  {group.items.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
