import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Activity,
  Gauge,
  Zap,
  Target,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { MARKETPLACE_LISTINGS, MarketplaceListing } from '../../data/marketplace';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { Modal } from '../../components/modals/Modal';
import { AthleteDashboardShowcase } from '../../components/dashboards/AthleteDashboardShowcase';
import { PerformanceIntelligenceModule } from '../../components/dashboards/PerformanceIntelligenceModule';
import { RecruitingWorkspace } from '../../components/dashboards/RecruitingWorkspace';
import { FacilityMapExplorer } from '../../components/dashboards/FacilityMapExplorer';
import { LeaderboardExplorer } from '../../components/dashboards/LeaderboardExplorer';
import { trackEvent } from '../../utils/analytics';

const COMBINE_STATIONS = [
  {
    id: 'sprint',
    label: 'Laser Sprint Speed',
    metric: '10 / 20 / 40 YD',
    hardware: 'VALD SmartSpeed Plus',
    sample: '4.78s · 1.61s Split',
    detail:
      'Dual-beam electronic laser gates capture acceleration and maximal velocity splits without human stopwatch variance.',
    icon: Gauge,
  },
  {
    id: 'jump',
    label: 'Force-Plate Power',
    metric: 'CMJ & RSI-MOD',
    hardware: 'VALD ForceDecks',
    sample: '31.5" · 2,890 N Peak',
    detail:
      'Dual force plates measure vertical jump height, concentric impulse, eccentric braking, and left-to-right limb symmetry.',
    icon: Zap,
  },
  {
    id: 'agility',
    label: 'Change of Direction',
    metric: '5-10-5 PRO AGILITY',
    hardware: 'VALD SmartSpeed Gates',
    sample: '4.42s Verified',
    detail:
      'Quantifies lateral deceleration, plant stability, and first-step re-acceleration under standardized combine conditions.',
    icon: Activity,
  },
  {
    id: 'strength',
    label: 'Isometric Strength',
    metric: 'HIP & HAMSTRING',
    hardware: 'VALD ForceFrame',
    sample: '2.1% Asymmetry',
    detail:
      'Objective strength and symmetry profiling supporting durable athletic development and return-to-play tracking.',
    icon: Target,
  },
];

const HOME_MARKETPLACE_CATEGORIES = [
  'All',
  'Training & Development',
  'Sports Facilities',
  'Events & Combines',
  'Coaching & Services',
  'Athlete Resources',
] as const;

export const HomePage: React.FC = () => {
  const [activeStation, setActiveStation] = useState(COMBINE_STATIONS[0].id);
  const [marketCategory, setMarketCategory] =
    useState<(typeof HOME_MARKETPLACE_CATEGORIES)[number]>('All');
  const [activeListing, setActiveListing] = useState<MarketplaceListing | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const currentStation =
    COMBINE_STATIONS.find((s) => s.id === activeStation) ?? COMBINE_STATIONS[0];

  const visibleListings =
    marketCategory === 'All'
      ? MARKETPLACE_LISTINGS.slice(0, 6)
      : MARKETPLACE_LISTINGS.filter((item) => item.homeCategory === marketCategory);

  const scrollToPlatform = () => {
    trackEvent('hero_explore_platform', 'engagement');
    document.getElementById('platform-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F7F3] text-[#171C20]">
      {/* ============================================================
          SECTION 1 — CINEMATIC HERO
      ============================================================ */}
      <section className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[#171C20]">
        {/* Background Video + Poster Fallback */}
        <div className="absolute inset-0">
          {!prefersReducedMotion ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={MEDIA.hero.poster}
              preload="metadata"
              className="w-full h-full object-cover object-center scale-[1.01]"
              aria-hidden="true"
            >
              {MEDIA.hero.videoSources.map((src) => (
                <source key={src} src={src} type="video/mp4" />
              ))}
            </video>
          ) : (
            <img
              src={MEDIA.hero.poster}
              alt="Athletes training on an outdoor track"
              className="w-full h-full object-cover object-center"
            />
          )}
          {/* Restrained editorial dark scrim — no neon or artificial glow */}
          <div className="absolute inset-0 bg-[#171C20]/58" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/90 via-[#171C20]/30 to-[#171C20]/45" />
        </div>

        <div className="relative z-10 w-full mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 pt-32 pb-20 lg:py-36">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#C66A43]" />
              <span className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#D9D0C3]">
                SPORTS INTELLIGENCE. REIMAGINED.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[2.75rem] sm:text-6xl lg:text-[4.6rem] font-extrabold text-white leading-[0.98] tracking-[-0.035em]"
            >
              BEYOND HIGHLIGHTS.
              <br />
              BEYOND GUESSWORK.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 text-base sm:text-lg text-white/82 leading-relaxed max-w-xl font-normal"
            >
              Better information. Stronger visibility. Smarter opportunities. Everything athletes, families, and coaches need to navigate the recruiting journey with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <Button
                onClick={scrollToPlatform}
                variant="secondary"
                size="lg"
                withArrow
                className="bg-white text-[#171C20] border-white hover:bg-[#F1ECE4]"
              >
                Explore the Platform
              </Button>
              <Button
                to="/contact"
                onClick={() => trackEvent('hero_book_demo', 'conversion')}
                variant="ghost-light"
                size="lg"
              >
                Book a Demo
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Gentle Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() =>
            document.getElementById('positioning-section')?.scrollIntoView({ behavior: 'smooth' })
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          aria-label="Scroll to next section"
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[10px] font-display uppercase tracking-[0.24em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </section>

      {/* ============================================================
          SECTION 2 — TRUST AND POSITIONING
      ============================================================ */}
      <section
        id="positioning-section"
        className="py-24 sm:py-32 bg-[#F7F7F3] border-b border-[#E9ECE9]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-6">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                A New Standard in Recruiting
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                THE GAME IS CHANGING.
                <br />
                THE WAY WE RECRUIT SHOULD TOO.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:pt-8">
              <p className="text-base sm:text-lg text-[#64717B] leading-relaxed">
                Recruiting is more competitive than ever. Athletes need more than highlight reels. Families need clarity. Coaches need better information. Sports Intel brings the tools, insights, and connections together.
              </p>
            </Reveal>
          </div>

          {/* Four Editorial Statements */}
          <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E9ECE9]">
            {[
              {
                num: '01',
                title: 'More than visibility.',
                desc: 'Present verified athletic ability alongside academics, video, and context coaches actually evaluate.',
              },
              {
                num: '02',
                title: 'More than statistics.',
                desc: 'Translate laser speed, jump kinetics, and agility data into benchmarks that clarify true progression.',
              },
              {
                num: '03',
                title: 'More than scattered information.',
                desc: 'Replace fragmented spreadsheets, email threads, and guesswork with one structured recruiting ecosystem.',
              },
              {
                num: '04',
                title: 'A clearer picture of athletic potential.',
                desc: 'Empower athletes, families, coaches, and clubs to make informed decisions at every stage.',
              },
            ].map((item, idx) => (
              <Reveal
                key={item.num}
                delay={idx * 0.08}
                className={`pt-8 pb-4 sm:pr-8 ${
                  idx > 0 ? 'lg:border-l lg:border-[#E9ECE9] lg:pl-8' : ''
                }`}
              >
                <span className="font-display text-xs font-bold tracking-[0.18em] text-[#C66A43] tabular-nums">
                  {item.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#171C20] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#64717B] leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — THE SPORTS INTEL ECOSYSTEM
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#F7F7F3]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#64717B]">
                The Sports Intel Ecosystem
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                ONE PLATFORM.
                <br />
                EVERY SIDE OF THE GAME.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#64717B] max-w-md leading-relaxed">
              Purpose-built workflows for every stakeholder in modern recruiting—connected by shared, verified intelligence.
            </p>
          </Reveal>

          {/* Editorial Asymmetric Photographic Panels */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Panel A: Athletes & Families — Wide Feature Panel */}
            <Reveal className="lg:col-span-12">
              <Link
                to="/athletes-families"
                className="group relative block overflow-hidden rounded-[6px] bg-[#171C20] min-h-[420px] sm:min-h-[470px]"
              >
                <img
                  src={MEDIA.ecosystem.athletes}
                  alt="Athletes sprinting on an outdoor track"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#171C20]/90 via-[#171C20]/60 to-[#171C20]/20 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="relative z-10 h-full p-7 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[420px] sm:min-h-[470px] max-w-2xl">
                  <div>
                    <span className="inline-block px-3 py-1 bg-white/12 backdrop-blur-xs text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3] rounded-[2px]">
                      Athletes &amp; Families
                    </span>
                    <h3 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight transition-transform duration-300 group-hover:-translate-y-0.5">
                      Your potential deserves to be seen.
                    </h3>
                    <p className="mt-3.5 text-sm sm:text-base text-white/80 leading-relaxed">
                      Build a stronger recruiting presence, understand your performance, and take the next step with greater confidence.
                    </p>
                  </div>

                  <div className="mt-8">
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/85 font-medium pb-6 border-b border-white/15">
                      <span>Athlete Profiles</span>
                      <span>Performance Benchmarking</span>
                      <span>Recruiting Visibility</span>
                      <span>Development Insights</span>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      <span>Explore Athlete Tools</span>
                      <ArrowRight className="w-4 h-4 text-[#C66A43] transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Panel B: Coaches & Recruiters */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <Link
                to="/coaches"
                className="group relative block overflow-hidden rounded-[6px] bg-[#171C20] min-h-[440px]"
              >
                <img
                  src={MEDIA.ecosystem.coaches}
                  alt="Coach observing athletes during field training"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/94 via-[#171C20]/55 to-[#171C20]/20" />
                <div className="relative z-10 p-7 sm:p-10 flex flex-col justify-between min-h-[440px]">
                  <div>
                    <span className="inline-block px-3 py-1 bg-white/12 backdrop-blur-xs text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3] rounded-[2px]">
                      Coaches &amp; Recruiters
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight transition-transform duration-300 group-hover:-translate-y-0.5">
                      Recruit with more clarity.
                    </h3>
                    <p className="mt-3 text-sm text-white/80 leading-relaxed max-w-md">
                      Discover talent, evaluate athletes, and organize your recruiting process with more intelligent tools.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/75 pb-5 border-b border-white/15">
                      <span>Athlete Discovery</span>
                      <span>Player Evaluations</span>
                      <span>Recruiting Intelligence</span>
                      <span>Roster Management</span>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      <span>Explore Coach Tools</span>
                      <ArrowRight className="w-4 h-4 text-[#C66A43] transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Panel C: Clubs & Organizations */}
            <Reveal delay={0.14} className="lg:col-span-6">
              <Link
                to="/clubs-organizations"
                className="group relative block overflow-hidden rounded-[6px] bg-[#171C20] min-h-[440px]"
              >
                <img
                  src={MEDIA.ecosystem.organizations}
                  alt="Club team working together in practice"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/94 via-[#171C20]/55 to-[#171C20]/20" />
                <div className="relative z-10 p-7 sm:p-10 flex flex-col justify-between min-h-[440px]">
                  <div>
                    <span className="inline-block px-3 py-1 bg-white/12 backdrop-blur-xs text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3] rounded-[2px]">
                      Clubs &amp; Organizations
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight transition-transform duration-300 group-hover:-translate-y-0.5">
                      Build stronger programs.
                    </h3>
                    <p className="mt-3 text-sm text-white/80 leading-relaxed max-w-md">
                      Bring athlete development, team organization, and recruiting support into a more connected experience.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/75 pb-5 border-b border-white/15">
                      <span>Team Management</span>
                      <span>Athlete Oversight</span>
                      <span>Performance Tracking</span>
                      <span>Recruiting Support</span>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      <span>Explore Organization Tools</span>
                      <ArrowRight className="w-4 h-4 text-[#C66A43] transition-transform duration-200 group-hover:translate-x-1.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4 — PLATFORM SHOWCASE
      ============================================================ */}
      <section
        id="platform-showcase"
        className="py-24 sm:py-32 bg-white border-y border-[#E9ECE9]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                The Sports Intel Platform
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20] leading-[1.06]">
                A SMARTER WAY TO SEE THE FULL PICTURE.
              </h2>
              <p className="mt-5 font-editorial text-2xl text-[#172B3A] leading-snug">
                More than a highlight reel. A complete picture of the athlete.
              </p>
              <p className="mt-4 text-sm text-[#64717B] leading-relaxed">
                Explore how an interactive Sports Intel profile unites verified VALD combine metrics, academic credentials, game film, and recruiting milestones in one structured view coaches trust.
              </p>

              <ul className="mt-6 space-y-2.5 text-xs text-[#171C20]">
                {[
                  'Switch between Overview, Performance, Academics & Recruiting tabs',
                  'Verified laser speed & force-plate jump telemetry',
                  'Built-in profile completeness & recent activity tracking',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button to="/platform" variant="primary" size="md" withArrow>
                  Explore the Platform
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <AthleteDashboardShowcase allowAthleteSwitch />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5 — PERFORMANCE INTELLIGENCE
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#EFF2EE] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#172B3A]">
                Performance Intelligence
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                MEASURE WHAT MATTERS.
                <br />
                UNDERSTAND WHAT&apos;S NEXT.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="text-sm sm:text-base text-[#64717B] leading-relaxed">
                Turn verified athletic testing into meaningful insights that help athletes understand their development and give coaches a clearer picture of performance.
              </p>
              <Button to="/performance-testing" variant="primary" size="md" withArrow>
                Explore Performance Testing
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <PerformanceIntelligenceModule />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 6 — SPORTS INTEL COMBINES
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#171C20] text-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Photography + Interactive Metric Showcase */}
            <Reveal className="lg:col-span-6 space-y-5">
              <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden border border-white/10">
                <img
                  src={MEDIA.combines.main}
                  alt="Verified athletic combine performance testing"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
                      {currentStation.hardware}
                    </span>
                    <div className="mt-1 font-display text-lg font-bold text-white">
                      {currentStation.label}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-white/60">
                      Sample Output
                    </span>
                    <span className="font-display text-sm font-bold text-[#D9D0C3] tabular-nums">
                      {currentStation.sample}
                    </span>
                  </div>
                </div>
              </div>

              {/* Interactive Combine Station Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COMBINE_STATIONS.map((station) => {
                  const active = station.id === activeStation;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => setActiveStation(station.id)}
                      className={`p-3 text-left rounded-[4px] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#171C20] border-white'
                          : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      <station.icon
                        className={`w-4 h-4 ${active ? 'text-[#C66A43]' : 'text-[#D9D0C3]'}`}
                      />
                      <span className="mt-2 block font-display text-[11px] font-bold leading-tight">
                        {station.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-white/70 leading-relaxed px-1">
                <strong className="text-white">{currentStation.metric}:</strong>{' '}
                {currentStation.detail}
              </p>
            </Reveal>

            {/* Right: Copy + Four Benefits + CTA */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                Sports Intel Combines
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-white leading-[1.04]">
                REAL TESTING.
                <br />
                VERIFIED PERFORMANCE.
                <br />
                ACTIONABLE INSIGHTS.
              </h2>
              <p className="mt-6 text-base text-white/75 leading-relaxed">
                Bring professional athletic testing directly to your team, club, school, or event. Sports Intel combines capture key performance metrics using VALD technology and certified Sports Intel staff.
              </p>

              <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/12 pt-8">
                {[
                  {
                    title: 'Verified Performance Testing',
                    text: 'Consistent protocols powered by pro-grade VALD SmartSpeed, ForceDecks, and ForceFrame systems.',
                  },
                  {
                    title: 'Clear Athlete Benchmarking',
                    text: 'Compare results accurately by sport, graduation class, and positional standards.',
                  },
                  {
                    title: 'Development-Driven Insights',
                    text: 'Every tested athlete receives an Athlete Intelligence Report™ highlighting strengths and next steps.',
                  },
                  {
                    title: 'Mobile Combine Experience',
                    text: 'Certified Sports Intel staff bring the entire lab directly to your turf, court, or tournament venue.',
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="space-y-1.5">
                    <h3 className="font-display text-sm font-bold text-white">{benefit.title}</h3>
                    <p className="text-xs text-white/65 leading-relaxed">{benefit.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-9">
                <Button to="/performance-testing" variant="accent" size="lg" withArrow>
                  Bring a Combine to You
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 7 — RECRUITING INTELLIGENCE
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                Recruiting Intelligence
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                BETTER INFORMATION.
                <br />
                BETTER EVALUATIONS.
                <br />
                SMARTER RECRUITING.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="text-sm sm:text-base text-[#64717B] leading-relaxed">
                Search verified prospects, compare athletic metrics side-by-side, save targets, and move evaluations across your recruiting board—all in one focused workspace.
              </p>
              <Button to="/recruiting" variant="primary" size="md" withArrow>
                Explore Recruiting Tools
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <RecruitingWorkspace mode="preview" />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — MARKETPLACE
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#64717B]">
                Sports Marketplace · Illustrative Preview
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                THE RIGHT CONNECTIONS.
                <br />
                ALL IN ONE PLACE.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="text-sm sm:text-base text-[#64717B] leading-relaxed">
                Explore a connected ecosystem that helps athletes, families, coaches, and organizations discover relevant sports opportunities and resources.
              </p>
              <Button to="/marketplace" variant="outline" size="md" withArrow>
                Explore the Marketplace
              </Button>
            </div>
          </Reveal>

          {/* Category Filter Bar */}
          <div className="mt-10 flex flex-wrap gap-2">
            {HOME_MARKETPLACE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMarketCategory(cat)}
                className={`px-4 py-2 text-xs font-display font-semibold uppercase tracking-[0.11em] rounded-[3px] border transition-colors cursor-pointer ${
                  marketCategory === cat
                    ? 'bg-[#172B3A] text-white border-[#172B3A]'
                    : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleListings.map((listing) => (
              <article
                key={listing.id}
                onClick={() => setActiveListing(listing)}
                className="group bg-[#F7F7F3]/70 border border-[#E9ECE9] rounded-[4px] overflow-hidden hover:border-[#D9D0C3] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#171C20] relative">
                    <img
                      src={listing.image}
                      alt={listing.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#171C20]/85 text-white text-[10px] font-display font-semibold uppercase tracking-[0.14em] rounded-[2px]">
                      {listing.homeCategory}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1.5 text-xs text-[#64717B]">
                      <MapPin className="w-3.5 h-3.5 text-[#172B3A]" />
                      <span>{listing.location}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#171C20] group-hover:text-[#172B3A]">
                      {listing.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#64717B] leading-relaxed">
                      {listing.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#E9ECE9] flex items-center justify-between text-xs font-display font-semibold uppercase tracking-[0.12em] text-[#172B3A]">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#64717B]">
            Note: Listings displayed above are illustrative sample entries demonstrating the Marketplace structure—not verified commercial partnerships or live inventory.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 9 — FACILITY LOCATOR
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#F1ECE4]/65 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                Facility Discovery
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                FIND THE PLACES THAT
                <br />
                MOVE YOU FORWARD.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="text-sm sm:text-base text-[#64717B] leading-relaxed">
                Search training labs, indoor turf complexes, court arenas, and combine venues—click any map marker or card to inspect capabilities.
              </p>
              <Button to="/facilities" variant="primary" size="md" withArrow>
                Find a Facility
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <FacilityMapExplorer compact />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — EVENT LEADERBOARDS
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#172B3A]">
                Event Leaderboards
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                PERFORMANCE YOU CAN SEE.
                <br />
                PROGRESS YOU CAN TRACK.
              </h2>
            </div>
            <div className="max-w-md space-y-4">
              <p className="text-sm sm:text-base text-[#64717B] leading-relaxed">
                Filter verified combine results by event, sport, graduation class, and location—giving athletes clear benchmarks and coaches instant transparency.
              </p>
              <Button to="/leaderboards" variant="outline" size="md" withArrow>
                Explore Leaderboards
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <LeaderboardExplorer compact />
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          SECTION 11 — BRAND STORY
      ============================================================ */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#171C20]">
                <img
                  src={MEDIA.brandStory}
                  alt="Lacrosse athlete focused on the field"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:pl-6">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                Our Philosophy
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold text-[#171C20] leading-[1.04]">
                THE FUTURE OF RECRUITING WON&apos;T BE BUILT ON MORE NOISE.
              </h2>
              <p className="mt-6 font-editorial text-2xl sm:text-3xl text-[#172B3A] leading-snug">
                It will be built on better information, stronger visibility, and smarter systems for everyone involved.
              </p>
              <p className="mt-5 text-sm sm:text-base text-[#64717B] leading-relaxed">
                Sports Intel exists to replace opacity with verifiable truth—giving student-athletes a fairer stage, families a clearer path, and coaches a more reliable foundation for every evaluation.
              </p>
              <div className="mt-8">
                <Button to="/about" variant="primary" size="lg" withArrow>
                  Get to Know Sports Intel
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 12 — FINAL CONVERSION SECTION
      ============================================================ */}
      <section className="relative py-28 sm:py-36 bg-[#172B3A] text-white overflow-hidden">
        <img
          src={MEDIA.finalCta}
          alt="Stadium track environment"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#172B3A]/80 via-[#172B3A]/85 to-[#171C20]/95" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <span className="inline-block text-[11px] font-display font-semibold uppercase tracking-[0.24em] text-[#D9D0C3]">
              Start With Clarity
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.04]">
              YOUR NEXT OPPORTUNITY STARTS WITH BETTER INTELLIGENCE.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-white/78 max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re an athlete, a family, a coach, or an organization, discover how Sports Intel can help you move forward.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <Button
                to="/athletes-families"
                variant="secondary"
                size="lg"
                withArrow
                className="bg-white text-[#171C20] border-white hover:bg-[#F1ECE4]"
              >
                Create Your Profile
              </Button>
              <Button to="/contact" variant="accent" size="lg" withArrow>
                Book a Demo
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Marketplace Listing Detail Modal */}
      <Modal
        open={activeListing !== null}
        onClose={() => setActiveListing(null)}
        title={activeListing?.name ?? ''}
        subtitle={
          activeListing
            ? `${activeListing.homeCategory} · ${activeListing.location} · Illustrative Sample`
            : undefined
        }
      >
        {activeListing && (
          <div className="space-y-5">
            <div className="aspect-[16/9] rounded-[4px] overflow-hidden bg-[#171C20]">
              <img
                src={activeListing.image}
                alt={activeListing.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-sm text-[#64717B] leading-relaxed">
              {activeListing.fullDescription}
            </p>
            <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
              <span className="text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                Key Program Highlights
              </span>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#171C20]">
                {activeListing.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C66A43] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#E9ECE9]">
              <div className="text-xs text-[#64717B]">
                Format: <strong className="text-[#171C20]">{activeListing.format}</strong> ·{' '}
                {activeListing.availability}
              </div>
              <Button to="/marketplace" size="sm" withArrow>
                View Full Marketplace
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
