import React from 'react';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { LeaderboardExplorer } from '../../components/dashboards/LeaderboardExplorer';

export const LeaderboardsPage: React.FC = () => {
  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Event Leaderboards
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                THE NUMBERS TELL A STORY.
                <br />
                THE PERFORMANCE PROVES IT.
              </h1>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 space-y-4">
              <p className="text-base text-[#64717B] leading-relaxed">
                Explore standardized combine benchmarks across events, sports, age groups, and graduation classes—giving athletes clear targets and coaches verifiable comparisons.
              </p>
              <Button to="/performance-testing" variant="primary" size="md" withArrow>
                Bring a Combine to Your Event
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full Interactive Leaderboard */}
      <section className="py-14 sm:py-20 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <LeaderboardExplorer />
        </div>
      </section>

      {/* Transparency Note */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
            Standardized Verification
          </span>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-[#171C20]">
            Consistent hardware. Certified staff. Fair comparisons.
          </h2>
          <p className="mt-3 text-sm text-[#64717B] leading-relaxed">
            Every leaderboard entry displayed in this redesign prototype uses fictional sample athletes and results to demonstrate filtering, sorting, podium presentation, and athlete profile integration.
          </p>
        </div>
      </section>
    </div>
  );
};
