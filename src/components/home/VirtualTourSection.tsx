import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  Maximize2,
  Minimize2,
  RotateCcw,
  Play,
  Pause,
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
  Navigation,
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

interface NavHotspot {
  id: string;
  label: string;
  yaw: number;
  pitch: number;
  targetSpaceId: SpaceId;
}

interface TourSpace {
  id: SpaceId;
  shortName: string;
  panoramaImage: string;
  initialYaw: number;
  initialPitch: number;
  zenithColor: string;
  nadirColor: string;
  hotspots: NavHotspot[];
}

const TOUR_SPACES: TourSpace[] = [
  {
    id: 'grand-hall',
    shortName: 'Main Mandapam Hall',
    panoramaImage: panoMandapamHallImg,
    initialYaw: 0,
    initialPitch: 2,
    zenithColor: '#3d2814',
    nadirColor: '#4c3824',
    hotspots: [
      {
        id: 'nav-to-dining',
        label: 'Dining Hall',
        yaw: 82,
        pitch: -4,
        targetSpaceId: 'dining-hall',
      },
      {
        id: 'nav-to-courtyard',
        label: 'Temple Courtyard',
        yaw: -85,
        pitch: -4,
        targetSpaceId: 'temple-courtyard',
      },
    ],
  },
  {
    id: 'dining-hall',
    shortName: 'Dining Hall',
    panoramaImage: panoDiningHallImg,
    initialYaw: 0,
    initialPitch: 0,
    zenithColor: '#4a3923',
    nadirColor: '#574631',
    hotspots: [
      {
        id: 'nav-dining-to-hall',
        label: 'Main Mandapam Hall',
        yaw: -15,
        pitch: 4,
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-dining-to-terrace',
        label: 'Sky Terrace',
        yaw: 110,
        pitch: 2,
        targetSpaceId: 'open-terrace',
      },
    ],
  },
  {
    id: 'temple-courtyard',
    shortName: 'Temple Courtyard',
    panoramaImage: panoTempleCourtyardImg,
    initialYaw: 0,
    initialPitch: 2,
    zenithColor: '#2d3a4b',
    nadirColor: '#2d3822',
    hotspots: [
      {
        id: 'nav-courtyard-to-facade',
        label: 'Grand Facade',
        yaw: -105,
        pitch: -2,
        targetSpaceId: 'entrance-facade',
      },
      {
        id: 'nav-courtyard-to-hall',
        label: 'Main Mandapam Hall',
        yaw: 95,
        pitch: 2,
        targetSpaceId: 'grand-hall',
      },
    ],
  },
  {
    id: 'open-terrace',
    shortName: 'Sky Terrace',
    panoramaImage: panoSkyTerraceImg,
    initialYaw: 0,
    initialPitch: 4,
    zenithColor: '#0c2d42',
    nadirColor: '#362d26',
    hotspots: [
      {
        id: 'nav-terrace-to-hall',
        label: 'Main Mandapam Hall',
        yaw: -32,
        pitch: 2,
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-terrace-to-dining',
        label: 'Dining Hall',
        yaw: -115,
        pitch: -4,
        targetSpaceId: 'dining-hall',
      },
    ],
  },
  {
    id: 'entrance-facade',
    shortName: 'Grand Facade',
    panoramaImage: panoGrandFacadeImg,
    initialYaw: 0,
    initialPitch: 5,
    zenithColor: '#12294a',
    nadirColor: '#362d25',
    hotspots: [
      {
        id: 'nav-facade-to-hall',
        label: 'Main Mandapam Hall',
        yaw: 18,
        pitch: -3,
        targetSpaceId: 'grand-hall',
      },
      {
        id: 'nav-facade-to-courtyard',
        label: 'Temple Courtyard',
        yaw: 88,
        pitch: -4,
        targetSpaceId: 'temple-courtyard',
      },
    ],
  },
];

interface ProjectedHotspot extends NavHotspot {
  screenX: number;
  screenY: number;
  visible: boolean;
}

function sphericalToVector3(
  yawDeg: number,
  pitchDeg: number,
  radius = 42
): THREE.Vector3 {
  const yawRad = THREE.MathUtils.degToRad(yawDeg);
  const pitchRad = THREE.MathUtils.degToRad(pitchDeg);
  const cosPitch = Math.cos(pitchRad);
  const x = radius * Math.sin(yawRad) * cosPitch;
  const y = radius * Math.sin(pitchRad);
  const z = -radius * Math.cos(yawRad) * cosPitch;
  return new THREE.Vector3(x, y, z);
}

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
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, zenithColor);
    bgGrad.addColorStop(0.5, '#1a1510');
    bgGrad.addColorStop(1, nadirColor);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const blendWidth = Math.round(width * 0.08);
    ctx.drawImage(img, 0, 0, width, height);

    for (let i = 0; i < blendWidth; i++) {
      const alpha = (1 - i / blendWidth) * 0.5;
      ctx.save();
      ctx.globalAlpha = alpha;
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

export const VirtualTourSection: React.FC<VirtualTourSectionProps> = () => {
  const [activeSpaceId, setActiveSpaceId] = useState<SpaceId>('grand-hall');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);
  const [isLoadingTexture, setIsLoadingTexture] = useState<boolean>(true);

  const activeSpace =
    TOUR_SPACES.find((s) => s.id === activeSpaceId) || TOUR_SPACES[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const viewerWrapperRef = useRef<HTMLDivElement>(null);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const sphereMeshRef = useRef<
    THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial> | null
  >(null);
  const textureCacheRef = useRef<Map<SpaceId, THREE.CanvasTexture>>(new Map());
  const activeSpaceRef = useRef<TourSpace>(activeSpace);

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

  const animateCameraToAngles = useCallback(
    (yawDeg: number, pitchDeg: number) => {
      lookLerpRef.current = {
        active: true,
        targetYaw: yawDeg,
        targetPitch: THREE.MathUtils.clamp(pitchDeg, -45, 45),
      };
    },
    []
  );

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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 1100;
    const height = container.clientHeight || 620;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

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

    const sphereGeo = new THREE.SphereGeometry(60, 72, 48);
    sphereGeo.scale(-1, 1, 1);
    sphereGeo.rotateY(-Math.PI / 2);

    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.FrontSide,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphereMesh);
    sphereMeshRef.current = sphereMesh;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.rotateSpeed = -0.45;
    controls.minPolarAngle = THREE.MathUtils.degToRad(28);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(148);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;
    controlsRef.current = controls;

    const handleControlStart = () => {
      lookLerpRef.current.active = false;
    };
    controls.addEventListener('start', handleControlStart);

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
    };
    renderer.domElement.addEventListener('wheel', handleWheel, {
      passive: false,
    });

    let animFrameId: number;
    const lookDir = new THREE.Vector3();

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);

      if (lookLerpRef.current.active) {
        const targetYawRad = THREE.MathUtils.degToRad(
          lookLerpRef.current.targetYaw
        );
        const targetPitchRad = THREE.MathUtils.degToRad(
          lookLerpRef.current.targetPitch
        );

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
      camera.getWorldDirection(lookDir);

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

  useEffect(() => {
    loadPanoramaForSpace(activeSpace);
  }, [activeSpace, loadPanoramaForSpace]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const handleResetView = () => {
    setAutoRotate(true);
    if (cameraRef.current) {
      cameraRef.current.fov = 68;
      cameraRef.current.updateProjectionMatrix();
    }
    animateCameraToAngles(activeSpace.initialYaw, activeSpace.initialPitch);
  };

  const handleZoomStep = (delta: number) => {
    if (!cameraRef.current) return;
    const nextFov = THREE.MathUtils.clamp(cameraRef.current.fov + delta, 38, 85);
    cameraRef.current.fov = nextFov;
    cameraRef.current.updateProjectionMatrix();
  };

  const toggleFullscreen = () => {
    if (!viewerWrapperRef.current) return;
    if (!document.fullscreenElement) {
      viewerWrapperRef.current
        .requestFullscreen?.()
        .then(() => setIsFullscreen(true))
        .catch(() => setIsFullscreen(!isFullscreen));
    } else {
      document
        .exitFullscreen?.()
        .then(() => setIsFullscreen(false))
        .catch(() => setIsFullscreen(false));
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
      className="py-16 sm:py-20 bg-white text-[#1A1A1A] border-t border-neutral-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Header & Location Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Interactive 360° Panoramic Walkthrough
          </h2>

          {/* Clean Location Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {TOUR_SPACES.map((space) => {
              const isActive = space.id === activeSpaceId;
              return (
                <button
                  key={space.id}
                  onClick={() => setActiveSpaceId(space.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all shrink-0 border ${
                    isActive
                      ? 'bg-[#234D3C] text-white border-[#234D3C] shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  {space.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Minimal 360° Panoramic Viewer */}
        <div
          ref={viewerWrapperRef}
          className="relative w-full rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-950 shadow-sm"
        >
          {/* Minimal Top Overlay: Current Location & Demo Badge */}
          <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-neutral-200 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#234D3C]" />
              <span className="text-xs sm:text-sm font-semibold text-neutral-900">
                {activeSpace.shortName}
              </span>
            </div>

            <span className="bg-white/90 backdrop-blur-sm border border-neutral-200 text-neutral-600 px-3 py-1 rounded-full text-[11px] font-medium">
              Demo 360° Preview
            </span>
          </div>

          {/* 360° Canvas Container */}
          <div
            ref={containerRef}
            className="w-full h-[420px] sm:h-[540px] lg:h-[640px] cursor-grab active:cursor-grabbing relative"
          />

          {/* Loading Indicator */}
          {isLoadingTexture && (
            <div className="absolute inset-0 z-20 bg-neutral-950/50 backdrop-blur-xs flex items-center justify-center pointer-events-none">
              <div className="w-9 h-9 rounded-full border-2 border-white border-t-transparent animate-spin" />
            </div>
          )}

          {/* In-Scene 360° Navigation Portals */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {projectedHotspots.map((hs) => {
              if (!hs.visible) return null;
              return (
                <button
                  key={hs.id}
                  onClick={() => setActiveSpaceId(hs.targetSpaceId)}
                  style={{
                    left: `${hs.screenX}px`,
                    top: `${hs.screenY}px`,
                  }}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#234D3C] text-neutral-900 hover:text-white border border-neutral-200 text-xs font-medium shadow-md transition-all duration-200"
                >
                  <Navigation className="w-3 h-3 text-[#C5A45D]" />
                  <span className="whitespace-nowrap">{hs.label}</span>
                </button>
              );
            })}
          </div>

          {/* Essential Bottom Navigation Controls */}
          <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
            {/* Previous / Next Location Switcher */}
            <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur-sm border border-neutral-200 p-1 rounded-full shadow-sm">
              <button
                onClick={goToPrevSpace}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                aria-label="Previous location"
                title="Previous location"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium text-neutral-600 px-1.5 select-none">
                {currentSpaceIndex + 1} / {TOUR_SPACES.length}
              </span>
              <button
                onClick={goToNextSpace}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                aria-label="Next location"
                title="Next location"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Essential 360° Viewer Controls */}
            <div className="pointer-events-auto flex items-center gap-1 bg-white/95 backdrop-blur-sm border border-neutral-200 p-1 rounded-full shadow-sm">
              <button
                onClick={() => handleZoomStep(-8)}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleZoomStep(8)}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`p-2 rounded-full transition-colors ${
                  autoRotate
                    ? 'bg-[#234D3C] text-white'
                    : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100'
                }`}
                title={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
                aria-label={autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
              >
                {autoRotate ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>
              <button
                onClick={handleResetView}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                title="Reset View"
                aria-label="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-full text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 transition-colors"
                title="Fullscreen"
                aria-label="Fullscreen"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
