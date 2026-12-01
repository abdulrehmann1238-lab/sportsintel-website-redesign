import { MEDIA } from './media';

export type MarketplaceCategory =
  | 'All'
  | 'Training'
  | 'Facilities'
  | 'Events'
  | 'Coaching'
  | 'Sports Services'
  | 'Development Resources';

export interface MarketplaceListing {
  id: string;
  name: string;
  category: Exclude<MarketplaceCategory, 'All'>;
  homeCategory:
    | 'Training & Development'
    | 'Sports Facilities'
    | 'Events & Combines'
    | 'Coaching & Services'
    | 'Athlete Resources';
  location: string;
  region: string;
  sportFocus: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  format: string;
  availability: string;
  image: string;
  featured: boolean;
}

export const MARKETPLACE_LISTINGS: MarketplaceListing[] = [
  {
    id: 'mkt-1',
    name: 'Linear Speed & Acceleration Lab',
    category: 'Training',
    homeCategory: 'Training & Development',
    location: 'Baltimore, MD',
    region: 'Northeast',
    sportFocus: 'Lacrosse, Soccer, Track',
    shortDescription:
      'Eight-week sprint mechanics and first-step acceleration curriculum built around laser split benchmarks.',
    fullDescription:
      'Illustrative training listing demonstrating how speed development specialists can present structured off-season programming, laser timing benchmarks, and cohort availability inside the Sports Intel Marketplace.',
    highlights: [
      'Small-group velocity & drive-phase coaching',
      'Pre- and post-cycle electronic timing splits',
      'Video gait review integrated with athlete goals',
    ],
    format: 'In-Person Cohort',
    availability: 'Winter / Spring Sessions',
    image: MEDIA.marketplace.training,
    featured: true,
  },
  {
    id: 'mkt-2',
    name: 'Northstar Turf & Indoor Court Complex',
    category: 'Facilities',
    homeCategory: 'Sports Facilities',
    location: 'Charlotte, NC',
    region: 'Southeast',
    sportFocus: 'Multi-Sport (Lacrosse, Volleyball, Soccer)',
    shortDescription:
      'Climate-controlled 90,000 sq. ft. indoor turf and four hardwood courts available for team practices and testing.',
    fullDescription:
      'Illustrative facility listing showcasing how multi-surface athletic complexes can display turf specs, court configurations, strength bay availability, and team booking windows.',
    highlights: [
      'Full-length regulation indoor field turf',
      '4 collegiate-spec hardwood volleyball courts',
      'Dedicated strength & recovery wing',
    ],
    format: 'Facility Rental',
    availability: 'Year-Round Team Blocks',
    image: MEDIA.marketplace.facility,
    featured: true,
  },
  {
    id: 'mkt-3',
    name: 'Mid-Atlantic Verified Fall Combine',
    category: 'Events',
    homeCategory: 'Events & Combines',
    location: 'Annapolis, MD',
    region: 'Northeast',
    sportFocus: 'Lacrosse & Field Sports',
    shortDescription:
      'Full-spectrum verified combine session featuring laser sprint gates, force plates, and Athlete Intelligence Reports™.',
    fullDescription:
      'Illustrative combine event listing showing how regional showcase and performance testing dates appear for athletes and club directors exploring verified evaluation opportunities.',
    highlights: [
      'VALD SmartSpeed & ForceDecks testing stations',
      'Automated Athlete Intelligence Report™ delivery',
      'Event leaderboard eligibility by class & position',
    ],
    format: 'One-Day Verified Event',
    availability: 'Open Sample Registration',
    image: MEDIA.marketplace.combine,
    featured: true,
  },
  {
    id: 'mkt-4',
    name: 'Positional Film & Tactical Breakdown',
    category: 'Coaching',
    homeCategory: 'Coaching & Services',
    location: 'Remote / Nationwide',
    region: 'National',
    sportFocus: 'Lacrosse, Volleyball, Basketball',
    shortDescription:
      'Individual game-film evaluation sessions helping student-athletes structure clear, coach-ready highlight reels.',
    fullDescription:
      'Illustrative coaching service showing how former collegiate staff and film specialists can offer structured tactical reviews and recruiting film organization.',
    highlights: [
      'Timestamped decision-making review',
      'Coach-ready 3-minute reel sequencing guidance',
      'Actionable seasonal skill priorities',
    ],
    format: '1-on-1 Remote Review',
    availability: 'Flexible Scheduling',
    image: MEDIA.marketplace.coaching,
    featured: false,
  },
  {
    id: 'mkt-5',
    name: 'Court Explosiveness & Jump Mechanics',
    category: 'Training',
    homeCategory: 'Training & Development',
    location: 'Austin, TX',
    region: 'Southwest',
    sportFocus: 'Volleyball & Basketball',
    shortDescription:
      'Progressive plyometric and landing-mechanics training focused on approach touch and knee durability.',
    fullDescription:
      'Illustrative vertical performance program highlighting eccentric braking control, approach mechanics, and force-plate symmetry tracking across tournament cycles.',
    highlights: [
      'Approach jump & takeoff mechanics',
      'Force-plate landing symmetry checkpoints',
      'In-season load management guidelines',
    ],
    format: 'In-Person / Hybrid',
    availability: 'Rolling Enrollment',
    image: MEDIA.marketplace.volleyball,
    featured: true,
  },
  {
    id: 'mkt-6',
    name: 'Sports Nutrition & Recovery Consultations',
    category: 'Sports Services',
    homeCategory: 'Coaching & Services',
    location: 'Denver, CO & Virtual',
    region: 'West',
    sportFocus: 'All Competitive Sports',
    shortDescription:
      'Fueling strategies for multi-game tournament weekends, travel schedules, and lean mass development.',
    fullDescription:
      'Illustrative sports performance service showing how registered sports dietitians and recovery specialists support competitive youth and high school athletes.',
    highlights: [
      'Tournament weekend hydration & fueling plans',
      'Individualized growth-phase nutrition guidance',
      'Parent & athlete practical meal frameworks',
    ],
    format: 'Virtual or In-Person',
    availability: 'By Appointment',
    image: MEDIA.combines.secondary,
    featured: false,
  },
  {
    id: 'mkt-7',
    name: 'Recruiting Timeline & Academic Guide',
    category: 'Development Resources',
    homeCategory: 'Athlete Resources',
    location: 'Digital Resource',
    region: 'National',
    sportFocus: 'All NCAA / NAIA Divisions',
    shortDescription:
      'Structured grade-by-grade roadmap covering NCAA contact windows, academic eligibility, and coach outreach.',
    fullDescription:
      'Illustrative educational guide designed for student-athletes and families navigating recruiting milestones from freshman year through commitment.',
    highlights: [
      'Division I, II, III & NAIA calendar overview',
      'Academic core-course checklist & GPA benchmarks',
      'Clear communication templates for college coaches',
    ],
    format: 'Interactive Guide',
    availability: 'Always Available',
    image: MEDIA.marketplace.field,
    featured: false,
  },
  {
    id: 'mkt-8',
    name: 'Midwest Winter Court Showcase & Testing',
    category: 'Events',
    homeCategory: 'Events & Combines',
    location: 'Chicago, IL',
    region: 'Midwest',
    sportFocus: 'Volleyball & Basketball',
    shortDescription:
      'Two-day winter competitive showcase combining live court evaluation with verified vertical and agility testing.',
    fullDescription:
      'Illustrative tournament showcase demonstrating how event directors can integrate verified physical testing directly into live competition weekends.',
    highlights: [
      'Verified approach reach & pro agility testing',
      'Multi-angle court video capture included',
      'Digital roster packets for attending coaches',
    ],
    format: 'Weekend Showcase',
    availability: 'Winter Calendar (Sample)',
    image: MEDIA.ecosystem.organizations,
    featured: false,
  },
];
