import React from 'react';
import { profileData } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {new Date().getFullYear()} {profileData.name}. Built with React, Vite &amp; Framer Motion.
        </p>
        <p className="mono-label">IIPS, DAVV · Indore, India</p>
      </div>
    </footer>
  );
}
