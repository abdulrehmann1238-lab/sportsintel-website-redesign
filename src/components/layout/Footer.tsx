import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, CheckCircle2, ArrowRight } from 'lucide-react';
import { SportsIntelLogo } from './SportsIntelLogo';
import { Modal } from '../modals/Modal';
import { trackEvent } from '../../utils/analytics';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    trackEvent('newsletter_subscribe_demo', 'form');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackEvent('back_to_top', 'navigation');
  };

  return (
    <footer className="bg-[#171C20] text-[#F7F7F3] border-t border-white/10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-16 pb-12">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="lg:col-span-5">
            <SportsIntelLogo variant="light" />
            <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-sm">
              Smarter recruiting. Stronger visibility. Better opportunities.
            </p>
            <p className="mt-3 text-xs text-white/45 max-w-sm">
              Interactive redesign concept showcasing Sports Intel’s connected recruiting, performance testing, and team intelligence ecosystem.
            </p>
          </div>

          <div className="lg:col-span-7 lg:flex lg:justify-end">
            <div className="w-full max-w-md">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
                Stay Informed
              </span>
              <p className="mt-1.5 text-sm text-white/70">
                Receive combine dates, product updates, and recruiting insights.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-center gap-3 p-3.5 bg-white/8 border border-[#A7B5A5]/40 rounded-[3px]">
                  <CheckCircle2 className="w-5 h-5 text-[#A7B5A5] shrink-0" />
                  <p className="text-xs text-white/90 leading-relaxed">
                    You’re subscribed to the demo preview list. No real email was transmitted.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="mt-4">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-3 text-sm bg-white/6 border border-white/15 rounded-[3px] text-white placeholder:text-white/40 focus:border-[#D9D0C3] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#C66A43] hover:bg-[#B35A35] text-white text-xs font-display font-semibold uppercase tracking-[0.14em] rounded-[3px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {error && <p className="mt-2 text-xs text-[#E59876]">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 border-b border-white/10">
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link to="/platform" className="hover:text-white transition-colors">
                  Platform
                </Link>
              </li>
              <li>
                <Link to="/recruiting" className="hover:text-white transition-colors">
                  Recruiting
                </Link>
              </li>
              <li>
                <Link to="/performance-testing" className="hover:text-white transition-colors">
                  Performance Testing
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-white transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link to="/leaderboards" className="hover:text-white transition-colors">
                  Leaderboards
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  Facility Locator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
              For Athletes
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link to="/athletes-families" className="hover:text-white transition-colors">
                  Athletes &amp; Families
                </Link>
              </li>
              <li>
                <Link to="/athletes-families#profile-preview" className="hover:text-white transition-colors">
                  Athlete Profiles
                </Link>
              </li>
              <li>
                <Link to="/performance-testing#air-report" className="hover:text-white transition-colors">
                  Performance Benchmarking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
              For Organizations
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link to="/coaches" className="hover:text-white transition-colors">
                  Coaches
                </Link>
              </li>
              <li>
                <Link to="/clubs-organizations" className="hover:text-white transition-colors">
                  Clubs &amp; Organizations
                </Link>
              </li>
              <li>
                <Link to="/team-management" className="hover:text-white transition-colors">
                  Team Management
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Book a Demo
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contact@sportsintel.ai"
                  className="hover:text-white transition-colors"
                >
                  contact@sportsintel.ai
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-white/50">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} Sports Intel. All rights reserved.</span>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <a
                href="https://sportsintel.ai/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://sportsintel.ai/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                X / Twitter
              </a>
              <a
                href="https://sportsintel.ai/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://sportsintel.ai/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                YouTube
              </a>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/15 rounded-[3px] text-white/75 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy — Redesign Concept' : 'Terms of Use — Redesign Concept'}
        subtitle="Informational placeholder for the Sports Intel interactive frontend prototype."
      >
        <div className="space-y-4 text-sm text-[#64717B] leading-relaxed">
          <p>
            This website is a fully interactive frontend redesign concept created for Sports Intel. No personal data entered in contact forms, newsletter fields, or simulated sign-in dialogs is transmitted to external servers.
          </p>
          <p>
            Saved athletes, bookmarked marketplace items, and local demo roster additions are stored only in your browser’s local storage for demonstration continuity.
          </p>
          <p>
            For official Sports Intel policies and legal documentation, please refer to{' '}
            <a
              href="https://sportsintel.ai/"
              target="_blank"
              rel="noreferrer"
              className="text-[#172B3A] underline"
            >
              sportsintel.ai
            </a>
            .
          </p>
        </div>
      </Modal>
    </footer>
  );
};
