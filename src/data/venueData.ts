import { DayAvailability, SessionSlot, StoredBooking } from '../types/booking';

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
    landmark: '10 Minutes from Chengalpattu & 10 km from Walajabad',
    landmarks: [
      { name: 'Melachery Bus Stand', distance: '1.2 km', duration: '3 mins' },
      { name: 'Palur Railway Station', distance: '2.5 km', duration: '6 mins' },
      { name: 'Walajabad Junction', distance: '10 km', duration: '15 mins' },
      { name: 'Chengalpattu Junction', distance: '10 mins', duration: '10 mins' },
      { name: 'Palur Police Station', distance: '1.5 km', duration: '4 mins' },
      { name: 'Chennai International Airport (MAA)', distance: '48 km', duration: '55 mins' },
    ],
  },
  contact: {
    phone: '9384691753',
    altPhone: '+91 93846 91753',
    email: 'enquiry@psconventioncenter.com',
    hours: 'Daily: 8:00 AM – 9:00 PM IST',
  },
  stats: [
    { value: '600+ Seats', label: 'Venue Seating Capacity', unit: 'Seats' },
    { value: '3', label: 'Convention Halls', unit: 'Halls' },
    { value: '300', label: 'Dining Seating', unit: 'Seats' },
    { value: '6', label: 'Guest Rooms', unit: 'Rooms' },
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
    title: 'Main Hall (Hall 1)',
    dropdownLabel: 'Main Hall (Hall 1)',
    hallName: 'Main Hall (Hall 1)',
    tierLabel: 'Main Convention Hall',
    tagline: 'Thoughtfully Designed Air-Conditioned Convention Hall for Grand Weddings, Family Milestones & Corporate Events',
    capacity: '600+ Seats',
    description:
      'A spacious, well-maintained air-conditioned convention hall crafted for weddings, receptions, poojas, and family celebrations with spotless comfort and refined hospitality.',
    packageOverview:
      'Main Hall (Hall 1) at PS Convention Center offers a refined, pillarless air-conditioned convention environment with 600+ Seats venue capacity. Designed with warm recessed lighting, crisp acoustics, and direct connectivity to our air-conditioned dining wing and guest suites, it ensures dependable comfort, spotless hygiene, and seamless event support for every celebration.',
    image: '/assets/aistudio/main_hall_5ffe1602.jpeg',
    secondaryImages: [],
    galleryImages: [
      {
        id: 'hall-1-img-1',
        title: 'Main Hall (Hall 1) Air-Conditioned Setup',
        category: 'Main Hall (Hall 1)',
        src: '/assets/aistudio/main_hall_5ffe1602.jpeg',
        description:
          'Bright, climate-controlled main convention hall designed for celebrations with 600+ Seats capacity.'
      }
    ],
    facilities: [
      'Air-conditioned pillarless convention hall with 600+ Seats venue capacity',
      'Warm recessed interior lighting and unobstructed visibility toward the stage',
      'Dedicated ceremonial stage and podium ready for custom floral decor',
      'Integrated PA sound system for announcements, rituals, and speeches',
      'Direct access to the air-conditioned dining hall and dedicated veg & non-veg kitchens',
      'On-premise car parking for 30 cars with separate entry and exit gates',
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
        title: 'Security & Backup',
        description: '24/7 CCTV surveillance, on-site security facilities, and 100% generator backup for uninterrupted air conditioning and lighting.'
      }
    ],
    benefits: [],
    specifications: [
      { label: 'Hall Name', value: 'Main Hall (Hall 1)' },
      { label: 'Seating Capacity', value: '600+ Seats' },
      { label: 'Climate Control', value: 'Full Centralized Air-Conditioning' },
      { label: 'Stage & Audio', value: 'Ceremonial Stage, Podium & PA Sound System' },
      { label: 'Catering Access', value: 'Indoor Vegetarian & Outdoor Non-Vegetarian Kitchens' },
      { label: 'Power & Security', value: '100% DG Power Backup & 24/7 CCTV Surveillance' }
    ],
    idealFor: ['Wedding Functions', 'Engagements', 'Birthday Celebrations', 'Naming Ceremonies', 'Traditional & Cultural Ceremonies']
  },
  {
    id: 'high-budget-plan',
    title: 'Hall 2',
    dropdownLabel: 'Hall 2',
    hallName: 'Hall 2',
    tierLabel: 'Grand Banquet Hall',
    tagline: 'Expansive Architectural Banquet Hall for Traditional Weddings, Receptions & Corporate Gatherings',
    capacity: '600+ Seats',
    description:
      'An expansive architectural banquet hall featuring sculpted chandeliers, marble flooring, and a stately ceremonial stage designed for weddings, receptions, and executive meetings.',
    packageOverview:
      'Hall 2 is tailored for grand family celebrations, traditional weddings, receptions, and corporate conclaves within our 600+ Seats convention venue. Featuring centralized HVAC climate control, chandelier illumination, a stately floral mandap stage, and bridal green rooms, Hall 2 connects directly to our air-conditioned dining hall and manicured courtyard lawn.',
    image: '/assets/aistudio/another_hall_a99f6721.jpeg',
    secondaryImages: [],
    galleryImages: [
      {
        id: 'hall-2-img-1',
        title: 'Hall 2 Architectural Banquet Interior',
        category: 'Hall 2',
        src: '/assets/aistudio/another_hall_a99f6721.jpeg',
        description:
          'Spacious architectural banquet hall featuring sculpted chandeliers, centralized HVAC cooling, and polished marble floors.'
      }
    ],
    facilities: [
      'Architectural banquet hall within our 600+ Seats convention venue',
      'Centralized HVAC climate control and sculpted chandelier illumination',
      'Polished marble flooring with unobstructed pillarless sightlines',
      'Grand floral mandap stage ready for traditional wedding rituals and receptions',
      'Dedicated air-conditioned bridal green rooms and 6 guest rooms with passenger elevator',
      'Direct connectivity to the centralized AC dining hall and open-air courtyard lawn',
      'Dedicated parking for 30 cars, dual entry/exit gates, 24/7 CCTV & 100% DG backup'
    ],
    includedServices: [
      {
        title: 'Catering Arrangements',
        description: 'Seamless access to vegetarian indoor cooking and non-vegetarian outdoor cooking arrangements with AC dining hall support.'
      },
      {
        title: 'Stage Decorations',
        description: 'Grand mandap and stage decoration through appointed companies, with additional arrangements coordinated by clients.'
      },
      {
        title: 'Security & Backup',
        description: '24/7 multi-angle CCTV surveillance, dedicated security staff, and 100% diesel generator backup.'
      }
    ],
    benefits: [],
    specifications: [
      { label: 'Hall Name', value: 'Hall 2' },
      { label: 'Seating Capacity', value: '600+ Seats' },
      { label: 'Climate & Lighting', value: 'Centralized HVAC & Sculpted Chandelier Illumination' },
      { label: 'Stage & Suites', value: 'Grand Floral Mandap Stage & Bridal Green Rooms' },
      { label: 'Venue Connectivity', value: 'Direct Access to AC Dining Hall & Courtyard Lawn' },
      { label: 'Power & Security', value: '100% DG Power Backup, Dual Gates & 24/7 CCTV' }
    ],
    idealFor: ['Traditional Weddings', 'Grand Receptions', 'Corporate Events', 'Engagement Ceremonies', 'Anniversary Celebrations']
  },
  {
    id: 'premium-budget-plan',
    title: 'Hall 3',
    dropdownLabel: 'Hall 3',
    hallName: 'Hall 3',
    tierLabel: 'Conference & Convention Hall',
    tagline: 'Versatile Climate-Controlled Convention Hall for Royal Weddings, Corporate Conferences, Expos & Gala Receptions',
    capacity: '600+ Seats',
    description:
      'A distinguished convention space featuring refined acoustic ceilings, architectural lighting, HD LED stage backdrop readiness, and VIP suite access for weddings and corporate expos.',
    packageOverview:
      'Hall 3 brings together refined architectural scale and modern convention infrastructure at PS Convention Center. Supporting our 600+ Seats venue capacity with centralized HVAC, acoustic ceiling engineering, an elevated stage with HD LED display readiness, and convenient elevator access to our 6 air-conditioned guest rooms, Hall 3 excels for both ceremonial celebrations and executive summits.',
    image: '/assets/aistudio/conference_ab30ba59.jpeg',
    secondaryImages: [],
    galleryImages: [
      {
        id: 'hall-3-img-1',
        title: 'Hall 3 Convention & Conference Interior',
        category: 'Hall 3',
        src: '/assets/aistudio/conference_ab30ba59.jpeg',
        description:
          'Pillarless convention hall with coffered acoustic ceilings and centralized climate control.'
      }
    ],
    facilities: [
      'Distinguished convention hall supporting our 600+ Seats venue seating capacity',
      'Flagship centralized HVAC climate control and acoustic ceiling design',
      'Wide elevated stage equipped with HD LED display wall readiness',
      'Architectural lighting and unobstructed pillarless sightlines across the auditorium',
      'Priority passenger elevator access to 6 air-conditioned guest rooms and bridal suites',
      'Full access to centralized AC dining hall, indoor veg & outdoor non-veg kitchens',
      'Dedicated parking for 30 cars with separate entry/exit gates, 24/7 CCTV & 100% DG backup'
    ],
    includedServices: [
      {
        title: 'Catering Arrangements',
        description: 'Full dining support with separate indoor vegetarian and outdoor non-vegetarian cooking facilities.'
      },
      {
        title: 'Stage Decorations',
        description: 'Bespoke mandap and stage decoration through appointed companies, enhanced by the integrated HD LED display backdrop.'
      },
      {
        title: 'Security & Backup',
        description: '24/7 CCTV camera coverage, dedicated security personnel, separate entry/exit gates, and 100% heavy-duty generator backup.'
      }
    ],
    benefits: [],
    specifications: [
      { label: 'Hall Name', value: 'Hall 3' },
      { label: 'Seating Capacity', value: '600+ Seats' },
      { label: 'Climate & Acoustics', value: 'Centralized HVAC & Coffered Acoustic Ceiling' },
      { label: 'Stage & Visuals', value: 'Elevated Stage with HD LED Display Wall Readiness' },
      { label: 'Suites & Access', value: '6 AC Guest Rooms & Passenger Elevator Access' },
      { label: 'Power & Security', value: '100% DG Power Backup & 24/7 CCTV Surveillance' }
    ],
    idealFor: ['Grand Weddings', 'Exhibitions', 'Corporate Events', 'Institutional Events', 'Entertainment Events']
  }
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'hall-3',
    title: 'Hall',
    tagline: 'Three Distinct Air-Conditioned Convention Halls for Every Scale & Celebration',
    capacity: 'Main Hall (Hall 1) • Hall 2 • Hall 3',
    description:
      'Three versatile air-conditioned convention halls with refined acoustics, tailored seating, and 100% power backup.',
    overview:
      'PS Convention Center offers three thoughtfully designed halls to suit every celebration and corporate event. From intimate family functions to grand weddings and large-scale expos, enjoy AC comfort, refined acoustics, and uninterrupted power backup.',
    image: '/assets/aistudio/main_hall_5ffe1602.jpeg',
    specs: ['3 Dedicated Halls', '600+ Seats', 'Centralized HVAC'],
    details: [
      { label: 'Available Halls', value: 'Main Hall (Hall 1), Hall 2 & Hall 3' },
      { label: 'Seating Capacity', value: '600+ Seats' },
      { label: 'Climate Control', value: 'Full Centralized HVAC' },
      { label: 'Power Backup', value: '100% Uninterrupted DG Support' }
    ],
    highlights: [
      'Three distinct convention halls tailored to intimate, grand, and flagship celebrations',
      'Pillarless sightlines with elevated ceremonial stages and floral mandap readiness',
      'High-definition LED backdrop support and integrated acoustic sound distribution',
      'Direct access to the air-conditioned dining hall, guest rooms, and elevator'
    ],
    idealFor: ['Grand Weddings', 'Royal Receptions', 'Corporate Summits & Expos', 'Engagements & Family Functions'],
    galleryImages: [
      ...HALL_PACKAGES[0].galleryImages,
      ...HALL_PACKAGES[1].galleryImages,
      ...HALL_PACKAGES[2].galleryImages,
    ],
    hallTiers: [
      {
        id: 'low-budget-hall',
        packageSlug: 'low-budget-plan',
        name: 'Main Hall (Hall 1)',
        planTitle: 'Main Hall (Hall 1)',
        tierLabel: 'Main Convention Hall',
        capacity: '600+ Seats',
        description:
          'Spacious air-conditioned hall setup with comfortable seating arrangements, warm recessed interior lighting, and a dedicated ceremonial stage for family milestones.',
        image: '/assets/aistudio/main_hall_5ffe1602.jpeg',
        features: [
          '600+ Seats venue seating capacity',
          'Full air-conditioning & warm recessed lighting',
          'Dedicated ceremonial stage & podium',
          'PA sound system & 100% generator backup'
        ],
        idealFor: 'Wedding Functions, Engagements, Birthdays & Family Celebrations'
      },
      {
        id: 'high-budget-hall',
        packageSlug: 'high-budget-plan',
        name: 'Hall 2',
        planTitle: 'Hall 2',
        tierLabel: 'Grand Banquet Hall',
        capacity: '600+ Seats',
        description:
          'Architectural banquet hall interiors featuring sculpted chandeliers, elegant stage decorations, marble flooring, and premium seating arrangements for weddings and receptions.',
        image: '/assets/aistudio/another_hall_a99f6721.jpeg',
        features: [
          '600+ Seats venue seating capacity',
          'Centralized HVAC & chandelier illumination',
          'Grand floral mandap stage & bridal green rooms',
          'Direct connectivity to dining hall & courtyard lawn'
        ],
        idealFor: 'Traditional Weddings, Grand Receptions & Corporate Seminars'
      },
      {
        id: 'premium-hall',
        packageSlug: 'premium-budget-plan',
        name: 'Hall 3',
        planTitle: 'Hall 3',
        tierLabel: 'Conference & Convention Hall',
        capacity: '600+ Seats',
        description:
          'Distinguished convention hall interiors showcasing sophisticated stage decoration, architectural lighting, integrated HD LED wall readiness, and premium event arrangements.',
        image: '/assets/aistudio/conference_ab30ba59.jpeg',
        features: [
          '600+ Seats venue seating capacity',
          'Centralized HVAC & acoustic ceiling design',
          'Wide elevated stage with HD LED display wall readiness',
          'Elevator access, 6 guest rooms & dedicated parking'
        ],
        idealFor: 'Grand Weddings, Exhibitions, Corporate Events & Gala Receptions'
      }
    ]
  },
  {
    id: 'lawn',
    title: 'Lawn',
    tagline: 'Manicured Open-Air Courtyard Lawn, Lush Greenery & Outdoor Event Decorations',
    capacity: 'Open-Air Courtyard',
    description:
      'Lush landscaped open-air lawn and scenic courtyard illuminated with warm evening lighting for outdoor receptions.',
    overview:
      'Nestled gracefully between the main convention spaces, our manicured open-air lawn blends serene greenery with traditional South Indian warmth. Illuminated with warm evening string lights, the lawn creates an unforgettable setting for twilight receptions, outdoor stalls, and auspicious pre-wedding rituals.',
    image: '/assets/aistudio/lawn_56d8f71a.jpeg',
    specs: ['Manicured Event Lawn', 'Open-Air Courtyard', 'Evening Lighting'],
    details: [
      { label: 'Setting', value: 'Landscaped Open-Air Courtyard' },
      { label: 'Outdoor Setup', value: 'Reception Seating & Live Food Stalls' },
      { label: 'Lighting', value: 'Warm Overhead Festoon & Architectural Uplights' }
    ],
    highlights: [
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
        src: '/assets/aistudio/lawn_56d8f71a.jpeg',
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
    capacity: '6 Air-Conditioned Rooms • Elevator Access',
    description:
      'Six well-appointed air-conditioned guest rooms and bridal suites featuring modern baths and dedicated lift access.',
    overview:
      'Designed to give the bride, groom, elders, and out-of-town family members restful privacy throughout multi-day celebrations, our 6 Air-Conditioned Rooms combine serene interiors with practical convenience. First-floor suites are seamlessly connected via an internal passenger elevator for effortless accessibility.',
    image: '/assets/aistudio/rooms_8103a392.jpeg',
    specs: ['6 Air-Conditioned Rooms', 'First-Floor Lift', 'Attached Modern Baths'],
    details: [
      { label: 'Total Rooms', value: '6 Air-Conditioned Rooms' },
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
        src: '/assets/aistudio/rooms_8103a392.jpeg',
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
    capacity: 'Centralized AC Dining Hall',
    description:
      'Centralized air-conditioned dining hall with buffet setups and separate indoor veg and outdoor non-veg kitchens.',
    overview:
      'Hospitality is at the heart of every memorable South Indian celebration. Our fully air-conditioned dining hall is designed for smooth batch service across banana-leaf feasts and grand buffets. Thoughtfully separated vegetarian indoor kitchens and outdoor non-vegetarian cooking zones uphold culinary traditions and strict hygiene standards.',
    image: '/assets/aistudio/dining_area_6af1360e.jpeg',
    specs: ['Centralized AC Dining', 'Centralized HVAC', 'Veg & Non-Veg Kitchens'],
    details: [
      { label: 'Dining Style', value: 'Traditional Banana-Leaf & Modern Buffets' },
      { label: 'Climate Control', value: 'Centralized Air-Conditioned Hall' },
      { label: 'Kitchen Setup', value: 'Pure Veg Indoor & Non-Veg Outdoor Cooking' },
      { label: 'Venue Capacity', value: '600+ Seats' }
    ],
    highlights: [
      'Spacious traditional banana-leaf seating layout or modern buffet counter configuration',
      'Dedicated indoor pure-vegetarian kitchen with commercial-grade ventilation and water supply',
      'Separate outdoor cooking zone specifically designed for non-vegetarian catering teams',
      'Hygienic handwash stations, smooth entry/exit crowd flow, and dedicated service passages'
    ],
    idealFor: ['Traditional Banana-Leaf Feasts', 'Grand Wedding Buffets', 'Corporate Dining', 'Live Counter Banquets'],
    galleryImages: [
      {
        id: 'dining-gallery-1',
        title: 'Centralized AC Dining Hall Arrangement',
        category: 'Dining & Catering',
        src: '/assets/aistudio/dining_area_6af1360e.jpeg',
        description:
          'Spacious air-conditioned dining hall arranged for comfortable batch dining and buffet service.'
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
    title: 'Courtyard',
    tagline: 'Breezy Open-Air Courtyard for Twilight Celebrations & Lounges',
    capacity: 'Open-Air Courtyard',
    description: 'Spacious open-air courtyard offering breezy panoramic views for evening gatherings, lounges, and photo sessions.',
    overview:
      'Designed as an inviting open-air sanctuary within the venue grounds, our courtyard captures Palur’s peaceful evening breeze and scenic surroundings. This versatile open-sky space is a favorite for intimate twilight mixers, golden-hour portrait photography, cocktail lounges, and relaxed family conversations.',
    image: '/assets/aistudio/cortyard_b3a54104.jpeg',
    specs: ['Open-Sky Courtyard', 'Easy Hall Access', 'Scenic Evening Views'],
    details: [
      { label: 'Location', value: 'Open-Air Venue Courtyard' },
      { label: 'Access', value: 'Direct Hall & Walkway Connectivity' },
      { label: 'Ambiance', value: 'Open-Air Breeze & Sunset Views' },
      { label: 'Setup Options', value: 'Lounge Seating, Live Counters & Photo Booths' }
    ],
    highlights: [
      'Generous open-air floor plan ideal for starlit evening receptions and sunset mixers',
      'Architectural perimeter design and ambient lighting throughout',
      'Seamless proximity to the main convention halls and guest suites',
      'Flexible layout for acoustic music setups, coffee/chaat counters, and bridal portraits'
    ],
    idealFor: ['Sunset Mixers', 'Bridal & Couple Photoshoots', 'Intimate Evening Dinners', 'VIP Networking Lounges'],
    galleryImages: [
      {
        id: 'terrace-gallery-1',
        title: 'Open-Sky Evening Courtyard',
        category: 'Courtyard',
        src: '/assets/aistudio/cortyard_b3a54104.jpeg',
        description: 'Breezy open-air courtyard for evening lounges, family gatherings, and mixers.'
      }
    ]
  },
  {
    id: 'parking-security',
    title: 'Parking & Security',
    tagline: 'Structured Parking, Dual Gates, 24/7 CCTV & 100% Generator Backup',
    capacity: '30 Cars Parking • Dual Entry/Exit',
    description:
      'Dedicated parking for 30 cars with separate entry and exit gates, 24/7 CCTV surveillance, and 100% power backup.',
    overview:
      'Every smooth event begins with stress-free arrival and complete peace of mind. PS Convention Center features organized on-premise parking for approximately 30 cars with separate entry and exit gates to eliminate traffic bottlenecks, supported by round-the-clock CCTV monitoring, trained security staff, and 100% diesel generator power backup.',
    image: '/assets/aistudio/eagle_eye_view_of_centre_2fb49282.jpeg',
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
        src: '/assets/aistudio/eagle_eye_view_of_centre_2fb49282.jpeg',
        description: 'Dedicated on-site parking bays monitored by 24/7 CCTV cameras and security personnel.'
      }
    ]
  }
];

export const EVENTS = [
  {
    id: 'wedding-functions',
    title: 'Wedding Functions',
    desc: 'Wedding Functions',
    image: '/assets/aistudio/wedding.jpg_3766f0a7.jpeg',
    imagePosition: 'object-center',
  },
  {
    id: 'birthday-celebrations',
    title: 'Birthday Celebrations',
    desc: 'Birthday Celebrations',
    image: '/assets/aistudio/birthday_celebrations_86113851.jpeg',
    imagePosition: 'object-center',
  },
  {
    id: 'corporate-events',
    title: 'Corporate Events',
    desc: 'Corporate Events',
    image: '/assets/aistudio/conference_ab30ba59.jpeg',
    imagePosition: 'object-center',
  },
  {
    id: 'traditional-cultural',
    title: 'Traditional & Cultural Ceremonies',
    desc: 'Traditional & Cultural Ceremonies',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    imagePosition: 'object-top',
  },
  {
    id: 'religious-functions',
    title: 'Religious Functions',
    desc: 'Religious Functions',
    image: '/assets/aistudio/religious_functions_f4ef45d3.jpeg',
    imagePosition: 'object-top',
  },
  {
    id: 'exhibitions',
    title: 'Exhibitions',
    desc: 'Exhibitions',
    image: '/assets/aistudio/exhibitions_063eae91.jpeg',
    imagePosition: 'object-center',
  },
  {
    id: 'institutional-events',
    title: 'Institutional Events',
    desc: 'Institutional Events',
    image: '/assets/aistudio/Institutional_events_6701924a.jpeg',
    imagePosition: 'object-top',
  },
  {
    id: 'entertainment-events',
    title: 'Entertainment Events',
    desc: 'Entertainment Events',
    image: '/assets/aistudio/entertainment_events_72fc029a.jpeg',
    imagePosition: 'object-top',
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
  // 1. Main Hall (Hall 1)
  {
    id: 1,
    title: 'Main Hall (Hall 1) Air-Conditioned Setup',
    category: 'Main Hall (Hall 1)',
    image: '/assets/aistudio/main_hall_5ffe1602.jpeg',
    caption: 'Bright, climate-controlled convention hall supporting 600+ Seats venue capacity.'
  },
  {
    id: 2,
    title: 'Padmasena Convention Centre Facade',
    category: 'Main Hall (Hall 1)',
    image: '/assets/aistudio/front_view_realistic_05b715ce.jpeg',
    caption: 'Welcoming architectural exterior and organized event entrance in Palur Village.'
  },
  // 2. Hall 2
  {
    id: 3,
    title: 'Hall 2 Architectural Banquet Hall',
    category: 'Hall 2',
    image: '/assets/aistudio/another_hall_a99f6721.jpeg',
    caption: 'Expansive banquet hall with sculpted chandeliers and marble flooring.'
  },
  {
    id: 4,
    title: 'Open-Air Courtyard & Lounge',
    category: 'Hall 2',
    image: '/assets/aistudio/cortyard_b3a54104.jpeg',
    caption: 'Grand mandap decorations and connected open-air courtyard spaces.'
  },
  // 3. Hall 3
  {
    id: 5,
    title: 'Hall 3 Convention & Conference Hall',
    category: 'Hall 3',
    image: '/assets/aistudio/conference_ab30ba59.jpeg',
    caption: 'Pillarless convention hall with coffered acoustic ceilings and centralized AC.'
  },
  {
    id: 6,
    title: 'Aerial Campus View',
    category: 'Hall 3',
    image: '/assets/aistudio/eagle_eye_view_of_centre_2fb49282.jpeg',
    caption: 'Complete campus layout with convention halls, manicured lawn, and parking.'
  },
  // 4. Lawn
  {
    id: 7,
    title: 'Manicured Courtyard Lawn & Greenery',
    category: 'Lawn',
    image: '/assets/aistudio/lawn_56d8f71a.jpeg',
    caption: 'Landscaped open-air event lawn for outdoor celebrations.'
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
    image: '/assets/aistudio/rooms_8103a392.jpeg',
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
    title: 'Centralized AC Dining Hall',
    category: 'Dining & Catering',
    image: '/assets/aistudio/dining_area_6af1360e.jpeg',
    caption: 'Climate-controlled dining wing designed for comfortable feasts and buffet service.'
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
