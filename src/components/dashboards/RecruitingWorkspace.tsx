import React, { useMemo, useState } from 'react';
import {
  Search,
  Bookmark,
  SlidersHorizontal,
  ArrowLeftRight,
  ShieldCheck,
  MapPin,
  Columns3,
  List,
  Plus,
} from 'lucide-react';
import { SAMPLE_ATHLETES, AthleteProfile, RecruitingStage } from '../../data/athletes';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Modal } from '../modals/Modal';
import { trackEvent } from '../../utils/analytics';

interface RecruitingWorkspaceProps {
  mode?: 'preview' | 'full';
}

const STAGES: RecruitingStage[] = ['Prospect', 'Evaluating', 'Priority', 'Offer Watch'];

export const RecruitingWorkspace: React.FC<RecruitingWorkspaceProps> = ({ mode = 'full' }) => {
  const [search, setSearch] = useState('');
  const [sport, setSport] = useState<string>('All');
  const [gradYear, setGradYear] = useState<string>('All');
  const [stateFilter, setStateFilter] = useState<string>('All');
  const [view, setView] = useState<'directory' | 'board' | 'compare'>(
    mode === 'preview' ? 'directory' : 'directory'
  );
  const [onlySaved, setOnlySaved] = useState(false);

  const [savedIds, setSavedIds] = useLocalStorage<string[]>('si_saved_athletes_v1', [
    'ath-jordan-mitchell',
    'ath-maya-chen',
  ]);
  const [stagesById, setStagesById] = useLocalStorage<Record<string, RecruitingStage>>(
    'si_recruiting_stages_v1',
    Object.fromEntries(SAMPLE_ATHLETES.map((a) => [a.id, a.recruitingStage]))
  );
  const [notesById, setNotesById] = useLocalStorage<Record<string, string>>(
    'si_eval_notes_v1',
    Object.fromEntries(SAMPLE_ATHLETES.map((a) => [a.id, a.notes]))
  );

  const [compareA, setCompareA] = useState<string>('ath-jordan-mitchell');
  const [compareB, setCompareB] = useState<string>('ath-marcus-vance');
  const [activeAthlete, setActiveAthlete] = useState<AthleteProfile | null>(null);
  const [draftNote, setDraftNote] = useState('');

  const sports = useMemo(
    () => ['All', ...Array.from(new Set(SAMPLE_ATHLETES.map((a) => a.sport)))],
    []
  );
  const years = useMemo(
    () => ['All', ...Array.from(new Set(SAMPLE_ATHLETES.map((a) => String(a.gradYear)))).sort()],
    []
  );
  const states = useMemo(
    () => ['All', ...Array.from(new Set(SAMPLE_ATHLETES.map((a) => a.state))).sort()],
    []
  );

  const filteredAthletes = useMemo(() => {
    return SAMPLE_ATHLETES.filter((a) => {
      if (sport !== 'All' && a.sport !== sport) return false;
      if (gradYear !== 'All' && String(a.gradYear) !== gradYear) return false;
      if (stateFilter !== 'All' && a.state !== stateFilter) return false;
      if (onlySaved && !savedIds.includes(a.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          a.name.toLowerCase().includes(q) ||
          a.position.toLowerCase().includes(q) ||
          a.location.toLowerCase().includes(q) ||
          a.sport.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [sport, gradYear, stateFilter, onlySaved, savedIds, search]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    trackEvent('recruiting_toggle_save', 'dashboard', { athleteId: id });
  };

  const updateStage = (id: string, nextStage: RecruitingStage) => {
    setStagesById((prev) => ({ ...prev, [id]: nextStage }));
    trackEvent('recruiting_stage_change', 'dashboard', { athleteId: id, stage: nextStage });
  };

  const openProfile = (athlete: AthleteProfile) => {
    setActiveAthlete(athlete);
    setDraftNote(notesById[athlete.id] ?? athlete.notes);
  };

  const saveNote = () => {
    if (!activeAthlete) return;
    setNotesById((prev) => ({ ...prev, [activeAthlete.id]: draftNote }));
    trackEvent('recruiting_note_saved', 'dashboard', { athleteId: activeAthlete.id });
  };

  const athleteA = SAMPLE_ATHLETES.find((a) => a.id === compareA) ?? SAMPLE_ATHLETES[0];
  const athleteB = SAMPLE_ATHLETES.find((a) => a.id === compareB) ?? SAMPLE_ATHLETES[2];

  const displayList = mode === 'preview' ? filteredAthletes.slice(0, 6) : filteredAthletes;

  return (
    <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_24px_60px_rgba(23,28,32,0.07)] overflow-hidden">
      {/* Workspace Header */}
      <div className="bg-[#171C20] text-white px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#D9D0C3]">
            Coach Recruiting Workspace
          </span>
          <span className="px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] bg-white/10 text-white/75 rounded-[2px]">
            Interactive Demo · Local State
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setView('directory')}
            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              view === 'directory'
                ? 'bg-white text-[#171C20]'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Discovery</span>
          </button>
          <button
            type="button"
            onClick={() => setView('compare')}
            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              view === 'compare'
                ? 'bg-white text-[#171C20]'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Compare Players</span>
          </button>
          <button
            type="button"
            onClick={() => setView('board')}
            className={`px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              view === 'board'
                ? 'bg-white text-[#171C20]'
                : 'bg-white/10 text-white/80 hover:bg-white/15'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" />
            <span>Recruiting Board</span>
          </button>
        </div>
      </div>

      {/* Filter Bar (shown in directory & board views) */}
      {view !== 'compare' && (
        <div className="px-5 sm:px-7 py-4 bg-[#F7F7F3] border-b border-[#E9ECE9] flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64717B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search athlete, position, sport, or city..."
              aria-label="Search athletes"
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#E9ECE9] rounded-[3px] focus:border-[#172B3A] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs text-[#64717B]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
            <select
              aria-label="Filter by sport"
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
            >
              {sports.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Sports' : s}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by graduation year"
              value={gradYear}
              onChange={(e) => setGradYear(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Classes' : `Class of ${y}`}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
            >
              {states.map((st) => (
                <option key={st} value={st}>
                  {st === 'All' ? 'All Locations' : st}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setOnlySaved(!onlySaved)}
              className={`px-3 py-2 text-xs font-medium rounded-[3px] border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                onlySaved
                  ? 'bg-[#172B3A] text-white border-[#172B3A]'
                  : 'bg-white text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlySaved ? 'fill-current' : ''}`} />
              <span>Saved ({savedIds.length})</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW 1: DISCOVERY DIRECTORY + QUICK COMPARISON SIDEBAR */}
      {view === 'directory' && (
        <div className="grid grid-cols-1 xl:grid-cols-12">
          <div className="xl:col-span-8 divide-y divide-[#E9ECE9]">
            {displayList.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-display text-base font-bold text-[#171C20]">
                  No sample athletes match your active filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setSport('All');
                    setGradYear('All');
                    setStateFilter('All');
                    setOnlySaved(false);
                  }}
                  className="mt-3 text-xs font-display font-semibold uppercase tracking-[0.14em] text-[#C66A43] hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              displayList.map((athlete) => {
                const isSaved = savedIds.includes(athlete.id);
                const stage = stagesById[athlete.id] ?? athlete.recruitingStage;
                return (
                  <div
                    key={athlete.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F7F3]/60 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <img
                        src={athlete.avatar}
                        alt={athlete.name}
                        className="w-12 h-12 rounded-[4px] object-cover border border-[#E9ECE9] shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openProfile(athlete)}
                            className="font-display text-sm sm:text-base font-bold text-[#171C20] hover:text-[#C66A43] transition-colors cursor-pointer text-left"
                          >
                            {athlete.name}
                          </button>
                          <span className="text-[11px] font-medium px-2 py-0.5 bg-[#EFF2EE] text-[#172B3A] rounded-[2px]">
                            {stage}
                          </span>
                        </div>
                        <p className="text-xs text-[#64717B] mt-0.5">
                          {athlete.sport} · {athlete.position} · {athlete.gradYear} · {athlete.height}
                        </p>
                        <p className="text-[11px] text-[#64717B] mt-0.5 inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {athlete.location} · GPA {athlete.gpa}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
                      <div className="flex items-center gap-4 text-xs tabular-nums">
                        <div>
                          <span className="block text-[10px] uppercase text-[#64717B]">40-Yd</span>
                          <span className="font-display font-bold text-[#171C20]">
                            {athlete.metrics.fortyYardDash}s
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#64717B]">Vert</span>
                          <span className="font-display font-bold text-[#171C20]">
                            {athlete.metrics.verticalJump}&quot;
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-[#64717B]">Agility</span>
                          <span className="font-display font-bold text-[#171C20]">
                            {athlete.metrics.proAgility}s
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openProfile(athlete)}
                          className="px-3 py-1.5 text-[11px] font-display font-semibold uppercase tracking-[0.1em] border border-[#E9ECE9] bg-white hover:border-[#172B3A] text-[#171C20] rounded-[3px] transition-colors cursor-pointer"
                        >
                          Evaluate
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSave(athlete.id)}
                          aria-label={isSaved ? `Remove ${athlete.name} from saved` : `Save ${athlete.name}`}
                          className={`p-2 rounded-[3px] border transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-[#172B3A] text-white border-[#172B3A]'
                              : 'bg-white text-[#64717B] border-[#E9ECE9] hover:text-[#171C20]'
                          }`}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Rail: Live Head-to-Head Comparison Widget */}
          <div className="xl:col-span-4 border-t xl:border-t-0 xl:border-l border-[#E9ECE9] bg-[#F7F7F3]/75 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-display font-bold uppercase tracking-[0.16em] text-[#172B3A]">
                Quick Compare
              </span>
              <button
                type="button"
                onClick={() => setView('compare')}
                className="text-[11px] font-semibold text-[#C66A43] hover:underline cursor-pointer"
              >
                Expand View
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.12em] text-[#64717B] mb-1">
                  Athlete A
                </label>
                <select
                  aria-label="Select first athlete to compare"
                  value={compareA}
                  onChange={(e) => setCompareA(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
                >
                  {SAMPLE_ATHLETES.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.12em] text-[#64717B] mb-1">
                  Athlete B
                </label>
                <select
                  aria-label="Select second athlete to compare"
                  value={compareB}
                  onChange={(e) => setCompareB(e.target.value)}
                  className="w-full px-2.5 py-2 text-xs font-medium bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
                >
                  {SAMPLE_ATHLETES.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-xs tabular-nums">
              {[
                {
                  label: 'Position',
                  a: athleteA.position,
                  b: athleteB.position,
                  winner: null as 'a' | 'b' | null,
                },
                {
                  label: 'Grad Year',
                  a: String(athleteA.gradYear),
                  b: String(athleteB.gradYear),
                  winner: null,
                },
                {
                  label: 'Height',
                  a: athleteA.height,
                  b: athleteB.height,
                  winner:
                    athleteA.heightInches === athleteB.heightInches
                      ? null
                      : athleteA.heightInches > athleteB.heightInches
                      ? 'a'
                      : 'b',
                },
                {
                  label: '40-Yard Dash',
                  a: `${athleteA.metrics.fortyYardDash}s`,
                  b: `${athleteB.metrics.fortyYardDash}s`,
                  winner:
                    athleteA.metrics.fortyYardDash === athleteB.metrics.fortyYardDash
                      ? null
                      : athleteA.metrics.fortyYardDash < athleteB.metrics.fortyYardDash
                      ? 'a'
                      : 'b',
                },
                {
                  label: 'Pro Agility',
                  a: `${athleteA.metrics.proAgility}s`,
                  b: `${athleteB.metrics.proAgility}s`,
                  winner:
                    athleteA.metrics.proAgility === athleteB.metrics.proAgility
                      ? null
                      : athleteA.metrics.proAgility < athleteB.metrics.proAgility
                      ? 'a'
                      : 'b',
                },
                {
                  label: 'Vertical Jump',
                  a: `${athleteA.metrics.verticalJump}"`,
                  b: `${athleteB.metrics.verticalJump}"`,
                  winner:
                    athleteA.metrics.verticalJump === athleteB.metrics.verticalJump
                      ? null
                      : athleteA.metrics.verticalJump > athleteB.metrics.verticalJump
                      ? 'a'
                      : 'b',
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-3 items-center py-2 px-3 bg-white border border-[#E9ECE9] rounded-[3px]"
                >
                  <span
                    className={`font-semibold ${
                      row.winner === 'a' ? 'text-[#C66A43]' : 'text-[#171C20]'
                    }`}
                  >
                    {row.a}
                  </span>
                  <span className="text-center text-[10px] uppercase tracking-[0.1em] text-[#64717B]">
                    {row.label}
                  </span>
                  <span
                    className={`text-right font-semibold ${
                      row.winner === 'b' ? 'text-[#C66A43]' : 'text-[#171C20]'
                    }`}
                  >
                    {row.b}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-[#64717B] leading-relaxed">
              Highlighted values indicate leading verified combine metric in this head-to-head comparison.
            </p>
          </div>
        </div>
      )}

      {/* VIEW 2: FULL COMPARISON MATRIX */}
      {view === 'compare' && (
        <div className="p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Select Athlete A', val: compareA, setter: setCompareA, ath: athleteA },
              { label: 'Select Athlete B', val: compareB, setter: setCompareB, ath: athleteB },
            ].map((slot) => (
              <div
                key={slot.label}
                className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] flex items-center gap-4"
              >
                <img
                  src={slot.ath.avatar}
                  alt={slot.ath.name}
                  className="w-14 h-14 rounded-[4px] object-cover border border-[#E9ECE9]"
                />
                <div className="flex-1 min-w-0">
                  <label className="block text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                    {slot.label}
                  </label>
                  <select
                    value={slot.val}
                    onChange={(e) => slot.setter(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm font-display font-bold bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
                  >
                    {SAMPLE_ATHLETES.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} — {a.sport} ({a.gradYear})
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-[#64717B]">
                    {slot.ath.position} · {slot.ath.location} · GPA {slot.ath.gpa}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 tabular-nums">
            {[
              {
                label: '40-Yard Dash (Speed)',
                aVal: athleteA.metrics.fortyYardDash,
                bVal: athleteB.metrics.fortyYardDash,
                aText: `${athleteA.metrics.fortyYardDash}s`,
                bText: `${athleteB.metrics.fortyYardDash}s`,
                lowerBetter: true,
              },
              {
                label: '5-10-5 Pro Agility',
                aVal: athleteA.metrics.proAgility,
                bVal: athleteB.metrics.proAgility,
                aText: `${athleteA.metrics.proAgility}s`,
                bText: `${athleteB.metrics.proAgility}s`,
                lowerBetter: true,
              },
              {
                label: 'Vertical Jump',
                aVal: athleteA.metrics.verticalJump,
                bVal: athleteB.metrics.verticalJump,
                aText: `${athleteA.metrics.verticalJump}"`,
                bText: `${athleteB.metrics.verticalJump}"`,
                lowerBetter: false,
              },
              {
                label: 'Broad Jump',
                aVal: athleteA.metrics.broadJumpInches,
                bVal: athleteB.metrics.broadJumpInches,
                aText: athleteA.metrics.broadJump,
                bText: athleteB.metrics.broadJump,
                lowerBetter: false,
              },
              {
                label: 'Peak Force (VALD)',
                aVal: athleteA.metrics.peakForceN,
                bVal: athleteB.metrics.peakForceN,
                aText: `${athleteA.metrics.peakForceN} N`,
                bText: `${athleteB.metrics.peakForceN} N`,
                lowerBetter: false,
              },
              {
                label: 'SI Rating (Sample)',
                aVal: athleteA.siRating,
                bVal: athleteB.siRating,
                aText: String(athleteA.siRating),
                bText: String(athleteB.siRating),
                lowerBetter: false,
              },
            ].map((item) => {
              const aLeads = item.lowerBetter ? item.aVal < item.bVal : item.aVal > item.bVal;
              const bLeads = item.lowerBetter ? item.bVal < item.aVal : item.bVal > item.aVal;
              return (
                <div
                  key={item.label}
                  className="p-4 border border-[#E9ECE9] rounded-[4px] bg-white"
                >
                  <span className="text-[11px] font-display font-semibold uppercase tracking-[0.12em] text-[#64717B]">
                    {item.label}
                  </span>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-[11px] text-[#64717B]">{athleteA.name.split(' ')[0]}</span>
                      <span
                        className={`font-display text-2xl font-extrabold ${
                          aLeads ? 'text-[#C66A43]' : 'text-[#171C20]'
                        }`}
                      >
                        {item.aText}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] text-[#64717B]">{athleteB.name.split(' ')[0]}</span>
                      <span
                        className={`font-display text-2xl font-extrabold ${
                          bLeads ? 'text-[#C66A43]' : 'text-[#171C20]'
                        }`}
                      >
                        {item.bText}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 3: RECRUITING BOARD (KANBAN STAGES) */}
      {view === 'board' && (
        <div className="p-5 sm:p-6 bg-[#F7F7F3]/65">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {STAGES.map((stage) => {
              const colAthletes = filteredAthletes.filter(
                (a) => (stagesById[a.id] ?? a.recruitingStage) === stage
              );
              return (
                <div
                  key={stage}
                  className="bg-white border border-[#E9ECE9] rounded-[4px] flex flex-col"
                >
                  <div className="px-4 py-3 border-b border-[#E9ECE9] flex items-center justify-between">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                      {stage}
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#F7F7F3] text-[#64717B] rounded-[2px] tabular-nums">
                      {colAthletes.length}
                    </span>
                  </div>
                  <div className="p-3 space-y-3 min-h-[220px]">
                    {colAthletes.length === 0 ? (
                      <p className="text-xs text-[#64717B] text-center py-8">
                        No prospects in {stage}
                      </p>
                    ) : (
                      colAthletes.map((a) => (
                        <div
                          key={a.id}
                          className="p-3.5 bg-[#F7F7F3]/80 border border-[#E9ECE9] rounded-[4px] space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => openProfile(a)}
                              className="font-display text-sm font-bold text-[#171C20] hover:text-[#C66A43] text-left cursor-pointer"
                            >
                              {a.name}
                            </button>
                            <span className="text-[11px] font-semibold text-[#172B3A] tabular-nums">
                              {a.gradYear}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64717B]">
                            {a.sport} · {a.position} · {a.metrics.fortyYardDash}s / {a.metrics.verticalJump}&quot;
                          </p>
                          <select
                            aria-label={`Move ${a.name} recruiting stage`}
                            value={stage}
                            onChange={(e) =>
                              updateStage(a.id, e.target.value as RecruitingStage)
                            }
                            className="w-full px-2 py-1.5 text-[11px] bg-white border border-[#E9ECE9] rounded-[3px] text-[#171C20] cursor-pointer"
                          >
                            {STAGES.map((st) => (
                              <option key={st} value={st}>
                                Move to: {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Athlete Evaluation Detail Modal */}
      <Modal
        open={activeAthlete !== null}
        onClose={() => setActiveAthlete(null)}
        title={activeAthlete?.name ?? ''}
        subtitle={
          activeAthlete
            ? `${activeAthlete.sport} · ${activeAthlete.position} · Class of ${activeAthlete.gradYear} · ${activeAthlete.location}`
            : undefined
        }
      >
        {activeAthlete && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E9ECE9]">
              <div className="flex items-center gap-4">
                <img
                  src={activeAthlete.avatar}
                  alt={activeAthlete.name}
                  className="w-16 h-16 rounded-[4px] object-cover border border-[#E9ECE9]"
                />
                <div className="text-xs text-[#64717B] space-y-1">
                  <p className="font-semibold text-[#171C20]">{activeAthlete.club}</p>
                  <p>
                    {activeAthlete.height} · {activeAthlete.weight} · GPA {activeAthlete.gpa}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[#172B3A] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
                    {activeAthlete.combineDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Update recruiting stage"
                  value={stagesById[activeAthlete.id] ?? activeAthlete.recruitingStage}
                  onChange={(e) =>
                    updateStage(activeAthlete.id, e.target.value as RecruitingStage)
                  }
                  className="px-3 py-2 text-xs font-semibold bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] cursor-pointer"
                >
                  {STAGES.map((st) => (
                    <option key={st} value={st}>
                      Stage: {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => toggleSave(activeAthlete.id)}
                  className={`px-3 py-2 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] border cursor-pointer ${
                    savedIds.includes(activeAthlete.id)
                      ? 'bg-[#172B3A] text-white border-[#172B3A]'
                      : 'bg-white text-[#171C20] border-[#E9ECE9]'
                  }`}
                >
                  {savedIds.includes(activeAthlete.id) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">40-Yard Dash</span>
                <div className="font-display text-xl font-bold text-[#171C20] mt-0.5">
                  {activeAthlete.metrics.fortyYardDash}s
                </div>
              </div>
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">Vertical Jump</span>
                <div className="font-display text-xl font-bold text-[#171C20] mt-0.5">
                  {activeAthlete.metrics.verticalJump}&quot;
                </div>
              </div>
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">Pro Agility</span>
                <div className="font-display text-xl font-bold text-[#171C20] mt-0.5">
                  {activeAthlete.metrics.proAgility}s
                </div>
              </div>
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">Broad Jump</span>
                <div className="font-display text-xl font-bold text-[#171C20] mt-0.5">
                  {activeAthlete.metrics.broadJump}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="coach-eval-notes"
                className="block text-xs font-display font-bold uppercase tracking-[0.14em] text-[#172B3A] mb-2"
              >
                Coach Evaluation Notes (Saved Locally in Demo)
              </label>
              <textarea
                id="coach-eval-notes"
                rows={3}
                value={draftNote}
                onChange={(e) => setDraftNote(e.target.value)}
                className="w-full p-3 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] focus:bg-white focus:border-[#172B3A] focus:outline-none"
              />
              <div className="mt-2.5 flex items-center justify-between">
                <span className="text-[11px] text-[#64717B]">
                  Stored in browser local state only—no external messaging or submission.
                </span>
                <button
                  type="button"
                  onClick={saveNote}
                  className="px-4 py-2 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.12em] rounded-[3px] inline-flex items-center gap-1.5 hover:bg-[#1F394D] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Note</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
