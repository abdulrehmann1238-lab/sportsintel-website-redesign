import { MEDIA } from './media';

export type RecruitingStage = 'Prospect' | 'Evaluating' | 'Priority' | 'Offer Watch';

export interface AthleteProfile {
  id: string;
  name: string;
  sport: 'Lacrosse' | 'Volleyball' | 'Soccer' | 'Basketball' | 'Track & Field';
  position: string;
  gradYear: number;
  location: string;
  state: string;
  club: string;
  highSchool: string;
  height: string;
  heightInches: number;
  weight: string;
  gpa: string;
  sat?: number;
  act?: number;
  intendedMajor: string;
  avatar: string;
  verifiedCombine: boolean;
  combineDate: string;
  profileCompletion: number;
  siRating: number;
  recruitingStage: RecruitingStage;
  metrics: {
    fortyYardDash: number; // seconds
    tenYardSplit: number; // seconds
    verticalJump: number; // inches
    broadJump: string; // ft'in"
    broadJumpInches: number;
    proAgility: number; // seconds
    peakForceN: number; // VALD ForceDecks N
    asymmetryPct: number; // %
  };
  stats: { label: string; value: string }[];
  highlights: { title: string; duration: string; date: string; views: number }[];
  recentActivity: { action: string; timestamp: string }[];
  strengths: string[];
  developmentFocus: string[];
  notes: string;
}

export const SAMPLE_ATHLETES: AthleteProfile[] = [
  {
    id: 'ath-jordan-mitchell',
    name: 'Jordan Mitchell',
    sport: 'Lacrosse',
    position: 'Midfielder',
    gradYear: 2027,
    location: 'Baltimore, MD',
    state: 'MD',
    club: 'Chesapeake Premier LC (Sample)',
    highSchool: 'Severn Ridge Prep',
    height: '6\'1"',
    heightInches: 73,
    weight: '185 lbs',
    gpa: '3.92',
    sat: 1380,
    intendedMajor: 'Economics / Kinesiology',
    avatar: MEDIA.athletes.jordan,
    verifiedCombine: true,
    combineDate: 'Oct 2025 — Mid-Atlantic Verified Combine',
    profileCompletion: 96,
    siRating: 91.4,
    recruitingStage: 'Priority',
    metrics: {
      fortyYardDash: 4.78,
      tenYardSplit: 1.61,
      verticalJump: 31.5,
      broadJump: '9\'8"',
      broadJumpInches: 116,
      proAgility: 4.42,
      peakForceN: 2890,
      asymmetryPct: 2.1,
    },
    stats: [
      { label: 'Goals (Season)', value: '34' },
      { label: 'Assists', value: '21' },
      { label: 'Ground Balls', value: '48' },
      { label: 'Shot Accuracy', value: '68%' },
    ],
    highlights: [
      { title: 'Fall Showcase — Two-Way Transition Reel', duration: '3:14', date: 'Nov 2025', views: 142 },
      { title: 'Summer Invitational — Dodge & Finish Cuts', duration: '2:48', date: 'Aug 2025', views: 98 },
      { title: 'Verified VALD Testing Session Clips', duration: '1:52', date: 'Oct 2025', views: 64 },
    ],
    recentActivity: [
      { action: 'Athlete Intelligence Report™ updated after Mid-Atlantic Combine', timestamp: '2 days ago' },
      { action: 'Academic transcript (Fall Semester) uploaded', timestamp: '6 days ago' },
      { action: 'New game film added: Fall Showcase Transition Reel', timestamp: '12 days ago' },
    ],
    strengths: [
      '92nd percentile 10-yard acceleration split for 2027 Midfielders',
      'Balanced bilateral landing mechanics (2.1% ForceDecks asymmetry)',
      'Strong academic profile matching high-academic DI/DIII programs',
    ],
    developmentFocus: [
      'Improve lateral deceleration transition on weak-side 5-10-5 turn',
      'Build upper-body rotational power for off-hand shot velocity',
    ],
    notes: 'High motor two-way middie. Verified speed translates clearly on film in clearing transitions.',
  },
  {
    id: 'ath-maya-chen',
    name: 'Maya Chen',
    sport: 'Volleyball',
    position: 'Outside Hitter',
    gradYear: 2027,
    location: 'Austin, TX',
    state: 'TX',
    club: 'Hill Country Athletics VBC (Sample)',
    highSchool: 'Westlake Preparatory',
    height: '5\'11"',
    heightInches: 71,
    weight: '148 lbs',
    gpa: '4.00',
    act: 33,
    intendedMajor: 'Biomedical Engineering',
    avatar: MEDIA.athletes.maya,
    verifiedCombine: true,
    combineDate: 'Sep 2025 — Southwest Performance Combine',
    profileCompletion: 94,
    siRating: 93.2,
    recruitingStage: 'Offer Watch',
    metrics: {
      fortyYardDash: 4.96,
      tenYardSplit: 1.69,
      verticalJump: 29.8,
      broadJump: '8\'10"',
      broadJumpInches: 106,
      proAgility: 4.51,
      peakForceN: 2410,
      asymmetryPct: 1.8,
    },
    stats: [
      { label: 'Approach Touch', value: '10\'2"' },
      { label: 'Block Touch', value: '9\'8"' },
      { label: 'Kills / Set', value: '4.6' },
      { label: 'Hitting Pct', value: '.348' },
    ],
    highlights: [
      { title: 'Qualifier Tournament — Full Match Footage', duration: '4:05', date: 'Oct 2025', views: 184 },
      { title: 'Serve Receive & Out-of-System Swings', duration: '2:30', date: 'Sep 2025', views: 112 },
    ],
    recentActivity: [
      { action: 'Approach jump reached 10\'2" at Southwest Combine', timestamp: '4 days ago' },
      { action: 'Updated spring qualifier schedule', timestamp: '1 week ago' },
    ],
    strengths: [
      '95th percentile countermovement jump impulse on VALD ForceDecks',
      'Six-rotation passing consistency with high contact point',
      '4.0 unweighted GPA with AP STEM coursework',
    ],
    developmentFocus: [
      'Maintain eccentric braking stiffness late in 3-day tournament schedules',
      'Expand cross-court tool shots against taller double blocks',
    ],
    notes: 'Explosive approach touch and calm court presence. Verified vertical numbers stand out in class.',
  },
  {
    id: 'ath-marcus-vance',
    name: 'Marcus Vance',
    sport: 'Lacrosse',
    position: 'Attack',
    gradYear: 2026,
    location: 'Charlotte, NC',
    state: 'NC',
    club: 'Carolina Field Lacrosse (Sample)',
    highSchool: 'Piedmont Day School',
    height: '5\'11"',
    heightInches: 71,
    weight: '176 lbs',
    gpa: '3.78',
    sat: 1310,
    intendedMajor: 'Business Analytics',
    avatar: MEDIA.athletes.marcus,
    verifiedCombine: true,
    combineDate: 'Oct 2025 — Southeast Verified Combine',
    profileCompletion: 91,
    siRating: 89.6,
    recruitingStage: 'Evaluating',
    metrics: {
      fortyYardDash: 4.71,
      tenYardSplit: 1.58,
      verticalJump: 32.4,
      broadJump: '9\'10"',
      broadJumpInches: 118,
      proAgility: 4.29,
      peakForceN: 2940,
      asymmetryPct: 3.4,
    },
    stats: [
      { label: 'Goals (Season)', value: '47' },
      { label: 'Assists', value: '29' },
      { label: 'Points', value: '76' },
      { label: 'Ride Turnovers', value: '16' },
    ],
    highlights: [
      { title: 'X-Attack Dodging & Feeding Breakdown', duration: '3:22', date: 'Oct 2025', views: 129 },
      { title: 'Southeast Combine Agility Splits', duration: '1:38', date: 'Oct 2025', views: 74 },
    ],
    recentActivity: [
      { action: 'Pro Agility 4.29s ranked #1 in Southeast Combine cohort', timestamp: '3 days ago' },
      { action: 'Added coach recommendation reference', timestamp: '9 days ago' },
    ],
    strengths: [
      'Elite change-of-direction (4.29s pro agility, 97th percentile)',
      'First-step burst out of X creates immediate slide pressure',
    ],
    developmentFocus: [
      'Close 3.4% left-to-right isometric hip abduction asymmetry',
      'Add 6-8 lbs functional lean mass prior to freshman fall ball',
    ],
    notes: 'Quickest short-area mover in the Southeast combine sample. Vision from behind the cage is high-level.',
  },
  {
    id: 'ath-claire-donovan',
    name: 'Claire Donovan',
    sport: 'Volleyball',
    position: 'Setter',
    gradYear: 2028,
    location: 'Chicago, IL',
    state: 'IL',
    club: 'Lakefront Elite VBC (Sample)',
    highSchool: 'Oakridge Academy',
    height: '5\'9"',
    heightInches: 69,
    weight: '138 lbs',
    gpa: '3.95',
    intendedMajor: 'Sports Management',
    avatar: MEDIA.athletes.claire,
    verifiedCombine: true,
    combineDate: 'Nov 2025 — Midwest Regional Combine',
    profileCompletion: 88,
    siRating: 87.9,
    recruitingStage: 'Prospect',
    metrics: {
      fortyYardDash: 5.04,
      tenYardSplit: 1.72,
      verticalJump: 26.5,
      broadJump: '8\'4"',
      broadJumpInches: 100,
      proAgility: 4.44,
      peakForceN: 2150,
      asymmetryPct: 1.5,
    },
    stats: [
      { label: 'Assists / Set', value: '10.4' },
      { label: 'Digs / Set', value: '3.1' },
      { label: 'Aces', value: '52' },
      { label: 'Team Hit Pct', value: '.312' },
    ],
    highlights: [
      { title: 'Midwest Qualifier — Tempo & Location Reel', duration: '3:01', date: 'Nov 2025', views: 87 },
    ],
    recentActivity: [
      { action: 'Completed inaugural VALD SmartSpeed & ForceDecks baseline', timestamp: '5 days ago' },
    ],
    strengths: [
      'Rapid lateral footwork to off-pass locations (4.44s agility)',
      'High volleyball IQ running a balanced 5-1 offense as a sophomore',
    ],
    developmentFocus: [
      'Increase block touch height via progressive plyometric block',
      'Continue building jump-setting core stability',
    ],
    notes: 'Young 2028 setter with poised tempo control and strong defensive pursuit.',
  },
  {
    id: 'ath-devon-brooks',
    name: 'Devon Brooks',
    sport: 'Soccer',
    position: 'Central Midfielder',
    gradYear: 2027,
    location: 'Atlanta, GA',
    state: 'GA',
    club: 'Peachtree United Academy (Sample)',
    highSchool: 'Northview High',
    height: '5\'10"',
    heightInches: 70,
    weight: '164 lbs',
    gpa: '3.86',
    sat: 1340,
    intendedMajor: 'Finance',
    avatar: MEDIA.athletes.devon,
    verifiedCombine: true,
    combineDate: 'Oct 2025 — Southeast Verified Combine',
    profileCompletion: 92,
    siRating: 90.1,
    recruitingStage: 'Priority',
    metrics: {
      fortyYardDash: 4.68,
      tenYardSplit: 1.56,
      verticalJump: 30.2,
      broadJump: '9\'5"',
      broadJumpInches: 113,
      proAgility: 4.24,
      peakForceN: 2720,
      asymmetryPct: 2.0,
    },
    stats: [
      { label: 'Goals', value: '11' },
      { label: 'Assists', value: '18' },
      { label: 'Pass Completion', value: '89%' },
      { label: 'Recoveries / 90', value: '8.4' },
    ],
    highlights: [
      { title: 'Academy Showcase — Press Resistance & Switching Play', duration: '3:44', date: 'Oct 2025', views: 133 },
    ],
    recentActivity: [
      { action: 'Verified 10-yard split dropped by 0.05s from spring baseline', timestamp: '1 week ago' },
    ],
    strengths: [
      'Top-tier short-burst acceleration (1.56s 10-yard split)',
      'High aerobic repeat-sprint recovery profile',
    ],
    developmentFocus: [
      'Increase eccentric hamstring strength ratio via NordBord protocol',
    ],
    notes: 'Dynamic box-to-box profile with verified top-end speed and crisp deceleration.',
  },
  {
    id: 'ath-sophia-ramirez',
    name: 'Sophia Ramirez',
    sport: 'Lacrosse',
    position: 'Defender',
    gradYear: 2026,
    location: 'Denver, CO',
    state: 'CO',
    club: 'Front Range Lacrosse (Sample)',
    highSchool: 'Cherry Creek Prep',
    height: '5\'8"',
    heightInches: 68,
    weight: '142 lbs',
    gpa: '3.98',
    act: 32,
    intendedMajor: 'Psychology',
    avatar: MEDIA.athletes.sophia,
    verifiedCombine: true,
    combineDate: 'Sep 2025 — Mountain West Combine',
    profileCompletion: 95,
    siRating: 90.8,
    recruitingStage: 'Offer Watch',
    metrics: {
      fortyYardDash: 4.92,
      tenYardSplit: 1.66,
      verticalJump: 27.4,
      broadJump: '8\'7"',
      broadJumpInches: 103,
      proAgility: 4.38,
      peakForceN: 2340,
      asymmetryPct: 1.4,
    },
    stats: [
      { label: 'Caused Turnovers', value: '39' },
      { label: 'Ground Balls', value: '54' },
      { label: 'Clear Success', value: '94%' },
      { label: 'Draw Controls', value: '22' },
    ],
    highlights: [
      { title: '1v1 Footwork & Transition Clears', duration: '2:56', date: 'Sep 2025', views: 109 },
    ],
    recentActivity: [
      { action: 'Uploaded Fall Senior Transcript (3.98 GPA)', timestamp: '3 days ago' },
    ],
    strengths: [
      'Exceptional lateral mirroring speed (4.38s pro agility)',
      '1.4% limb symmetry index — highly durable movement signature',
    ],
    developmentFocus: [
      'Maximize top-end flying 20-yard speed for long clearing runs',
    ],
    notes: 'Vocal defensive anchor with elite footwork and clean decision-making in transition.',
  },
  {
    id: 'ath-ethan-keller',
    name: 'Ethan Keller',
    sport: 'Basketball',
    position: 'Point Guard',
    gradYear: 2027,
    location: 'Boston, MA',
    state: 'MA',
    club: 'New England Hardwood (Sample)',
    highSchool: 'Belmont Ridge School',
    height: '6\'2"',
    heightInches: 74,
    weight: '182 lbs',
    gpa: '3.81',
    sat: 1320,
    intendedMajor: 'Communications',
    avatar: MEDIA.athletes.ethan,
    verifiedCombine: true,
    combineDate: 'Nov 2025 — Northeast Performance Combine',
    profileCompletion: 89,
    siRating: 88.7,
    recruitingStage: 'Evaluating',
    metrics: {
      fortyYardDash: 4.65,
      tenYardSplit: 1.55,
      verticalJump: 36.2,
      broadJump: '10\'1"',
      broadJumpInches: 121,
      proAgility: 4.21,
      peakForceN: 3120,
      asymmetryPct: 2.5,
    },
    stats: [
      { label: 'PPG', value: '18.4' },
      { label: 'APG', value: '6.8' },
      { label: 'Steals / G', value: '2.4' },
      { label: '3PT Pct', value: '39.5%' },
    ],
    highlights: [
      { title: 'Northeast Live Period — Pick & Roll Reads', duration: '3:35', date: 'Nov 2025', views: 156 },
    ],
    recentActivity: [
      { action: 'Posted 36.2" vertical jump at Northeast Performance Combine', timestamp: '5 days ago' },
    ],
    strengths: [
      '98th percentile vertical leap and peak reactive strength index',
      'Elite lateral agility (4.21s) translates to point-of-attack defense',
    ],
    developmentFocus: [
      'Maintain shooting efficiency off high-speed deceleration stops',
    ],
    notes: 'Explosive two-way guard with verified athleticism well above positional average.',
  },
  {
    id: 'ath-ava-bennett',
    name: 'Ava Bennett',
    sport: 'Track & Field',
    position: 'Sprinter (100m / 200m)',
    gradYear: 2027,
    location: 'San Diego, CA',
    state: 'CA',
    club: 'Pacific Coast Track Club (Sample)',
    highSchool: 'Torrey Pines Prep',
    height: '5\'7"',
    heightInches: 67,
    weight: '132 lbs',
    gpa: '3.94',
    sat: 1410,
    intendedMajor: 'Exercise Science',
    avatar: MEDIA.athletes.ava,
    verifiedCombine: true,
    combineDate: 'Oct 2025 — West Coast Speed Lab',
    profileCompletion: 97,
    siRating: 94.1,
    recruitingStage: 'Offer Watch',
    metrics: {
      fortyYardDash: 4.62,
      tenYardSplit: 1.54,
      verticalJump: 28.9,
      broadJump: '9\'1"',
      broadJumpInches: 109,
      proAgility: 4.31,
      peakForceN: 2590,
      asymmetryPct: 1.2,
    },
    stats: [
      { label: '100m PR', value: '11.68s' },
      { label: '200m PR', value: '23.94s' },
      { label: 'Flying 10m', value: '1.03s' },
      { label: 'Top Velocity', value: '21.6 mph' },
    ],
    highlights: [
      { title: 'SmartSpeed Electronic Gate Breakdown', duration: '2:10', date: 'Oct 2025', views: 204 },
    ],
    recentActivity: [
      { action: 'SmartSpeed laser timing verified 21.6 mph peak velocity', timestamp: '1 day ago' },
    ],
    strengths: [
      'Laser-timed 1.54s 10-yard acceleration phase',
      'Near-zero lower-limb asymmetry (1.2%) under high sprint load',
    ],
    developmentFocus: [
      'Sustain maximal velocity mechanics between 60m and 90m mark',
    ],
    notes: 'Verified laser-timed speed profile with exceptional drive-phase mechanics.',
  },
];
