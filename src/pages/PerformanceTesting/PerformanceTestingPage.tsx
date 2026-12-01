import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Truck,
  BarChart3,
  TrendingUp,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { TESTING_PACKAGES } from '../../data/performance';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { PerformanceIntelligenceModule } from '../../components/dashboards/PerformanceIntelligenceModule';
import { trackEvent } from '../../utils/analytics';

export const PerformanceTestingPage: React.FC = () => {
  const [selectedPkgId, setSelectedPkgId] = useState(TESTING_PACKAGES[2].id);
  const selectedPkg =
    TESTING_PACKAGES.find((p) => p.id === selectedPkgId) ?? TESTING_PACKAGES[0];

  return (
    <div className="bg-[#F7F7F3] text-[#171C20]">
      {/* Full-Width Photographic Dark Hero */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 bg-[#171C20] text-white overflow-hidden">
        <img
          src={MEDIA.pages.testingHero}
          alt="Athletic performance combine training"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171C20]/95 via-[#171C20]/75 to-[#171C20]/40" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#D9D0C3]">
              <span className="h-[1px] w-6 bg-[#C66A43]" />
              Combines &amp; Performance Testing
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">
              MEASURE PERFORMANCE.
              <br />
              REVEAL POTENTIAL.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/82 leading-relaxed max-w-2xl">
              Professional athletic testing brought directly to your team, club, school, or event—powered by VALD technology and certified Sports Intel staff.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <Button to="/contact" variant="accent" size="lg" withArrow>
                Book Your Combine
              </Button>
              <Button
                onClick={() =>
                  document.getElementById('customize-testing')?.scrollIntoView({ behavior: 'smooth' })
                }
                variant="ghost-light"
                size="lg"
              >
                Customize Your Testing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Performance Testing + VALD Technology + Mobile Combine */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
                Verified Performance Testing · VALD Technology
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#171C20] leading-[1.06]">
                Pro-grade sports science without leaving your facility.
              </h2>
              <p className="text-base text-[#64717B] leading-relaxed">
                Stopwatch estimates and unstandardized testing create confusion for families and skepticism for college recruiters. Sports Intel deploys VALD performance hardware—trusted by professional franchises and leading collegiate athletic departments—directly to your venue.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: Cpu,
                    title: 'VALD SmartSpeed & ForceDecks',
                    text: 'Laser timing gates and dual force plates capture objective acceleration, jump kinetics, and bilateral symmetry.',
                  },
                  {
                    icon: Truck,
                    title: 'Mobile Combine Experience',
                    text: 'Certified Sports Intel staff handle setup, station throughput, athlete check-in, and automated data sync.',
                  },
                  {
                    icon: BarChart3,
                    title: 'Athlete Benchmarking',
                    text: 'Every metric is contextualized by sport, position, and graduation class.',
                  },
                  {
                    icon: TrendingUp,
                    title: 'Development Insights',
                    text: 'Athletes leave with clear physical priorities—not a confusing spreadsheet.',
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]"
                  >
                    <f.icon className="w-5 h-5 text-[#172B3A]" />
                    <h3 className="mt-3 font-display text-sm font-bold text-[#171C20]">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#64717B] leading-relaxed">{f.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 aspect-[16/10] rounded-[6px] overflow-hidden bg-[#171C20]">
                  <img
                    src={MEDIA.combines.track}
                    alt="Athletes sprinting on stadium track"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#171C20]">
                  <img
                    src={MEDIA.combines.main}
                    alt="Performance training"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#171C20]">
                  <img
                    src={MEDIA.combines.secondary}
                    alt="Coach supervising athlete training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Testing Report & Athlete Intelligence Report™ Preview */}
      <section id="air-report" className="py-20 sm:py-28 bg-[#EFF2EE] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-10">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
              Athlete Intelligence Report™
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Interactive Performance &amp; AIR™ Preview
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64717B] leading-relaxed">
              Toggle between benchmark breakdowns, progression charts, and the Athlete Intelligence Report™ view to experience how every combine participant receives clarity.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <PerformanceIntelligenceModule />
          </Reveal>
        </div>
      </section>

      {/* Customize Your Testing — Interactive Package Selector (No invented prices) */}
      <section
        id="customize-testing"
        className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
              Customize Your Testing
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Select a combine configuration tailored to your program.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64717B]">
              Choose an assessment focus below to inspect the metrics, VALD hardware, and deliverables included. Custom event quotes are tailored directly with our team.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Package Selector List */}
            <div className="lg:col-span-5 space-y-3">
              {TESTING_PACKAGES.map((pkg) => {
                const active = pkg.id === selectedPkgId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      setSelectedPkgId(pkg.id);
                      trackEvent('testing_package_select', 'engagement', { package: pkg.name });
                    }}
                    className={`w-full text-left p-5 rounded-[4px] border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#172B3A] text-white border-[#172B3A] shadow-md'
                        : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-base font-bold">{pkg.name}</h3>
                      <span
                        className={`text-[10px] font-display font-semibold uppercase tracking-[0.14em] ${
                          active ? 'text-[#D9D0C3]' : 'text-[#64717B]'
                        }`}
                      >
                        {active ? 'Selected' : 'Select'}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        active ? 'text-white/75' : 'text-[#64717B]'
                      }`}
                    >
                      {pkg.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Package Summary */}
            <div className="lg:col-span-7 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[6px] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E9ECE9]">
                <div>
                  <span className="text-[10px] font-display font-bold uppercase tracking-[0.18em] text-[#C66A43]">
                    Selected Configuration
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#171C20]">
                    {selectedPkg.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#E9ECE9] text-xs font-medium text-[#172B3A] rounded-[3px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
                  Certified Staff Included
                </span>
              </div>

              <p className="mt-5 text-sm text-[#64717B] leading-relaxed">{selectedPkg.summary}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-white border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#64717B] font-semibold">
                    Ideal For
                  </span>
                  <p className="mt-1 font-medium text-[#171C20]">{selectedPkg.idealFor}</p>
                </div>
                <div className="p-4 bg-white border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#64717B] font-semibold">
                    Typical Session Window
                  </span>
                  <p className="mt-1 font-medium text-[#171C20]">{selectedPkg.duration}</p>
                </div>
              </div>

              <div className="mt-6">
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.16em] text-[#172B3A]">
                  Included Metrics &amp; Protocol Stations
                </span>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#171C20]">
                  {selectedPkg.metricsIncluded.map((m) => (
                    <li key={m} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C66A43] shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E9ECE9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#64717B] block">
                    Hardware Suite
                  </span>
                  <span className="text-xs font-semibold text-[#171C20]">
                    {selectedPkg.valdHardware.join(' · ')}
                  </span>
                </div>
                <Button to="/contact" variant="primary" size="md" withArrow>
                  Book Your Combine
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
