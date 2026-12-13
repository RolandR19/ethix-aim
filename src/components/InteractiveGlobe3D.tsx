import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronUp,
  Compass,
  Globe,
  MapPin,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import { EXPEDITION_STOPS, ExpeditionStop } from '../data/expeditions';
import { PhotoPoemItem } from '../data/photos';
import {
  applyStudioEnvironment,
  createProceduralEarthTextures,
  createStudioRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
  latLngToVector3,
  scheduleAfterDraw
} from '../three/threeUtils';

interface InteractiveGlobe3DProps {
  lang: 'en' | 'fr';
  photos: PhotoPoemItem[];
  mode?: 'homepage' | 'fullscreen';
  onOpenPhoto?: (photoId: string) => void;
  onOpenWorldMap?: () => void;
}

interface GlobeTargetStop {
  id: string;
  nameFr: string;
  nameEn: string;
  countryLabelFr: string;
  countryLabelEn: string;
  terrainFr: string;
  terrainEn: string;
  storyFr: string;
  storyEn: string;
  lat: number;
  lng: number;
}

const QUICK_VIEWS = [
  { id: 'europe', labelFr: 'Europe', labelEn: 'Europe', lat: 45.2, lng: 6.8, stopId: 'fr-marseille' },
  { id: 'africa', labelFr: 'Afrique du Sud', labelEn: 'South Africa', lat: -28.5, lng: 24.5, stopId: 'za-kruger' },
  { id: 'americas', labelFr: 'États-Unis', labelEn: 'USA', lat: 36.0, lng: -79.0, stopId: 'usa-nyc' },
  { id: 'hongkong', labelFr: 'Hong Kong', labelEn: 'Hong Kong', lat: 22.32, lng: 114.17, stopId: 'hk-hong-kong' },
  { id: 'australia', labelFr: 'Australie', labelEn: 'Australia', lat: -36.5, lng: 146.5, stopId: 'au-tasmania' }
];

// Reusable math scratch objects (zero GC inside animation loop)
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _vecC = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _quat = new THREE.Quaternion();
const _mat4 = new THREE.Matrix4();
const _scale = new THREE.Vector3();
const _pointer = new THREE.Vector2();

function findMatchingPhoto(stop: GlobeTargetStop, photos: PhotoPoemItem[]): PhotoPoemItem | null {
  const hay = `${stop.nameEn} ${stop.countryLabelEn}`.toLowerCase();
  const byRegion = photos.find((p) => {
    const loc = `${p.locationEn} ${p.region}`.toLowerCase();
    if (hay.includes('australia') || hay.includes('tasmania') || hay.includes('melbourne') || hay.includes('sydney')) {
      return p.region === 'australia';
    }
    if (hay.includes('hong kong') || hay.includes('asia')) {
      return p.region === 'asia';
    }
    if (hay.includes('united states') || hay.includes('new york') || hay.includes('miami') || hay.includes('guadeloupe')) {
      return p.region === 'americas';
    }
    if (hay.includes('alps') || hay.includes('ski') || hay.includes('chamonix') || hay.includes('alpe')) {
      return p.region === 'alps';
    }
    if (hay.includes('france') || hay.includes('monaco') || hay.includes('marseille') || hay.includes('nice') || hay.includes('cannes')) {
      return p.region === 'riviera';
    }
    if (hay.includes('italy') || hay.includes('rome') || hay.includes('venice') || hay.includes('florence')) {
      return p.region === 'italy';
    }
    if (hay.includes('spain') || hay.includes('poland') || hay.includes('belgium') || hay.includes('netherlands')) {
      return p.region === 'europe';
    }
    return loc.includes(stop.nameEn.toLowerCase());
  });
  return byRegion || photos[0] || null;
}

export const InteractiveGlobe3D: React.FC<InteractiveGlobe3DProps> = ({
  lang,
  photos,
  mode = 'homepage',
  onOpenPhoto,
  onOpenWorldMap
}) => {
  const isFr = lang === 'fr';
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedStop, setSelectedStop] = useState<GlobeTargetStop>(
    () => EXPEDITION_STOPS.find((s) => s.id === 'hk-hong-kong') || EXPEDITION_STOPS[0]
  );
  const [autoSpin, setAutoSpin] = useState<boolean>(true);
  const [showRings, setShowRings] = useState<boolean>(true);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  // Refs synced into the stable Three.js render loop without tearing down WebGL
  const autoSpinRef = useRef<boolean>(autoSpin);
  const showRingsRef = useRef<boolean>(showRings);
  const langRef = useRef<'en' | 'fr'>(lang);
  const cameraGoalRef = useRef<THREE.Vector3 | null>(null);
  const selectedIdRef = useRef<string>(selectedStop.id);
  const globeRotationYRef = useRef<number>(0);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    showRingsRef.current = showRings;
  }, [showRings]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    selectedIdRef.current = selectedStop.id;
  }, [selectedStop]);

  const allTargets = useMemo<GlobeTargetStop[]>(() => [...EXPEDITION_STOPS], []);

  const matchingPhoto = useMemo(
    () => findMatchingPhoto(selectedStop, photos),
    [selectedStop, photos]
  );

  const flyToCoordinates = (lat: number, lng: number, distance = 4.65) => {
    const goal = latLngToVector3(lat, lng, distance, new THREE.Vector3());
    goal.applyAxisAngle(_up, globeRotationYRef.current);
    cameraGoalRef.current = goal;
  };

  const handleQuickJump = (view: (typeof QUICK_VIEWS)[number]) => {
    const found = allTargets.find((t) => t.id === view.stopId);
    if (found) {
      setSelectedStop(found);
      flyToCoordinates(found.lat, found.lng, 4.55);
    } else {
      flyToCoordinates(view.lat, view.lng, 4.6);
    }
    setAutoSpin(false);
  };

  const handleResetView = () => {
    cameraGoalRef.current = new THREE.Vector3(3.6, 1.85, 3.25);
    setAutoSpin(true);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090d11');
    scene.fog = new THREE.FogExp2('#090d11', 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(3.55, 1.8, 3.2);

    const renderer = createStudioRenderer(width, height, isSoftwareGl);
    container.replaceChildren();
    container.appendChild(renderer.domElement);

    const envTexture = applyStudioEnvironment(renderer, scene);

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#9ec7f0', '#231b12', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff1d6', 2.4);
    keyLight.position.set(6, 5, 6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#4ba3e3', 1.15);
    rimLight.position.set(-6, -2, -5);
    scene.add(rimLight);

    // OrbitControls with smooth damping
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = true;
    controls.minDistance = 2.85;
    controls.maxDistance = 8.2;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.65;
    controls.addEventListener('start', () => {
      cameraGoalRef.current = null;
    });

    // World Assembly Group (multi-part composite hero)
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const GLOBE_RADIUS = 1.65;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { map, bumpMap, roughnessMap } = createProceduralEarthTextures(maxAniso);

    // Part 1: PBR Earth Sphere
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.032,
      roughnessMap,
      roughness: 0.95,
      metalness: 0.08
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthMesh.receiveShadow = !isSoftwareGl;
    globeGroup.add(earthMesh);

    // Part 2: Subtle Fresnel Atmosphere Rim Halo
    const atmosGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.032, 48, 36);
    const atmosMat = new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color('#47a8e5') }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.8);
          gl_FragColor = vec4(glowColor, rim * 0.62);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide
    });
    const atmosphereMesh = new THREE.Mesh(atmosGeo, atmosMat);
    atmosphereMesh.renderOrder = 2;
    globeGroup.add(atmosphereMesh);

    // Part 3: Brushed Brass Astrolabe Gimbal Rings (toggleable)
    const ringsGroup = new THREE.Group();
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: '#d4a33a',
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.7,
      clearcoat: 0.4
    });
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_RADIUS * 1.24, 0.014, 16, 128),
      brassMat
    );
    outerRing.rotation.x = Math.PI / 2 - 0.28;
    ringsGroup.add(outerRing);

    const meridianRing = new THREE.Mesh(
      new THREE.TorusGeometry(GLOBE_RADIUS * 1.15, 0.009, 14, 128),
      new THREE.MeshStandardMaterial({
        color: '#8f7236',
        metalness: 0.88,
        roughness: 0.34
      })
    );
    meridianRing.rotation.y = Math.PI / 5;
    ringsGroup.add(meridianRing);

    // Small brass calibration ticks around the outer ring (InstancedMesh)
    const tickGeo = new THREE.BoxGeometry(0.012, 0.045, 0.012);
    const tickCount = 36;
    const ticksInstanced = new THREE.InstancedMesh(tickGeo, brassMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      _vecA.set(Math.cos(a) * GLOBE_RADIUS * 1.24, Math.sin(a) * GLOBE_RADIUS * 1.24, 0);
      _quat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
      _scale.set(1, i % 3 === 0 ? 1.5 : 0.9, 1);
      _mat4.compose(_vecA, _quat, _scale);
      ticksInstanced.setMatrixAt(i, _mat4);
    }
    ticksInstanced.instanceMatrix.needsUpdate = true;
    ticksInstanced.computeBoundingSphere();
    outerRing.add(ticksInstanced);
    globeGroup.add(ringsGroup);

    // Part 4: Starfield (InstancedMesh)
    const starCount = 280;
    const starGeo = new THREE.OctahedronGeometry(0.022, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: '#d7e3f4' });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const starColor = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
      const r = 10 + Math.random() * 14;
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      _vecA.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      _quat.identity();
      const s = 0.55 + Math.random() * 1.15;
      _scale.set(s, s, s);
      _mat4.compose(_vecA, _quat, _scale);
      stars.setMatrixAt(i, _mat4);
      starColor.setHSL(0.56 + (Math.random() - 0.5) * 0.14, 0.35, 0.72 + Math.random() * 0.25);
      stars.setColorAt(i, starColor);
    }
    stars.instanceMatrix.needsUpdate = true;
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    // Part 5: All 46 Visited Stop Pins (InstancedMesh stems + heads + Layer-1 raycast proxies)
    const stopCount = EXPEDITION_STOPS.length;
    const stemGeo = new THREE.CylinderGeometry(0.009, 0.005, 0.11, 8);
    const stemMat = new THREE.MeshStandardMaterial({
      color: '#f5b700',
      metalness: 0.82,
      roughness: 0.24
    });
    const stemsMesh = new THREE.InstancedMesh(stemGeo, stemMat, stopCount);

    const headGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const headMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#f5b700',
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.3
    });
    const headsMesh = new THREE.InstancedMesh(headGeo, headMat, stopCount);

    const clickProxies: THREE.Mesh[] = [];
    const proxyGeo = new THREE.SphereGeometry(0.09, 8, 8);
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });

    const colorVisited = new THREE.Color('#f5b700');
    const colorHongKong = new THREE.Color('#ff8b3d');
    const colorSelected = new THREE.Color('#ffffff');

    EXPEDITION_STOPS.forEach((stop, idx) => {
      const surfacePos = latLngToVector3(stop.lat, stop.lng, GLOBE_RADIUS, _vecA);
      const normal = _vecB.copy(surfacePos).normalize();
      _quat.setFromUnitVectors(_up, normal);

      // Stem sitting flush on globe surface
      _vecC.copy(normal).multiplyScalar(GLOBE_RADIUS + 0.055);
      _scale.set(1, 1, 1);
      _mat4.compose(_vecC, _quat, _scale);
      stemsMesh.setMatrixAt(idx, _mat4);

      // Head orb at pin tip
      _vecC.copy(normal).multiplyScalar(GLOBE_RADIUS + 0.115);
      const isHk = stop.id === 'hk-hong-kong';
      const headScale = isHk ? 1.35 : 1.0;
      _scale.set(headScale, headScale, headScale);
      _mat4.compose(_vecC, _quat, _scale);
      headsMesh.setMatrixAt(idx, _mat4);
      headsMesh.setColorAt(idx, isHk ? colorHongKong : colorVisited);

      // Invisible click proxy on Layer 1
      const proxy = new THREE.Mesh(proxyGeo, proxyMat);
      proxy.position.copy(_vecC);
      proxy.layers.set(1);
      proxy.userData.stop = stop;
      proxy.userData.index = idx;
      globeGroup.add(proxy);
      clickProxies.push(proxy);
    });

    stemsMesh.instanceMatrix.needsUpdate = true;
    stemsMesh.computeBoundingSphere();
    headsMesh.instanceMatrix.needsUpdate = true;
    if (headsMesh.instanceColor) headsMesh.instanceColor.needsUpdate = true;
    headsMesh.computeBoundingSphere();

    globeGroup.add(stemsMesh);
    globeGroup.add(headsMesh);

    // Part 6: Sweeping 3D Geodesic Flight Arcs across explored continents
    const buildFlightArc = (
      fromLat: number,
      fromLng: number,
      toLat: number,
      toLng: number,
      altitude: number,
      colorHex: string,
      tubeRadius = 0.0085
    ) => {
      const start = latLngToVector3(fromLat, fromLng, GLOBE_RADIUS + 0.02, new THREE.Vector3());
      const end = latLngToVector3(toLat, toLng, GLOBE_RADIUS + 0.02, new THREE.Vector3());
      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(GLOBE_RADIUS + altitude);
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const geo = new THREE.TubeGeometry(curve, 48, tubeRadius, 8, false);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.4,
        transparent: true,
        opacity: 0.82
      });
      const mesh = new THREE.Mesh(geo, mat);
      globeGroup.add(mesh);
      return curve;
    };

    // Key explored routes connecting Europe -> South Africa -> USA -> Hong Kong -> Australia
    buildFlightArc(43.29, 5.37, -26.2, 28.04, 0.46, '#f5b700', 0.006); // Marseille -> Johannesburg
    buildFlightArc(48.85, 2.35, 40.71, -74.0, 0.44, '#f5b700', 0.006); // Paris -> NYC
    buildFlightArc(48.85, 2.35, 22.32, 114.17, 0.56, '#f59e0b', 0.0075); // Europe -> Hong Kong
    const activeRouteCurve = buildFlightArc(22.32, 114.17, -37.81, 144.96, 0.54, '#f5b700', 0.009); // Hong Kong -> Melbourne/Australia

    // Animated golden traveler beacon gliding smoothly along the Hong Kong -> Australia route
    const travelerMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.042, 0),
      new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#f5b700',
        emissiveIntensity: 1.1,
        roughness: 0.2,
        metalness: 0.5
      })
    );
    globeGroup.add(travelerMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting on Layer 1 only
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverTime = 0;

    const getPointerNDC = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverTime < 45) return;
      lastHoverTime = now;

      getPointerNDC(e);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(clickProxies, false);
      if (hits.length > 0) {
        const stop = hits[0].object.userData.stop as GlobeTargetStop;
        renderer.domElement.style.cursor = 'pointer';
        setHoveredLabel(
          langRef.current === 'fr'
            ? `${stop.nameFr} · ${stop.countryLabelFr}`
            : `${stop.nameEn} · ${stop.countryLabelEn}`
        );
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredLabel(null);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Dragging globe, not clicking pin

      getPointerNDC(e);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(clickProxies, false);
      if (hits.length > 0) {
        const stop = hits[0].object.userData.stop as GlobeTargetStop;
        setSelectedStop(stop);
        setAutoSpin(false);
        const targetPos = latLngToVector3(
          stop.lat,
          stop.lng,
          4.5,
          new THREE.Vector3()
        );
        // Apply current globeGroup Y rotation so camera flies to world position of the clicked stop
        targetPos.applyAxisAngle(_up, globeGroup.rotation.y);
        cameraGoalRef.current = targetPos;
      }
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Animation loop with Software WebGL pacing
    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();
    let prevSelectedId = '';

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Update selected pin highlight color when selection changes
      if (prevSelectedId !== selectedIdRef.current) {
        prevSelectedId = selectedIdRef.current;
        EXPEDITION_STOPS.forEach((stop, idx) => {
          if (stop.id === prevSelectedId) {
            headsMesh.setColorAt(idx, colorSelected);
          } else if (stop.id === 'hk-hong-kong') {
            headsMesh.setColorAt(idx, colorHongKong);
          } else {
            headsMesh.setColorAt(idx, colorVisited);
          }
        });
        if (headsMesh.instanceColor) headsMesh.instanceColor.needsUpdate = true;
      }

      // Smooth auto-spin when enabled and no scripted camera fly-to is active
      if (autoSpinRef.current && !cameraGoalRef.current) {
        globeGroup.rotation.y += delta * 0.14;
      }
      globeRotationYRef.current = globeGroup.rotation.y;

      // Toggle orbital rings visibility
      ringsGroup.visible = showRingsRef.current;
      if (ringsGroup.visible) {
        outerRing.rotation.z = elapsed * 0.08;
      }

      // Glide traveler beacon along Hong Kong -> Australia arc
      const arcT = (elapsed * 0.22) % 1;
      activeRouteCurve.getPointAt(arcT, travelerMesh.position);
      travelerMesh.rotation.y = elapsed * 2.4;
      travelerMesh.rotation.x = elapsed * 1.4;

      // Frame-rate independent smooth camera fly-to damping
      if (cameraGoalRef.current) {
        const goal = cameraGoalRef.current;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, goal.x, 5.2, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, goal.y, 5.2, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, goal.z, 5.2, delta);
        if (camera.position.distanceTo(goal) < 0.04) {
          cameraGoalRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      envTexture.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, []);

  // Re-sync quick-jump to account for current globe spin if clicked from buttons
  const handleContinentSelect = (view: (typeof QUICK_VIEWS)[number]) => {
    handleQuickJump(view);
  };

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#090d11] border border-[var(--border-strong)] ${
        mode === 'fullscreen'
          ? 'h-[calc(100vh-148px)] min-h-[560px]'
          : 'h-[540px] sm:h-[620px]'
      }`}
    >
      {/* Isolated WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full"
        aria-label={
          isFr
            ? 'Globe 3D interactif Three.js des 46 lieux explorés par EthixAIM'
            : 'Interactive Three.js 3D Globe of 46 places explored by EthixAIM'
        }
      />

      {/* Minimal Top-Left Header Badge (Zero backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex flex-wrap items-start justify-between gap-3 z-10">
        <div className="bg-[#0b1016]/92 border border-white/15 px-3.5 py-2.5 max-w-md pointer-events-auto">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#f5b700]">
            <Globe size={13} />
            <span>
              {isFr
                ? 'Globe 3D · 46 Lieux Explorés'
                : '3D Globe · 46 Explored Stops'}
            </span>
          </div>
          <p className="text-xs text-[#d6dce4] mt-1">
            {hoveredLabel ? (
              <span className="text-[#f5b700] font-medium">{hoveredLabel}</span>
            ) : isFr ? (
              'Glissez pour tourner · Molette pour zoomer · Cliquez sur un point doré'
            ) : (
              'Drag to orbit · Scroll to zoom · Click any golden beacon'
            )}
          </p>
        </div>

        {mode === 'homepage' && onOpenWorldMap && (
          <button
            type="button"
            onClick={onOpenWorldMap}
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 bg-[#f5b700] text-[#0b0d0c] font-semibold text-xs hover:bg-[#ffc928] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass size={14} />
            <span>{isFr ? 'Ouvrir la carte du monde' : 'Open World Map'}</span>
            <ArrowRight size={13} />
          </button>
        )}
      </div>

      {/* Collapsible Unified Bottom Control Dock (Zero Side Occlusion, Zero backdrop-filter) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[min(940px,95%)] z-20 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          className="px-3.5 py-1 bg-[#0b1016]/95 border border-b-0 border-white/20 text-[11px] font-mono uppercase tracking-wider text-[#d6dce4] hover:text-[#f5b700] inline-flex items-center gap-1.5 cursor-pointer"
        >
          {dockOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
          <span>
            {dockOpen
              ? isFr
                ? 'Masquer le panneau'
                : 'Hide Controls'
              : isFr
                ? 'Afficher le panneau & infos'
                : 'Show Controls & Info'}
          </span>
        </button>

        {dockOpen && (
          <div className="w-full bg-[#0b1016]/95 border border-white/20 p-3.5 sm:p-4 text-[#f1f4f8] space-y-3">
            {/* Selected Stop Readout Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/12">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#f5b700]">
                    <MapPin size={12} />
                    {isFr ? selectedStop.countryLabelFr : selectedStop.countryLabelEn}
                  </span>
                  <span className="text-white/35" aria-hidden="true">·</span>
                  <span className="text-white/65 tabular-nums">
                    {selectedStop.lat.toFixed(2)}°, {selectedStop.lng.toFixed(2)}°
                  </span>
                  <span className="text-white/35 hidden sm:inline" aria-hidden="true">·</span>
                  <span className="text-white/65 hidden sm:inline">
                    {isFr ? selectedStop.terrainFr : selectedStop.terrainEn}
                  </span>
                </div>
                <h3 className="editorial-headline text-base sm:text-lg font-bold text-white leading-snug mt-0.5">
                  {isFr ? selectedStop.nameFr : selectedStop.nameEn}
                </h3>
                <p className="text-xs text-[#c7d0db] line-clamp-2 mt-0.5">
                  {isFr ? selectedStop.storyFr : selectedStop.storyEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {matchingPhoto && onOpenPhoto && (
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(matchingPhoto.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#f5b700] text-[#0b0d0c] font-semibold text-xs hover:bg-[#ffc928] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Camera size={13} />
                    <span>{isFr ? 'Voir photo liée' : 'View Related Photo'}</span>
                  </button>
                )}
                {onOpenWorldMap && (
                  <button
                    type="button"
                    onClick={onOpenWorldMap}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/25 text-white hover:border-[#f5b700] hover:text-[#f5b700] text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Compass size={13} />
                    <span>{isFr ? 'Carte 2D' : '2D Map'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Bottom Controls Strip: Quick Continent Jump + Spin/Rings/Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {QUICK_VIEWS.map((view) => {
                  const isActive = selectedStop.id === view.stopId;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => handleContinentSelect(view)}
                      className={`px-2.5 py-1.5 text-[11px] font-mono border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#f5b700] text-[#0b0d0c] border-[#f5b700] font-semibold'
                          : 'bg-transparent text-[#d6dce4] border-white/15 hover:border-[#f5b700] hover:text-[#f5b700]'
                      }`}
                    >
                      {isFr ? view.labelFr : view.labelEn}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoSpin((s) => !s)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-mono border border-white/20 text-[#d6dce4] hover:border-[#f5b700] hover:text-[#f5b700] whitespace-nowrap cursor-pointer"
                >
                  {autoSpin ? <Pause size={12} /> : <Play size={12} />}
                  <span>{autoSpin ? (isFr ? 'Pause' : 'Pause') : isFr ? 'Rotation' : 'Spin'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowRings((r) => !r)}
                  className={`px-2.5 py-1.5 text-[11px] font-mono border whitespace-nowrap cursor-pointer ${
                    showRings
                      ? 'border-[#f5b700]/60 text-[#f5b700]'
                      : 'border-white/20 text-[#9aa5b4]'
                  }`}
                >
                  {isFr ? 'Anneaux' : 'Rings'}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  title={isFr ? 'Réinitialiser la vue' : 'Reset camera view'}
                  className="p-1.5 border border-white/20 text-[#d6dce4] hover:border-[#f5b700] hover:text-[#f5b700] cursor-pointer"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
