import React, { useState } from 'react';
import {
  CheckCircle2,
  Play,
  GraduationCap,
  Activity,
  Award,
  Clock,
  MapPin,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SAMPLE_ATHLETES, AthleteProfile } from '../../data/athletes';
import { trackEvent } from '../../utils/analytics';

type TabKey = 'Overview' | 'Performance' | 'Academics' | 'Recruiting';

interface AthleteDashboardShowcaseProps {
  athlete?: AthleteProfile;
  allowAthleteSwitch?: boolean;
}

export const AthleteDashboardShowcase: React.FC<AthleteDashboardShowcaseProps> = ({
  athlete: propAthlete,
  allowAthleteSwitch = false,
}) => {
  const [selectedId, setSelectedId] = useState(propAthlete?.id ?? SAMPLE_ATHLETES[0].id);
  const [activeTab, setActiveTab] = useState<TabKey>('Overview');
  const [playingClip, setPlayingClip] = useState<string | null>(null);

  const athlete =
    propAthlete ?? SAMPLE_ATHLETES.find((a) => a.id === selectedId) ?? SAMPLE_ATHLETES[0];

  const tabs: TabKey[] = ['Overview', 'Performance', 'Academics', 'Recruiting'];

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    trackEvent('athlete_dashboard_tab', 'dashboard', { tab, athlete: athlete.name });
  };

  return (
    <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_24px_60px_rgba(23,28,32,0.08)] overflow-hidden">
      {/* Sophisticated Browser / App Chrome */}
      <div className="bg-[#171C20] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="ml-3 text-[11px] tracking-[0.14em] uppercase text-white/55 font-medium">
            sportsintel.ai / profile / {athlete.name.toLowerCase().replace(/\s+/g, '-')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {allowAthleteSwitch && (
            <select
              aria-label="Switch sample athlete"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="text-[11px] bg-white/10 text-white border border-white/15 rounded-[3px] px-2.5 py-1 focus:outline-none cursor-pointer"
            >
              {SAMPLE_ATHLETES.slice(0, 4).map((a) => (
                <option key={a.id} value={a.id} className="text-[#171C20]">
                  {a.name} ({a.sport})
                </option>
              ))}
            </select>
          )}
          <span className="px-2 py-0.5 text-[10px] font-display font-semibold uppercase tracking-[0.14em] bg-white/10 text-[#D9D0C3] rounded-[2px]">
            Illustrative Sample Data
          </span>
        </div>
      </div>

      {/* Athlete Identity Header */}
      <div className="px-5 sm:px-7 py-6 border-b border-[#E9ECE9] bg-[#F7F7F3]/65">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <img
              src={athlete.avatar}
              alt={athlete.name}
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-[4px] object-cover border border-[#E9ECE9]"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#171C20] leading-none">
                  {athlete.name}
                </h3>
                {athlete.verifiedCombine && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-display font-semibold uppercase tracking-[0.12em] bg-[#172B3A] text-white rounded-[2px]">
                    <ShieldCheck className="w-3 h-3 text-[#C66A43]" />
                    VALD Verified
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-[#64717B]">
                {athlete.sport} · {athlete.position} · Class of {athlete.gradYear}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64717B]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#172B3A]" />
                  {athlete.location}
                </span>
                <span>
                  {athlete.height} · {athlete.weight}
                </span>
                <span>GPA {athlete.gpa}</span>
              </div>
            </div>
          </div>

          {/* Profile Completion + SI Rating */}
          <div className="flex items-center gap-5 sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0 border-[#E9ECE9]">
            <div>
              <span className="block text-[10px] font-display font-semibold uppercase tracking-[0.15em] text-[#64717B]">
                SI Index (Demo)
              </span>
              <span className="font-display text-2xl font-extrabold text-[#172B3A] tabular-nums">
                {athlete.siRating}
              </span>
            </div>
            <div className="w-32">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#171C20]">
                <span>Profile Ready</span>
                <span className="tabular-nums font-semibold">{athlete.profileCompletion}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full bg-[#E9ECE9] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#172B3A] rounded-full transition-all duration-500"
                  style={{ width: `${athlete.profileCompletion}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Dashboard Tabs */}
        <div className="mt-6 flex items-center gap-1 border-b border-[#E9ECE9] -mb-6 overflow-x-auto">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabChange(tab)}
                className={`relative px-4 py-3 text-xs font-display font-semibold uppercase tracking-[0.12em] whitespace-nowrap transition-colors cursor-pointer ${
                  active ? 'text-[#172B3A]' : 'text-[#64717B] hover:text-[#171C20]'
                }`}
              >
                {tab}
                {active && (
                  <motion.span
                    layoutId="athlete-showcase-tab-line"
                    className="absolute bottom-0 inset-x-0 h-[2px] bg-[#C66A43]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Body */}
      <div className="p-5 sm:p-7 min-h-[370px]">
        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div
              key="Overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Key Verified Combine Metrics */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-[#64717B]">
                    Verified Combine Metrics
                  </span>
                  <span className="text-[11px] text-[#64717B]">{athlete.combineDate}</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] text-[#64717B] uppercase tracking-[0.1em]">
                      40-Yard Dash
                    </span>
                    <div className="mt-1.5 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                      {athlete.metrics.fortyYardDash}s
                    </div>
                    <span className="text-[11px] text-[#172B3A] font-medium">Laser Verified</span>
                  </div>
                  <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] text-[#64717B] uppercase tracking-[0.1em]">
                      Vertical Jump
                    </span>
                    <div className="mt-1.5 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                      {athlete.metrics.verticalJump}&quot;
                    </div>
                    <span className="text-[11px] text-[#172B3A] font-medium">ForceDecks CMJ</span>
                  </div>
                  <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] text-[#64717B] uppercase tracking-[0.1em]">
                      Broad Jump
                    </span>
                    <div className="mt-1.5 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                      {athlete.metrics.broadJump}
                    </div>
                    <span className="text-[11px] text-[#172B3A] font-medium">Horizontal Power</span>
                  </div>
                  <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] text-[#64717B] uppercase tracking-[0.1em]">
                      Pro Agility
                    </span>
                    <div className="mt-1.5 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                      {athlete.metrics.proAgility}s
                    </div>
                    <span className="text-[11px] text-[#C66A43] font-medium">5-10-5 Shuttle</span>
                  </div>
                </div>
              </div>

              {/* Season Stats + Video Highlights + Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 space-y-4">
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-[#64717B]">
                    Featured Game Film &amp; Highlights
                  </span>
                  <div className="space-y-2.5">
                    {athlete.highlights.map((clip) => (
                      <div
                        key={clip.title}
                        className="flex items-center justify-between gap-3 p-3.5 border border-[#E9ECE9] rounded-[4px] hover:border-[#D9D0C3] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              setPlayingClip(playingClip === clip.title ? null : clip.title)
                            }
                            aria-label={`Preview ${clip.title}`}
                            className="w-9 h-9 rounded-[3px] bg-[#172B3A] text-white flex items-center justify-center shrink-0 hover:bg-[#C66A43] transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </button>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#171C20] truncate">
                              {clip.title}
                            </p>
                            <p className="text-xs text-[#64717B]">
                              {clip.duration} · {clip.date} · {clip.views} sample views
                            </p>
                          </div>
                        </div>
                        <span className="text-[11px] font-medium text-[#172B3A] shrink-0">
                          {playingClip === clip.title ? 'Previewing' : 'Watch'}
                        </span>
                      </div>
                    ))}
                  </div>
                  {playingClip && (
                    <div className="p-3.5 bg-[#171C20] text-white rounded-[4px] flex items-center justify-between gap-4">
                      <div className="text-xs">
                        <span className="text-[#D9D0C3] uppercase tracking-[0.12em] font-semibold">
                          Film Player Preview:
                        </span>{' '}
                        {playingClip}
                      </div>
                      <button
                        type="button"
                        onClick={() => setPlayingClip(null)}
                        className="text-[11px] uppercase tracking-[0.12em] text-white/70 hover:text-white cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <span className="block text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-[#64717B]">
                    Season Production &amp; Activity
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {athlete.stats.map((s) => (
                      <div key={s.label} className="p-3 bg-[#EFF2EE]/70 rounded-[4px]">
                        <span className="block text-[11px] text-[#64717B]">{s.label}</span>
                        <span className="mt-0.5 block font-display text-lg font-bold text-[#171C20] tabular-nums">
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 space-y-2">
                    {athlete.recentActivity.slice(0, 2).map((act) => (
                      <div key={act.action} className="flex items-start gap-2.5 text-xs">
                        <Clock className="w-3.5 h-3.5 text-[#C66A43] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[#171C20] leading-snug">{act.action}</p>
                          <span className="text-[11px] text-[#64717B]">{act.timestamp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Performance' && (
            <motion.div
              key="Performance"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-4 border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#64717B]">
                    10-Yard Split
                  </span>
                  <div className="mt-1 font-display text-2xl font-bold text-[#171C20] tabular-nums">
                    {athlete.metrics.tenYardSplit}s
                  </div>
                  <span className="text-xs text-[#64717B]">First-step burst</span>
                </div>
                <div className="p-4 border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#64717B]">
                    Peak Force (ForceDecks)
                  </span>
                  <div className="mt-1 font-display text-2xl font-bold text-[#171C20] tabular-nums">
                    {athlete.metrics.peakForceN} N
                  </div>
                  <span className="text-xs text-[#64717B]">Bilateral eccentric/concentric</span>
                </div>
                <div className="p-4 border border-[#E9ECE9] rounded-[4px] col-span-2 sm:col-span-1">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#64717B]">
                    Limb Asymmetry
                  </span>
                  <div className="mt-1 font-display text-2xl font-bold text-[#172B3A] tabular-nums">
                    {athlete.metrics.asymmetryPct}%
                  </div>
                  <span className="text-xs text-[#64717B]">Within optimal &lt;5% band</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#EFF2EE]/75 border border-[#E9ECE9] rounded-[4px]">
                  <div className="flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.12em] text-[#172B3A]">
                    <Award className="w-4 h-4 text-[#C66A43]" />
                    <span>Verified Strengths</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-[#171C20] leading-relaxed">
                    {athlete.strengths.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#172B3A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#F1ECE4]/70 border border-[#E9ECE9] rounded-[4px]">
                  <div className="flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.12em] text-[#172B3A]">
                    <TrendingUp className="w-4 h-4 text-[#C66A43]" />
                    <span>Development Priorities</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-[#171C20] leading-relaxed">
                    {athlete.developmentFocus.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Activity className="w-3.5 h-3.5 text-[#C66A43] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Academics' && (
            <motion.div
              key="Academics"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <div className="flex items-center gap-2 text-xs text-[#64717B]">
                    <GraduationCap className="w-4 h-4 text-[#172B3A]" />
                    <span>Unweighted GPA</span>
                  </div>
                  <div className="mt-2 font-display text-3xl font-extrabold text-[#171C20] tabular-nums">
                    {athlete.gpa}
                  </div>
                  <p className="mt-1 text-xs text-[#64717B]">{athlete.highSchool}</p>
                </div>
                <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-xs text-[#64717B]">Standardized Testing</span>
                  <div className="mt-2 font-display text-3xl font-extrabold text-[#171C20] tabular-nums">
                    {athlete.sat ? `${athlete.sat} SAT` : athlete.act ? `${athlete.act} ACT` : 'Scheduled'}
                  </div>
                  <p className="mt-1 text-xs text-[#64717B]">NCAA Eligibility Ready (Sample)</p>
                </div>
                <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-xs text-[#64717B]">Intended Area of Study</span>
                  <div className="mt-2 font-display text-lg font-bold text-[#171C20]">
                    {athlete.intendedMajor}
                  </div>
                  <p className="mt-1 text-xs text-[#64717B]">Class of {athlete.gradYear}</p>
                </div>
              </div>
              <div className="p-4 border border-[#E9ECE9] rounded-[4px]">
                <span className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                  Academic Documentation Status
                </span>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#171C20]">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A]" />
                    <span>Unofficial Transcript Uploaded</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#171C20]">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A]" />
                    <span>Honors / AP Coursework Logged</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#171C20]">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A]" />
                    <span>Counselor Contact Listed</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Recruiting' && (
            <motion.div
              key="Recruiting"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                    Club &amp; Schedule Context
                  </span>
                  <p className="mt-2 font-display text-base font-bold text-[#171C20]">
                    {athlete.club}
                  </p>
                  <p className="mt-1 text-xs text-[#64717B] leading-relaxed">
                    Coaches viewing this profile can inspect upcoming tournament calendars, verified combine dates, and direct club director contact notes in one place.
                  </p>
                </div>
                <div className="p-4 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                  <span className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                    Recruiting Readiness Summary
                  </span>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-[#64717B]">Current Stage (Sample Board)</span>
                    <span className="px-2.5 py-0.5 bg-[#172B3A] text-white font-semibold rounded-[2px]">
                      {athlete.recruitingStage}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-[#171C20] leading-relaxed">
                    “{athlete.notes}”
                  </p>
                </div>
              </div>

              <div className="p-4 border border-[#E9ECE9] rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-[#171C20]">
                    Recent Profile Activity
                  </span>
                  <p className="text-xs text-[#64717B] mt-0.5">
                    {athlete.recentActivity[0]?.action}
                  </p>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#C66A43] shrink-0">
                  {athlete.recentActivity[0]?.timestamp}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
