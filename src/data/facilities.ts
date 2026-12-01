import { MEDIA } from './media';

export type FacilityCategory =
  | 'All'
  | 'Performance Lab'
  | 'Turf & Field Complex'
  | 'Indoor Court Arena'
  | 'Strength & Conditioning'
  | 'Combine Host Venue';

export interface DemoFacility {
  id: string;
  name: string;
  category: Exclude<FacilityCategory, 'All'>;
  city: string;
  state: string;
  zip: string;
  address: string;
  lat: number;
  lng: number;
  region: string;
  surfaces: string[];
  sports: string[];
  testingCapabilities: string[];
  description: string;
  hours: string;
  image: string;
}

// Fictional demonstration facilities in clearly identified sample locations
export const DEMO_FACILITIES: DemoFacility[] = [
  {
    id: 'fac-baltimore',
    name: 'Harborview Performance Complex',
    category: 'Combine Host Venue',
    city: 'Baltimore',
    state: 'MD',
    zip: '21230',
    address: '1420 Peninsula Way, Baltimore, MD (Sample Location)',
    lat: 39.274,
    lng: -76.609,
    region: 'Mid-Atlantic',
    surfaces: ['Regulation Indoor Turf', '40-Yard Sprint Track', 'Force-Plate Lab'],
    sports: ['Lacrosse', 'Soccer', 'Field Hockey', 'Track & Field'],
    testingCapabilities: ['VALD SmartSpeed Gates', 'ForceDecks Dual Plates', 'Combine Ready'],
    description:
      'Illustrative multi-field indoor complex designed for high-throughput team combines, turf training blocks, and off-season athletic development.',
    hours: 'Mon–Sun · 6:00 AM – 10:00 PM',
    image: MEDIA.marketplace.facility,
  },
  {
    id: 'fac-charlotte',
    name: 'Piedmont Athletic Lab & Turf',
    category: 'Performance Lab',
    city: 'Charlotte',
    state: 'NC',
    zip: '28203',
    address: '2108 South End Blvd, Charlotte, NC (Sample Location)',
    lat: 35.212,
    lng: -80.858,
    region: 'Southeast',
    surfaces: ['60-Yard Turf Bay', 'Olympic Lifting Platforms', 'Biomechanical Studio'],
    sports: ['Lacrosse', 'Football', 'Soccer', 'Baseball'],
    testingCapabilities: ['ForceDecks', 'ForceFrame', 'Laser Sprint Lanes'],
    description:
      'Illustrative sports science training lab built for year-round speed mechanics, rotational power testing, and return-to-play asymmetry monitoring.',
    hours: 'Mon–Sat · 6:30 AM – 8:30 PM',
    image: MEDIA.marketplace.training,
  },
  {
    id: 'fac-austin',
    name: 'Hill Country Court & Jump Center',
    category: 'Indoor Court Arena',
    city: 'Austin',
    state: 'TX',
    zip: '78704',
    address: '3905 Barton Ridge Pkwy, Austin, TX (Sample Location)',
    lat: 30.245,
    lng: -97.768,
    region: 'Southwest',
    surfaces: ['6 Maple Hardwood Courts', 'Plyometric Turf Strip', 'Film Balcony'],
    sports: ['Volleyball', 'Basketball'],
    testingCapabilities: ['Vertical Jump Force Plates', 'Pro Agility Laser Grid', 'Match Video'],
    description:
      'Illustrative indoor court complex hosting regional volleyball qualifiers, jump mechanics clinics, and verified court-sport testing events.',
    hours: 'Mon–Sun · 7:00 AM – 10:00 PM',
    image: MEDIA.marketplace.volleyball,
  },
  {
    id: 'fac-chicago',
    name: 'Lakefront Fieldhouse North',
    category: 'Turf & Field Complex',
    city: 'Chicago',
    state: 'IL',
    zip: '60614',
    address: '2640 Clybourn Ave, Chicago, IL (Sample Location)',
    lat: 41.929,
    lng: -87.674,
    region: 'Midwest',
    surfaces: ['Full-Size Indoor Turf', '3 Volleyball Courts', 'Agility Lanes'],
    sports: ['Lacrosse', 'Volleyball', 'Soccer', 'Softball'],
    testingCapabilities: ['Mobile Combine Staging', 'SmartSpeed Timing', 'Team Check-In'],
    description:
      'Illustrative four-season Midwest training dome supporting winter club leagues, showcase weekends, and team-wide performance assessments.',
    hours: 'Mon–Sun · 6:00 AM – 11:00 PM',
    image: MEDIA.marketplace.field,
  },
  {
    id: 'fac-boston',
    name: 'Charles River Athletic Collective',
    category: 'Strength & Conditioning',
    city: 'Boston',
    state: 'MA',
    zip: '02135',
    address: '880 Western Ave, Boston, MA (Sample Location)',
    lat: 42.361,
    lng: -71.139,
    region: 'Northeast',
    surfaces: ['35-Yard Sled Turf', '16 Power Racks', 'Recovery Suite'],
    sports: ['Lacrosse', 'Ice Hockey', 'Basketball', 'Rowing'],
    testingCapabilities: ['Isometric Strength Profiling', 'ForceDecks CMJ', 'Speed Gates'],
    description:
      'Illustrative strength and speed collective focused on high school and collegiate athlete off-season development and verified strength baselines.',
    hours: 'Mon–Sat · 6:00 AM – 9:00 PM',
    image: MEDIA.combines.secondary,
  },
  {
    id: 'fac-denver',
    name: 'Front Range Altitude Performance',
    category: 'Performance Lab',
    city: 'Denver',
    state: 'CO',
    zip: '80205',
    address: '3150 Brighton Blvd, Denver, CO (Sample Location)',
    lat: 39.766,
    lng: -104.979,
    region: 'Mountain West',
    surfaces: ['Outdoor Track Access', 'Indoor Turf Runways', 'Testing Bays'],
    sports: ['Track & Field', 'Lacrosse', 'Soccer', 'Volleyball'],
    testingCapabilities: ['Full VALD Suite', 'Altitude Sprint Timing', 'Combine Ready'],
    description:
      'Illustrative Mountain West testing venue blending indoor force-plate diagnostics with adjacent 400m outdoor track lanes.',
    hours: 'Mon–Sat · 6:30 AM – 8:00 PM',
    image: MEDIA.combines.track,
  },
  {
    id: 'fac-atlanta',
    name: 'Peachtree Turf & Showcase Park',
    category: 'Combine Host Venue',
    city: 'Atlanta',
    state: 'GA',
    zip: '30309',
    address: '1755 Howell Mill Rd, Atlanta, GA (Sample Location)',
    lat: 33.803,
    lng: -84.412,
    region: 'Southeast',
    surfaces: ['4 Illuminated Turf Fields', 'Covered Testing Pavilion', 'Media Towers'],
    sports: ['Lacrosse', 'Soccer', 'Football'],
    testingCapabilities: ['Multi-Station Mobile Combine', 'SmartSpeed Pro', 'Live Leaderboards'],
    description:
      'Illustrative outdoor showcase complex built for large-scale recruiting tournaments and integrated multi-station combine evaluations.',
    hours: 'Mon–Sun · 7:00 AM – 10:00 PM',
    image: MEDIA.combines.main,
  },
  {
    id: 'fac-sandiego',
    name: 'Pacific Coast Speed & Court Studio',
    category: 'Indoor Court Arena',
    city: 'San Diego',
    state: 'CA',
    zip: '92121',
    address: '9450 Carroll Park Dr, San Diego, CA (Sample Location)',
    lat: 32.893,
    lng: -117.196,
    region: 'West',
    surfaces: ['4 Court Bays', '50-Yard Sprint Strip', 'Outdoor Turf Terrace'],
    sports: ['Volleyball', 'Track & Field', 'Lacrosse', 'Basketball'],
    testingCapabilities: ['Electronic Sprint Gates', 'Jump Profiling', 'Combine Ready'],
    description:
      'Illustrative coastal training and combine venue combining indoor hardwood courts with open-air sprint runways and athlete testing bays.',
    hours: 'Mon–Sun · 6:30 AM – 9:30 PM',
    image: MEDIA.marketplace.combine,
  },
];
