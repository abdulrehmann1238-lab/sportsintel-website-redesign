import React from 'react';
import {
  Search,
  BarChart3,
  ArrowLeftRight,
  Columns3,
  ClipboardList,
} from 'lucide-react';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { RecruitingWorkspace } from '../../components/dashboards/RecruitingWorkspace';

const PILLARS = [
  {
    icon: Search,
    step: '01',
    title: 'Discover Athletes',
    text: 'Query verified profiles across sports, positions, graduation classes, locations, and academic standards.',
  },
  {
    icon: BarChart3,
    step: '02',
    title: 'Evaluate Performance',
    text: 'Inspect VALD laser sprint times, force-plate jump output, and Athlete Intelligence Reports™ right next to game film.',
  },
  {
    icon: ArrowLeftRight,
    step: '03',
    title: 'Compare Players',
    text: 'Place any two athletes side-by-side to evaluate speed, agility, explosiveness, size, and class context objectively.',
  },
  {
    icon: Columns3,
    step: '04',
    title: 'Organize Recruiting Boards',
    text: 'Track prospects smoothly across Prospect, Evaluating, Priority, and Offer Watch columns.',
  },
  {
    icon: ClipboardList,
    step: '05',
    title: 'Manage Recruiting Workflows',
    text: 'Centralize staff evaluation notes and saved shortlists so nothing slips between live evaluation weekends.',
  },
];

export const RecruitingPage: React.FC = () => {
  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Editorial Header */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <Reveal className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Recruiting Intelligence
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                RECRUITING SHOULD BE SMARTER THAN GUESSWORK.
              </h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 space-y-5">
              <p className="text-base text-[#64717B] leading-relaxed">
                Search verified prospects, compare physical benchmarks, log notes, and manage your board in one focused recruiting interface.
              </p>
              <Button to="/contact" variant="primary" size="md" withArrow>
                Request Recruiting Access
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Recruiting Workspace */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <RecruitingWorkspace mode="full" />
          </Reveal>
        </div>
      </section>

      {/* Five Workflow Sections */}
      <section className="py-20 sm:py-28 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-14">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
              End-to-End Evaluation Flow
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              From initial discovery to final board alignment.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PILLARS.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 0.05}>
                <div className="h-full p-6 bg-white border border-[#E9ECE9] rounded-[4px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-[#C66A43] tabular-nums">
                        {p.step}
                      </span>
                      <p.icon className="w-4 h-4 text-[#172B3A]" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#171C20] leading-snug">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#64717B] leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#172B3A] text-white text-center">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
            BRING CLARITY TO EVERY EVALUATION CYCLE.
          </h2>
          <p className="mt-4 text-base text-white/75">
            Book a guided demonstration to see how Sports Intel supports collegiate recruiting staffs and club recruiting coordinators.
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
