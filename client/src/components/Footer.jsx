import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface-container border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          {/* Brand */}
          <div>
            <div className="font-headline-md text-on-surface mb-4">AURA AI</div>
            <p className="font-body-md text-on-surface-variant max-w-sm">
              The digital companion for the mindful athlete. Built for humans, powered by intelligence.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-8 md:gap-12">
            <div className="flex flex-col gap-3">
              <span className="font-label-md uppercase text-primary">Explore</span>
              <Link to="/" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Philosophy
              </Link>
              <Link to="/" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Practice
              </Link>
              <Link to="/nutrition" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Nourish
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-label-md uppercase text-primary">Company</span>
              <a href="#" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Careers
              </a>
              <a href="#" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Support
              </a>
              <a href="#" className="font-body-md text-on-surface-variant hover:text-primary transition-colors no-underline">
                Terms
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-caption text-on-surface-variant">© 2024 AURA AI. The Human Element.</p>
          <div className="flex gap-6">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-all">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-all">
              <span className="material-symbols-outlined">public</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
