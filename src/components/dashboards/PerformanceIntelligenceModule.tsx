import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { ShieldCheck, FileText, BarChart3, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PERFORMANCE_BENCHMARKS, PROGRESSION_SERIES } from '../../data/performance';
import { trackEvent } from '../../utils/analytics';

type CategoryFilter = 'All' | 'Speed' | 'Power' | 'Agility' | 'Strength';
type ChartMetric = 'index' | 'vertical' | 'sprintSpeed';

export const PerformanceIntelligenceModule: React.FC = () => {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [viewMode, setViewMode] = useState<'benchmarks' | 'report'>('benchmarks');
  const [chartMetric, setChartMetric] = useState<ChartMetric>('index');

  const filtered =
    category === 'All'
      ? PERFORMANCE_BENCHMARKS
      : PERFORMANCE_BENCHMARKS.filter((b) => b.category === category);

  const chartConfig: Record<
    ChartMetric,
    { label: string; unit: string; domain: [number, number] }
  > = {
    index: { label: 'Performance Index', unit: 'pts', domain: [70, 96] },
    vertical: { label: 'Vertical Jump', unit: '"', domain: [27, 33] },
    sprintSpeed: { label: '40-Yard Dash', unit: 's', domain: [4.7, 5.05] },
  };

  return (
    <div className="bg-white border border-[#E9ECE9] rounded-[6px] shadow-[0_20px_50px_rgba(23,28,32,0.06)] overflow-hidden">
      {/* Top Bar */}
      <div className="px-5 sm:px-7 py-5 border-b border-[#E9ECE9] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-[#172B3A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C66A43]" />
              VALD Performance Telemetry
            </span>
            <span className="text-[11px] text-[#64717B]">· Sample Athlete: Jordan Mitchell (2027)</span>
          </div>
          <h3 className="mt-1 font-display text-lg font-bold text-[#171C20]">
            {viewMode === 'benchmarks'
              ? 'Verified Metric Benchmarks & Longitudinal Trend'
              : 'Athlete Intelligence Report™ (AIR) Preview'}
          </h3>
        </div>

        <div className="inline-flex p-1 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px] self-start">
          <button
            type="button"
            onClick={() => {
              setViewMode('benchmarks');
              trackEvent('performance_view_switch', 'dashboard', { view: 'benchmarks' });
            }}
            className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'benchmarks'
                ? 'bg-[#172B3A] text-white'
                : 'text-[#64717B] hover:text-[#171C20]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Benchmarks</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('report');
              trackEvent('performance_view_switch', 'dashboard', { view: 'report' });
            }}
            className={`px-3.5 py-2 text-xs font-display font-semibold uppercase tracking-[0.1em] rounded-[3px] inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              viewMode === 'report'
                ? 'bg-[#172B3A] text-white'
                : 'text-[#64717B] hover:text-[#171C20]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>AIR™ Report</span>
          </button>
        </div>
      </div>

      {viewMode === 'benchmarks' ? (
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Horizontal Benchmark Bars */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Speed', 'Power', 'Agility', 'Strength'] as CategoryFilter[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border transition-colors cursor-pointer ${
                        category === cat
                          ? 'bg-[#172B3A] text-white border-[#172B3A]'
                          : 'bg-[#F7F7F3] text-[#64717B] border-[#E9ECE9] hover:text-[#171C20]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
              <span className="text-[11px] text-[#64717B]">Class of 2027 · Midfielder Cohort</span>
            </div>

            <div className="space-y-4">
              {filtered.map((item) => (
                <div
                  key={item.metric}
                  className="p-4 bg-[#F7F7F3]/75 border border-[#E9ECE9] rounded-[4px]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="font-display text-sm font-bold text-[#171C20]">
                        {item.metric}
                      </span>
                      <span className="ml-2 text-[11px] text-[#64717B]">{item.valdSystem}</span>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-lg font-extrabold text-[#171C20] tabular-nums">
                        {item.athleteValue}
                        {item.unit}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#EFF2EE] text-[#172B3A] rounded-[2px] tabular-nums">
                        {item.percentile}th pct
                      </span>
                    </div>
                  </div>

                  {/* Clean horizontal benchmark bar */}
                  <div className="mt-3 relative h-2 w-full bg-[#E9ECE9] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#172B3A] rounded-full transition-all duration-500"
                      style={{ width: `${item.percentile}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#64717B] tabular-nums">
                    <span>
                      Class Avg: {item.classAverage}
                      {item.unit}
                    </span>
                    <span className="text-[#C66A43] font-medium">
                      Collegiate Target: {item.collegiateTarget}
                      {item.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Progression Chart + Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="p-5 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[4px]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="text-[11px] font-display font-semibold uppercase tracking-[0.14em] text-[#64717B]">
                    12-Month Development
                  </span>
                  <h4 className="font-display text-base font-bold text-[#171C20]">
                    {chartConfig[chartMetric].label}
                  </h4>
                </div>
                <select
                  aria-label="Select progression metric"
                  value={chartMetric}
                  onChange={(e) => setChartMetric(e.target.value as ChartMetric)}
                  className="text-xs bg-white border border-[#E9ECE9] rounded-[3px] px-2.5 py-1.5 text-[#171C20] cursor-pointer"
                >
                  <option value="index">Overall Index</option>
                  <option value="vertical">Vertical Jump</option>
                  <option value="sprintSpeed">40-Yard Dash</option>
                </select>
              </div>

              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={PROGRESSION_SERIES}
                    margin={{ top: 8, right: 12, left: -18, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E6E2" vertical={false} />
                    <XAxis
                      dataKey="session"
                      tick={{ fontSize: 11, fill: '#64717B' }}
                      axisLine={{ stroke: '#E9ECE9' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={chartConfig[chartMetric].domain}
                      tick={{ fontSize: 11, fill: '#64717B' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#171C20',
                        border: 'none',
                        borderRadius: '4px',
                        color: '#FFFFFF',
                        fontSize: '12px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey={chartMetric}
                      stroke="#172B3A"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#C66A43', strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: '#C66A43' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-5 bg-[#172B3A] text-white rounded-[4px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-display font-semibold uppercase tracking-[0.2em] text-[#D9D0C3]">
                  ATHLETE INTELLIGENCE REPORT™
                </span>
                <button
                  type="button"
                  onClick={() => setViewMode('report')}
                  className="text-xs text-white/80 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Inspect Report</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="mt-3 text-sm text-white/85 leading-relaxed">
                Raw combine numbers mean more with context. Every tested athlete receives a structured Athlete Intelligence Report™ translating VALD metrics into clear class comparisons and training focus areas.
              </p>
              <div className="mt-4 pt-4 border-t border-white/12 grid grid-cols-3 gap-3 text-center">
                <div>
                  <span className="block font-display text-xl font-bold tabular-nums">+3.1&quot;</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-white/60">
                    12-Mo Vertical
                  </span>
                </div>
                <div>
                  <span className="block font-display text-xl font-bold tabular-nums">-0.18s</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-white/60">
                    40-Yd Drop
                  </span>
                </div>
                <div>
                  <span className="block font-display text-xl font-bold tabular-nums">2.1%</span>
                  <span className="text-[10px] uppercase tracking-[0.12em] text-white/60">
                    Asymmetry
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Structured Athlete Intelligence Report™ Preview */
        <div className="p-5 sm:p-8 bg-[#F7F7F3]/50">
          <div className="bg-white border border-[#E9ECE9] rounded-[4px] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E9ECE9]">
              <div>
                <span className="text-[11px] font-display font-semibold uppercase tracking-[0.2em] text-[#C66A43]">
                  ATHLETE INTELLIGENCE REPORT™ — ILLUSTRATIVE SAMPLE
                </span>
                <h4 className="mt-1.5 font-display text-2xl font-bold text-[#171C20]">
                  Jordan Mitchell · Class of 2027 · Midfielder
                </h4>
                <p className="mt-1 text-xs text-[#64717B]">
                  Verified Combine: Mid-Atlantic Fall Session · Certified Sports Intel Staff · VALD SmartSpeed &amp; ForceDecks
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#64717B]">
                  Composite Score
                </span>
                <span className="font-display text-3xl font-extrabold text-[#172B3A] tabular-nums">
                  91.4 <span className="text-sm font-medium text-[#64717B]">/ 100</span>
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h5 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                  Position &amp; Class Comparison
                </h5>
                <div className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between py-1.5 border-b border-[#E9ECE9]">
                    <span className="text-[#64717B]">Linear Speed</span>
                    <span className="font-semibold text-[#171C20] tabular-nums">89th Percentile</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E9ECE9]">
                    <span className="text-[#64717B]">Explosive Power</span>
                    <span className="font-semibold text-[#171C20] tabular-nums">90th Percentile</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E9ECE9]">
                    <span className="text-[#64717B]">Change of Direction</span>
                    <span className="font-semibold text-[#171C20] tabular-nums">85th Percentile</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#64717B]">Limb Symmetry</span>
                    <span className="font-semibold text-[#172B3A] tabular-nums">Optimal (2.1%)</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#172B3A]">
                  Identified Strengths
                </h5>
                <ul className="mt-3 space-y-2.5 text-xs text-[#171C20] leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A] shrink-0 mt-0.5" />
                    <span>
                      <strong>First-Step Burst:</strong> 1.61s 10-yard split places athlete in top decile for 2027 midfielders.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#172B3A] shrink-0 mt-0.5" />
                    <span>
                      <strong>Elastic Power:</strong> 31.5&quot; CMJ and 9&apos;8&quot; broad jump reflect strong concentric rate of force development.
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C66A43]">
                  Development Opportunities
                </h5>
                <ul className="mt-3 space-y-2.5 text-xs text-[#171C20] leading-relaxed">
                  <li className="p-3 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]">
                    <strong>Lateral Braking:</strong> Targeted eccentric deceleration drills can shave 0.08–0.12s from 5-10-5 shuttle time.
                  </li>
                  <li className="p-3 bg-[#F7F7F3] border border-[#E9ECE9] rounded-[3px]">
                    <strong>Next Re-Test Target:</strong> Re-benchmark in 16 weeks to track off-season lower-body strength progression.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
