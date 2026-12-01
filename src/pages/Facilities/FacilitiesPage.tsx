import React from 'react';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { FacilityMapExplorer } from '../../components/dashboards/FacilityMapExplorer';

export const FacilitiesPage: React.FC = () => {
  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Header */}
      <section className="py-16 sm:py-22 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Facility Locator
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                FIND YOUR NEXT PLACE TO PERFORM.
              </h1>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5 space-y-4">
              <p className="text-base text-[#64717B] leading-relaxed">
                Explore training facilities, turf complexes, court arenas, and combine-ready venues by city, ZIP code, or specialty.
              </p>
              <p className="text-xs text-[#64717B]">
                Demonstration directory featuring fictional sample locations to showcase the interactive map and facility discovery flow.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Map + Facility Cards */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <FacilityMapExplorer />
        </div>
      </section>

      {/* Host a Combine Banner */}
      <section className="py-20 bg-[#172B3A] text-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#D9D0C3]">
              Facility Operators &amp; Event Directors
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">
              Want to host a verified Sports Intel Combine at your venue?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
              Our mobile performance testing staff can deploy VALD SmartSpeed and ForceDecks directly onto your turf or court complex.
            </p>
          </div>
          <Button to="/contact" variant="accent" size="lg" withArrow>
            Connect With Our Combine Team
          </Button>
        </div>
      </section>
    </div>
  );
};
