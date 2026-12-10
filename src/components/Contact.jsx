import React, { useState } from 'react';
import { Mail, Linkedin, Github, Copy, Check, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { profileData } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="container">
        <div className="contact-card">
          <div>
            <SectionHeader
              kicker="06 / Contact"
              title="Let's build something thoughtful together."
              titleId="contact-heading"
            />
            <p className="prose-limit">
              I am always glad to connect about frontend engineering, UI/UX design collaborations, internships, and product-focused projects. Feel free to reach out directly via email or connect on LinkedIn and GitHub.
            </p>
          </div>

          <div className="contact-channels">
            <div className="contact-channel">
              <div className="contact-channel__info">
                <span className="contact-channel__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-channel__label">Email</span>
                  <p className="contact-channel__value">
                    <a href={`mailto:${profileData.email}`}>{profileData.email}</a>
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address to clipboard"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={profileData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
              style={{ textDecoration: 'none' }}
            >
              <div className="contact-channel__info">
                <span className="contact-channel__icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <div>
                  <span className="contact-channel__label">LinkedIn</span>
                  <p className="contact-channel__value">linkedin.com/in/disha-shrivastava-21a697274</p>
                </div>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
            </a>

            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel"
              style={{ textDecoration: 'none' }}
            >
              <div className="contact-channel__info">
                <span className="contact-channel__icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <div>
                  <span className="contact-channel__label">GitHub</span>
                  <p className="contact-channel__value">github.com/Disha-shrivastava26</p>
                </div>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" style={{ color: 'var(--ink-muted)' }} />
            </a>

            <div className="visually-hidden" aria-live="polite">
              {copied ? `Copied ${profileData.email} to clipboard.` : ''}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
