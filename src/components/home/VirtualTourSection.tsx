import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Compass,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Sun,
  Moon,
  Sunset,
  Eye,
  Users,
  Ruler,
  Layers,
  CheckCircle2,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  Info,
  X,
  Move,
  ZoomIn,
  ZoomOut,
  Navigation,
  Camera,
  AlertCircle,
} from 'lucide-react';

import panoMandapamHallImg from '@/src/assets/images/demo_pano_mandapam_hall_1795873233921.jpg';
import panoDiningHallImg from '@/src/assets/images/demo_pano_dining_hall_1795873232093.jpg';
import panoTempleCourtyardImg from '@/src/assets/images/demo_pano_temple_courtyard_1795873234674.jpg';
import panoSkyTerraceImg from '@/src/assets/images/demo_pano_sky_terrace_1795873236304.jpg';
import panoGrandFacadeImg from '@/src/assets/images/demo_pano_grand_facade_1795873237082.jpg';

type SpaceId =
  | 'grand-hall'
  | 'dining-hall'
  | 'temple-courtyard'
  | 'open-terrace'
  | 'entrance-facade';

interface Hotspot {
  id: string;
  label: string;
  description: string;
  spec: string;
  /** Spherical angles in degrees: yaw (horizontal -180 to 180, 0 = front center), pitch (vertical -60 to 60) */
  yaw: number;
  pitch: number;
  type: 'feature' | 'navigate';
  targetSpaceId?: SpaceId;
}

interface TourSpace {
  id: SpaceId;
  name: string;
  shortName: string;
  tagline: string;
  capacity: string;
  dimensions: string;
  ceilingHeight: string;
  floorLevel: string;
  description: string;
  highlights: string[];
  panoramaImage: string;
  demoCaption: string;
  initialYaw: number;
  initialPitch: number;
  zenithColor: string;
  nadirColor: string;
  hotspots: Hotspot[];
}

const TOUR_SPACES: TourSpace[] = [
  {
    id: 'grand-hall',
    name: 'Main Grand Convention Hall',
    shortName: 'Main Mandapam Hall',
    tagline: 'Pillarless Royal Kalyana Mandapam & Stage',
    capacity: '600 Seated / 1,200 Floating',
    dimensions: '110 ft × 65 ft (7,150 Sq.Ft.)',
    ceilingHeight: '24 ft Coffered Acoustic Ceiling',
    floorLevel: 'Ground Floor — East Wing',
    description:
      'Experience our flagship air-conditioned convention hall featuring a grand 40-ft wedding mandapam stage, Italian Bottochino marble flooring, crystal chandeliers, and unobstructed sightlines across every row.',
    highlights: [
      '40 ft × 18 ft elevated royal stage with carved golden mandap backdrop',
      '6 custom crystal chandeliers with dimmable warm LED cove lighting',
      'Pillarless structural span for 100% unobstructed ceremony photography',
      'Adjacent air-conditioned bridal & groom green rooms with direct stage access',
    ],
    panoramaImage: panoMandapamHallImg,
    demoCaption:
      'Demo 360° Preview — Sample Grand Wedding Mandapam Hall Environment (Actual Venue Photo Coming Soon)',
    initialYaw: 0,
    initialPitch: 2,
    zenithColor: '#3d2814',
    nadirColor: '#4c3824',
    hotspots: [
      {
        id: 'mandap-stage',
        label: 'Royal Mandap Stage',
        description:
          'Elevated 40-ft ceremonial stage featuring ornate golden mandap pillars, fresh floral drapes, and dedicated bridal entry ramps.',
        spec: '40 ft × 18 ft • 3.5 ft Elevation',
        yaw: 0,
        pitch: 4,
        type: 'feature',
      },
      {
        id: 'chandelier-array',
        label: 'Crystal Chandelier Array',
        description:
          'Six custom multi-tiered crystal chandeliers recessed into acoustic coffered ceiling bays with warm 2700K-4000K dimmable lighting.',
        spec: '6 Units • Dimmable Warm LED',
        yaw: -22,
        pitch: 28,
        type: 'feature',
      },
      {
        id: 'vip-seating',
        label: 'Banquet Seating & Red Carpet Aisle',
        description:
          'Plush ivory-and-gold cushioned banquet chairs arranged along a grand ceremonial red-carpet processional aisle.',
        spec: '600 Cushioned Banquet Seats',
        yaw: 28,
        pitch: -14,
        type: 'feature',
      },
      {
        id: 'ac-gallery',
        label: 'Upper Viewing Gallery & HVAC',
        description:
          'Mezzanine architectural arcade concealing centralized VRF air-conditioning diffusers for whisper-quiet cooling.',
        spec: '80 TR Centralized VRF HVAC',
        yaw: -55,
        pitch: 12,
        type: 'feature',
      },
      {
        id: 'nav-to-dining',
        label: 'Go to Dining Hall',
        description:
          'Navigate directly to the adjacent Ground-Floor Royal Banquet Dining Hall.',
        spec: 'Connected via South Corridor',
        yaw: 82,
        pitch: -4,
        type: 'navigate',
        targetSpaceId: 'dining-hall',
      },
      {
        id: 'nav-to-courtyard',
        label: 'Go to Temple Courtyard',
        description:
          'Step outside to the serene Ganesha Temple & landscaped courtyard lawn.',
        spec: 'East Ceremonial Exit',
        yaw: -85,
        pitch: -4,
        type: 'navigate',
        targetSpaceId: 'temple-courtyard',
      },
    ],
  },
  {
    id: 'dining-hall',
    name: 'Royal Banquet Dining Hall',
    shortName: 'Dining Hall',
    tagline: 'Spacious Feast Hall & Multi-Counter Buffet Zone',
    capacity: '300 Guests Per Batch',
    dimensions: '95 ft × 55 ft (5,225 Sq.Ft.)',
    ceilingHeight: '18 ft Hygienic Coffered Ceiling',
    floorLevel: 'Ground Floor — South Wing',
    description:
      'Designed for seamless traditional banana-leaf sadhya service as well as contemporary multi-cuisine buffets, with wide service aisles, gleaming marble floors, and dedicated hand-wash lounges.',
    highlights: [
      'Traditional parallel rows & cluster banquet table configurations',
      '60-ft granite buffet counter zone with warm chafing dish power points',
      'Direct service corridor from the 2,500 Sq.Ft. commercial kitchen',
      'Separate pure-vegetarian & multi-cuisine preparation bays',
    ],
    panoramaImage: panoDiningHallImg,
    demoCaption:
      'Demo 360° Preview — Sample Banquet & Traditional Leaf-Service Dining Hall (Actual Venue Photo Coming Soon)',
    initialYaw: 0,
    initialPitch: 0,
    zenithColor: '#4a3923',
    nadirColor: '#574631',
    hotspots: [
      {
        id: 'dining-rows',
        label: 'Traditional Leaf-Service Rows',
        description:
          'Long banquet tables dressed in crisp ivory linens with traditional banana-leaf and brass service settings and 6-ft service aisles.',
        spec: '300 Seats / Batch • 6 ft Aisles',
        yaw: 0,
        pitch: -14,
        type: 'feature',
      },
      {
        id: 'buffet-line',
        label: 'Live Buffet & Chafing Counter',
        description:
          'Black galaxy granite buffet counter with integrated induction warmers, overhead heat lamps, and live dosa/chaat stations.',
        spec: '60 ft Continuous Buffet Line',
        yaw: 55,
        pitch: -6,
        type: 'feature',
      },
      {
        id: 'garden-windows',
        label: 'Arched Courtyard Windows',
        description:
          'Expansive arched acoustic glass windows overlooking the lush venue gardens while maintaining cool indoor climate control.',
        spec: 'Double-Glazed Acoustic Arches',
        yaw: -52,
        pitch: 4,
        type: 'feature',
      },
      {
        id: 'nav-dining-to-hall',
        label: 'Return to Main Mandapam Hall',
        description:
          'Head back into the Main Grand Convention Hall via the grand interconnecting foyer.',
        spec: 'North Foyer Entrance',
        yaw: -15,
        pitch: 4,
        type: 'navigate',
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-dining-to-terrace',
        label: 'Go to Sky Terrace',
        description:
          'Take the guest elevator up to the First-Floor Open Sky Terrace.',
        spec: 'First Floor Level',
        yaw: 110,
        pitch: 2,
        type: 'navigate',
        targetSpaceId: 'open-terrace',
      },
    ],
  },
  {
    id: 'temple-courtyard',
    name: 'Ganesha Temple & Courtyard',
    shortName: 'Temple Courtyard',
    tagline: 'Auspicious Ganesha Shrine & Open-Air Lawn',
    capacity: '250 Guests (Muhurtham & Rituals)',
    dimensions: '85 ft × 75 ft Landscaped Courtyard',
    ceilingHeight: 'Open to Sky with Sacred Gopuram',
    floorLevel: 'Ground Floor — North-East Vastu Corner',
    description:
      'Positioned in the auspicious North-East corner, our carved granite Ganesha shrine and manicured lawn provide a serene setting for pre-wedding pujas, Kashi Yatra processions, and family portraits.',
    highlights: [
      'Traditional Dravidian-style granite Ganesha shrine with brass deepam lamps',
      'Natural stone pradakshina pathway and lotus courtyard',
      'Manicured lawn bordered by royal palms & warm bollard lighting',
      'Covered classical colonnade walkway connecting directly to the main foyer',
    ],
    panoramaImage: panoTempleCourtyardImg,
    demoCaption:
      'Demo 360° Preview — Sample Ganesha Shrine & Venue Courtyard Lawn (Actual Venue Photo Coming Soon)',
    initialYaw: 0,
    initialPitch: 2,
    zenithColor: '#2d3a4b',
    nadirColor: '#2d3822',
    hotspots: [
      {
        id: 'ganesha-shrine',
        label: 'Sri Ganesha Sanctum Shrine',
        description:
          'Hand-carved granite mandapam housing the presiding Ganesha idol with traditional brass deepam oil lamp stands for auspicious beginnings.',
        spec: 'Vastu North-East Sanctum',
        yaw: 0,
        pitch: 5,
        type: 'feature',
      },
      {
        id: 'ritual-lawn',
        label: 'Ceremonial Procession Lawn',
        description:
          'Lush Bermuda grass courtyard with granite pathways ideal for Kashi Yatra, Oonjal swing ceremonies, and outdoor photo sessions.',
        spec: '4,200 Sq.Ft. Manicured Lawn',
        yaw: -38,
        pitch: -14,
        type: 'feature',
      },
      {
        id: 'colonnade-verandah',
        label: 'Classical Arch Colonnade',
        description:
          'Covered heritage verandah with warm lantern sconces providing sheltered guest circulation around the courtyard.',
        spec: 'Covered Heritage Verandah',
        yaw: 45,
        pitch: 6,
        type: 'feature',
      },
      {
        id: 'nav-courtyard-to-facade',
        label: 'Go to Grand Facade',
        description:
          'Walk out toward the Grand Entrance Portico and VIP arrival concourse.',
        spec: 'Main Arrival Driveway',
        yaw: -105,
        pitch: -2,
        type: 'navigate',
        targetSpaceId: 'entrance-facade',
      },
      {
        id: 'nav-courtyard-to-hall',
        label: 'Enter Main Mandapam Hall',
        description:
          'Step inside the Main Grand Convention Hall from the courtyard colonnade.',
        spec: 'Main East Doors',
        yaw: 95,
        pitch: 2,
        type: 'navigate',
        targetSpaceId: 'grand-hall',
      },
    ],
  },
  {
    id: 'open-terrace',
    name: 'First-Floor Open Sky Terrace',
    shortName: 'Sky Terrace',
    tagline: 'Breezy Evening Reception & Sangeet Deck',
    capacity: '350 Guests (Cocktail / Sangeet / Mehendi)',
    dimensions: '90 ft × 55 ft (4,950 Sq.Ft.)',
    ceilingHeight: 'Open-Air Canopy with String Light Pergola',
    floorLevel: 'First Floor — West Panoramic Deck',
    description:
      'An elevated open-air sanctuary overlooking lush palm canopies. Perfect for twilight Sangeet nights, Haldi & Mehendi carnivals, or starlight reception dinners under warm festoon string lighting.',
    highlights: [
      'Architectural teakwood pergola with warm Edison string-light canopy',
      'Dedicated acoustic lounge seating and outdoor cocktail deck',
      'Weather-proof porcelain deck tiles with tempered glass parapet walls',
      'Direct access to 8 executive AC guest suites on the same level',
    ],
    panoramaImage: panoSkyTerraceImg,
    demoCaption:
      'Demo 360° Preview — Sample First-Floor Open Sky Terrace & Pergola Lounge (Actual Venue Photo Coming Soon)',
    initialYaw: 0,
    initialPitch: 4,
    zenithColor: '#0c2d42',
    nadirColor: '#362d26',
    hotspots: [
      {
        id: 'pergola-canopy',
        label: 'Teakwood Pergola & Festoon Canopy',
        description:
          'Custom curved timber pergola strung with warm 2200K festoon lights, ideal for Sangeet evenings and starlight dinners.',
        spec: '90 ft Span • Warm Festoon Grid',
        yaw: -4,
        pitch: 26,
        type: 'feature',
      },
      {
        id: 'lounge-deck',
        label: 'Sangeet & Mehendi Lounge Deck',
        description:
          'Spacious open-air hardwood and stone deck arranged with plush outdoor lounge sofas and high-top cocktail tables.',
        spec: '350 Guest Floating Capacity',
        yaw: 0,
        pitch: -15,
        type: 'feature',
      },
      {
        id: 'glass-balustrade',
        label: 'Panoramic Glass Balustrade',
        description:
          'Tempered laminated safety glass railing offering unobstructed sunset views across the surrounding green belt.',
        spec: '42-inch Tempered Safety Glass',
        yaw: 55,
        pitch: -5,
        type: 'feature',
      },
      {
        id: 'nav-terrace-to-hall',
        label: 'Go to Main Mandapam Hall',
        description:
          'Enter through the arched terrace portal to descend to the Main Mandapam Hall.',
        spec: 'Via Grand Staircase & Lift',
        yaw: -32,
        pitch: 2,
        type: 'navigate',
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-terrace-to-dining',
        label: 'Go to Dining Hall',
        description:
          'Descend to the Royal Banquet Dining Hall on the ground floor.',
        spec: 'Ground Floor South Wing',
        yaw: -115,
        pitch: -4,
        type: 'navigate',
        targetSpaceId: 'dining-hall',
      },
    ],
  },
  {
    id: 'entrance-facade',
    name: 'Grand Entrance & Portico',
    shortName: 'Grand Facade',
    tagline: 'Royal Baraat Arrival & Valet Drop-Off Concourse',
    capacity: '150+ Cars Parking & Baraat Procession Driveway',
    dimensions: '140 ft Frontage × 60 ft Arrival Plaza',
    ceilingHeight: '32 ft Double-Height Porte-Cochère',
    floorLevel: 'Exterior Arrival Plaza',
    description:
      'Make a commanding first impression with our palatial architectural facade, double-height covered porte-cochère for weather-protected VIP drop-offs, and a sweeping driveway built for grand Baraat processions.',
    highlights: [
      'Double-height covered porte-cochère accommodating luxury coaches & vintage cars',
      'Architectural warm LED uplighting on classical Corinthian columns',
      'Dedicated valet booth and 150+ car illuminated parking zone',
      'Barrier-free wheelchair ramps and grand red-carpet welcome steps',
    ],
    panoramaImage: panoGrandFacadeImg,
    demoCaption:
      'Demo 360° Preview — Sample Grand Entrance Portico & Arrival Plaza (Actual Venue Photo Coming Soon)',
    initialYaw: 0,
    initialPitch: 5,
    zenithColor: '#12294a',
    nadirColor: '#362d25',
    hotspots: [
      {
        id: 'porte-cochere',
        label: 'Double-Height Porte-Cochère',
        description:
          '32-ft tall coffered arrival canopy with classical columns and brass pendant lanterns for grand, weather-protected bridal arrivals.',
        spec: '32 ft Clearance • 3-Lane Drop-off',
        yaw: 0,
        pitch: 22,
        type: 'feature',
      },
      {
        id: 'welcome-foyer-doors',
        label: 'Grand Foyer Welcome Doors',
        description:
          'Triple arched glass-and-brass entrance portals with a red-carpet reception concourse leading directly into the air-conditioned lobby.',
        spec: 'Triple Arched Brass Portals',
        yaw: 0,
        pitch: -2,
        type: 'feature',
      },
      {
        id: 'baraat-driveway',
        label: 'Baraat Procession Plaza',
        description:
          'Wide cobble-paved circular driveway flanked by royal palms, engineered for wedding processions, bands, and 150+ guest vehicles.',
        spec: '60 ft Wide Circular Driveway',
        yaw: -58,
        pitch: -12,
        type: 'feature',
      },
      {
        id: 'nav-facade-to-hall',
        label: 'Enter Main Mandapam Hall',
        description:
          'Step through the grand entrance doors directly into the Main Mandapam Hall.',
        spec: 'Main Lobby Entrance',
        yaw: 18,
        pitch: -3,
        type: 'navigate',
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-facade-to-courtyard',
        label: 'Go to Temple Courtyard',
        description:
          'Follow the landscaped palm walkway to the Ganesha Temple Courtyard.',
        spec: 'North-East Garden Path',
        yaw: 88,
        pitch: -4,
        type: 'navigate',
        targetSpaceId: 'temple-courtyard',
      },
    ],
  },
];

type LightingMood = 'evening' | 'golden' | 'daylight';

interface ProjectedHotspot extends Hotspot {
  screenX: number;
  screenY: number;
  visible: boolean;
}

/**
 * Converts spherical yaw/pitch (in degrees) to a 3D point on a sphere of radius R.
 * Yaw 0° faces -Z (center of panorama texture).
 */
function sphericalToVector3(yawDeg: number, pitchDeg: number, radius = 42): THREE.Vector3 {
  const yawRad = THREE.MathUtils.degToRad(yawDeg);
  const pitchRad = THREE.MathUtils.degToRad(pitchDeg);
  const cosPitch = Math.cos(pitchRad);
  const x = radius * Math.sin(yawRad) * cosPitch;
  const y = radius * Math.sin(pitchRad);
  const z = -radius * Math.cos(yawRad) * cosPitch;
  return new THREE.Vector3(x, y, z);
}

/**
 * Builds a seamless 360° equirectangular canvas texture (2048×1024) from a panoramic source image.
 * Cross-fades the left/right edges so full 360° horizontal rotation has zero hard seam,
 * and smoothly blends top/bottom poles.
 */
function createSeamlessEquirectTexture(
  img: HTMLImageElement,
  zenithColor: string,
  nadirColor: string
): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base zenith & nadir gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, zenithColor);
    bgGrad.addColorStop(0.5, '#1a1510');
    bgGrad.addColorStop(1, nadirColor);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Draw the panoramic image across the full equirectangular width
    // Use an overlapping blend band on left/right edges for a smooth 360° wrap
    const blendWidth = Math.round(width * 0.08);
    ctx.drawImage(img, 0, 0, width, height);

    // Smooth horizontal seam blend at wrap boundary (u=0 / u=1)
    for (let i = 0; i < blendWidth; i++) {
      const alpha = (1 - i / blendWidth) * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;
      // Blend right edge with left edge slice
      ctx.drawImage(
        img,
        0,
        0,
        Math.max(2, Math.round((img.width / width) * 2)),
        img.height,
        width - blendWidth + i,
        0,
        2,
        height
      );
      // Blend left edge with right edge slice
      ctx.drawImage(
        img,
        Math.max(0, img.width - Math.round((img.width / width) * 2)),
        0,
        Math.max(2, Math.round((img.width / width) * 2)),
        img.height,
        blendWidth - 1 - i,
        0,
        2,
        height
      );
      ctx.restore();
    }

    // Subtle pole vignette at extreme zenith/nadir (+/- 85° to 90°) to prevent pinch distortion
    const topGrad = ctx.createLinearGradient(0, 0, 0, height * 0.1);
    topGrad.addColorStop(0, zenithColor);
    topGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, width, height * 0.1);

    const bottomGrad = ctx.createLinearGradient(0, height * 0.9, 0, height);
    bottomGrad.addColorStop(0, 'rgba(0,0,0,0)');
    bottomGrad.addColorStop(1, nadirColor);
    ctx.fillStyle = bottomGrad;
    ctx.fillRect(0, height * 0.9, width, height * 0.1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

interface VirtualTourSectionProps {
  onBookVenue?: (spaceName: string) => void;
}

export const VirtualTourSection: React.FC<VirtualTourSectionProps> = ({
  onBookVenue,
}) => {
  const [activeSpaceId, setActiveSpaceId] = useState<SpaceId>('grand-hall');
  const [lightingMood, setLightingMood] = useState<LightingMood>('evening');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);
  const [isLoadingTexture, setIsLoadingTexture] = useState<boolean>(true);
  const [compassHeading, setCompassHeading] = useState<number>(0);
  const [fovZoom, setFovZoom] = useState<number>(68);

  const activeSpace =
    TOUR_SPACES.find((s) => s.id === activeSpaceId) || TOUR_SPACES[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Three.js references
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const sphereMeshRef = useRef<THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial> | null>(null);
  const floorCompassRef = useRef<THREE.Group | null>(null);
  const textureCacheRef = useRef<Map<SpaceId, THREE.CanvasTexture>>(new Map());
  const activeSpaceRef = useRef<TourSpace>(activeSpace);

  // Smooth camera rotation animation target
  const lookLerpRef = useRef<{
    active: boolean;
    targetYaw: number;
    targetPitch: number;
  }>({
    active: false,
    targetYaw: 0,
    targetPitch: 0,
  });

  useEffect(() => {
    activeSpaceRef.current = activeSpace;
  }, [activeSpace]);

  // Set initial selected feature hotspot when switching spaces
  useEffect(() => {
    const firstFeature = activeSpace.hotspots.find((h) => h.type === 'feature');
    setSelectedHotspot(firstFeature || activeSpace.hotspots[0] || null);
  }, [activeSpaceId]);

  // Smoothly orient the 360° camera towards a given yaw & pitch (in degrees)
  const animateCameraToAngles = useCallback((yawDeg: number, pitchDeg: number) => {
    lookLerpRef.current = {
      active: true,
      targetYaw: yawDeg,
      targetPitch: THREE.MathUtils.clamp(pitchDeg, -45, 45),
    };
  }, []);

  // Load and apply 360° equirectangular panorama texture for a space
  const loadPanoramaForSpace = useCallback(
    (space: TourSpace) => {
      const cached = textureCacheRef.current.get(space.id);
      if (cached && sphereMeshRef.current) {
        sphereMeshRef.current.material.map = cached;
        sphereMeshRef.current.material.needsUpdate = true;
        setIsLoadingTexture(false);
        animateCameraToAngles(space.initialYaw, space.initialPitch);
        return;
      }

      setIsLoadingTexture(true);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const equirectTexture = createSeamlessEquirectTexture(
          img,
          space.zenithColor,
          space.nadirColor
        );
        if (rendererRef.current) {
          equirectTexture.anisotropy =
            rendererRef.current.capabilities.getMaxAnisotropy();
        }
        textureCacheRef.current.set(space.id, equirectTexture);

        if (sphereMeshRef.current && activeSpaceRef.current.id === space.id) {
          sphereMeshRef.current.material.map = equirectTexture;
          sphereMeshRef.current.material.needsUpdate = true;
          setIsLoadingTexture(false);
          animateCameraToAngles(space.initialYaw, space.initialPitch);
        }
      };
      img.onerror = () => {
        setIsLoadingTexture(false);
      };
      img.src = space.panoramaImage;
    },
    [animateCameraToAngles]
  );

  // Initialize Three.js 360° Panorama Scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07150e);
    sceneRef.current = scene;

    // Camera sits at center of the 360° sphere; OrbitControls orbits a tiny radius around (0,0,0)
    const camera = new THREE.PerspectiveCamera(68, width / height, 0.1, 200);
    camera.position.set(0, 0, 0.1);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Inverted 360° Equirectangular Panorama Sphere
    const sphereGeo = new THREE.SphereGeometry(60, 72, 48);
    // Invert geometry on X-axis so faces point inward and texture reads left-to-right from inside
    sphereGeo.scale(-1, 1, 1);
    // Rotate sphere -90° on Y so UV u=0.5 (center of image) aligns with -Z (yaw = 0°)
    sphereGeo.rotateY(-Math.PI / 2);

    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.FrontSide,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphereMesh);
    sphereMeshRef.current = sphereMesh;

    // Subtle 3D Nadir Floor Compass Ring below camera so users feel grounded in 3D space
    const compassGroup = new THREE.Group();
    compassGroup.position.set(0, -14, 0);
    const outerRingGeo = new THREE.RingGeometry(4.2, 4.45, 64);
    outerRingGeo.rotateX(-Math.PI / 2);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc5a45d,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    compassGroup.add(new THREE.Mesh(outerRingGeo, outerRingMat));

    const innerRingGeo = new THREE.RingGeometry(2.6, 2.72, 48);
    innerRingGeo.rotateX(-Math.PI / 2);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc5a45d,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
    });
    compassGroup.add(new THREE.Mesh(innerRingGeo, innerRingMat));
    scene.add(compassGroup);
    floorCompassRef.current = compassGroup;

    // OrbitControls configured for inside-sphere 360° panoramic look-around
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enableZoom = false; // We handle smooth FOV zoom separately
    controls.enablePan = false;
    controls.rotateSpeed = -0.45; // Natural drag-to-look direction inside 360° sphere
    controls.minPolarAngle = THREE.MathUtils.degToRad(28); // Prevent flipping at zenith
    controls.maxPolarAngle = THREE.MathUtils.degToRad(148); // Prevent flipping at nadir
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;
    controlsRef.current = controls;

    // Pause auto-rotate when user manually drags the 360° view
    const handleControlStart = () => {
      lookLerpRef.current.active = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Wheel zoom via camera FOV
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (!cameraRef.current) return;
      const nextFov = THREE.MathUtils.clamp(
        cameraRef.current.fov + (e.deltaY > 0 ? 4 : -4),
        38,
        85
      );
      cameraRef.current.fov = nextFov;
      cameraRef.current.updateProjectionMatrix();
      setFovZoom(Math.round(nextFov));
    };
    renderer.domElement.addEventListener('wheel', handleWheel, {
      passive: false,
    });

    // Animation loop
    let animFrameId: number;
    const lookDir = new THREE.Vector3();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      // Smoothly rotate camera when a hotspot or location reset is triggered
      if (lookLerpRef.current.active) {
        const targetYawRad = THREE.MathUtils.degToRad(
          lookLerpRef.current.targetYaw
        );
        const targetPitchRad = THREE.MathUtils.degToRad(
          lookLerpRef.current.targetPitch
        );

        // OrbitControls camera position sits at distance 0.1 opposite the viewing direction
        const r = 0.1;
        const cosP = Math.cos(targetPitchRad);
        const desiredCamPos = new THREE.Vector3(
          -r * Math.sin(targetYawRad) * cosP,
          -r * Math.sin(targetPitchRad),
          r * Math.cos(targetYawRad) * cosP
        );

        camera.position.lerp(desiredCamPos, 0.08);
        camera.position.setLength(0.1);

        if (camera.position.distanceTo(desiredCamPos) < 0.002) {
          lookLerpRef.current.active = false;
        }
      }

      controls.update();

      // Rotate subtle floor compass ring
      if (floorCompassRef.current) {
        floorCompassRef.current.rotation.y += 0.002;
      }

      // Compute current camera compass heading (0° - 360°)
      camera.getWorldDirection(lookDir);
      const yawDeg =
        ((Math.atan2(lookDir.x, -lookDir.z) * 180) / Math.PI + 360) % 360;
      setCompassHeading(Math.round(yawDeg));

      // Project 360° hotspots to 2D viewport coordinates
      const currentSpace = activeSpaceRef.current;
      const cWidth = container.clientWidth;
      const cHeight = container.clientHeight;

      if (currentSpace && cWidth > 0 && cHeight > 0) {
        const nextProjected: ProjectedHotspot[] = currentSpace.hotspots.map(
          (hs) => {
            const worldPos = sphericalToVector3(hs.yaw, hs.pitch, 42);
            const toHotspot = worldPos.clone().normalize();
            const dot = lookDir.dot(toHotspot);
            const projected = worldPos.clone().project(camera);
            const visible = dot > 0.15 && projected.z < 1;
            const screenX = (projected.x * 0.5 + 0.5) * cWidth;
            const screenY = (-(projected.y * 0.5) + 0.5) * cHeight;
            return {
              ...hs,
              screenX,
              screenY,
              visible,
            };
          }
        );
        setProjectedHotspots(nextProjected);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Preload all 5 demo panoramic textures so location switching is instantaneous
    TOUR_SPACES.forEach((sp) => {
      if (sp.id === activeSpaceRef.current.id) {
        loadPanoramaForSpace(sp);
      } else {
        const preloadImg = new Image();
        preloadImg.crossOrigin = 'anonymous';
        preloadImg.onload = () => {
          if (!textureCacheRef.current.has(sp.id)) {
            const tex = createSeamlessEquirectTexture(
              preloadImg,
              sp.zenithColor,
              sp.nadirColor
            );
            textureCacheRef.current.set(sp.id, tex);
          }
        };
        preloadImg.src = sp.panoramaImage;
      }
    });

    // ResizeObserver for responsive viewport
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      if (newW === 0 || newH === 0) return;
      cameraRef.current.aspect = newW / newH;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('wheel', handleWheel);
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      textureCacheRef.current.forEach((tex) => tex.dispose());
      textureCacheRef.current.clear();
      renderer.dispose();
    };
  }, [loadPanoramaForSpace]);

  // Switch 360° panoramic texture when activeSpaceId changes
  useEffect(() => {
    loadPanoramaForSpace(activeSpace);
  }, [activeSpace, loadPanoramaForSpace]);

  // Apply lighting mood tint to the 360° panorama sphere
  useEffect(() => {
    if (!sphereMeshRef.current) return;
    if (lightingMood === 'evening') {
      sphereMeshRef.current.material.color.setHex(0xffffff);
    } else if (lightingMood === 'golden') {
      sphereMeshRef.current.material.color.setHex(0xffe4b8);
    } else {
      sphereMeshRef.current.material.color.setHex(0xf2f7ff);
    }
    sphereMeshRef.current.material.needsUpdate = true;
  }, [lightingMood]);

  // Sync autoRotate toggle with OrbitControls
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const handleHotspotClick = (hs: Hotspot) => {
    if (hs.type === 'navigate' && hs.targetSpaceId) {
      setActiveSpaceId(hs.targetSpaceId);
      return;
    }
    setSelectedHotspot(hs);
    setAutoRotate(false);
    animateCameraToAngles(hs.yaw, hs.pitch);
  };

  const handleResetView = () => {
    setAutoRotate(true);
    if (cameraRef.current) {
      cameraRef.current.fov = 68;
      cameraRef.current.updateProjectionMatrix();
      setFovZoom(68);
    }
    animateCameraToAngles(activeSpace.initialYaw, activeSpace.initialPitch);
  };

  const handleZoomStep = (delta: number) => {
    if (!cameraRef.current) return;
    const nextFov = THREE.MathUtils.clamp(cameraRef.current.fov + delta, 38, 85);
    cameraRef.current.fov = nextFov;
    cameraRef.current.updateProjectionMatrix();
    setFovZoom(Math.round(nextFov));
  };

  const handleRotateStep = (deltaYaw: number) => {
    setAutoRotate(false);
    const nextYaw = ((compassHeading + deltaYaw + 180) % 360) - 180;
    animateCameraToAngles(nextYaw, 2);
  };

  const toggleFullscreen = () => {
    if (!wrapperRef.current) return;
    if (!document.fullscreenElement) {
      wrapperRef.current
        .requestFullscreen?.()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch(() => {
          setIsFullscreen(!isFullscreen);
        });
    } else {
      document
        .exitFullscreen?.()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch(() => {
          setIsFullscreen(false);
        });
    }
  };

  const currentSpaceIndex = TOUR_SPACES.findIndex(
    (s) => s.id === activeSpaceId
  );

  const goToPrevSpace = () => {
    const prevIdx =
      (currentSpaceIndex - 1 + TOUR_SPACES.length) % TOUR_SPACES.length;
    setActiveSpaceId(TOUR_SPACES[prevIdx].id);
  };

  const goToNextSpace = () => {
    const nextIdx = (currentSpaceIndex + 1) % TOUR_SPACES.length;
    setActiveSpaceId(TOUR_SPACES[nextIdx].id);
  };

  return (
    <section
      id="virtual-tour"
      className="py-24 bg-[#07150e] text-[#FAF8F2] relative overflow-hidden border-t border-[#C5A45D]/20"
    >
      {/* Subtle architectural background glow */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#C5A45D]/8 blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#234D3C]/30 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A45D]/15 border border-[#C5A45D]/40 text-[#C5A45D] text-xs uppercase tracking-[0.2em] font-semibold mb-4">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" />
              Interactive 360° Panoramic Walkthrough
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#FAF8F2] leading-tight">
              Explore Padmasena in{' '}
              <span className="gold-gradient-text italic">360° Panorama</span>
            </h2>
          </div>

          <p className="text-[#FAF8F2]/75 max-w-xl text-sm sm:text-base leading-relaxed">
            Rotate 360° inside all five signature spaces, inspect architectural
            highlights, or click in-scene navigation portals to move seamlessly
            between the Main Mandapam Hall, Dining Hall, Temple Courtyard, Sky
            Terrace, and Grand Facade.
          </p>
        </div>

        {/* Demo Preview Notice Banner */}
        <div className="mb-8 rounded-2xl bg-[#C5A45D]/12 border border-[#C5A45D]/40 px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C5A45D]/20 border border-[#C5A45D]/50 flex items-center justify-center text-[#C5A45D] shrink-0">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#C5A45D] text-[#07150e] text-[10px] font-bold uppercase tracking-widest">
                  Demo 360° Previews
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#FAF8F2]">
                  Sample Convention Centre & Wedding Venue Panoramic Environments
                </span>
              </div>
              <p className="text-xs text-[#FAF8F2]/70 mt-0.5">
                All five virtual tour locations currently display realistic demo
                360° panoramic previews until actual on-site venue photographs
                are provided.
              </p>
            </div>
          </div>
          <span className="text-[11px] text-[#C5A45D] font-medium uppercase tracking-wider shrink-0">
            5 Locations Active • 360° Interactive
          </span>
        </div>

        {/* Top Space Selector Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-5 scrollbar-none">
          {TOUR_SPACES.map((space, idx) => {
            const isActive = space.id === activeSpaceId;
            return (
              <button
                key={space.id}
                onClick={() => setActiveSpaceId(space.id)}
                className={`group flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all duration-300 shrink-0 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#C5A45D] to-[#e0c179] text-[#07150e] border-[#C5A45D] shadow-[0_0_25px_rgba(197,164,93,0.35)] font-bold'
                    : 'bg-[#0f2419]/80 text-[#FAF8F2]/80 border-[#C5A45D]/20 hover:border-[#C5A45D]/50 hover:bg-[#163324]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    isActive
                      ? 'bg-[#07150e] text-[#C5A45D]'
                      : 'bg-[#C5A45D]/15 text-[#C5A45D]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs sm:text-sm leading-none font-semibold">
                      {space.shortName}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                        isActive
                          ? 'bg-[#07150e]/15 text-[#07150e]'
                          : 'bg-[#C5A45D]/15 text-[#C5A45D]'
                      }`}
                    >
                      Demo 360°
                    </span>
                  </div>
                  <div
                    className={`text-[10px] mt-1 ${
                      isActive ? 'text-[#07150e]/75' : 'text-[#FAF8F2]/50'
                    }`}
                  >
                    {space.floorLevel.split('—')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main 360° Viewer + Architectural Details Grid */}
        <div
          ref={wrapperRef}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch ${
            isFullscreen ? 'bg-[#07150e] p-4 sm:p-6 overflow-y-auto' : ''
          }`}
        >
          {/* Left / Center: Interactive 360° Panorama Viewport (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden border border-[#C5A45D]/35 bg-[#040d08] shadow-[0_25px_70px_rgba(0,0,0,0.65)] min-h-[460px] sm:min-h-[560px] flex flex-col">
              {/* Top Floating HUD Bar */}
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                {/* Active Space Badge + Demo Preview Tag */}
                <div className="pointer-events-auto flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-2.5 bg-[#07150e]/85 backdrop-blur-md border border-[#C5A45D]/35 px-3.5 py-2 rounded-2xl">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <div>
                      <div className="text-xs font-bold text-[#FAF8F2] tracking-wide flex items-center gap-2">
                        <span>{activeSpace.shortName}</span>
                        <span className="text-[#C5A45D] font-mono text-[11px]">
                          {compassHeading}°
                        </span>
                      </div>
                      <div className="text-[10px] text-[#C5A45D]">
                        {activeSpace.dimensions}
                      </div>
                    </div>
                  </div>

                  {/* Prominent Demo Preview Watermark Badge inside Viewport */}
                  <div className="flex items-center gap-1.5 bg-amber-500/95 text-[#07150e] px-3 py-1.5 rounded-xl shadow-lg border border-amber-300">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[10px] font-extrabold uppercase tracking-wider">
                      Demo 360° Preview • Sample Venue Photo
                    </span>
                  </div>
                </div>

                {/* Lighting Ambience Switcher */}
                <div className="pointer-events-auto flex items-center gap-1 bg-[#07150e]/85 backdrop-blur-md border border-[#C5A45D]/30 p-1 rounded-2xl">
                  <button
                    onClick={() => setLightingMood('evening')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      lightingMood === 'evening'
                        ? 'bg-[#C5A45D] text-[#07150e] font-bold'
                        : 'text-[#FAF8F2]/75 hover:text-[#FAF8F2]'
                    }`}
                    title="Royal Evening Reception Ambience"
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Evening</span>
                  </button>
                  <button
                    onClick={() => setLightingMood('golden')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      lightingMood === 'golden'
                        ? 'bg-[#C5A45D] text-[#07150e] font-bold'
                        : 'text-[#FAF8F2]/75 hover:text-[#FAF8F2]'
                    }`}
                    title="Auspicious Muhurtham Golden Hour"
                  >
                    <Sunset className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Golden</span>
                  </button>
                  <button
                    onClick={() => setLightingMood('daylight')}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      lightingMood === 'daylight'
                        ? 'bg-[#C5A45D] text-[#07150e] font-bold'
                        : 'text-[#FAF8F2]/75 hover:text-[#FAF8F2]'
                    }`}
                    title="Bright Daylight Inspection"
                  >
                    <Sun className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Daylight</span>
                  </button>
                </div>
              </div>

              {/* Three.js 360° Spherical Canvas Mount */}
              <div
                ref={containerRef}
                className="w-full flex-1 min-h-[460px] sm:min-h-[560px] cursor-grab active:cursor-grabbing relative"
              />

              {/* Loading Overlay while switching 360° textures */}
              {isLoadingTexture && (
                <div className="absolute inset-0 z-20 bg-[#07150e]/75 backdrop-blur-sm flex flex-col items-center justify-center gap-3 pointer-events-none">
                  <div className="w-11 h-11 rounded-full border-2 border-[#C5A45D] border-t-transparent animate-spin" />
                  <div className="text-xs uppercase tracking-[0.2em] text-[#C5A45D] font-semibold">
                    Loading Demo 360° Panorama...
                  </div>
                </div>
              )}

              {/* Projected 3D Hotspots Overlay (Both Feature Pins & Location Navigation Portals) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                {projectedHotspots.map((hs) => {
                  if (!hs.visible) return null;
                  const isSelected = selectedHotspot?.id === hs.id;
                  const isPortal = hs.type === 'navigate';

                  return (
                    <button
                      key={hs.id}
                      onClick={() => handleHotspotClick(hs)}
                      style={{
                        left: `${hs.screenX}px`,
                        top: `${hs.screenY}px`,
                      }}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                    >
                      <div className="relative flex items-center gap-1.5">
                        {/* Pulse ring */}
                        <span
                          className={`absolute -inset-1.5 rounded-full animate-ping ${
                            isPortal
                              ? 'bg-emerald-400/50'
                              : isSelected
                              ? 'bg-[#C5A45D]/60'
                              : 'bg-[#C5A45D]/30'
                          }`}
                        />
                        {/* Pin Pill */}
                        <div
                          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 shadow-xl border ${
                            isPortal
                              ? 'bg-emerald-950/90 text-emerald-200 border-emerald-400 hover:bg-emerald-400 hover:text-[#07150e] hover:scale-105'
                              : isSelected
                              ? 'bg-[#C5A45D] text-[#07150e] border-white scale-110'
                              : 'bg-[#07150e]/90 text-[#FAF8F2] border-[#C5A45D]/70 hover:bg-[#C5A45D] hover:text-[#07150e]'
                          }`}
                        >
                          {isPortal ? (
                            <Navigation className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <Sparkles className="w-3 h-3 shrink-0" />
                          )}
                          <span className="whitespace-nowrap">{hs.label}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Floating Selected Hotspot Card inside Viewport */}
              {selectedHotspot && (
                <div className="absolute bottom-20 left-4 right-4 sm:right-auto sm:max-w-md z-20 bg-[#07150e]/92 backdrop-blur-md border border-[#C5A45D]/45 rounded-2xl p-4 shadow-2xl">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-[#C5A45D] text-xs font-bold uppercase tracking-wider">
                      <Info className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectedHotspot.spec}</span>
                    </div>
                    <button
                      onClick={() => setSelectedHotspot(null)}
                      className="text-[#FAF8F2]/50 hover:text-[#FAF8F2] p-1"
                      aria-label="Close hotspot details"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="text-base font-serif font-bold text-[#FAF8F2] mt-1">
                    {selectedHotspot.label}
                  </h4>
                  <p className="text-xs text-[#FAF8F2]/80 mt-1 leading-relaxed">
                    {selectedHotspot.description}
                  </p>
                </div>
              )}

              {/* Bottom Controls Bar */}
              <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 bg-[#07150e]/90 backdrop-blur-md border border-[#C5A45D]/30 px-3.5 py-2.5 rounded-2xl">
                <div className="flex items-center gap-2 text-[11px] text-[#FAF8F2]/80">
                  <Move className="w-3.5 h-3.5 text-[#C5A45D]" />
                  <span>
                    Drag to rotate 360° • Scroll to zoom ({fovZoom}° FOV) • Click
                    pins & portals
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleRotateStep(-45)}
                    className="p-1.5 rounded-xl text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Look Left 45°"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleRotateStep(45)}
                    className="p-1.5 rounded-xl text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Look Right 45°"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleZoomStep(-8)}
                    className="p-1.5 rounded-xl text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleZoomStep(8)}
                    className="p-1.5 rounded-xl text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      autoRotate
                        ? 'bg-[#C5A45D]/20 text-[#C5A45D] border-[#C5A45D]/40'
                        : 'bg-white/5 text-[#FAF8F2]/70 border-white/10 hover:text-[#FAF8F2]'
                    }`}
                  >
                    {autoRotate ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden sm:inline">
                      {autoRotate ? 'Auto-360°' : 'Paused'}
                    </span>
                  </button>

                  <button
                    onClick={handleResetView}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Reset 360° Camera View"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Reset</span>
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="p-1.5 rounded-xl text-[#FAF8F2]/80 hover:text-[#FAF8F2] bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
                    title="Toggle Fullscreen"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-3.5 h-3.5" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 5-Location Demo 360° Thumbnail Switcher Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {TOUR_SPACES.map((space) => {
                const isSelected = space.id === activeSpaceId;
                return (
                  <button
                    key={space.id}
                    onClick={() => setActiveSpaceId(space.id)}
                    className={`group relative rounded-2xl overflow-hidden border text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-[#C5A45D] ring-2 ring-[#C5A45D]/40 shadow-lg'
                        : 'border-[#C5A45D]/20 opacity-80 hover:opacity-100 hover:border-[#C5A45D]/60'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#0f2419] relative">
                      <img
                        src={space.panoramaImage}
                        alt={`${space.shortName} — Demo 360° Preview`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07150e] via-[#07150e]/25 to-transparent" />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#07150e]/85 border border-[#C5A45D]/50 text-[#C5A45D] text-[9px] font-bold uppercase tracking-wider">
                        Demo Preview
                      </span>
                      {isSelected && (
                        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/30" />
                      )}
                    </div>
                    <div className="p-2.5 bg-[#0c1f15]">
                      <div className="text-xs font-bold text-[#FAF8F2] truncate">
                        {space.shortName}
                      </div>
                      <div className="text-[10px] text-[#C5A45D]/90 truncate mt-0.5">
                        360° Interactive View
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Space Specifications, Hotspots & Navigation (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#0c1f15]/90 border border-[#C5A45D]/25 rounded-3xl p-6 sm:p-7 shadow-xl">
            <div>
              {/* Space Title & Prev/Next Switcher */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#C5A45D]/15">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C5A45D] font-semibold">
                      Location 0{currentSpaceIndex + 1} of 0{TOUR_SPACES.length}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#C5A45D]/15 border border-[#C5A45D]/40 text-[#C5A45D] text-[9px] font-bold uppercase tracking-wider">
                      Demo 360°
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#FAF8F2] mt-0.5">
                    {activeSpace.name}
                  </h3>
                  <p className="text-xs text-[#C5A45D]/90 mt-0.5">
                    {activeSpace.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={goToPrevSpace}
                    className="w-9 h-9 rounded-xl bg-[#07150e] border border-[#C5A45D]/25 flex items-center justify-center text-[#C5A45D] hover:bg-[#C5A45D] hover:text-[#07150e] transition-colors"
                    aria-label="Previous location"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={goToNextSpace}
                    className="w-9 h-9 rounded-xl bg-[#07150e] border border-[#C5A45D]/25 flex items-center justify-center text-[#C5A45D] hover:bg-[#C5A45D] hover:text-[#07150e] transition-colors"
                    aria-label="Next location"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Demo Caption Callout */}
              <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#07150e]/80 border border-[#C5A45D]/30 text-[11px] text-[#FAF8F2]/80 flex items-center gap-2">
                <Camera className="w-3.5 h-3.5 text-[#C5A45D] shrink-0" />
                <span>{activeSpace.demoCaption}</span>
              </div>

              {/* Key Architectural Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-[#07150e]/70 border border-[#C5A45D]/15 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-[#C5A45D] text-[11px] font-semibold uppercase tracking-wider">
                    <Users className="w-3.5 h-3.5" />
                    <span>Capacity</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#FAF8F2] mt-1">
                    {activeSpace.capacity}
                  </div>
                </div>

                <div className="bg-[#07150e]/70 border border-[#C5A45D]/15 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-[#C5A45D] text-[11px] font-semibold uppercase tracking-wider">
                    <Ruler className="w-3.5 h-3.5" />
                    <span>Dimensions</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#FAF8F2] mt-1">
                    {activeSpace.dimensions}
                  </div>
                </div>

                <div className="bg-[#07150e]/70 border border-[#C5A45D]/15 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-[#C5A45D] text-[11px] font-semibold uppercase tracking-wider">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Clear Height</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#FAF8F2] mt-1">
                    {activeSpace.ceilingHeight}
                  </div>
                </div>

                <div className="bg-[#07150e]/70 border border-[#C5A45D]/15 rounded-2xl p-3">
                  <div className="flex items-center gap-1.5 text-[#C5A45D] text-[11px] font-semibold uppercase tracking-wider">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Location</span>
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#FAF8F2] mt-1">
                    {activeSpace.floorLevel}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#FAF8F2]/80 leading-relaxed mb-5">
                {activeSpace.description}
              </p>

              {/* Interactive Hotspots & Portal Navigation List */}
              <div className="mb-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#C5A45D] mb-2.5">
                  360° Hotspots & Connected Spaces
                </div>
                <div className="flex flex-col gap-2">
                  {activeSpace.hotspots.map((hs) => {
                    const isSelected = selectedHotspot?.id === hs.id;
                    const isPortal = hs.type === 'navigate';
                    return (
                      <button
                        key={hs.id}
                        onClick={() => handleHotspotClick(hs)}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left text-xs transition-all border ${
                          isPortal
                            ? 'bg-emerald-950/50 text-emerald-200 border-emerald-500/40 hover:bg-emerald-900/60 hover:border-emerald-400'
                            : isSelected
                            ? 'bg-[#C5A45D]/20 text-[#FAF8F2] border-[#C5A45D] font-semibold'
                            : 'bg-[#07150e]/60 text-[#FAF8F2]/75 border-[#C5A45D]/15 hover:border-[#C5A45D]/40 hover:text-[#FAF8F2]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {isPortal ? (
                            <Navigation className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          ) : (
                            <Sparkles
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected
                                  ? 'text-[#C5A45D]'
                                  : 'text-[#C5A45D]/60'
                              }`}
                            />
                          )}
                          <span>{hs.label}</span>
                        </div>
                        <span
                          className={`text-[10px] shrink-0 ${
                            isPortal ? 'text-emerald-300/90' : 'text-[#C5A45D]/80'
                          }`}
                        >
                          {isPortal ? 'Jump to 360° →' : hs.spec.split('•')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural Highlights Checklist */}
              <div className="space-y-2 mb-6">
                {activeSpace.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-[#FAF8F2]/80"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A45D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-4 border-t border-[#C5A45D]/20 flex flex-col sm:flex-row gap-3">
              <a
                href="#booking"
                onClick={(e) => {
                  if (onBookVenue) {
                    e.preventDefault();
                    onBookVenue(activeSpace.name);
                  }
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#C5A45D] to-[#d8b973] text-[#07150e] font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg"
              >
                <span>Book Event</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
