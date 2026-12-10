import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Github, Linkedin } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function Hero() {
  return (
    <section id="top" className="section section--hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-eyebrow">
              <span className="hero-eyebrow__dot" aria-hidden="true" />
              <span>IIPS, DAVV Indore · Class of 2028</span>
            </div>

            <p className="hero-name">{profileData.name}</p>

            <h1 id="hero-heading" className="hero-headline" tabIndex={-1}>
              {profileData.headlineLead}{' '}
              <em>{profileData.headlineAccent}</em>
            </h1>

            <p className="hero-intro">{profileData.introduction}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn--primary">
                <span>View My Work</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a
                href={profileData.resumePath}
                download={profileData.resumeFilename}
                className="btn btn--secondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a href="#contact" className="btn btn--ghost">
                <Mail size={16} aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-socials" aria-label="Social profiles">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-artwork"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-artwork__aura" aria-hidden="true" />
            <img
              src="/images/hero-astronaut.jpg"
              alt="Astronaut seated on lunar terrain holding a single warm orange flower"
              width={1024}
              height={1024}
              decoding="async"
              className="hero-artwork__img"
              {...({ fetchpriority: 'high' })}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
