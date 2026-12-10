import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { achievementsData } from '../data/portfolioData';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section section--tinted"
      aria-labelledby="achievements-heading"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeader
          kicker="05 / Achievements & Activities"
          title="Community, Hackathons & Leadership"
          titleId="achievements-heading"
        />

        <ol className="achievements-list">
          {achievementsData.map((item, idx) => (
            <motion.li
              key={item.title}
              className="achievement-row"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="achievement-row__index">{item.index}</span>
              <div>
                <h3 className="achievement-row__title">{item.title}</h3>
                <p className="achievement-row__context">{item.description}</p>
              </div>
              <span className="tag achievement-row__type">{item.category}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
