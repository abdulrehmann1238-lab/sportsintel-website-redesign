export interface PerformanceBenchmark {
  metric: string;
  unit: string;
  athleteValue: number;
  classAverage: number;
  collegiateTarget: number;
  percentile: number;
  higherIsBetter: boolean;
  category: 'Speed' | 'Power' | 'Agility' | 'Strength';
  valdSystem: string;
}

export const PERFORMANCE_BENCHMARKS: PerformanceBenchmark[] = [
  {
    metric: '40-Yard Dash',
    unit: 's',
    athleteValue: 4.78,
    classAverage: 5.02,
    collegiateTarget: 4.72,
    percentile: 89,
    higherIsBetter: false,
    category: 'Speed',
    valdSystem: 'SmartSpeed Timing Gates',
  },
  {
    metric: '10-Yard Acceleration Split',
    unit: 's',
    athleteValue: 1.61,
    classAverage: 1.72,
    collegiateTarget: 1.58,
    percentile: 92,
    higherIsBetter: false,
    category: 'Speed',
    valdSystem: 'SmartSpeed Timing Gates',
  },
  {
    metric: 'Countermovement Vertical',
    unit: 'in',
    athleteValue: 31.5,
    classAverage: 27.4,
    collegiateTarget: 32.0,
    percentile: 88,
    higherIsBetter: true,
    category: 'Power',
    valdSystem: 'ForceDecks Dual Force Plates',
  },
  {
    metric: 'Standing Broad Jump',
    unit: 'in',
    athleteValue: 116,
    classAverage: 104,
    collegiateTarget: 118,
    percentile: 91,
    higherIsBetter: true,
    category: 'Power',
    valdSystem: 'Verified Combine Measurement',
  },
  {
    metric: '5-10-5 Pro Agility',
    unit: 's',
    athleteValue: 4.42,
    classAverage: 4.64,
    collegiateTarget: 4.35,
    percentile: 85,
    higherIsBetter: false,
    category: 'Agility',
    valdSystem: 'SmartSpeed Laser Gates',
  },
  {
    metric: 'Peak Braking Force',
    unit: 'N',
    athleteValue: 2890,
    classAverage: 2450,
    collegiateTarget: 2950,
    percentile: 87,
    higherIsBetter: true,
    category: 'Strength',
    valdSystem: 'ForceDecks Dual Force Plates',
  },
];

export const PROGRESSION_SERIES = [
  { session: 'Oct 2024', sprintSpeed: 4.96, vertical: 28.4, agility: 4.59, index: 76 },
  { session: 'Feb 2025', sprintSpeed: 4.89, vertical: 29.6, agility: 4.52, index: 81 },
  { session: 'Jun 2025', sprintSpeed: 4.83, vertical: 30.7, agility: 4.47, index: 86 },
  { session: 'Oct 2025', sprintSpeed: 4.78, vertical: 31.5, agility: 4.42, index: 91 },
];

export interface TestingPackage {
  id: string;
  name: string;
  tagline: string;
  idealFor: string;
  duration: string;
  deliverable: string;
  metricsIncluded: string[];
  valdHardware: string[];
  summary: string;
}

export const TESTING_PACKAGES: TestingPackage[] = [
  {
    id: 'speed-agility',
    name: 'Speed & Agility',
    tagline: 'Laser-timed acceleration, top-end velocity, and change of direction.',
    idealFor: 'Field & court teams evaluating transition speed and footwork',
    duration: '60–90 min per cohort',
    deliverable: 'Verified Speed Profile + Athlete Intelligence Report™',
    metricsIncluded: [
      '10-Yard Acceleration Split',
      '20-Yard & 40-Yard Laser Sprint',
      'Flying 10-Yard Peak Velocity',
      '5-10-5 Pro Agility Shuttle',
      'Reactive Change-of-Direction Index',
    ],
    valdHardware: ['VALD SmartSpeed Plus Laser Gates'],
    summary:
      'Eliminate stopwatch error with automated laser timing gates that capture split-by-split acceleration and change-of-direction efficiency.',
  },
  {
    id: 'power-explosiveness',
    name: 'Power & Explosiveness',
    tagline: 'Force-plate jump profiling, impulse kinetics, and limb symmetry.',
    idealFor: 'Volleyball, basketball, lacrosse, and strength-focused clubs',
    duration: '60–90 min per cohort',
    deliverable: 'Force-Time Signature + Athlete Intelligence Report™',
    metricsIncluded: [
      'Countermovement Jump (CMJ) Height',
      'Concentric & Eccentric Impulse',
      'Reactive Strength Index (RSI-modified)',
      'Left / Right Landing Asymmetry %',
      'Standing Broad Jump Distance',
    ],
    valdHardware: ['VALD ForceDecks Dual Force Plates'],
    summary:
      'Look beneath jump height to measure how athletes produce and absorb force—revealing explosive upside and injury-risk asymmetries.',
  },
  {
    id: 'complete-assessment',
    name: 'Complete Performance Assessment',
    tagline: 'Full-spectrum combine testing built for recruiting visibility and longitudinal tracking.',
    idealFor: 'Clubs, high school programs, showcases, and tournament operators',
    duration: 'Half-day or full-day mobile combine',
    deliverable: 'Full Athlete Intelligence Report™ + Coach Cohort Benchmarks',
    metricsIncluded: [
      'Full Laser Speed Suite (10/20/40-Yard & Flying Velocity)',
      '5-10-5 Pro Agility & Reactive Agility',
      'VALD ForceDecks CMJ & Drop Jump Profiling',
      'Isometric Strength & Asymmetry Screening (ForceFrame)',
      'Verified Anthropometrics (Height, Wingspan, Reach)',
      'Automated Profile Sync & Event Leaderboard Publishing',
    ],
    valdHardware: ['VALD SmartSpeed', 'VALD ForceDecks', 'VALD ForceFrame'],
    summary:
      'Our flagship mobile combine delivered on-site by certified Sports Intel staff—pairing pro-level sports science with immediate recruiting clarity.',
  },
  {
    id: 'custom-testing',
    name: 'Custom Testing',
    tagline: 'Tailored protocols aligned to your sport, tournament schedule, or season calendar.',
    idealFor: 'Multi-team organizations, national showcases, and collegiate prospect camps',
    duration: 'Flexible — single session to multi-day event',
    deliverable: 'Custom Event Data Feed + Individual Athlete Reports',
    metricsIncluded: [
      'Sport-specific protocol design with Sports Intel staff',
      'Multi-station high-throughput combine logistics',
      'Custom leaderboard divisions & graduation class filters',
      'Pre-season / post-season longitudinal comparison setup',
    ],
    valdHardware: ['Configurable VALD Performance Suite'],
    summary:
      'Work directly with our performance testing team to configure stations, throughput, and reporting around your exact event or club objectives.',
  },
];
