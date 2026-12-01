import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MEDIA } from '../../data/media';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F7F7F3] text-[#171C20]">
      {/* Dark Editorial Story Hero */}
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32 bg-[#171C20] text-white overflow-hidden">
        <img
          src={MEDIA.pages.aboutHero}
          alt="Competitive stadium court environment"
          className="absolute inset-0 w-full h-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171C20] via-[#171C20]/70 to-[#171C20]/55" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#D9D0C3]">
              <span className="h-[1px] w-6 bg-[#C66A43]" />
              About Sports Intel
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">
              BEYOND HIGHLIGHTS.
              <br />
              BEYOND HYPE.
              <br />
              BEYOND GUESSWORK.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Sports Intel is building a clearer, more trustworthy recruiting and performance ecosystem for student-athletes, families, college coaches, and athletic organizations.
            </p>
          </div>
        </div>
      </section>

      {/* Why Sports Intel Exists & Problem With Traditional Recruiting */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-6">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
              Why Sports Intel Exists
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20] leading-tight">
              Talent is everywhere. Reliable context has been too hard to find.
            </h2>
            <p className="mt-5 text-base text-[#64717B] leading-relaxed">
              Traditional recruiting relies heavily on fragmented spreadsheets, hand-timed measurements, subjective highlight clips, and who happens to be on the right sideline at the right weekend tournament.
            </p>
            <p className="mt-4 text-base text-[#64717B] leading-relaxed">
              Families are often left navigating an expensive, opaque process without clear feedback—while college coaches spend hours trying to verify basic physical and academic information across disconnected tools.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="p-8 sm:p-10 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[6px] space-y-6">
              <span className="text-[11px] font-display font-bold uppercase tracking-[0.2em] text-[#172B3A]">
                Our Approach
              </span>
              <p className="font-editorial text-2xl sm:text-3xl text-[#171C20] leading-snug">
                Unite verified athletic performance, academic transparency, and modern recruiting workflows into one connected system.
              </p>
              <ul className="space-y-3 text-sm text-[#171C20] pt-4 border-t border-[#E9ECE9]">
                {[
                  'Pair authentic game film with objective VALD performance testing',
                  'Deliver development-driven Athlete Intelligence Reports™ to every tested athlete',
                  'Equip coaches and clubs with structured evaluation and roster tools',
                  'Build for clarity, credibility, and long-term athletic growth',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C66A43] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who We Serve & The Sports Intel Ecosystem */}
      <section className="py-20 sm:py-28 bg-[#F7F7F3] border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-14">
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
              Who We Serve
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
              Designed for every side of the recruiting conversation.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Athletes & Families',
                text: 'Tools to showcase verified athletic ability, understand positional benchmarks, and move through recruiting with confidence.',
                to: '/athletes-families',
              },
              {
                title: 'Coaches & Recruiters',
                text: 'Faster discovery, reliable physical comparisons, and organized recruiting boards anchored in verified data.',
                to: '/coaches',
              },
              {
                title: 'Clubs & Organizations',
                text: 'Centralized team management, mobile combine execution, and longitudinal athlete development oversight.',
                to: '/clubs-organizations',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group p-8 bg-white border border-[#E9ECE9] rounded-[4px] hover:border-[#D9D0C3] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#171C20]">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#64717B] leading-relaxed">{item.text}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#172B3A] group-hover:text-[#C66A43]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team — Editable Content Placeholders (No Fabricated Bios per PRD) */}
      <section className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#64717B]">
                Leadership &amp; Performance Staff
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
                Built by coaches, technologists, and sports performance specialists.
              </h2>
            </div>
            <span className="text-xs text-[#64717B]">
              Editable team profile slots ready for official Sports Intel bios
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: 'Leadership & Vision',
                slot: '[Founder / Executive Bio Placeholder]',
                focus:
                  'Dedicated space for Sports Intel leadership background, coaching pedigree, and company founding story.',
              },
              {
                role: 'Performance Testing & Sports Science',
                slot: '[Performance Director Placeholder]',
                focus:
                  'Dedicated space for certified Sports Intel combine leads and VALD performance methodology specialists.',
              },
              {
                role: 'Product & Recruiting Engineering',
                slot: '[Product & Engineering Placeholder]',
                focus:
                  'Dedicated space for the product architects building Athlete Profiles, Player Ratings, and Coach Workspaces.',
              },
            ].map((member) => (
              <div
                key={member.role}
                className="p-7 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]"
              >
                <span className="text-[10px] font-display font-bold uppercase tracking-[0.16em] text-[#C66A43]">
                  {member.role}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#171C20]">
                  {member.slot}
                </h3>
                <p className="mt-2.5 text-sm text-[#64717B] leading-relaxed">{member.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision for the Future */}
      <section className="py-24 sm:py-32 bg-[#172B3A] text-white">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <Reveal>
            <span className="text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#D9D0C3]">
              Our Vision for the Future
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              A MORE TRANSPARENT FUTURE FOR EVERY ATHLETE WHO PUTS IN THE WORK.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-white/78 leading-relaxed">
              Starting with deep roots in sports like lacrosse and volleyball and built to scale across collegiate and youth athletics, Sports Intel is setting a higher bar for how athletic potential is measured, understood, and discovered.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-4">
              <Button to="/contact" variant="accent" size="lg" withArrow>
                Connect With Sports Intel
              </Button>
              <Button to="/platform" variant="ghost-light" size="lg">
                Explore the Platform
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
