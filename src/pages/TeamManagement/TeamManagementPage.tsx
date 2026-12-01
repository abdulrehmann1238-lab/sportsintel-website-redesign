import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Users,
  BarChart3,
  Calendar,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { DEMO_TEAMS, DemoTeam, RosterPlayer } from '../../data/teams';
import { Reveal } from '../../components/layout/Reveal';
import { Button } from '../../components/buttons/Button';
import { Modal } from '../../components/modals/Modal';
import { trackEvent } from '../../utils/analytics';

export const TeamManagementPage: React.FC = () => {
  const [teams, setTeams] = useState<DemoTeam[]>(DEMO_TEAMS);
  const [selectedTeamId, setSelectedTeamId] = useState<string>(DEMO_TEAMS[0].id);
  const [viewMode, setViewMode] = useState<'roster' | 'analytics'>('roster');
  const [search, setSearch] = useState('');
  const [positionFilter, setPositionFilter] = useState('All');
  const [selectedPlayer, setSelectedPlayer] = useState<RosterPlayer | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Add demo athlete form state
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('24');
  const [newPos, setNewPos] = useState('Midfielder');
  const [newGrad, setNewGrad] = useState('2027');
  const [newGpa, setNewGpa] = useState('3.85');

  const currentTeam = teams.find((t) => t.id === selectedTeamId) ?? teams[0];

  const positions = useMemo(
    () => ['All', ...Array.from(new Set(currentTeam.roster.map((p) => p.position)))],
    [currentTeam]
  );

  const filteredRoster = useMemo(() => {
    return currentTeam.roster.filter((p) => {
      if (positionFilter !== 'All' && p.position !== positionFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.position.toLowerCase().includes(q) &&
          !p.number.includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [currentTeam, positionFilter, search]);

  const positionBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    currentTeam.roster.forEach((p) => {
      counts[p.position] = (counts[p.position] ?? 0) + 1;
    });
    return Object.entries(counts);
  }, [currentTeam]);

  const avgForty = (
    currentTeam.roster.reduce((sum, p) => sum + p.fortyYard, 0) / currentTeam.roster.length
  ).toFixed(2);
  const avgVert = (
    currentTeam.roster.reduce((sum, p) => sum + p.vertical, 0) / currentTeam.roster.length
  ).toFixed(1);

  const handleAddDemoAthlete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created: RosterPlayer = {
      id: `rp-local-${Date.now()}`,
      name: newName.trim(),
      number: newNumber.trim() || '00',
      position: newPos.trim() || 'Midfielder',
      gradYear: Number(newGrad) || 2027,
      gpa: newGpa.trim() || '3.80',
      fortyYard: 4.86,
      vertical: 29.5,
      proAgility: 4.45,
      profileCompletion: 78,
      verified: false,
      recruitingStatus: 'Building Profile',
      history: [
        { date: 'Spring 25', fortyYard: 4.94, vertical: 28.4 },
        { date: 'Fall 25', fortyYard: 4.86, vertical: 29.5 },
      ],
    };

    setTeams((prev) =>
      prev.map((team) =>
        team.id === currentTeam.id ? { ...team, roster: [created, ...team.roster] } : team
      )
    );
    trackEvent('team_add_demo_athlete', 'dashboard', { team: currentTeam.name });
    setNewName('');
    setAddModalOpen(false);
  };

  return (
    <div className="bg-[#F7F7F3] text-[#171C20] pt-20">
      {/* Header */}
      <section className="py-16 sm:py-24 border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-display font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                <span className="h-[1px] w-6 bg-[#C66A43]" />
                Team &amp; Roster Management
              </span>
              <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold text-[#171C20] leading-[1.02]">
                YOUR TEAM.
                <br />
                YOUR ATHLETES.
                <br />
                ONE CLEARER PICTURE.
              </h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 space-y-5">
              <p className="text-base text-[#64717B] leading-relaxed">
                Switch between teams, inspect positional depth, track athletic progression across seasons, and keep every roster athlete recruiting-ready.
              </p>
              <Button to="/contact" variant="primary" size="md" withArrow>
                Schedule a Team Demo
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Team Management Application */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E9ECE9]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_24px_60px_rgba(23,28,32,0.07)] overflow-hidden">
            {/* Team Switcher & View Toggle */}
            <div className="bg-[#171C20] text-white px-5 sm:px-7 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {teams.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setSelectedTeamId(t.id);
                      setPositionFilter('All');
                      trackEvent('team_switch', 'dashboard', { team: t.name });
                    }}
                    className={`px-3.5 py-2 text-xs font-display font-semibold rounded-[3px] transition-colors cursor-pointer ${
                      t.id === currentTeam.id
                        ? 'bg-white text-[#171C20]'
                        : 'bg-white/10 text-white/75 hover:bg-white/15'
                    }`}
                  >
                    {t.name.replace(' (Sample)', '')}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewMode('roster')}
                  className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'roster'
                      ? 'bg-[#C66A43] text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Roster</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('analytics')}
                  className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 cursor-pointer ${
                    viewMode === 'analytics'
                      ? 'bg-[#C66A43] text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/15'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Analytics</span>
                </button>
              </div>
            </div>

            {/* Team Overview KPI Bar */}
            <div className="px-5 sm:px-7 py-5 bg-[#F7F7F3] border-b border-[#E9ECE9] grid grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                  Active Roster
                </span>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                  {currentTeam.roster.length} Athletes
                </div>
                <span className="text-xs text-[#64717B]">{currentTeam.sport}</span>
              </div>
              <div>
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                  Team Avg 40-Yd / Vert
                </span>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#171C20] tabular-nums">
                  {avgForty}s · {avgVert}&quot;
                </div>
                <span className="text-xs text-[#64717B]">Sample combine baseline</span>
              </div>
              <div>
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                  Upcoming Event
                </span>
                <div className="mt-1 font-display text-base font-bold text-[#171C20] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#C66A43] shrink-0" />
                  <span className="truncate">{currentTeam.nextEventDate}</span>
                </div>
                <span className="text-xs text-[#64717B] truncate block">
                  {currentTeam.nextEvent}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                  Position Distribution
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {positionBreakdown.slice(0, 4).map(([pos, count]) => (
                    <span
                      key={pos}
                      className="px-2 py-0.5 text-[11px] bg-white border border-[#E9ECE9] rounded-[2px] text-[#171C20] tabular-nums"
                    >
                      {pos}: <strong>{count}</strong>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {viewMode === 'roster' ? (
              <div>
                {/* Search / Filter / Add Demo Athlete */}
                <div className="px-5 sm:px-7 py-4 border-b border-[#E9ECE9] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-1 flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1 max-w-sm">
                      <Search className="w-4 h-4 text-[#64717B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search roster by name, # or position..."
                        aria-label="Search team roster"
                        className="w-full pl-10 pr-4 py-2 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] focus:bg-white focus:border-[#172B3A] focus:outline-none"
                      />
                    </div>
                    <select
                      aria-label="Filter roster by position"
                      value={positionFilter}
                      onChange={(e) => setPositionFilter(e.target.value)}
                      className="px-3 py-2 text-xs font-medium bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] cursor-pointer"
                    >
                      {positions.map((pos) => (
                        <option key={pos} value={pos}>
                          {pos === 'All' ? 'All Positions' : pos}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddModalOpen(true)}
                    className="px-4 py-2.5 bg-[#172B3A] text-white text-xs font-display font-semibold uppercase tracking-[0.12em] rounded-[3px] inline-flex items-center justify-center gap-1.5 hover:bg-[#1F394D] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Demo Athlete</span>
                  </button>
                </div>

                {/* Desktop Table + Mobile Cards */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#E9ECE9] text-[11px] font-display uppercase tracking-[0.14em] text-[#64717B]">
                        <th className="py-3.5 px-6">#</th>
                        <th className="py-3.5 px-4">Athlete</th>
                        <th className="py-3.5 px-4">Position</th>
                        <th className="py-3.5 px-4">Class / GPA</th>
                        <th className="py-3.5 px-4">40-Yd</th>
                        <th className="py-3.5 px-4">Vertical</th>
                        <th className="py-3.5 px-4">Profile</th>
                        <th className="py-3.5 px-6 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9ECE9]">
                      {filteredRoster.map((player) => (
                        <tr
                          key={player.id}
                          onClick={() => setSelectedPlayer(player)}
                          className="hover:bg-[#F7F7F3] transition-colors cursor-pointer"
                        >
                          <td className="py-4 px-6 font-display font-bold text-[#64717B] tabular-nums">
                            {player.number}
                          </td>
                          <td className="py-4 px-4">
                            <div className="font-display font-bold text-[#171C20] flex items-center gap-1.5">
                              <span>{player.name}</span>
                              {player.verified && (
                                <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-[#64717B]">{player.position}</td>
                          <td className="py-4 px-4 tabular-nums">
                            {player.gradYear} · <span className="text-[#64717B]">{player.gpa}</span>
                          </td>
                          <td className="py-4 px-4 font-semibold tabular-nums">
                            {player.fortyYard}s
                          </td>
                          <td className="py-4 px-4 font-semibold tabular-nums">
                            {player.vertical}&quot;
                          </td>
                          <td className="py-4 px-4 tabular-nums">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-[#E9ECE9] rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#172B3A]"
                                  style={{ width: `${player.profileCompletion}%` }}
                                />
                              </div>
                              <span className="text-xs text-[#64717B]">
                                {player.profileCompletion}%
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <span className="px-2.5 py-1 text-[11px] bg-[#EFF2EE] text-[#172B3A] rounded-[2px] font-medium">
                              {player.recruitingStatus}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Roster Cards */}
                <div className="md:hidden divide-y divide-[#E9ECE9]">
                  {filteredRoster.map((player) => (
                    <button
                      key={player.id}
                      type="button"
                      onClick={() => setSelectedPlayer(player)}
                      className="w-full text-left p-4 flex items-center justify-between gap-3 hover:bg-[#F7F7F3] cursor-pointer"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#171C20]">
                          #{player.number} {player.name}
                        </div>
                        <div className="text-xs text-[#64717B] mt-0.5">
                          {player.position} · {player.gradYear} · GPA {player.gpa}
                        </div>
                      </div>
                      <div className="text-right text-xs tabular-nums">
                        <div className="font-display font-bold text-[#172B3A]">
                          {player.fortyYard}s / {player.vertical}&quot;
                        </div>
                        <div className="text-[11px] text-[#64717B]">{player.recruitingStatus}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Analytics View */
              <div className="p-6 sm:p-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#64717B]">
                      Roster Vertical Jump Comparison (Inches)
                    </span>
                    <div className="mt-4 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={currentTeam.roster.map((p) => ({
                            name: p.name.split(' ')[0],
                            vertical: p.vertical,
                          }))}
                          margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E6E2" vertical={false} />
                          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64717B' }} />
                          <YAxis domain={[20, 36]} tick={{ fontSize: 11, fill: '#64717B' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#171C20',
                              border: 'none',
                              color: '#FFFFFF',
                              fontSize: '12px',
                            }}
                          />
                          <Bar dataKey="vertical" fill="#172B3A" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
                    <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#64717B]">
                      Roster Profile Readiness (%)
                    </span>
                    <div className="mt-4 h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={currentTeam.roster.map((p) => ({
                            name: p.name.split(' ')[0],
                            readiness: p.profileCompletion,
                          }))}
                          margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E6E2" vertical={false} />
                          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64717B' }} />
                          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64717B' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#171C20',
                              border: 'none',
                              color: '#FFFFFF',
                              fontSize: '12px',
                            }}
                          />
                          <Bar dataKey="readiness" fill="#C66A43" radius={[3, 3, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#64717B]">
                  All roster athletes and performance averages shown are fictional demonstration data.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Player History Detail Modal */}
      <Modal
        open={selectedPlayer !== null}
        onClose={() => setSelectedPlayer(null)}
        title={selectedPlayer ? `#${selectedPlayer.number} ${selectedPlayer.name}` : ''}
        subtitle={
          selectedPlayer
            ? `${selectedPlayer.position} · Class of ${selectedPlayer.gradYear} · GPA ${selectedPlayer.gpa}`
            : undefined
        }
      >
        {selectedPlayer && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-3 tabular-nums">
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">40-Yard Dash</span>
                <div className="font-display text-xl font-bold text-[#171C20]">
                  {selectedPlayer.fortyYard}s
                </div>
              </div>
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">Vertical Jump</span>
                <div className="font-display text-xl font-bold text-[#171C20]">
                  {selectedPlayer.vertical}&quot;
                </div>
              </div>
              <div className="p-3.5 bg-[#F7F7F3] rounded-[4px]">
                <span className="text-[10px] uppercase text-[#64717B]">Pro Agility</span>
                <div className="font-display text-xl font-bold text-[#171C20]">
                  {selectedPlayer.proAgility}s
                </div>
              </div>
            </div>

            <div className="p-4 border border-[#E9ECE9] rounded-[4px]">
              <div className="flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.14em] text-[#172B3A] mb-3">
                <TrendingUp className="w-4 h-4 text-[#C66A43]" />
                <span>Verified Testing Progression (Sample)</span>
              </div>
              <div className="space-y-2 text-xs tabular-nums">
                {selectedPlayer.history.map((h) => (
                  <div
                    key={h.date}
                    className="flex items-center justify-between py-2 border-b border-[#E9ECE9] last:border-b-0"
                  >
                    <span className="font-semibold text-[#171C20]">{h.date}</span>
                    <span className="text-[#64717B]">
                      40-Yd: <strong className="text-[#171C20]">{h.fortyYard}s</strong> · Vertical:{' '}
                      <strong className="text-[#171C20]">{h.vertical}&quot;</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Demo Athlete Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Demo Athlete Locally"
        subtitle={`Adds a sample player to ${currentTeam.name} in local session state.`}
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleAddDemoAthlete} className="space-y-4">
          <div>
            <label
              htmlFor="new-athlete-name"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
            >
              Athlete Full Name
            </label>
            <input
              id="new-athlete-name"
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Cameron Hayes"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px] focus:bg-white focus:border-[#172B3A] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="new-athlete-num"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
              >
                Jersey #
              </label>
              <input
                id="new-athlete-num"
                type="text"
                value={newNumber}
                onChange={(e) => setNewNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]"
              />
            </div>
            <div>
              <label
                htmlFor="new-athlete-pos"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
              >
                Position
              </label>
              <input
                id="new-athlete-pos"
                type="text"
                value={newPos}
                onChange={(e) => setNewPos(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="new-athlete-grad"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
              >
                Grad Year
              </label>
              <input
                id="new-athlete-grad"
                type="number"
                value={newGrad}
                onChange={(e) => setNewGrad(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]"
              />
            </div>
            <div>
              <label
                htmlFor="new-athlete-gpa"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#64717B] mb-1.5"
              >
                GPA
              </label>
              <input
                id="new-athlete-gpa"
                type="text"
                value={newGpa}
                onChange={(e) => setNewGpa(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]"
              />
            </div>
          </div>
          <Button type="submit" variant="primary" size="md" className="w-full">
            Add to Demo Roster
          </Button>
        </form>
      </Modal>
    </div>
  );
};
