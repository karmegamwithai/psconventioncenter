import { DayAvailability, SessionSlot, StoredBooking } from '../types/booking';
import lowBudgetHallImg from '../assets/images/low_budget_hall_1795401387682.jpg';
import highBudgetHallImg from '../assets/images/high_budget_hall_1795401387033.jpg';
import premiumHallImg from '../assets/images/premium_hall_1795401387554.jpg';
import eventLawnImg from '../assets/images/event_lawn_1795401389503.jpg';

export type FacilityId =
  | 'hall-3'
  | 'lawn'
  | 'rooms'
  | 'dining-catering'
  | 'open-terrace'
  | 'parking-security';

export type HallPackageId =
  | 'low-budget-plan'
  | 'high-budget-plan'
  | 'premium-budget-plan';

export interface HallTierItem {
  id: string;
  packageSlug: HallPackageId;
  name: string;
  planTitle: string;
  tierLabel: string;
  capacity: string;
  description: string;
  image: string;
  features: string[];
  idealFor: string;
}

export interface FacilityGalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  description: string;
}

export interface HallPackageDetail {
  id: HallPackageId;
  title: string;
  dropdownLabel: string;
  hallName: string;
  tierLabel: string;
  tagline: string;
  capacity: string;
  description: string;
  packageOverview: string;
  image: string;
  secondaryImages: Array<{ src: string; caption: string }>;
  galleryImages: FacilityGalleryItem[];
  facilities: string[];
  includedServices: Array<{ title: string; description: string }>;
  benefits: Array<{ title: string; description: string }>;
  specifications: Array<{ label: string; value: string }>;
  idealFor: string[];
}

export interface FacilityItem {
  id: FacilityId;
  title: string;
  tagline: string;
  capacity: string;
  description: string;
  overview: string;
  image: string;
  specs: string[];
  details: Array<{ label: string; value: string }>;
  highlights: string[];
  idealFor: string[];
  galleryImages: FacilityGalleryItem[];
  hallTiers?: HallTierItem[];
}

export const VENUE_INFO = {
  name: 'PS Convention Center',
  tagline: 'The Grand Stage for Prestigious Celebrations.',
  location: {
    address: 'Palur Village, Chengalpattu District, Tamil Nadu - 603101',
    landmark: '12 km from Chengalpattu & 10 km from Walajabad',
    landmarks: [
      { name: 'Melachery Bus Stand', distance: '1.2 km', duration: '3 mins' },
      { name: 'Palur Railway Station', distance: '2.5 km', duration: '6 mins' },
      { name: 'Walajabad Junction', distance: '10 km', duration: '15 mins' },
      { name: 'Chengalpattu Junction', distance: '12 km', duration: '18 mins' },
      { name: 'Palur Police Station', distance: '1.5 km', duration: '4 mins' },
      { name: 'Chennai International Airport (MAA)', distance: '48 km', duration: '55 mins' },
    ],
  },
  contact: {
    phone: '+91 94432 18920',
    altPhone: '+91 98401 56789',
    email: 'enquiry@psconventioncenter.com',
    hours: 'Daily: 8:00 AM – 9:00 PM IST',
  },
  stats: [
    { value: '600', label: 'Main Hall Seating', unit: 'Seats' },
    { value: '1,000', label: 'Floating Capacity', unit: 'Guests' },
    { value: '300', label: 'Dining Seating', unit: 'Seats' },
    { value: '500', label: 'Dining Floating', unit: 'Guests' },
    { value: '6', label: 'Guest Suites', unit: 'Suites' },
    { value: '30', label: 'Car Parking', unit: 'Bays' },
  ],
  featureStrip: [
    { title: 'Centralized HVAC', desc: 'Full climate control across both halls' },
    { title: 'LED Display Systems', desc: 'Integrated high-definition display walls' },
    { title: '100% DG Backup', desc: 'Continuous uninterrupted power supply' },
    { title: 'CCTV & Security', desc: '24/7 surveillance and dedicated security' },
  ]
};

export const HALL_PACKAGES: HallPackageDetail[] = [
  {
    id: 'low-budget-plan',
    title: 'Low Budget Plan – Hall',
    dropdownLabel: 'Low Budget Plan – Hall',
    hallName: 'Low Budget Hall',
    tierLabel: 'Economical & Intimate',
    tagline: 'Thoughtfully Designed Air-Conditioned Hall Package for Intimate Family Milestones & Traditional Ceremonies',
    capacity: '150 Seated • 250 Floating',
    description:
      'A bright, well-maintained air-conditioned hall crafted for tasteful, budget-friendly family milestones, poojas, and intimate gatherings without compromising on cleanliness or hospitality.',
    packageOverview:
      'The Low Budget Plan – Hall at PS Convention Center provides families and event organizers with a dedicated, well-maintained air-conditioned convention hall designed for intimate gatherings of 150 seated and up to 250 floating guests. Event pricing is tailored according to your selected package requirements and session timing, ensuring dependable comfort, spotless hygiene, and seamless venue support.',
    image: lowBudgetHallImg,
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
        caption: 'Comfortable seating layout arranged for intimate family ceremonies and poojas'
      },
      {
        src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80',
        caption: 'Warm recessed interior lighting and compact floral stage arrangement'
      }
    ],
    galleryImages: [
      {
        id: 'lb-gallery-1',
        title: 'Affordable Air-Conditioned Hall Setup',
        category: 'Low Budget Plan – Hall',
        src: lowBudgetHallImg,
        description:
          'Bright, climate-controlled hall interior designed for budget-friendly family ceremonies of up to 150 seated and 250 floating guests.'
      },
      {
        id: 'lb-gallery-2',
        title: 'Intimate Ceremony Seating Arrangement',
        category: 'Low Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
        description:
          'Neatly aligned guest seating rows with unobstructed pillarless visibility toward the ceremonial stage.'
      },
      {
        id: 'lb-gallery-3',
        title: 'Compact Floral Stage & Recessed Lighting',
        category: 'Low Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80',
        description:
          'Tasteful stage backdrop with warm recessed ceiling illumination ideal for engagements, naming ceremonies, and birthdays.'
      },
      {
        id: 'lb-gallery-4',
        title: 'Clean & Welcoming Interior Hallway',
        category: 'Low Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
        description:
          'Spotless marble-finish interior connected directly to the air-conditioned dining wing and 100% generator power backup.'
      }
    ],
    facilities: [
      'Air-conditioned convention hall accommodating 150 seated and 250 floating guests',
      'Warm recessed interior lighting and pillarless visibility',
      'Dedicated compact floral stage and ceremonial podium',
      'Basic PA sound system for announcements, music, and rituals',
      'Access to the air-conditioned dining hall (300 seated / 500 floating capacity)',
      'Dedicated indoor pure-vegetarian kitchen and separate outdoor non-vegetarian cooking area',
      'On-premise car parking for approximately 30 cars with separate entry and exit gates',
      '100% uninterrupted diesel generator power backup and 24/7 CCTV surveillance'
    ],
    includedServices: [
      {
        title: 'Catering Arrangements',
        description: 'Vegetarian indoor cooking and non-vegetarian outdoor cooking arrangements supported with clean dining facilities.'
      },
      {
        title: 'Stage Decorations',
        description: 'Stage decoration through appointed companies, with other event arrangements coordinated according to client preferences.'
      },
      {
        title: 'Flexible Packages',
        description: 'Event pricing based on selected packages, session slot (Full Day, Morning, or Evening), and specific event requirements.'
      },
      {
        title: 'Security & Backup',
        description: '24/7 CCTV surveillance, on-site security facilities, and 100% generator backup for uninterrupted air conditioning and lighting.'
      }
    ],
    benefits: [
      {
        title: 'Right-Sized for Intimate Gatherings',
        description: 'Comfortably hosts 150 seated and 250 floating guests in a warm, welcoming setting without feeling oversized.'
      },
      {
        title: 'Full Climate Control & Power Continuity',
        description: 'Guests enjoy full air-conditioning and warm recessed lighting backed by 100% generator support throughout the ceremony.'
      },
      {
        title: 'Traditional Culinary Flexibility',
        description: 'Supports both pure vegetarian indoor dining traditions and separate outdoor non-vegetarian cooking arrangements.'
      },
      {
        title: 'Smooth Guest Arrival & Accessibility',
        description: 'Conveniently located in Palur Village with dedicated car parking and separate entry and exit gates.'
      }
    ],
    specifications: [
      { label: 'Package Tier', value: 'Low Budget Plan – Hall (Economical & Intimate)' },
      { label: 'Hall Capacity', value: '150 Seated • 250 Floating Guests' },
      { label: 'Climate Control', value: 'Full Air-Conditioning & Warm Recessed Lighting' },
      { label: 'Stage & Audio', value: 'Compact Floral Stage, Podium & Basic PA Sound System' },
      { label: 'Catering Access', value: 'Indoor Vegetarian & Outdoor Non-Vegetarian Cooking' },
      { label: 'Power & Security', value: '100% DG Power Backup & 24/7 CCTV Surveillance' }
    ],
    idealFor: ['Engagements', 'Birthday Celebrations', 'Naming Ceremonies', 'Family Poojas & Traditional Ceremonies', 'Intimate Family Gatherings']
  },
  {
    id: 'high-budget-plan',
    title: 'High Budget Plan – Hall',
    dropdownLabel: 'High Budget Plan – Hall',
    hallName: 'High Budget Hall',
    tierLabel: 'Grand & Celebratory',
    tagline: 'Expansive Architectural Banquet Hall Package for Traditional Weddings, Grand Receptions & Corporate Seminars',
    capacity: '400 Seated • 650 Floating',
    description:
      'An expansive architectural banquet hall featuring sculpted chandeliers, marble flooring, and a stately mandap stage designed for traditional weddings, grand receptions, and executive meetings.',
    packageOverview:
      'The High Budget Plan – Hall is tailored for grand family celebrations, traditional weddings, receptions, and corporate conclaves hosting 400 seated and up to 650 floating guests. Featuring centralized HVAC climate control, chandelier illumination, a grand floral mandap stage, and bridal green rooms, this package connects directly to our air-conditioned dining hall and manicured courtyard lawn.',
    image: highBudgetHallImg,
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
        caption: 'Upgraded floral stage decoration and sculpted chandelier lighting'
      },
      {
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
        caption: 'Premium banquet seating layout and polished marble aisles for 400+ guests'
      }
    ],
    galleryImages: [
      {
        id: 'hb-gallery-1',
        title: 'Upgraded Architectural Banquet Hall Interior',
        category: 'High Budget Plan – Hall',
        src: highBudgetHallImg,
        description:
          'Spacious 400-seat banquet hall featuring sculpted ceiling chandeliers, centralized HVAC cooling, and polished marble floors.'
      },
      {
        id: 'hb-gallery-2',
        title: 'Elegant Floral Mandap & Stage Decorations',
        category: 'High Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
        description:
          'Custom-decorated ceremonial mandap stage with draped backdrops, floral arches, and warm stage spotlighting.'
      },
      {
        id: 'hb-gallery-3',
        title: 'Premium Cushion Seating & Wide Marble Aisles',
        category: 'High Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
        description:
          'Upgraded upholstered guest seating arranged with wide processional aisles for wedding rituals and photography.'
      },
      {
        id: 'hb-gallery-4',
        title: 'Grand Reception Chandelier Ambience',
        category: 'High Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
        description:
          'Luminous evening reception ambiance supporting up to 650 floating guests with direct access to the dining hall and lawn.'
      }
    ],
    facilities: [
      'Architectural banquet hall accommodating 400 seated and 650 floating guests',
      'Centralized HVAC climate control and sculpted chandelier illumination',
      'Polished marble flooring with unobstructed pillarless sightlines',
      'Grand floral mandap stage ready for traditional wedding rituals and receptions',
      'Dedicated air-conditioned bridal green rooms and guest room access with passenger elevator',
      'Direct connectivity to the centralized AC dining hall (300 seated / 500 floating) and courtyard lawn',
      'Indoor pure-vegetarian kitchen and separate outdoor non-vegetarian cooking zones',
      'Dedicated parking for approximately 30 cars, dual entry/exit gates, 24/7 CCTV & 100% DG backup'
    ],
    includedServices: [
      {
        title: 'Catering Arrangements',
        description: 'Seamless access to vegetarian indoor cooking and non-vegetarian outdoor cooking arrangements with 300-seat AC dining hall support.'
      },
      {
        title: 'Stage Decorations',
        description: 'Grand mandap and stage decoration through appointed companies, with additional arrangements coordinated by clients.'
      },
      {
        title: 'Flexible Packages',
        description: 'Event pricing tailored to your selected package, session requirements, and celebration schedule.'
      },
      {
        title: 'Security & Backup',
        description: '24/7 multi-angle CCTV surveillance, dedicated security staff, and 100% diesel generator backup.'
      }
    ],
    benefits: [
      {
        title: 'Stately Wedding & Reception Ambience',
        description: 'Sculpted chandeliers, marble flooring, and an elevated mandap stage provide a regal setting for photography and ceremonies.'
      },
      {
        title: 'Seamless Hall-to-Dining & Lawn Flow',
        description: 'Direct connectivity between the banquet hall, dining wing, and courtyard lawn ensures effortless crowd movement for up to 650 guests.'
      },
      {
        title: 'Bridal & Family Comfort',
        description: 'Includes bridal green rooms and access to air-conditioned guest rooms with first-floor passenger lift connectivity.'
      },
      {
        title: 'Reliable Infrastructure',
        description: 'Centralized HVAC cooling and automatic 100% generator backup keep every ceremony comfortable in any season.'
      }
    ],
    specifications: [
      { label: 'Package Tier', value: 'High Budget Plan – Hall (Grand & Celebratory)' },
      { label: 'Hall Capacity', value: '400 Seated • 650 Floating Guests' },
      { label: 'Climate & Lighting', value: 'Centralized HVAC & Sculpted Chandelier Illumination' },
      { label: 'Stage & Suites', value: 'Grand Floral Mandap Stage & Bridal Green Rooms' },
      { label: 'Venue Connectivity', value: 'Direct Access to AC Dining Hall & Courtyard Lawn' },
      { label: 'Power & Security', value: '100% DG Power Backup, Dual Gates & 24/7 CCTV' }
    ],
    idealFor: ['Traditional Weddings', 'Grand Receptions', 'Corporate Seminars & Conclaves', 'Engagement Ceremonies', 'Anniversary Galas']
  },
  {
    id: 'premium-budget-plan',
    title: 'Premium Budget Plan – Hall',
    dropdownLabel: 'Premium Budget Plan – Hall',
    hallName: 'Premium Hall',
    tierLabel: 'Flagship Royal Ballroom',
    tagline: 'Our Flagship Palatial Ballroom Package for Royal Weddings, Major Expos, Corporate Summits & Gala Receptions',
    capacity: '600 Seated • 1,000 Floating',
    description:
      'Our flagship palatial ballroom featuring soaring coffered ceilings, dramatic crystal chandeliers, HD LED stage backdrop, and VIP suite access for prestigious weddings and major corporate expos.',
    packageOverview:
      'The Premium Budget Plan – Hall represents the pinnacle of scale and grandeur at PS Convention Center. Accommodating 600 seated and up to 1,000 floating guests, the flagship Premium Hall features soaring coffered ceilings, luminous crystal chandeliers, a wide elevated royal stage with an integrated HD LED display wall, and priority VIP elevator access to our 6 air-conditioned guest suites.',
    image: premiumHallImg,
    secondaryImages: [
      {
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
        caption: 'Wide elevated royal stage with HD LED display wall and luxury floral mandap setup'
      },
      {
        src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
        caption: 'Soaring coffered ceilings, crystal chandelier lighting, and 600-seat royal ballroom arrangement'
      }
    ],
    galleryImages: [
      {
        id: 'pb-gallery-1',
        title: 'Flagship Luxury Royal Ballroom Interior',
        category: 'Premium Budget Plan – Hall',
        src: premiumHallImg,
        description:
          'Palatial pillarless convention hall seating 600 guests (1,000 floating) with grand coffered ceilings and centralized climate control.'
      },
      {
        id: 'pb-gallery-2',
        title: 'Sophisticated Royal Stage Decoration & HD LED Wall',
        category: 'Premium Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
        description:
          'Expansive elevated wedding and convention stage featuring royal floral artistry, architectural columns, and an integrated HD LED wall.'
      },
      {
        id: 'pb-gallery-3',
        title: 'Crystal Chandelier Lighting & Acoustic Ceilings',
        category: 'Premium Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
        description:
          'Multi-tiered crystal chandeliers and warm architectural cove lighting creating an opulent atmosphere for gala receptions.'
      },
      {
        id: 'pb-gallery-4',
        title: 'VIP Banquet & Royal Event Seating Arrangement',
        category: 'Premium Budget Plan – Hall',
        src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80',
        description:
          'Luxury seating and red-carpet ceremonial aisle with priority elevator access to 6 air-conditioned bridal and VIP suites.'
      }
    ],
    facilities: [
      'Flagship royal convention ballroom seating 600 guests with 1,000 floating guest capacity',
      'Flagship centralized HVAC climate control and acoustic coffered ceiling design',
      'Wide elevated royal stage equipped with an integrated high-definition LED display wall',
      'Luminous crystal chandeliers and pillarless sightlines across the entire auditorium',
      'Priority VIP passenger elevator access and 6 air-conditioned guest rooms / bridal suites',
      'Full access to centralized AC dining hall (300 seated / 500 floating), indoor veg & outdoor non-veg kitchens',
      'Access to manicured courtyard lawn with Ganesha temple and first-floor open terrace',
      'Dedicated parking for approximately 30 cars with separate entry/exit gates, 24/7 CCTV & 100% DG backup'
    ],
    includedServices: [
      {
        title: 'Catering Arrangements',
        description: 'Full-capacity dining support for 300 seated and 500 floating guests per batch with separate indoor vegetarian and outdoor non-vegetarian cooking facilities.'
      },
      {
        title: 'Stage Decorations',
        description: 'Bespoke royal mandap and stage decoration through appointed companies, enhanced by the integrated HD LED display backdrop.'
      },
      {
        title: 'Flexible Packages',
        description: 'Comprehensive event pricing based on your selected package, multi-session or full-day requirements, and venue configurations.'
      },
      {
        title: 'Security & Backup',
        description: '24/7 CCTV camera coverage, dedicated security personnel, separate VIP arrival/departure gates, and 100% heavy-duty generator backup.'
      }
    ],
    benefits: [
      {
        title: 'Maximum Grandeur & 1,000+ Floating Capacity',
        description: 'Designed to host flagship royal weddings, large-scale receptions, and major corporate expos with complete comfort.'
      },
      {
        title: 'Integrated HD LED Display & Acoustic Excellence',
        description: 'Built-in high-definition LED backdrop wall and acoustic ceiling engineering elevate live ceremonies, wedding visuals, and keynote presentations.'
      },
      {
        title: 'VIP Suite & Elevator Convenience',
        description: 'Priority passenger lift access connects the ballroom with first-floor air-conditioned bridal suites, guest rooms, and open terrace.'
      },
      {
        title: 'Complete Venue Ecosystem',
        description: 'Seamless coordination across the main ballroom, 300-seat AC dining hall, Ganesha temple courtyard, and dual-gate parking concourse.'
      }
    ],
    specifications: [
      { label: 'Package Tier', value: 'Premium Budget Plan – Hall (Flagship Royal Ballroom)' },
      { label: 'Hall Capacity', value: '600 Seated • 1,000 Floating Guests' },
      { label: 'Climate & Acoustics', value: 'Flagship Centralized HVAC & Coffered Acoustic Ceiling' },
      { label: 'Stage & Visuals', value: 'Wide Elevated Royal Stage with HD LED Display Wall' },
      { label: 'Suites & Access', value: '6 AC Guest Suites, Priority VIP Lift & Valet Bay' },
      { label: 'Dining & Power', value: '300 Seated / 500 Floating AC Dining & 100% DG Backup' }
    ],
    idealFor: ['Grand Royal Weddings', 'Major Expos & Exhibitions', 'Corporate Summits & Conclaves', 'Gala Wedding Receptions', 'Large-Scale Cultural Celebrations']
  }
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'hall-3',
    title: 'Hall',
    tagline: 'Three Distinct Air-Conditioned Convention Hall Plans for Every Scale & Budget',
    capacity: 'Low Budget • High Budget • Premium Hall',
    description: 'Three versatile convention hall plans — Low Budget Plan – Hall, High Budget Plan – Hall, and Premium Budget Plan – Hall — with centralized HVAC and tailored seating.',
    overview:
      'PS Convention Center offers three thoughtfully tiered convention hall packages to match the exact scale, style, and budget of your celebration or corporate gathering. From intimate family ceremonies to opulent royal weddings and large-scale expos, every hall delivers climate-controlled comfort, refined acoustics, and uninterrupted power backup.',
    image: premiumHallImg,
    specs: ['3 Dedicated Hall Tiers', 'Up to 1,000 Floating', 'Centralized HVAC'],
    details: [
      { label: 'Available Tiers', value: 'Low Budget, High Budget & Premium Hall Plans' },
      { label: 'Max Capacity', value: '600 Seated • 1,000 Floating' },
      { label: 'Climate Control', value: 'Full Centralized HVAC' },
      { label: 'Power Backup', value: '100% Uninterrupted DG Support' }
    ],
    highlights: [
      'Three distinct venue tiers tailored to intimate, grand, and flagship celebrations',
      'Pillarless sightlines with elevated ceremonial stages and floral mandap readiness',
      'High-definition LED backdrop support and integrated acoustic sound distribution',
      'Direct access to the air-conditioned dining hall, guest rooms, and elevator'
    ],
    idealFor: ['Grand Weddings', 'Royal Receptions', 'Corporate Summits & Expos', 'Engagements & Family Functions'],
    galleryImages: [
      ...HALL_PACKAGES[0].galleryImages.slice(0, 2),
      ...HALL_PACKAGES[1].galleryImages.slice(0, 2),
      ...HALL_PACKAGES[2].galleryImages.slice(0, 2),
    ],
    hallTiers: [
      {
        id: 'low-budget-hall',
        packageSlug: 'low-budget-plan',
        name: 'Low Budget Hall',
        planTitle: 'Low Budget Plan – Hall',
        tierLabel: 'Economical & Intimate',
        capacity: '150 Seated • 250 Floating',
        description:
          'Affordable air-conditioned hall setup with comfortable seating arrangements, warm recessed interior lighting, and a compact floral stage for intimate family milestones.',
        image: lowBudgetHallImg,
        features: [
          '150 Seated / 250 Floating capacity',
          'Full air-conditioning & warm recessed lighting',
          'Dedicated compact floral stage & podium',
          'Basic PA sound system & 100% generator backup'
        ],
        idealFor: 'Engagements, Birthdays, Naming Ceremonies & Family Poojas'
      },
      {
        id: 'high-budget-hall',
        packageSlug: 'high-budget-plan',
        name: 'High Budget Hall',
        planTitle: 'High Budget Plan – Hall',
        tierLabel: 'Grand & Celebratory',
        capacity: '400 Seated • 650 Floating',
        description:
          'Upgraded banquet hall interiors featuring sculpted chandeliers, elegant stage decorations, marble flooring, and premium seating arrangements for weddings and receptions.',
        image: highBudgetHallImg,
        features: [
          '400 Seated / 650 Floating capacity',
          'Centralized HVAC & chandelier illumination',
          'Grand floral mandap stage & bridal green rooms',
          'Direct connectivity to dining hall & courtyard lawn'
        ],
        idealFor: 'Traditional Weddings, Grand Receptions & Corporate Seminars'
      },
      {
        id: 'premium-hall',
        packageSlug: 'premium-budget-plan',
        name: 'Premium Hall',
        planTitle: 'Premium Budget Plan – Hall',
        tierLabel: 'Flagship Royal Ballroom',
        capacity: '600 Seated • 1,000 Floating',
        description:
          'Luxury palatial ballroom interiors showcasing sophisticated royal stage decoration, crystal chandelier lighting, integrated HD LED wall, and premium event arrangements.',
        image: premiumHallImg,
        features: [
          '600 Seated / 1,000 Floating capacity',
          'Flagship centralized HVAC & acoustic ceiling design',
          'Wide elevated royal stage with HD LED display wall',
          'Priority VIP elevator access, bridal suites & valet bay'
        ],
        idealFor: 'Royal Weddings, Major Expos, Corporate Summits & Gala Receptions'
      }
    ]
  },
  {
    id: 'lawn',
    title: 'Lawn',
    tagline: 'Manicured Open-Air Courtyard Lawn, Lush Greenery & Outdoor Event Decorations',
    capacity: 'Open-Air Courtyard • Ganesha Temple',
    description: 'Lush landscaped open-air lawn and courtyard anchored by the traditional Ganesha temple for outdoor celebrations.',
    overview:
      'Nestled gracefully between the main convention spaces, our manicured open-air lawn blends serene greenery with traditional South Indian warmth. Anchored by a sanctified Ganesha shrine and illuminated with warm evening string lights, the lawn creates an unforgettable setting for twilight receptions, outdoor stalls, and auspicious pre-wedding rituals.',
    image: eventLawnImg,
    specs: ['Manicured Event Lawn', 'Ganesha Temple Shrine', 'Evening Lighting'],
    details: [
      { label: 'Setting', value: 'Landscaped Open-Air Courtyard' },
      { label: 'Sacred Feature', value: 'Traditional Ganesha Temple' },
      { label: 'Outdoor Setup', value: 'Reception Seating & Live Food Stalls' },
      { label: 'Lighting', value: 'Warm Overhead Festoon & Architectural Uplights' }
    ],
    highlights: [
      'Auspicious Ganesha temple on-site for traditional wedding rituals and blessings',
      'Expansive manicured turf suitable for outdoor receptions, sangeet nights, and expos',
      'Stone-paved walkways connecting effortlessly to the main hall and dining wing',
      'Dedicated power points and lighting rigs for live music, decor canopies, and food counters'
    ],
    idealFor: ['Evening Receptions', 'Outdoor Wedding Rituals', 'Sangeet & Cultural Nights', 'Open-Air Exhibitions'],
    galleryImages: [
      {
        id: 'lawn-gallery-1',
        title: 'Manicured Courtyard Lawn & Lush Greenery',
        category: 'Lawn',
        src: eventLawnImg,
        description:
          'Expansive landscaped green turf surrounded by tropical palms and stone walkways for open-air gatherings.'
      },
      {
        id: 'lawn-gallery-2',
        title: 'Outdoor Evening Reception & Festoon Lighting',
        category: 'Lawn',
        src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
        description:
          'Warm overhead string lights and outdoor banquet seating arranged on the lawn for twilight receptions.'
      },
      {
        id: 'lawn-gallery-3',
        title: 'Open-Air Floral Canopy & Lawn Decorations',
        category: 'Lawn',
        src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80',
        description:
          'Bespoke outdoor stage drapery, floral walkways, and decorative lounge seating across the courtyard lawn.'
      },
      {
        id: 'lawn-gallery-4',
        title: 'Courtyard Ganesha Shrine & Traditional Ritual Grounds',
        category: 'Lawn',
        src: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1000&q=80',
        description:
          'Sanctified Ganesha temple situated within the landscaped courtyard for auspicious pre-wedding blessings.'
      }
    ]
  },
  {
    id: 'rooms',
    title: 'Rooms',
    tagline: 'Comfortable Air-Conditioned Guest Rooms & Bridal Suites with Lift Access',
    capacity: '6 Guest Rooms • Elevator Access',
    description: 'Six well-appointed air-conditioned guest rooms and bridal suites, including first-floor rooms with dedicated lift access.',
    overview:
      'Designed to give the bride, groom, elders, and out-of-town family members restful privacy throughout multi-day celebrations, our six air-conditioned guest rooms combine serene interiors with practical convenience. First-floor suites are seamlessly connected via an internal passenger elevator for effortless accessibility.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    specs: ['6 AC Guest Rooms', 'First-Floor Lift', 'Attached Modern Baths'],
    details: [
      { label: 'Total Rooms', value: '6 Air-Conditioned Suites & Rooms' },
      { label: 'Accessibility', value: 'First-Floor Rooms with Passenger Elevator' },
      { label: 'Bridal Readiness', value: 'Full-Length Mirrors & Dressing Area' },
      { label: 'Utilities', value: '24/7 Hot Water & 100% Power Backup' }
    ],
    highlights: [
      'Dedicated VIP bridal and groom preparation suites with ample dressing space',
      'Elevator connectivity ensuring comfortable access for senior citizens and guests',
      'Quiet acoustic insulation away from the main celebration floor for undisturbed rest',
      'Clean linens, attached hygienic restrooms, and round-the-clock housekeeping support'
    ],
    idealFor: ['Bridal & Groom Preparation', 'Overnight Family Stay', 'VIP Speaker Green Rooms', 'Multi-Day Wedding Guests'],
    galleryImages: [
      {
        id: 'rooms-gallery-1',
        title: 'Air-Conditioned VIP Bridal & Guest Suite Interior',
        category: 'Rooms',
        src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
        description:
          'Spacious climate-controlled guest room featuring warm ambient lighting, fresh linens, and quiet acoustic insulation.'
      },
      {
        id: 'rooms-gallery-2',
        title: 'Plush King Bedding & Restful Family Accommodation',
        category: 'Rooms',
        src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
        description:
          'Comfortable double beds with crisp upholstery designed for overnight family stays and wedding dignitaries.'
      },
      {
        id: 'rooms-gallery-3',
        title: 'Bridal Dressing Vanity, Wardrobe & Suite Amenities',
        category: 'Rooms',
        src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
        description:
          'Well-lit dressing mirrors, wardrobe storage, seating lounge, and 100% power backup for bridal makeup teams.'
      },
      {
        id: 'rooms-gallery-4',
        title: 'Executive Guest Suite with Modern Attached Bath',
        category: 'Rooms',
        src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
        description:
          'First-floor accommodation rooms accessible via passenger lift with 24/7 hot water and housekeeping service.'
      }
    ]
  },
  {
    id: 'dining-catering',
    title: 'Dining & Catering',
    tagline: 'Centralized AC Dining Hall with Buffet Setups & Vegetarian / Non-Vegetarian Kitchens',
    capacity: '300 Seated • 500 Floating',
    description: '300 seated guests, approximately 500 floating capacity, centralized HVAC dining hall with indoor veg & outdoor non-veg catering.',
    overview:
      'Hospitality is at the heart of every memorable South Indian celebration. Our fully air-conditioned dining hall seats 300 guests simultaneously and smoothly serves up to 500 floating diners per batch. Thoughtfully separated vegetarian indoor kitchens and outdoor non-vegetarian cooking zones uphold culinary traditions and strict hygiene standards.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    specs: ['300 Seated • 500 Floating', 'Centralized HVAC', 'Veg & Non-Veg Kitchens'],
    details: [
      { label: 'Dining Seating', value: '300 Seated Guests per Batch' },
      { label: 'Floating Capacity', value: 'Approx. 500 Floating Diners' },
      { label: 'Climate Control', value: 'Centralized Air-Conditioned Hall' },
      { label: 'Kitchen Setup', value: 'Pure Veg Indoor & Non-Veg Outdoor Cooking' }
    ],
    highlights: [
      'Spacious traditional banana-leaf seating layout or modern buffet counter configuration',
      'Dedicated indoor pure-vegetarian kitchen with commercial-grade ventilation and water supply',
      'Separate outdoor cooking zone specifically designed for non-vegetarian catering teams',
      'Hygienic handwash stations, smooth entry/exit crowd flow, and dedicated service passages'
    ],
    idealFor: ['Traditional Banana-Leaf Feasts', 'Grand Wedding Buffets', 'Corporate Luncheons', 'Live Counter Banquets'],
    galleryImages: [
      {
        id: 'dining-gallery-1',
        title: '300-Seat Centralized AC Dining Hall Arrangement',
        category: 'Dining & Catering',
        src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
        description:
          'Spacious air-conditioned dining hall accommodating 300 seated guests and 500 floating diners per batch.'
      },
      {
        id: 'dining-gallery-2',
        title: 'Grand Wedding & Corporate Buffet Counter Setup',
        category: 'Dining & Catering',
        src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80',
        description:
          'Elegantly chafed buffet counters and live food stations arranged for smooth guest circulation.'
      },
      {
        id: 'dining-gallery-3',
        title: 'Authentic Feast & Multi-Cuisine Food Presentation',
        category: 'Dining & Catering',
        src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80',
        description:
          'Traditional banana-leaf sadhya feasts and contemporary banquet culinary presentations prepared fresh on site.'
      },
      {
        id: 'dining-gallery-4',
        title: 'Hygienic Vegetarian & Non-Vegetarian Catering Facilities',
        category: 'Dining & Catering',
        src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
        description:
          'Dedicated indoor pure-vegetarian kitchen and separate outdoor non-vegetarian cooking zones with full catering support.'
      }
    ]
  },
  {
    id: 'open-terrace',
    title: 'Open Terrace',
    tagline: 'Breezy First-Floor Open Terrace for Twilight Celebrations & Lounges',
    capacity: 'First-Floor Open-Air Terrace',
    description: 'Spacious first-floor open terrace offering breezy panoramic views for evening gatherings, lounges, and photo sessions.',
    overview:
      'Elevated above the grounds on the first floor, our open terrace captures Palur’s peaceful evening breeze and scenic surroundings. Accessible via stairs and passenger lift, this versatile open-sky venue is a favorite for intimate twilight mixers, golden-hour portrait photography, cocktail lounges, and relaxed family conversations.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80',
    specs: ['Open-Sky First Floor', 'Lift Accessible', 'Scenic Evening Views'],
    details: [
      { label: 'Location', value: 'First-Floor Elevated Terrace' },
      { label: 'Access', value: 'Grand Staircase & Passenger Lift' },
      { label: 'Ambiance', value: 'Open-Air Breeze & Sunset Views' },
      { label: 'Setup Options', value: 'Lounge Seating, Live Counters & Photo Booths' }
    ],
    highlights: [
      'Generous open-air floor plan ideal for starlit evening receptions and sunset mixers',
      'Secure architectural parapet railing and ambient perimeter lighting throughout',
      'Direct proximity to the first-floor guest rooms and elevator lobby',
      'Flexible layout for acoustic music setups, coffee/chaat counters, and bridal portraits'
    ],
    idealFor: ['Sunset Mixers', 'Bridal & Couple Photoshoots', 'Intimate Evening Dinners', 'VIP Networking Lounges'],
    galleryImages: [
      {
        id: 'terrace-gallery-1',
        title: 'First-Floor Open-Sky Evening Terrace',
        category: 'Open Terrace',
        src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80',
        description: 'Breezy first-floor terrace accessible by passenger elevator for evening lounges and mixers.'
      }
    ]
  },
  {
    id: 'parking-security',
    title: 'Parking & Security',
    tagline: 'Structured Parking, Dual Gates, 24/7 CCTV & 100% Generator Backup',
    capacity: '30 Cars Parking • Dual Entry/Exit',
    description: 'Dedicated parking for approximately 30 cars, separate entry and exit gates, 24/7 CCTV surveillance, and 100% DG backup.',
    overview:
      'Every smooth event begins with stress-free arrival and complete peace of mind. PS Convention Center features organized on-premise parking for approximately 30 cars with separate entry and exit gates to eliminate traffic bottlenecks, supported by round-the-clock CCTV monitoring, trained security staff, and 100% diesel generator power backup.',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1000&q=80',
    specs: ['30 Car Parking Bays', 'Separate Entry & Exit', '24/7 CCTV & DG Backup'],
    details: [
      { label: 'On-Site Parking', value: 'Approx. 30 Dedicated Car Bays' },
      { label: 'Traffic Flow', value: 'Separate Entry & Exit Gates' },
      { label: 'Surveillance', value: '24/7 Multi-Angle CCTV Coverage' },
      { label: 'Power Continuity', value: '100% Heavy-Duty DG Backup' }
    ],
    highlights: [
      'Separate entry and exit gates designed for smooth VIP drop-offs and congestion-free departures',
      'Well-lit, demarcated parking bays close to the main portico and lift entrance',
      'Comprehensive CCTV camera network across entrances, hallways, dining areas, and parking',
      'Automatic changeover diesel generator ensuring uninterrupted AC, lighting, and audio'
    ],
    idealFor: ['Stress-Free Guest Arrivals', 'VIP & Bridal Car Drop-Offs', 'Corporate Delegations', 'Uninterrupted Full-Day Events'],
    galleryImages: [
      {
        id: 'parking-gallery-1',
        title: 'Organized Car Parking & Dual Entry/Exit Concourse',
        category: 'Parking & Security',
        src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1000&q=80',
        description: 'Dedicated on-site parking bays monitored by 24/7 CCTV cameras and security personnel.'
      }
    ]
  }
];

export const EVENTS = [
  {
    id: 'royal-weddings',
    title: 'Grand Weddings',
    desc: 'Grand Weddings',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'receptions',
    title: 'Royal Receptions',
    desc: 'Wedding Receptions',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'corporate-summits',
    title: 'Corporate Summits',
    desc: 'Corporate Summits & Conclaves',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'engagements',
    title: 'Engagement Ceremonies',
    desc: 'Engagement Ceremonies',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'traditional',
    title: 'Traditional Ceremonies',
    desc: 'Traditional Ceremonies & Poojas',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'anniversaries',
    title: 'Anniversary Galas',
    desc: 'Wedding Anniversaries',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'birthdays',
    title: 'Milestone Celebrations',
    desc: 'Birthday Celebrations',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'family-gatherings',
    title: 'Family Gatherings',
    desc: 'Family Gatherings',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
  }
];

export const SERVICES = [
  {
    icon: 'UtensilsCrossed',
    title: 'Catering Arrangements',
    description: 'Vegetarian indoor cooking and non-vegetarian outdoor cooking arrangements.',
  },
  {
    icon: 'Sparkles',
    title: 'Stage Decorations',
    description: 'Stage decoration through appointed companies, with other arrangements coordinated by clients.',
  },
  {
    icon: 'PackageCheck',
    title: 'Flexible Packages',
    description: 'Event pricing based on selected packages and requirements.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Security & Backup',
    description: 'CCTV surveillance, security facilities, and generator backup.',
  }
];

export const GALLERY_ITEMS = [
  // 1. Low Budget Plan – Hall
  {
    id: 1,
    title: 'Affordable Air-Conditioned Hall Setup',
    category: 'Low Budget Plan – Hall',
    image: lowBudgetHallImg,
    caption: 'Bright, climate-controlled hall setup for 150 seated and 250 floating guests.'
  },
  {
    id: 2,
    title: 'Intimate Ceremony Seating Arrangement',
    category: 'Low Budget Plan – Hall',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
    caption: 'Organized guest seating rows and compact floral stage for family milestones.'
  },
  // 2. High Budget Plan – Hall
  {
    id: 3,
    title: 'Upgraded Architectural Banquet Hall',
    category: 'High Budget Plan – Hall',
    image: highBudgetHallImg,
    caption: 'Expansive 400-seat banquet hall with sculpted chandeliers and marble flooring.'
  },
  {
    id: 4,
    title: 'Elegant Floral Mandap & Premium Seating',
    category: 'High Budget Plan – Hall',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    caption: 'Grand mandap decorations and premium seating arrangements for up to 650 floating guests.'
  },
  // 3. Premium Budget Plan – Hall
  {
    id: 5,
    title: 'Flagship Luxury Royal Ballroom',
    category: 'Premium Budget Plan – Hall',
    image: premiumHallImg,
    caption: 'Palatial 600-seat convention ballroom (1,000 floating) with coffered acoustic ceilings.'
  },
  {
    id: 6,
    title: 'Sophisticated Royal Stage & Crystal Lighting',
    category: 'Premium Budget Plan – Hall',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    caption: 'Elevated royal stage with HD LED display wall and luxury floral decoration.'
  },
  // 4. Lawn
  {
    id: 7,
    title: 'Manicured Courtyard Lawn & Greenery',
    category: 'Lawn',
    image: eventLawnImg,
    caption: 'Landscaped open-air event lawn anchored by our sanctified Ganesha temple.'
  },
  {
    id: 8,
    title: 'Outdoor Reception & Festoon Lawn Decorations',
    category: 'Lawn',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    caption: 'Evening string lighting, floral canopies, and open-air reception arrangements.'
  },
  // 5. Rooms
  {
    id: 9,
    title: 'VIP Bridal & Guest Suite Interiors',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80',
    caption: 'Six air-conditioned guest rooms with elevator access and attached modern bathrooms.'
  },
  {
    id: 10,
    title: 'Plush Guest Bedding & Dressing Amenities',
    category: 'Rooms',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80',
    caption: 'Restful overnight family accommodation with full-length dressing mirrors and 100% power backup.'
  },
  // 6. Dining & Catering
  {
    id: 11,
    title: '300-Seat Centralized AC Dining Hall',
    category: 'Dining & Catering',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    caption: 'Climate-controlled dining wing serving 300 seated and 500 floating guests per batch.'
  },
  {
    id: 12,
    title: 'Grand Buffet Setups & Catering Presentation',
    category: 'Dining & Catering',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=80',
    caption: 'Dedicated indoor vegetarian and outdoor non-vegetarian kitchens with buffet and banana-leaf service.'
  }
];

export const FAQS = [
  {
    q: 'How do I check available dates?',
    a: 'View the monthly calendar on this page. Available dates are highlighted in light green.'
  },
  {
    q: 'Does submitting an enquiry confirm my booking?',
    a: 'No. Submitting an enquiry does not confirm a booking. Our team reviews availability and requirements before confirming.'
  },
  {
    q: 'Can I request an alternative date?',
    a: 'Yes. An optional alternative date field is available in the booking enquiry form.'
  },
  {
    q: 'Are catering arrangements available?',
    a: 'Yes. Vegetarian indoor cooking and non-vegetarian outdoor cooking arrangements are available.'
  },
  {
    q: 'How are event packages priced?',
    a: 'Event pricing is based on selected packages, session timing, and requirements.'
  }
];

export const INITIAL_SAMPLE_BOOKINGS: StoredBooking[] = [
  {
    id: 'b-1',
    reference: 'PSC-CONF-2026-001',
    customerName: 'Senthil Nathan & Kavitha',
    phoneNumber: '+91 98401 23456',
    email: 'senthil.n@example.com',
    eventDate: '2026-11-12',
    session: 'FULL_DAY',
    eventType: 'Wedding',
    guestCount: 850,
    cateringPreference: 'VEGETARIAN',
    notes: 'Grand wedding reception and muhurtham ceremony',
    status: 'CONFIRMED',
    createdAt: '2026-10-15T10:00:00.000Z'
  },
  {
    id: 'b-2',
    reference: 'PSC-CONF-2026-002',
    customerName: 'Dr. Anand Kumar',
    phoneNumber: '+91 94440 98765',
    email: 'anand.k@example.com',
    eventDate: '2026-11-18',
    session: 'MORNING',
    eventType: 'Traditional Ceremony',
    guestCount: 400,
    cateringPreference: 'VEGETARIAN',
    notes: 'Sashtiabdhapoorthi pooja',
    status: 'CONFIRMED',
    createdAt: '2026-10-18T14:30:00.000Z'
  },
  {
    id: 'b-3',
    reference: 'PSC-CONF-2026-003',
    customerName: 'Vigneshwaran R',
    phoneNumber: '+91 97910 11223',
    email: 'vignesh.r@example.com',
    eventDate: '2026-11-26',
    session: 'FULL_DAY',
    eventType: 'Wedding',
    guestCount: 950,
    cateringPreference: 'NON_VEGETARIAN',
    notes: 'Wedding & evening reception',
    status: 'CONFIRMED',
    createdAt: '2026-10-19T09:15:00.000Z'
  },
  {
    id: 'b-4',
    reference: 'PSC-CONF-2026-004',
    customerName: 'Deepak & Harini',
    phoneNumber: '+91 91760 33445',
    email: 'deepak.h@example.com',
    eventDate: '2026-12-06',
    session: 'FULL_DAY',
    eventType: 'Wedding',
    guestCount: 800,
    cateringPreference: 'VEGETARIAN',
    notes: 'Muhurtham date wedding',
    status: 'CONFIRMED',
    createdAt: '2026-10-20T11:00:00.000Z'
  },
  {
    id: 'b-5',
    reference: 'PSC-CONF-2026-005',
    customerName: 'Chengalpattu Leadership Forum',
    phoneNumber: '+91 98840 55667',
    email: 'forum.cpt@example.com',
    eventDate: '2026-12-14',
    session: 'EVENING',
    eventType: 'Corporate Event',
    guestCount: 350,
    cateringPreference: 'DISCUSS_LATER',
    notes: 'Annual Corporate Leadership Conclave',
    status: 'CONFIRMED',
    createdAt: '2026-10-20T16:20:00.000Z'
  }
];

export const INITIAL_BLOCKED_DATES = [
  { date: '2026-11-05', reason: 'Annual Hall Deep Cleaning & HVAC Servicing' },
  { date: '2026-12-25', reason: 'Scheduled Maintenance' }
];

export const INITIAL_SAMPLE_ENQUIRIES = [
  { date: '2026-11-22', session: 'FULL_DAY', customerName: 'Rajesh Sharma', eventType: 'Engagement' },
  { date: '2026-12-10', session: 'EVENING', customerName: 'Priya Sundaram', eventType: 'Birthday' }
];
