import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  TrendingUp,
  Compass,
  Award,
  Sparkles,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { AthleteDashboardShowcase } from '../../components/dashboards/AthleteDashboardShowcase';
import { Modal } from '../../components/modals/Modal';
import { trackEvent } from '../../utils/analytics';

const FAQS = [
  {
    q: 'What makes a Sports Intel athlete profile different from a standard highlight page?',
    a: 'Highlight reels alone leave college coaches guessing about physical speed, academic fit, and consistency. Sports Intel combines verified VALD combine metrics, academic credentials, game film, and recruiting context into one structured profile.',
  },
  {
    q: 'Do I need to attend a combine before creating my profile?',
    a: 'No. Athletes and families can organize academic transcripts, club schedules, statistics, and video highlights immediately—and sync verified combine metrics as soon as they test at a Sports Intel combine.',
  },
  {
    q: 'How does the Athlete Intelligence Report™ help my development?',
    a: 'Rather than handing you raw numbers without context, your report benchmarks your speed, jump power, and agility against peers in your graduation class and position, then highlights clear physical development priorities.',
  },
  {
    q: 'How can parents and families stay involved without feeling overwhelmed?',
    a: 'Profile readiness meters, organized academic checklists, and transparent performance benchmarks give families a calm, structured roadmap from early high school through commitment.',
  },
];

export const AthletesFamiliesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [sportChoice, setSportChoice] = useState('Lacrosse');
  const [gradChoice, setGradChoice] = useState('2027');
  const [goalChoice, setGoalChoice] = useState('Build verified recruiting profile');

  const openProfilePreviewModal = () => {
    setStep(1);
    setOnboardingOpen(true);
    trackEvent('athlete_create_profile_open', 'conversion');
  };

  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Split Editorial Hero */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Athletes &amp; Families
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                YOUR STORY IS MORE THAN A HIGHLIGHT REEL.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#64717B] leading-relaxed max-w-xl">
                Showcase your athletic ability, understand your performance, and navigate recruiting with more confidence.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Button onClick={openProfilePreviewModal} variant="primary" size="lg" withArrow>
                  Create Your Profile
                </Button>
                <Button to="/performance-testing" variant="outline" size="lg">
                  Explore Combines
                </Button>
              </div>

              <div className="mt-10 pt-7 border-t border-[#E9ECE9] grid grid-cols-3 gap-4">
                {[
                  { label: 'Verified Testing', sub: 'VALD Powered' },
                  { label: 'Full Context', sub: 'Film + Academics' },
                  { label: 'Clarity', sub: 'Class Benchmarks' },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="font-display text-sm font-bold text-[#171C20]">{m.label}</div>
                    <div className="text-xs text-[#64717B] mt-0.5">{m.sub}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative rounded-[6px] overflow-hidden bg-[#171C20] aspect-[4/3]">
                <img
                  src={MEDIA.pages.athletesHero}
                  alt="Volleyball athlete competing indoors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C20]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-[4px] p-4 flex items-center justify-between gap-4 border border-[#E9ECE9]">
                  <div>
                    <span className="text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#C66A43]">
                      Sample Recruiting Readiness
                    </span>
                    <div className="font-display text-sm font-bold text-[#171C20] mt-0.5">
                      Profile Completeness · 96% Ready for Coach Review
                    </div>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-[#172B3A] shrink-0" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Athlete Profile Preview */}
      <section id="profile-preview" className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-10">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
              Build Your Athlete Profile
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Everything a coach wants to verify—organized in one place.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#64717B] leading-relaxed">
              Explore the interactive tabs below to see how personal details, academics, verified combine metrics, video highlights, and recruiting preferences come together.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <AthleteDashboardShowcase allowAthleteSwitch />
          </Reveal>
        </div>
      </section>

      {/* 4 Structured Pillars: Showcase Performance, Recruiting Position, Opportunities, Development */}
      <section id="visibility" className="py-20 sm:py-28 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: ShieldCheck,
                eyebrow: '01 · Showcase Your Performance',
                title: 'Replace hand-timed estimates with verified combine proof.',
                body: 'When you test with Sports Intel and VALD systems, your speed, power, and agility metrics flow directly onto your profile—giving coaches numbers they can immediately trust.',
                bullets: [
                  'Laser-timed 10-yard & 40-yard sprint splits',
                  'ForceDecks vertical jump & landing symmetry',
                  'Automatic Athlete Intelligence Report™ integration',
                ],
              },
              {
                icon: Compass,
                eyebrow: '02 · Understand Your Recruiting Position',
                title: 'See where you stand by position and graduation class.',
                body: 'Stop wondering how you compare. Clear percentile benchmarks show how your physical and academic profile aligns with peer cohorts and collegiate targets.',
                bullets: [
                  'Positional and class-year percentile context',
                  'Academic GPA & test score alignment overview',
                  'Transparent profile completeness checklist',
                ],
              },
              {
                icon: Award,
                eyebrow: '03 · Explore Opportunities',
                title: 'Connect with combines, training labs, and events.',
                body: 'Use the Sports Intel Marketplace, Facility Locator, and Event Leaderboards to discover verified testing dates and development resources in your region.',
                bullets: [
                  'Regional verified combine calendar discovery',
                  'Training & film review resource directory',
                  'Facility lookup by city, ZIP, and sport surface',
                ],
              },
              {
                icon: TrendingUp,
                eyebrow: '04 · Track Your Development',
                title: 'Turn every season into measurable progress.',
                body: 'Re-test across seasons to document improvements in acceleration, vertical jump, and agility—demonstrating work ethic and trajectory to college staffs.',
                bullets: [
                  'Session-over-session progression tracking',
                  'Actionable strengths & development recommendations',
                  'Shareable updates for club directors & recruiters',
                ],
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06}>
                <div className="h-full p-8 bg-white border border-[#E9ECE9] rounded-[6px] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-display font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
                        {card.eyebrow}
                      </span>
                      <card.icon className="w-5 h-5 text-[#172B3A]" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-[#171C20] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#64717B] leading-relaxed">{card.body}</p>
                  </div>
                  <ul className="mt-6 pt-5 border-t border-[#E9ECE9] space-y-2 text-xs text-[#171C20]">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#172B3A] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center mb-12">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#64717B]">
              Questions &amp; Answers
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="divide-y divide-[#E9ECE9] border-y border-[#E9ECE9]">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#171C20]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#64717B] shrink-0 transition-transform duration-200 ${
                        open ? 'rotate-180 text-[#C66A43]' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-6 text-sm text-[#64717B] leading-relaxed max-w-3xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-24 bg-[#172B3A] text-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
            READY TO PRESENT THE COMPLETE PICTURE?
          </h2>
          <p className="mt-4 text-base text-white/75 max-w-xl mx-auto">
            Start structuring your athletic, academic, and verified combine profile with Sports Intel.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
            <Button
              onClick={openProfilePreviewModal}
              variant="secondary"
              size="lg"
              withArrow
              className="bg-white text-[#171C20] border-white"
            >
              Create Your Profile
            </Button>
            <Button to="/contact" variant="ghost-light" size="lg">
              Talk to Our Team
            </Button>
          </div>
        </div>
      </section>

      {/* Typeform-style Interactive Onboarding Preview Modal (Section 22 integration preview) */}
      <Modal
        open={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        title="Athlete Profile Questionnaire Preview"
        subtitle="Typeform-ready guided onboarding concept — local interactive preview only."
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
            <span>Step {step} of 3</span>
            <span className="text-[#C66A43]">Typeform Embed Ready</span>
          </div>
          <div className="h-1.5 w-full bg-[#E9ECE9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#172B3A] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {step === 1 && (
            <div className="space-y-3">
              <h4 className="font-display text-lg font-bold text-[#171C20]">
                1. What is your primary sport?
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                {['Lacrosse', 'Volleyball', 'Soccer', 'Basketball', 'Track & Field', 'Other'].map(
                  (s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSportChoice(s)}
                      className={`p-3 text-left text-sm font-medium rounded-[4px] border cursor-pointer transition-colors ${
                        sportChoice === s
                          ? 'bg-[#172B3A] text-white border-[#172B3A]'
                          : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
                      }`}
                    >
                      {s}
                    </button>
                  )
                )}
              </div>
              <div className="pt-2 flex justify-end">
                <Button onClick={() => setStep(2)} size="sm" withArrow>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h4 className="font-display text-lg font-bold text-[#171C20]">
                2. Select graduation class &amp; top goal
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {['2026', '2027', '2028', '2029'].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setGradChoice(yr)}
                    className={`py-2.5 text-sm font-display font-bold rounded-[4px] border cursor-pointer ${
                      gradChoice === yr
                        ? 'bg-[#172B3A] text-white border-[#172B3A]'
                        : 'bg-[#F7F7F3] text-[#171C20] border-[#E9ECE9]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {[
                  'Build verified recruiting profile',
                  'Attend a VALD performance combine',
                  'Benchmark against collegiate standards',
                ].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoalChoice(g)}
                    className={`w-full p-3 text-left text-xs font-medium rounded-[4px] border cursor-pointer ${
                      goalChoice === g
                        ? 'bg-[#EFF2EE] text-[#172B3A] border-[#172B3A]'
                        : 'bg-white text-[#171C20] border-[#E9ECE9]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="pt-2 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-[#64717B] hover:text-[#171C20] cursor-pointer"
                >
                  Back
                </button>
                <Button onClick={() => setStep(3)} size="sm" withArrow>
                  Generate Preview
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center py-2">
              <div className="mx-auto w-11 h-11 rounded-full bg-[#EFF2EE] text-[#172B3A] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#C66A43]" />
              </div>
              <h4 className="font-display text-lg font-bold text-[#171C20]">
                Recommended Path: {sportChoice} · Class of {gradChoice}
              </h4>
              <p className="text-sm text-[#64717B] leading-relaxed">
                Priority focus: <strong className="text-[#171C20]">{goalChoice}</strong>. In production, this guided flow connects directly to Sports Intel onboarding or a Typeform intake questionnaire.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-2.5">
                <Button
                  to="/contact"
                  onClick={() => setOnboardingOpen(false)}
                  size="sm"
                  withArrow
                >
                  Request Early Access / Demo
                </Button>
                <button
                  type="button"
                  onClick={() => setOnboardingOpen(false)}
                  className="px-4 py-2 text-xs text-[#64717B] hover:text-[#171C20] cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
