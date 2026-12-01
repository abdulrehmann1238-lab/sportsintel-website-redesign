import React from 'react';
import {
  Compass,
  SlidersHorizontal,
  ArrowLeftRight,
  Columns3,
  ClipboardCheck,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { RecruitingWorkspace } from '../../components/dashboards/RecruitingWorkspace';

const COACH_CAPABILITIES = [
  {
    icon: Compass,
    title: 'Athlete Discovery',
    desc: 'Filter prospects across sports, positions, graduation classes, academic thresholds, and verified physical benchmarks.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Recruiting Intelligence',
    desc: 'Separate objective verified combine performance from unverified self-reported numbers.',
  },
  {
    icon: ClipboardCheck,
    title: 'Player Evaluations',
    desc: 'Log structured scouting notes, athletic scores, and positional fit directly alongside film and transcripts.',
  },
  {
    icon: ArrowLeftRight,
    title: 'Athlete Comparison',
    desc: 'Compare speed, agility, vertical jump, height, and class trajectory head-to-head in seconds.',
  },
  {
    icon: Columns3,
    title: 'Recruiting Boards',
    desc: 'Organize prospects cleanly across Prospect, Evaluating, Priority, and Offer Watch stages.',
  },
  {
    icon: MessageSquare,
    title: 'Communication Workflows',
    desc: 'Keep staff aligned around shared evaluation status, upcoming showcase schedules, and club contacts.',
  },
];

export const CoachesPage: React.FC = () => {
  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Split Hero */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Coaches &amp; Recruiters
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                FIND THE RIGHT TALENT.
                <br />
                MAKE MORE INFORMED DECISIONS.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#64717B] leading-relaxed max-w-xl">
                Discover athletes, compare performance, organize evaluations, and bring your recruiting workflow together.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Button
                  onClick={() =>
                    document.getElementById('coach-dashboard')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Explore Coach Tools
                </Button>
                <Button to="/contact" variant="outline" size="lg">
                  Book a Staff Demo
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-[6px] overflow-hidden aspect-[4/3] bg-[#171C20]">
                <img
                  src={MEDIA.pages.coachesHero}
                  alt="Coach evaluating athletes on the field"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-[4px] p-4 border border-[#E9ECE9]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                      Evaluation Scorecard Snapshot (Sample)
                    </span>
                    <span className="text-[#C66A43] font-semibold">VALD Verified</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-3 text-xs tabular-nums">
                    <div>
                      <span className="text-[#64717B] block">Acceleration</span>
                      <strong className="text-[#171C20]">92nd pct</strong>
                    </div>
                    <div>
                      <span className="text-[#64717B] block">Explosiveness</span>
                      <strong className="text-[#171C20]">89th pct</strong>
                    </div>
                    <div>
                      <span className="text-[#64717B] block">Academic Fit</span>
                      <strong className="text-[#171C20]">3.92 GPA</strong>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Live Coach Recruiting Workspace */}
      <section id="coach-dashboard" className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
                Interactive Coach Dashboard
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
                Filter, compare, evaluate, and organize—without leaving one view.
              </h2>
            </div>
            <p className="text-sm text-[#64717B] max-w-md">
              Try searching prospects, filtering by sport or class, saving targets, moving board stages, or switching to side-by-side comparison.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <RecruitingWorkspace mode="full" />
          </Reveal>
        </div>
      </section>

      {/* Six Workflow Modules */}
      <section className="py-20 sm:py-28 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-14">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
              Built for Recruiting Staffs
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Every stage of evaluation, connected.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COACH_CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.05}>
                <div className="h-full p-7 bg-white border border-[#E9ECE9] rounded-[4px] flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-[3px] bg-[#EFF2EE] text-[#172B3A] flex items-center justify-center">
                      <cap.icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#171C20]">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#64717B] leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Evaluation Scorecard Feature Highlight */}
      <section className="py-20 sm:py-24 bg-[#171C20] text-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#D9D0C3]">
              Standardized Staff Alignment
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">
              Make every recruiting meeting faster and more objective.
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed max-w-2xl">
              Instead of reconciling scattered spreadsheets across assistant coaches, Sports Intel keeps verified testing, academic snapshots, and evaluation notes anchored to every athlete record.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-white/85">
              {[
                'Consistent VALD combine data across regional showcases',
                'Instant two-athlete comparison for roster decisions',
                'Direct handoff from Recruiting Board to Team Management',
              ].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C66A43] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button to="/contact" variant="accent" size="lg" withArrow>
              Schedule a Coach Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
