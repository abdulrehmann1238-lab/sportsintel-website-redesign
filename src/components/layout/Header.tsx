import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Users,
  Compass,
  Building2,
  BarChart3,
  Award,
  Activity,
  MapPin,
  Trophy,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SportsIntelLogo } from './SportsIntelLogo';
import { Modal } from '../modals/Modal';
import { MEDIA } from '../../data/media';
import { trackEvent } from '../../utils/analytics';

type MenuKey = 'solutions' | 'platform' | 'performance' | null;

const DARK_HERO_ROUTES = ['/', '/performance-testing', '/about', '/platform'];

const SOLUTIONS_GROUPS = [
  {
    title: 'Athletes & Families',
    to: '/athletes-families',
    description: 'Build a verified recruiting profile, benchmark your testing, and move forward with clarity.',
    image: MEDIA.ecosystem.athletes,
    icon: Users,
    links: [
      { label: 'Athlete Profiles', to: '/athletes-families#profile-preview' },
      { label: 'Performance Benchmarking', to: '/performance-testing' },
      { label: 'Recruiting Visibility', to: '/athletes-families#visibility' },
      { label: 'Recruiting Resources', to: '/marketplace?category=Development+Resources' },
    ],
  },
  {
    title: 'Coaches & Recruiters',
    to: '/coaches',
    description: 'Discover talent faster, evaluate verified data, and organize your recruiting board in one workspace.',
    image: MEDIA.ecosystem.coaches,
    icon: Compass,
    links: [
      { label: 'Athlete Discovery', to: '/recruiting' },
      { label: 'Player Evaluations', to: '/coaches#coach-dashboard' },
      { label: 'Recruiting Intelligence', to: '/recruiting' },
      { label: 'Roster Management', to: '/team-management' },
    ],
  },
  {
    title: 'Clubs & Organizations',
    to: '/clubs-organizations',
    description: 'Unite team operations, longitudinal athlete tracking, and structured recruiting support across programs.',
    image: MEDIA.ecosystem.organizations,
    icon: Building2,
    links: [
      { label: 'Team Management', to: '/team-management' },
      { label: 'Athlete Oversight', to: '/clubs-organizations#org-dashboard' },
      { label: 'Performance Tracking', to: '/performance-testing' },
      { label: 'Recruiting Support', to: '/clubs-organizations' },
    ],
  },
];

const PLATFORM_ITEMS = [
  {
    label: 'Recruiting Intelligence',
    description: 'Search, filter, compare, and evaluate prospects with verified metrics.',
    to: '/recruiting',
    icon: Compass,
  },
  {
    label: 'Athlete Profiles',
    description: 'Unified academic, athletic, video, and combine testing presentation.',
    to: '/athletes-families',
    icon: Users,
  },
  {
    label: 'Sports Intel Player Ratings',
    description: 'Objective performance indexing calibrated by sport, position, and class.',
    to: '/platform#ratings',
    icon: Award,
  },
  {
    label: 'Performance Analytics',
    description: 'Longitudinal progress tracking and positional benchmarking.',
    to: '/platform#analytics',
    icon: BarChart3,
  },
  {
    label: 'Team Management',
    description: 'Centralized rosters, schedules, and development oversight.',
    to: '/team-management',
    icon: Layers,
  },
];

const PERFORMANCE_ITEMS = [
  {
    label: 'Combines & Testing',
    description: 'Mobile VALD performance testing delivered on-site by certified staff.',
    to: '/performance-testing',
    icon: Activity,
  },
  {
    label: 'Facility Locator',
    description: 'Explore training complexes, labs, and combine venues.',
    to: '/facilities',
    icon: MapPin,
  },
  {
    label: 'Event Leaderboards',
    description: 'Verified combine rankings filterable by sport, event, and grad year.',
    to: '/leaderboards',
    icon: Trophy,
  },
  {
    label: 'Athlete Intelligence Report™',
    description: 'Actionable testing breakdowns highlighting strengths and next steps.',
    to: '/performance-testing#air-report',
    icon: FileText,
  },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>('solutions');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<'Athlete / Family' | 'Coach / Recruiter' | 'Club Director'>('Athlete / Family');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const hasDarkHero = DARK_HERO_ROUTES.includes(location.pathname);
  const isTransparent = hasDarkHero && !scrolled && !openMenu && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMouseEnter = (key: MenuKey) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 160);
  };

  const isSolutionsActive = ['/athletes-families', '/coaches', '/clubs-organizations'].includes(location.pathname);
  const isPlatformActive = ['/platform', '/recruiting', '/team-management'].includes(location.pathname);
  const isPerformanceActive = ['/performance-testing', '/facilities', '/leaderboards'].includes(location.pathname);

  const linkTextColor = isTransparent
    ? 'text-white/90 hover:text-white'
    : 'text-[#171C20]/85 hover:text-[#172B3A]';

  const activeIndicatorClass = isTransparent ? 'bg-[#C66A43]' : 'bg-[#172B3A]';

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    trackEvent('demo_login_preview', 'engagement', { role: loginRole });
    setLoginSuccess(true);
  };

  return (
    <>
      <header
        ref={navRef}
        onMouseLeave={handleMouseLeave}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-transparent border-b border-white/10 h-20'
            : scrolled
            ? 'bg-[#F7F7F3]/95 backdrop-blur-md border-b border-[#E9ECE9] h-16 shadow-[0_1px_12px_rgba(23,28,32,0.04)]'
            : 'bg-[#F7F7F3]/95 backdrop-blur-md border-b border-[#E9ECE9] h-20'
        }`}
      >
        <div className="mx-auto max-w-[1380px] h-full px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => trackEvent('logo_click', 'navigation')}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 rounded-[2px]"
            aria-label="Sports Intel Home"
          >
            <SportsIntelLogo variant={isTransparent ? 'light' : 'dark'} />
          </Link>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {/* Solutions */}
            <div onMouseEnter={() => handleMouseEnter('solutions')}>
              <button
                type="button"
                aria-expanded={openMenu === 'solutions'}
                onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.02em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${linkTextColor}`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'solutions' ? 'rotate-180' : ''
                  }`}
                />
                {(isSolutionsActive || openMenu === 'solutions') && (
                  <span className={`absolute bottom-0 left-4 right-4 h-[2px] ${activeIndicatorClass}`} />
                )}
              </button>
            </div>

            {/* Platform */}
            <div onMouseEnter={() => handleMouseEnter('platform')}>
              <button
                type="button"
                aria-expanded={openMenu === 'platform'}
                onClick={() => setOpenMenu(openMenu === 'platform' ? null : 'platform')}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.02em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${linkTextColor}`}
              >
                <span>Platform</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'platform' ? 'rotate-180' : ''
                  }`}
                />
                {(isPlatformActive || openMenu === 'platform') && (
                  <span className={`absolute bottom-0 left-4 right-4 h-[2px] ${activeIndicatorClass}`} />
                )}
              </button>
            </div>

            {/* Performance */}
            <div onMouseEnter={() => handleMouseEnter('performance')}>
              <button
                type="button"
                aria-expanded={openMenu === 'performance'}
                onClick={() => setOpenMenu(openMenu === 'performance' ? null : 'performance')}
                className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.02em] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${linkTextColor}`}
              >
                <span>Performance</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'performance' ? 'rotate-180' : ''
                  }`}
                />
                {(isPerformanceActive || openMenu === 'performance') && (
                  <span className={`absolute bottom-0 left-4 right-4 h-[2px] ${activeIndicatorClass}`} />
                )}
              </button>
            </div>

            {/* Marketplace */}
            <Link
              to="/marketplace"
              onMouseEnter={() => setOpenMenu(null)}
              className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${linkTextColor}`}
            >
              Marketplace
              {location.pathname === '/marketplace' && (
                <span className={`absolute bottom-0 left-4 right-4 h-[2px] ${activeIndicatorClass}`} />
              )}
            </Link>

            {/* About */}
            <Link
              to="/about"
              onMouseEnter={() => setOpenMenu(null)}
              className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${linkTextColor}`}
            >
              About
              {location.pathname === '/about' && (
                <span className={`absolute bottom-0 left-4 right-4 h-[2px] ${activeIndicatorClass}`} />
              )}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setLoginSuccess(false);
                setLoginModalOpen(true);
                trackEvent('header_login_open', 'navigation');
              }}
              className={`px-3 py-2 text-[13px] font-medium transition-colors cursor-pointer ${linkTextColor}`}
            >
              Log In
            </button>
            <Link
              to="/contact"
              onClick={() => trackEvent('header_book_demo', 'conversion')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.13em] rounded-[3px] transition-all duration-200 ${
                isTransparent
                  ? 'bg-white text-[#171C20] hover:bg-[#F1ECE4]'
                  : 'bg-[#172B3A] text-white hover:bg-[#1F394D]'
              }`}
            >
              <span>Book a Demo</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 rounded-[4px] transition-colors cursor-pointer ${
              isTransparent ? 'text-white hover:bg-white/10' : 'text-[#171C20] hover:bg-[#E9ECE9]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Desktop Mega Menus */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => {
                if (closeTimeoutRef.current) {
                  window.clearTimeout(closeTimeoutRef.current);
                  closeTimeoutRef.current = null;
                }
              }}
              onMouseLeave={handleMouseLeave}
              className="hidden lg:block absolute top-full inset-x-0 bg-[#F7F7F3] border-b border-[#E9ECE9] shadow-[0_24px_48px_rgba(23,28,32,0.12)]"
            >
              <div className="mx-auto max-w-[1380px] px-10 py-9">
                {openMenu === 'solutions' && (
                  <div className="grid grid-cols-3 gap-8">
                    {SOLUTIONS_GROUPS.map((group) => (
                      <div
                        key={group.title}
                        className="group/col bg-white border border-[#E9ECE9] rounded-[4px] overflow-hidden flex flex-col justify-between hover:border-[#D9D0C3] transition-colors"
                      >
                        <div>
                          <Link to={group.to} className="block relative h-32 overflow-hidden">
                            <img
                              src={group.image}
                              alt={group.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover/col:scale-[1.03]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/70 via-[#171C20]/20 to-transparent" />
                            <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                              <group.icon className="w-4 h-4 text-[#D9D0C3]" />
                              <span className="font-display text-sm font-bold tracking-tight">
                                {group.title}
                              </span>
                            </div>
                          </Link>
                          <div className="p-5">
                            <p className="text-xs leading-relaxed text-[#64717B]">{group.description}</p>
                            <ul className="mt-4 space-y-2 border-t border-[#E9ECE9] pt-4">
                              {group.links.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    to={item.to}
                                    className="flex items-center justify-between text-[13px] font-medium text-[#171C20] hover:text-[#C66A43] transition-colors py-0.5"
                                  >
                                    <span>{item.label}</span>
                                    <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <Link
                          to={group.to}
                          className="px-5 py-3 bg-[#F7F7F3] border-t border-[#E9ECE9] text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#172B3A] hover:text-[#C66A43] flex items-center justify-between transition-colors"
                        >
                          <span>Explore {group.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}

                {openMenu === 'platform' && (
                  <div className="grid grid-cols-12 gap-8 items-stretch">
                    <div className="col-span-8 grid grid-cols-2 gap-4">
                      {PLATFORM_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="group/item flex items-start gap-4 p-4 bg-white border border-[#E9ECE9] rounded-[4px] hover:border-[#172B3A]/30 transition-all"
                        >
                          <div className="p-2.5 bg-[#F7F7F3] text-[#172B3A] rounded-[3px] group-hover/item:bg-[#172B3A] group-hover/item:text-white transition-colors">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-display text-sm font-bold text-[#171C20] group-hover/item:text-[#172B3A] flex items-center gap-1.5">
                              <span>{item.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#64717B]">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="col-span-4 bg-[#172B3A] text-white rounded-[4px] p-6 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-display font-semibold uppercase tracking-[0.2em] text-[#D9D0C3]">
                          THE ECOSYSTEM
                        </span>
                        <h4 className="mt-2 font-display text-xl font-bold leading-snug">
                          One connected architecture for recruiting and development.
                        </h4>
                        <p className="mt-3 text-xs leading-relaxed text-white/75">
                          See how Athlete Profiles, verified VALD combine metrics, Player Ratings, and Team Management work together.
                        </p>
                      </div>
                      <Link
                        to="/platform"
                        className="mt-6 inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#D9D0C3] hover:text-white transition-colors"
                      >
                        <span>Explore Full Platform</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {openMenu === 'performance' && (
                  <div className="grid grid-cols-12 gap-8 items-stretch">
                    <div className="col-span-8 grid grid-cols-2 gap-4">
                      {PERFORMANCE_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="group/item flex items-start gap-4 p-4 bg-white border border-[#E9ECE9] rounded-[4px] hover:border-[#172B3A]/30 transition-all"
                        >
                          <div className="p-2.5 bg-[#EFF2EE] text-[#172B3A] rounded-[3px] group-hover/item:bg-[#172B3A] group-hover/item:text-white transition-colors">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-display text-sm font-bold text-[#171C20] flex items-center gap-1.5">
                              <span>{item.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#64717B]">
                              {item.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="col-span-4 relative rounded-[4px] overflow-hidden min-h-[210px] flex flex-col justify-end p-6">
                      <img
                        src={MEDIA.combines.main}
                        alt="Athletic performance testing"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/90 via-[#171C20]/45 to-[#171C20]/20" />
                      <div className="relative z-10 text-white">
                        <span className="inline-block text-[10px] font-display font-semibold uppercase tracking-[0.2em] text-[#D9D0C3]">
                          POWERED BY VALD TECHNOLOGY
                        </span>
                        <h4 className="mt-1.5 font-display text-lg font-bold">
                          Bring a Verified Combine to Your Team
                        </h4>
                        <Link
                          to="/performance-testing"
                          className="mt-3 inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-white hover:text-[#D9D0C3] transition-colors"
                        >
                          <span>View Testing Protocols</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Height Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#F7F7F3] pt-20 overflow-y-auto"
          >
            <div className="px-6 py-6 flex flex-col min-h-full justify-between gap-8">
              <div className="space-y-2">
                {/* Solutions Accordion */}
                <div className="border-b border-[#E9ECE9] pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'solutions' ? null : 'solutions')
                    }
                    className="w-full py-3 flex items-center justify-between font-display text-lg font-bold text-[#171C20] cursor-pointer"
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64717B] transition-transform ${
                        mobileAccordion === 'solutions' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'solutions' && (
                    <div className="pl-2 pb-3 space-y-4">
                      {SOLUTIONS_GROUPS.map((g) => (
                        <div key={g.title}>
                          <Link
                            to={g.to}
                            className="block font-display text-sm font-bold text-[#172B3A]"
                          >
                            {g.title}
                          </Link>
                          <p className="mt-0.5 text-xs text-[#64717B]">{g.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Platform Accordion */}
                <div className="border-b border-[#E9ECE9] pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'platform' ? null : 'platform')
                    }
                    className="w-full py-3 flex items-center justify-between font-display text-lg font-bold text-[#171C20] cursor-pointer"
                  >
                    <span>Platform</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64717B] transition-transform ${
                        mobileAccordion === 'platform' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'platform' && (
                    <div className="pl-2 pb-3 space-y-3">
                      <Link to="/platform" className="block text-sm font-semibold text-[#C66A43]">
                        Platform Overview
                      </Link>
                      {PLATFORM_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="block text-sm font-medium text-[#171C20]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Performance Accordion */}
                <div className="border-b border-[#E9ECE9] pb-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'performance' ? null : 'performance')
                    }
                    className="w-full py-3 flex items-center justify-between font-display text-lg font-bold text-[#171C20] cursor-pointer"
                  >
                    <span>Performance</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64717B] transition-transform ${
                        mobileAccordion === 'performance' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileAccordion === 'performance' && (
                    <div className="pl-2 pb-3 space-y-3">
                      {PERFORMANCE_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          className="block text-sm font-medium text-[#171C20]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  to="/marketplace"
                  className="block py-3 border-b border-[#E9ECE9] font-display text-lg font-bold text-[#171C20]"
                >
                  Marketplace
                </Link>
                <Link
                  to="/about"
                  className="block py-3 border-b border-[#E9ECE9] font-display text-lg font-bold text-[#171C20]"
                >
                  About
                </Link>
              </div>

              <div className="space-y-3 pt-4 pb-8">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setLoginSuccess(false);
                    setLoginModalOpen(true);
                  }}
                  className="w-full py-3.5 text-center text-xs font-display font-semibold uppercase tracking-[0.14em] border border-[#172B3A] text-[#172B3A] rounded-[3px] cursor-pointer"
                >
                  Log In
                </button>
                <Link
                  to="/contact"
                  className="block w-full py-3.5 text-center text-xs font-display font-semibold uppercase tracking-[0.14em] bg-[#172B3A] text-white rounded-[3px]"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Demo Access / Log In Modal */}
      <Modal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        title="Sports Intel Member Access"
        subtitle="Frontend concept preview — select a role to explore the interactive experience."
        maxWidthClass="max-w-md"
      >
        {loginSuccess ? (
          <div className="py-4 text-center">
            <div className="mx-auto w-11 h-11 rounded-full bg-[#EFF2EE] text-[#172B3A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="mt-4 font-display text-lg font-bold text-[#171C20]">
              Demo Workspace Ready
            </h4>
            <p className="mt-2 text-sm text-[#64717B] leading-relaxed">
              This is an interactive frontend redesign demo—no live credentials are transmitted. Jump directly into the {loginRole} experience below.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                to={
                  loginRole === 'Coach / Recruiter'
                    ? '/recruiting'
                    : loginRole === 'Club Director'
                    ? '/team-management'
                    : '/athletes-families'
                }
                onClick={() => setLoginModalOpen(false)}
                className="w-full py-3 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.14em] rounded-[3px] hover:bg-[#1F394D] transition-colors"
              >
                Open {loginRole} View
              </Link>
              <button
                type="button"
                onClick={() => setLoginModalOpen(false)}
                className="w-full py-2.5 text-xs font-medium text-[#64717B] hover:text-[#171C20] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-2">
                Account Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Athlete / Family', 'Coach / Recruiter', 'Club Director'] as const).map(
                  (role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setLoginRole(role)}
                      className={`px-2 py-2.5 text-[11px] font-medium rounded-[3px] border transition-colors cursor-pointer ${
                        loginRole === role
                          ? 'bg-[#172B3A] text-white border-[#172B3A]'
                          : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                      }`}
                    >
                      {role}
                    </button>
                  )
                )}
              </div>
            </div>
            <div>
              <label
                htmlFor="demo-login-email"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="demo-login-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="name@program.edu"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] focus:bg-white focus:border-[#172B3A] focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-[#64717B]">
              Simulated sign-in preview only. No backend authentication is active in this demo.
            </p>
            <button
              type="submit"
              className="w-full py-3 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.14em] rounded-[3px] hover:bg-[#1F394D] transition-colors cursor-pointer"
            >
              Continue to Interactive Preview
            </button>
          </form>
        )}
      </Modal>
    </>
  );
};
