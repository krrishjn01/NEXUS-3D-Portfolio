import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span className="font-mono site-footer__brand">
          {portfolioData.brand.name} · {CURRENT_YEAR}
        </span>
        <span className="site-footer__note">
          Built with React &amp; Vite · Phase 1 Foundation
        </span>
      </div>
    </footer>
  );
}
