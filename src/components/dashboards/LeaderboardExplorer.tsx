import React, { useMemo, useState } from 'react';
import {
  Search,
  ArrowUpDown,
  Trophy,
  ShieldCheck,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { LEADERBOARD_ENTRIES, LeaderboardEntry } from '../../data/leaderboard';
import { SAMPLE_ATHLETES } from '../../data/athletes';
import { Modal } from '../modals/Modal';
import { trackEvent } from '../../utils/analytics';

interface LeaderboardExplorerProps {
  compact?: boolean;
}

const EVENTS: LeaderboardEntry['event'][] = [
  '40-Yard Dash',
  'Vertical Jump',
  '5-10-5 Pro Agility',
  '10-Yard Split',
];

export const LeaderboardExplorer: React.FC<LeaderboardExplorerProps> = ({
  compact = false,
}) => {
  const [selectedEvent, setSelectedEvent] = useState<LeaderboardEntry['event']>('40-Yard Dash');
  const [sport, setSport] = useState('All');
  const [ageGroup, setAgeGroup] = useState('All');
  const [gradYear, setGradYear] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'result' | 'athlete' | 'gradYear'>('result');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedEntry, setSelectedEntry] = useState<LeaderboardEntry | null>(null);

  const sports = useMemo(
    () => ['All', ...Array.from(new Set(LEADERBOARD_ENTRIES.map((e) => e.sport)))],
    []
  );
  const locations = useMemo(
    () => ['All', ...Array.from(new Set(LEADERBOARD_ENTRIES.map((e) => e.location))).sort()],
    []
  );

  const rankedEntries = useMemo(() => {
    const filtered = LEADERBOARD_ENTRIES.filter((entry) => {
      if (entry.event !== selectedEvent) return false;
      if (sport !== 'All' && entry.sport !== sport) return false;
      if (ageGroup !== 'All' && entry.ageGroup !== ageGroup) return false;
      if (gradYear !== 'All' && String(entry.gradYear) !== gradYear) return false;
      if (locationFilter !== 'All' && entry.location !== locationFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !entry.athlete.toLowerCase().includes(q) &&
          !entry.location.toLowerCase().includes(q) &&
          !entry.position.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });

    // Determine performance rank first
    const byPerf = [...filtered].sort((a, b) =>
      a.lowerIsBetter
        ? a.numericResult - b.numericResult
        : b.numericResult - a.numericResult
    );

    const withRank = byPerf.map((entry, idx) => ({ ...entry, rank: idx + 1 }));

    if (sortBy === 'result') {
      return sortAsc ? withRank : [...withRank].reverse();
    }
    return [...withRank].sort((a, b) => {
      const cmp =
        sortBy === 'athlete'
          ? a.athlete.localeCompare(b.athlete)
          : a.gradYear - b.gradYear;
      return sortAsc ? cmp : -cmp;
    });
  }, [selectedEvent, sport, ageGroup, gradYear, locationFilter, search, sortBy, sortAsc]);

  const podium = useMemo(() => {
    const top = [...rankedEntries].sort((a, b) => a.rank - b.rank).slice(0, 3);
    return top;
  }, [rankedEntries]);

  const handleSort = (col: 'result' | 'athlete' | 'gradYear') => {
    if (sortBy === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(col);
      setSortAsc(true);
    }
    trackEvent('leaderboard_sort', 'filter', { col, event: selectedEvent });
  };

  const matchedProfile = selectedEntry?.athleteId
    ? SAMPLE_ATHLETES.find((a) => a.id === selectedEntry.athleteId)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Event Tabs + Demo Notice */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {EVENTS.map((ev) => (
            <button
              key={ev}
              type="button"
              onClick={() => {
                setSelectedEvent(ev);
                setSortBy('result');
                setSortAsc(true);
                trackEvent('leaderboard_event_switch', 'filter', { event: ev });
              }}
              className={`px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-[0.12em] rounded-[3px] border transition-colors cursor-pointer ${
                selectedEvent === ev
                  ? 'bg-[#172B3A] text-white border-[#172B3A]'
                  : 'bg-white text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
              }`}
            >
              {ev}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
          Sample Demo Rankings · Illustrative Data
        </span>
      </div>

      {/* Top 3 Podium Presentation */}
      {podium.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {podium.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setSelectedEntry(entry)}
              className={`group text-left p-5 sm:p-6 rounded-[4px] border transition-all cursor-pointer ${
                idx === 0
                  ? 'bg-[#172B3A] text-white border-[#172B3A]'
                  : 'bg-white text-[#171C20] border-[#E9ECE9] hover:border-[#D9D0C3]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-[0.16em] ${
                    idx === 0 ? 'text-[#D9D0C3]' : 'text-[#64717B]'
                  }`}
                >
                  <Trophy
                    className={`w-3.5 h-3.5 ${
                      idx === 0 ? 'text-[#C66A43]' : 'text-[#A7B5A5]'
                    }`}
                  />
                  Rank #{entry.rank}
                </span>
                <span
                  className={`text-[11px] ${
                    idx === 0 ? 'text-white/65' : 'text-[#64717B]'
                  }`}
                >
                  Class of {entry.gradYear}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <div>
                  <h4 className="font-display text-lg font-bold group-hover:underline">
                    {entry.athlete}
                  </h4>
                  <p
                    className={`text-xs mt-0.5 ${
                      idx === 0 ? 'text-white/75' : 'text-[#64717B]'
                    }`}
                  >
                    {entry.sport} · {entry.position}
                  </p>
                </div>
                <span
                  className={`font-display text-3xl font-extrabold tabular-nums ${
                    idx === 0 ? 'text-white' : 'text-[#172B3A]'
                  }`}
                >
                  {entry.resultDisplay}
                </span>
              </div>

              <div
                className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] ${
                  idx === 0
                    ? 'border-white/15 text-white/70'
                    : 'border-[#E9ECE9] text-[#64717B]'
                }`}
              >
                <span>{entry.location}</span>
                <span className="inline-flex items-center gap-1">
                  Inspect <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Filter Bar + Responsive Table */}
      <div className="bg-white border border-[#E9ECE9] rounded-[6px] overflow-hidden">
        <div className="p-4 bg-[#F7F7F3] border-b border-[#E9ECE9] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <div className="relative lg:col-span-1">
            <Search className="w-4 h-4 text-[#64717B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search athlete..."
              aria-label="Search leaderboard athlete"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E9ECE9] rounded-[3px] focus:border-[#172B3A] focus:outline-none"
            />
          </div>
          <select
            aria-label="Filter leaderboard by sport"
            value={sport}
            onChange={(e) => setSport(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
          >
            {sports.map((s) => (
              <option key={s} value={s}>
                {s === 'All' ? 'All Sports' : s}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter leaderboard by age group"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
          >
            <option value="All">All Age Groups</option>
            <option value="U16">U16</option>
            <option value="U17">U17</option>
            <option value="U18">U18</option>
          </select>
          <select
            aria-label="Filter leaderboard by graduation year"
            value={gradYear}
            onChange={(e) => setGradYear(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
          >
            <option value="All">All Grad Classes</option>
            <option value="2026">Class of 2026</option>
            <option value="2027">Class of 2027</option>
            <option value="2028">Class of 2028</option>
          </select>
          <select
            aria-label="Filter leaderboard by location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E9ECE9] rounded-[3px] cursor-pointer"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === 'All' ? 'All Locations' : loc}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E9ECE9] text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B] bg-white">
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">
                  <button
                    type="button"
                    onClick={() => handleSort('athlete')}
                    className="inline-flex items-center gap-1 hover:text-[#171C20] cursor-pointer"
                  >
                    <span>Athlete</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3.5 px-5">Sport</th>
                <th className="py-3.5 px-5">Event</th>
                <th className="py-3.5 px-5">
                  <button
                    type="button"
                    onClick={() => handleSort('result')}
                    className="inline-flex items-center gap-1 hover:text-[#171C20] cursor-pointer"
                  >
                    <span>Result</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3.5 px-5">
                  <button
                    type="button"
                    onClick={() => handleSort('gradYear')}
                    className="inline-flex items-center gap-1 hover:text-[#171C20] cursor-pointer"
                  >
                    <span>Class</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3.5 px-5">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE9] text-sm">
              {(compact ? rankedEntries.slice(0, 6) : rankedEntries).map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelectedEntry(row)}
                  className="hover:bg-[#F7F7F3] transition-colors cursor-pointer"
                >
                  <td className="py-4 px-5 font-display font-bold text-[#172B3A] tabular-nums">
                    #{row.rank}
                  </td>
                  <td className="py-4 px-5">
                    <div className="font-display font-bold text-[#171C20]">{row.athlete}</div>
                    <div className="text-xs text-[#64717B]">{row.position}</div>
                  </td>
                  <td className="py-4 px-5 text-[#171C20]">{row.sport}</td>
                  <td className="py-4 px-5 text-[#64717B]">{row.event}</td>
                  <td className="py-4 px-5 font-display text-base font-extrabold text-[#171C20] tabular-nums">
                    {row.resultDisplay}
                  </td>
                  <td className="py-4 px-5 text-[#64717B] tabular-nums">{row.gradYear}</td>
                  <td className="py-4 px-5 text-xs text-[#64717B]">{row.location}</td>
                </tr>
              ))}
              {rankedEntries.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-[#64717B]">
                    No sample results match these filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout */}
        <div className="md:hidden divide-y divide-[#E9ECE9]">
          {(compact ? rankedEntries.slice(0, 5) : rankedEntries).map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedEntry(row)}
              className="w-full text-left p-4 flex items-center justify-between gap-4 hover:bg-[#F7F7F3] cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-8 h-8 rounded-[3px] bg-[#F7F7F3] border border-[#E9ECE9] font-display text-xs font-bold text-[#172B3A] flex items-center justify-center shrink-0 tabular-nums">
                  #{row.rank}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-[#171C20] truncate">
                    {row.athlete}
                  </div>
                  <div className="text-xs text-[#64717B]">
                    {row.sport} · {row.gradYear} · {row.location}
                  </div>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-display text-lg font-extrabold text-[#172B3A] tabular-nums">
                  {row.resultDisplay}
                </div>
                <div className="text-[10px] uppercase tracking-[0.1em] text-[#64717B]">
                  {row.event}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Athlete Leaderboard Detail Modal */}
      <Modal
        open={selectedEntry !== null}
        onClose={() => setSelectedEntry(null)}
        title={selectedEntry?.athlete ?? ''}
        subtitle={
          selectedEntry
            ? `${selectedEntry.sport} · ${selectedEntry.position} · Class of ${selectedEntry.gradYear}`
            : undefined
        }
      >
        {selectedEntry && (
          <div className="space-y-5">
            <div className="p-5 bg-[#172B3A] text-white rounded-[4px] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.18em] text-[#D9D0C3]">
                  {selectedEntry.combineName} (Demo Data)
                </span>
                <div className="mt-1 font-display text-lg font-bold">
                  {selectedEntry.event}
                </div>
                <div className="mt-1 text-xs text-white/70 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {selectedEntry.location} · Verified {selectedEntry.verifiedDate}
                  </span>
                </div>
              </div>
              <div className="sm:text-right">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-white/65">
                  Recorded Result
                </span>
                <span className="font-display text-4xl font-extrabold tabular-nums">
                  {selectedEntry.resultDisplay}
                </span>
              </div>
            </div>

            {matchedProfile && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
                <div className="p-3 bg-[#F7F7F3] rounded-[4px]">
                  <span className="text-[10px] uppercase text-[#64717B]">40-Yd</span>
                  <div className="font-display text-lg font-bold text-[#171C20]">
                    {matchedProfile.metrics.fortyYardDash}s
                  </div>
                </div>
                <div className="p-3 bg-[#F7F7F3] rounded-[4px]">
                  <span className="text-[10px] uppercase text-[#64717B]">Vertical</span>
                  <div className="font-display text-lg font-bold text-[#171C20]">
                    {matchedProfile.metrics.verticalJump}&quot;
                  </div>
                </div>
                <div className="p-3 bg-[#F7F7F3] rounded-[4px]">
                  <span className="text-[10px] uppercase text-[#64717B]">Agility</span>
                  <div className="font-display text-lg font-bold text-[#171C20]">
                    {matchedProfile.metrics.proAgility}s
                  </div>
                </div>
                <div className="p-3 bg-[#F7F7F3] rounded-[4px]">
                  <span className="text-[10px] uppercase text-[#64717B]">GPA</span>
                  <div className="font-display text-lg font-bold text-[#171C20]">
                    {matchedProfile.gpa}
                  </div>
                </div>
              </div>
            )}

            <p className="text-xs text-[#64717B] leading-relaxed">
              Sample leaderboard entry illustrating how Sports Intel publishes verified combine results across events, age groups, and graduation classes.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
