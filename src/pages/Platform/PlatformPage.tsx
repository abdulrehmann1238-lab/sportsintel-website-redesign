import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Compass,
  Award,
  BarChart3,
  Layers,
  Store,
  Trophy,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { AthleteDashboardShowcase } from '../../components/dashboards/AthleteDashboardShowcase';
import { PerformanceIntelligenceModule } from '../../components/dashboards/PerformanceIntelligenceModule';

const ARCHITECTURE_NODES = [
  {
    id: 'profiles',
    title: 'Athlete Profiles',
    category: 'Core Identity',
    to: '/athletes-families',
    icon: Users,
    summary:
      'Centralizes athletic film, academic transcripts, club context, and verified VALD testing into one coach-ready record.',
    outputs: ['Profile Readiness Index', 'Structured Highlight Reels', 'Academic Verification'],
  },
  {
    id: 'recruiting',
    title: 'Recruiting Intelligence',
    category: 'Discovery & Evaluation',
    to: '/recruiting',
    icon: Compass,
    summary:
      'Gives college coaches rapid discovery filters, side-by-side athlete comparisons, and organized recruiting boards.',
    outputs: ['Multi-Metric Filtering', 'Head-to-Head Compare', 'Stage Management'],
  },
  {
    id: 'ratings',
    title: 'Player Ratings',
    category: 'Objective Indexing',
    to: '/platform#ratings',
    icon: Award,
    summary:
      'Contextualizes verified speed, power, agility, and strength metrics against sport, position, and graduation class benchmarks.',
    outputs: ['Class Percentiles', 'Positional Benchmarks', 'Composite SI Index'],
  },
  {
    id: 'analytics',
    title: 'Performance Analytics',
    category: 'Sports Science',
    to: '/performance-testing',
    icon: BarChart3,
    summary:
      'Transforms VALD ForceDecks and SmartSpeed combine captures into Athlete Intelligence Reports™ and seasonal trend lines.',
    outputs: ['Athlete Intelligence Report™', 'Asymmetry Monitoring', '12-Month Progression'],
  },
  {
    id: 'teams',
    title: 'Team Management',
    category: 'Club & Program Ops',
    to: '/team-management',
    icon: Layers,
    summary:
      'Equips club directors and coaches with multi-team roster oversight, position depth views, and development tracking.',
    outputs: ['Multi-Team Rosters', 'Recruiting Readiness Rollups', 'Event Scheduling'],
  },
  {
    id: 'marketplace',
    title: 'Marketplace',
    category: 'Connected Ecosystem',
    to: '/marketplace',
    icon: Store,
    summary:
      'Connects athletes and families with training programs, indoor complexes, combines, coaching, and recruiting education.',
    outputs: ['Curated Categories', 'Regional Discovery', 'Saved Resource Lists'],
  },
  {
    id: 'leaderboards',
    title: 'Events & Leaderboards',
    category: 'Verified Transparency',
    to: '/leaderboards',
    icon: Trophy,
    summary:
      'Publishes standardized combine performance rankings across events, age groups, and classes alongside facility discovery.',
    outputs: ['Event Podiums', 'Sortable Metric Tables', 'Facility Locator Integration'],
  },
];

export const PlatformPage: React.FC = () => {
  const [selectedNodeId, setSelectedNodeId] = useState(ARCHITECTURE_NODES[0].id);
  const selectedNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ?? ARCHITECTURE_NODES[0];

  return (
    <div className="bg-[#F7F7F3] text-[#171C20]">
      {/* Dark Cinematic Platform Hero */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 bg-[#171C20] text-white overflow-hidden">
        <img
          src={MEDIA.pages.platformHero}
          alt="Track runners in motion"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171C20] via-[#171C20]/75 to-[#171C20]/60" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#D9D0C3]">
              <span className="h-[1px] w-6 bg-[#C66A43]" />
              The Sports Intel Platform
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">
              EVERYTHING CONNECTED.
              <br />
              EVERY ATHLETE IN FOCUS.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Explore the architecture uniting Athlete Profiles, Recruiting Intelligence, Sports Intel Player Ratings, Performance Analytics, Team Management, Marketplace, and Event Leaderboards.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                withArrow
                className="bg-white text-[#171C20] border-white"
              >
                Book a Platform Walkthrough
              </Button>
              <Button to="/recruiting" variant="ghost-light" size="lg">
                Try Recruiting Workspace
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Architecture Visualization */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
              Interactive System Architecture
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Seven connected layers powered by one verified athlete record.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64717B]">
              Select any module below to inspect how data flows across the Sports Intel ecosystem and jump directly into its live interactive experience.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Clickable Architecture Node Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ARCHITECTURE_NODES.map((node, index) => {
                const active = node.id === selectedNodeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-5 rounded-[4px] border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#172B3A] text-white border-[#172B3A] shadow-lg'
                        : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-display font-bold uppercase tracking-[0.16em] ${
                          active ? 'text-[#D9D0C3]' : 'text-[#64717B]'
                        }`}
                      >
                        0{index + 1} · {node.category}
                      </span>
                      <node.icon
                        className={`w-4 h-4 ${active ? 'text-[#C66A43]' : 'text-[#172B3A]'}`}
                      />
                    </div>
                    <h3 className="mt-2.5 font-display text-base font-bold">{node.title}</h3>
                  </button>
                );
              })}
            </div>

            {/* Active Module Detail Inspector */}
            <div className="lg:col-span-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[6px] p-7 sm:p-8 lg:sticky lg:top-24">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[4px] bg-[#172B3A] text-white flex items-center justify-center">
                  <selectedNode.icon className="w-5 h-5 text-[#D9D0C3]" />
                </div>
                <div>
                  <span className="text-[10px] font-display font-bold uppercase tracking-[0.18em] text-[#C66A43]">
                    {selectedNode.category}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#171C20]">
                    {selectedNode.title}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-sm text-[#64717B] leading-relaxed">
                {selectedNode.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E9ECE9]">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.16em] text-[#172B3A]">
                  Key Platform Capabilities
                </span>
                <ul className="mt-3 space-y-2 text-xs text-[#171C20]">
                  {selectedNode.outputs.map((out) => (
                    <li key={out} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C66A43] shrink-0" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  to={selectedNode.to}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.14em] rounded-[3px] hover:bg-[#1F394D] transition-colors"
                >
                  <span>Open {selectedNode.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Deep Dive 1: Athlete Profiles & Player Ratings */}
      <section id="ratings" className="py-20 sm:py-28 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <Reveal className="max-w-2xl">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
              Athlete Profiles &amp; Sports Intel Player Ratings
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Objective context alongside every highlight.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64717B] leading-relaxed">
              Sports Intel Player Ratings combine verified physical metrics with sport and class benchmarks—helping athletes understand where they stand and enabling faster, fairer coach evaluations.
            </p>
          </Reveal>
          <AthleteDashboardShowcase allowAthleteSwitch />
        </div>
      </section>

      {/* Capability Deep Dive 2: Performance Analytics */}
      <section id="analytics" className="py-20 sm:py-28 bg-[#EFF2EE] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 space-y-10">
          <Reveal className="max-w-2xl">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
              Performance Analytics &amp; AIR™
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Turn combine telemetry into longitudinal growth.
            </h2>
          </Reveal>
          <PerformanceIntelligenceModule />
        </div>
      </section>

      {/* Final Platform CTA */}
      <section className="py-20 sm:py-24 bg-[#172B3A] text-white text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
            SEE THE FULL PLATFORM LIVE WITH OUR TEAM.
          </h2>
          <p className="mt-4 text-base text-white/75">
            Whether you are managing a club, recruiting a collegiate class, or supporting your athlete, we will tailor a walkthrough to your goals.
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="accent" size="lg" withArrow>
              Book a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
