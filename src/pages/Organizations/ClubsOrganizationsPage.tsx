import React, { useState } from 'react';
import {
  Users,
  Layers,
  Calendar,
  Activity,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { MEDIA } from '../../data/media';
import { DEMO_TEAMS } from '../../data/teams';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { trackEvent } from '../../utils/analytics';

type OrgTab = 'Teams' | 'Athletes' | 'Events' | 'Performance';

export const ClubsOrganizationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<OrgTab>('Teams');

  const allAthletes = DEMO_TEAMS.flatMap((team) =>
    team.roster.map((player) => ({ ...player, teamName: team.name, sport: team.sport }))
  );

  const tabs: { key: OrgTab; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'Teams', icon: Layers },
    { key: 'Athletes', icon: Users },
    { key: 'Events', icon: Calendar },
    { key: 'Performance', icon: Activity },
  ];

  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Split Editorial Hero */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Clubs &amp; Organizations
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                BETTER ORGANIZATION.
                <br />
                STRONGER ATHLETE DEVELOPMENT.
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#64717B] leading-relaxed max-w-xl">
                Give your program a clearer view of its athletes, teams, performance, and recruiting progress.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <Button to="/contact" variant="primary" size="lg" withArrow>
                  Request an Organization Demo
                </Button>
                <Button to="/team-management" variant="outline" size="lg">
                  Explore Team Management
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-[#171C20]">
                <img
                  src={MEDIA.pages.orgsHero}
                  alt="Athletes competing together on field"
                  className="w-full h-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Organization Command Dashboard */}
      <section id="org-dashboard" className="py-20 sm:py-28 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#172B3A]">
                Organization Command Center · Sample Preview
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-[#171C20]">
                Program-wide oversight across every roster and season.
              </h2>
            </div>
            <span className="text-xs text-[#64717B]">
              Illustrative sample club data for demonstration purposes
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_24px_60px_rgba(23,28,32,0.07)] overflow-hidden">
              {/* Top KPI Strip */}
              <div className="bg-[#171C20] text-white px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-display uppercase tracking-[0.16em] text-[#D9D0C3]">
                    Sample Active Athletes
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                    {allAthletes.length}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-display uppercase tracking-[0.16em] text-[#D9D0C3]">
                    Program Teams
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                    {DEMO_TEAMS.length}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-display uppercase tracking-[0.16em] text-[#D9D0C3]">
                    Upcoming Events
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">3</div>
                </div>
                <div>
                  <span className="text-[10px] font-display uppercase tracking-[0.16em] text-[#D9D0C3]">
                    Avg Profile Readiness
                  </span>
                  <div className="mt-1 font-display text-3xl font-extrabold tabular-nums text-[#A7B5A5]">
                    93%
                  </div>
                </div>
              </div>

              {/* Clickable Tabs */}
              <div className="px-6 bg-[#F7F7F3] border-b border-[#E9ECE9] flex items-center gap-2 overflow-x-auto">
                {tabs.map((t) => {
                  const active = activeTab === t.key;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => {
                        setActiveTab(t.key);
                        trackEvent('org_dashboard_tab', 'dashboard', { tab: t.key });
                      }}
                      className={`px-4 py-3.5 text-xs font-display font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#C66A43] text-[#172B3A]'
                          : 'border-transparent text-[#64717B] hover:text-[#171C20]'
                      }`}
                    >
                      <t.icon className="w-3.5 h-3.5" />
                      <span>{t.key}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="p-6 sm:p-8 min-h-[340px]">
                {activeTab === 'Teams' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {DEMO_TEAMS.map((team) => (
                      <div
                        key={team.id}
                        className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#C66A43]">
                            {team.sport}
                          </span>
                          <h3 className="mt-1 font-display text-lg font-bold text-[#171C20]">
                            {team.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#64717B]">
                            {team.headCoach} · {team.season}
                          </p>
                          <div className="mt-4 pt-4 border-t border-[#E9ECE9] space-y-2 text-xs">
                            <div className="flex justify-between">
                              <span className="text-[#64717B]">Roster Size</span>
                              <strong className="tabular-nums">{team.roster.length} Athletes</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#64717B]">VALD Verified</span>
                              <strong className="tabular-nums">{team.verifiedCount} Tested</strong>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#64717B]">Next Event</span>
                              <strong className="text-[#172B3A]">{team.nextEventDate}</strong>
                            </div>
                          </div>
                        </div>
                        <Button
                          to="/team-management"
                          variant="outline"
                          size="sm"
                          className="mt-5 w-full"
                        >
                          Open Roster Workspace
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Athletes' && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#E9ECE9] text-[11px] font-display uppercase tracking-[0.14em] text-[#64717B]">
                          <th className="py-3 pr-4">Athlete</th>
                          <th className="py-3 px-4">Team</th>
                          <th className="py-3 px-4">Position</th>
                          <th className="py-3 px-4">Class</th>
                          <th className="py-3 px-4">Profile Ready</th>
                          <th className="py-3 pl-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E9ECE9]">
                        {allAthletes.slice(0, 8).map((p) => (
                          <tr key={p.id}>
                            <td className="py-3.5 pr-4 font-display font-bold text-[#171C20]">
                              {p.name}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#64717B]">{p.teamName}</td>
                            <td className="py-3.5 px-4 text-xs">{p.position}</td>
                            <td className="py-3.5 px-4 text-xs tabular-nums">{p.gradYear}</td>
                            <td className="py-3.5 px-4 text-xs font-semibold tabular-nums">
                              {p.profileCompletion}%
                            </td>
                            <td className="py-3.5 pl-4">
                              <span className="px-2 py-0.5 text-[11px] bg-[#EFF2EE] text-[#172B3A] rounded-[2px] font-medium">
                                {p.recruitingStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'Events' && (
                  <div className="space-y-4">
                    {DEMO_TEAMS.map((team) => (
                      <div
                        key={team.id}
                        className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#C66A43]">
                            {team.nextEventDate} · Scheduled Sample Event
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-[#171C20]">
                            {team.nextEvent}
                          </h4>
                          <p className="text-xs text-[#64717B] mt-0.5">
                            Assigned Squad: {team.name} · Digital Coach Packet &amp; Combine Sync Enabled
                          </p>
                        </div>
                        <Button to="/performance-testing" variant="outline" size="sm" withArrow>
                          Combine Setup
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'Performance' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {DEMO_TEAMS.map((team) => {
                      const avgForty = (
                        team.roster.reduce((acc, r) => acc + r.fortyYard, 0) / team.roster.length
                      ).toFixed(2);
                      const avgVert = (
                        team.roster.reduce((acc, r) => acc + r.vertical, 0) / team.roster.length
                      ).toFixed(1);
                      return (
                        <div
                          key={team.id}
                          className="p-5 border border-[#E9ECE9] rounded-[4px] bg-white space-y-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-display text-sm font-bold text-[#171C20]">
                              {team.name}
                            </span>
                            <ShieldCheck className="w-4 h-4 text-[#C66A43]" />
                          </div>
                          <div className="grid grid-cols-2 gap-3 tabular-nums">
                            <div className="p-3 bg-[#F7F7F3] rounded-[3px]">
                              <span className="text-[10px] uppercase text-[#64717B]">Team Avg 40-Yd</span>
                              <div className="font-display text-xl font-bold text-[#171C20]">
                                {avgForty}s
                              </div>
                            </div>
                            <div className="p-3 bg-[#F7F7F3] rounded-[3px]">
                              <span className="text-[10px] uppercase text-[#64717B]">Team Avg Vert</span>
                              <div className="font-display text-xl font-bold text-[#171C20]">
                                {avgVert}&quot;
                              </div>
                            </div>
                          </div>
                          <div className="text-xs text-[#64717B] flex items-center justify-between pt-2 border-t border-[#E9ECE9]">
                            <span>AIR™ Reports Delivered</span>
                            <span className="font-semibold text-[#172B3A]">100% of Tested Cohort</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Program Value Grid */}
      <section className="py-20 sm:py-28 bg-[#F7F7F3]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Unified Team Operations',
                text: 'Keep rosters, graduation classes, academic checkpoints, and tournament schedules structured across every squad in your club.',
              },
              {
                title: 'On-Site Mobile Combines',
                text: 'Bring certified Sports Intel staff and VALD technology directly to your club training days so every family receives objective development data.',
              },
              {
                title: 'Elevated Recruiting Support',
                text: 'Give recruiting coordinators a live view of profile readiness and verified metrics before major showcase weekends.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 bg-white border border-[#E9ECE9] rounded-[4px] flex flex-col justify-between"
              >
                <div>
                  <CheckCircle2 className="w-5 h-5 text-[#C66A43]" />
                  <h3 className="mt-4 font-display text-xl font-bold text-[#171C20]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#64717B] leading-relaxed">{item.text}</p>
                </div>
                <Button
                  to="/contact"
                  variant="outline"
                  size="sm"
                  className="mt-6 self-start"
                >
                  <span>Discuss Your Club</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
