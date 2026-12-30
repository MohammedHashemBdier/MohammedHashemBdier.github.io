/**
 * MHB Architectural Spatial Observatory — Three.js (r170) Engine
 * Procedural 3D Isometric MHB Core, twin copper orbital gimbals,
 * scroll-choreographed 6-chapter camera & explosion transitions,
 * project-category geometric morphs, Dark/Light theme sync, and RTL mirroring.
 */
import * as THREE from './assets/vendor/three.module.min.js';

const THEMES = {
  dark: {
    fogColor: 0x00101c,
    fogDensity: 0.042,
    ambientColor: 0x467294,
    ambientIntensity: 0.85,
    hemiSky: 0x90c2e7,
    hemiGround: 0x00101c,
    hemiIntensity: 0.55,
    keyColor: 0xffe4ce,
    keyIntensity: 2.85,
    rimColor: 0xd28b5c,
    rimIntensity: 3.1,
    fillColor: 0x3490cc,
    fillIntensity: 1.75,
    navyBlockColor: 0x0f3d5e,
    navyBlockEmissive: 0x041a2b,
    navyBlockRoughness: 0.25,
    navyBlockMetalness: 0.68,
    copperBlockColor: 0xd28b5c,
    copperBlockEmissive: 0x522810,
    edgeColor: 0xe6a67a,
    edgeOpacity: 0.58,
    ringPrimaryColor: 0xd28b5c,
    ringPrimaryEmissive: 0x3a1c0a,
    ringSecondaryColor: 0xebb995,
    haloColor: 0x6ea0c2,
    haloOpacity: 0.22,
    heartColor: 0xebb995,
    heartEmissive: 0xd28b5c,
    particlePrimary: 0xd28b5c,
    particleSecondary: 0x8eb8d6,
    particleOpacity: 0.72,
    constellationLineColor: 0xd28b5c,
    constellationLineOpacity: 0.13
  },
  light: {
    fogColor: 0xf3f6fa,
    fogDensity: 0.032,
    ambientColor: 0xeef4fa,
    ambientIntensity: 1.45,
    hemiSky: 0xffffff,
    hemiGround: 0xcbd9e6,
    hemiIntensity: 1.0,
    keyColor: 0xfff8f2,
    keyIntensity: 2.15,
    rimColor: 0xc87842,
    rimIntensity: 1.85,
    fillColor: 0x7ba3c0,
    fillIntensity: 1.05,
    navyBlockColor: 0xd4e1ec,
    navyBlockEmissive: 0x1b3347,
    navyBlockRoughness: 0.36,
    navyBlockMetalness: 0.32,
    copperBlockColor: 0xc97b46,
    copperBlockEmissive: 0x301607,
    edgeColor: 0x3a627f,
    edgeOpacity: 0.42,
    ringPrimaryColor: 0xc27440,
    ringPrimaryEmissive: 0x240e04,
    ringSecondaryColor: 0x4f748f,
    haloColor: 0x284e69,
    haloOpacity: 0.16,
    heartColor: 0xd28b5c,
    heartEmissive: 0xb96b38,
    particlePrimary: 0xb96b38,
    particleSecondary: 0x3a627f,
    particleOpacity: 0.42,
    constellationLineColor: 0x3a627f,
    constellationLineOpacity: 0.1
  }
};

const CHAPTER_IDS = ['top', 'craft', 'projects', 'experience', 'skills', 'contact'];

// Chapter choreography keyframes (x is multiplied by dirSign: +1 LTR, -1 RTL)
const CHAPTERS = [
  // 0: Hero (#top) — tightly assembled isometric core framed unobstructed above the portrait
  {
    camPos: [0.0, 0.25, 8.8],
    lookAt: [0.0, 0.0, 0.0],
    coreOffset: [2.55, 1.32, -0.55],
    mobileCoreOffset: [0.0, -1.75, -2.9],
    coreScale: 0.86,
    explode: 0.02,
    ringScale: 0.9,
    ringTilt: [0.38, 0.22],
    spinSpeed: 0.22,
    heartScale: 0.82
  },
  // 1: Engineering Philosophy & Metrics (#craft) — exploded architectural blueprint view
  {
    camPos: [0.25, 0.65, 8.5],
    lookAt: [0.0, 0.0, 0.0],
    coreOffset: [-1.85, 0.05, -0.35],
    mobileCoreOffset: [0.0, 0.2, -2.0],
    coreScale: 0.95,
    explode: 0.92,
    ringScale: 1.15,
    ringTilt: [0.95, -0.45],
    spinSpeed: 0.34,
    heartScale: 1.38
  },
  // 2: Projects Showcase (#projects) — wide serene isometric vantage + category morph stage
  {
    camPos: [0.0, 1.35, 10.2],
    lookAt: [0.0, -0.15, 0.0],
    coreOffset: [2.55, 0.35, -1.1],
    mobileCoreOffset: [0.0, 0.45, -2.6],
    coreScale: 0.88,
    explode: 0.34,
    ringScale: 1.08,
    ringTilt: [0.65, 0.72],
    spinSpeed: 0.18,
    heartScale: 1.05
  },
  // 3: Experience & Education (#experience) — lateral architectural arc
  {
    camPos: [-0.45, -0.25, 8.9],
    lookAt: [0.0, 0.0, 0.0],
    coreOffset: [-2.15, -0.2, -0.6],
    mobileCoreOffset: [0.0, -0.2, -2.2],
    coreScale: 0.92,
    explode: 0.26,
    ringScale: 1.12,
    ringTilt: [-0.52, 0.62],
    spinSpeed: 0.16,
    heartScale: 0.95
  },
  // 4: Core Tech Stack (#skills) — expanded orbital planetary telemetry field
  {
    camPos: [0.2, 0.85, 9.4],
    lookAt: [0.0, 0.0, 0.0],
    coreOffset: [1.95, -0.1, -0.75],
    mobileCoreOffset: [0.0, 0.1, -2.3],
    coreScale: 0.9,
    explode: 0.58,
    ringScale: 1.34,
    ringTilt: [1.18, 0.32],
    spinSpeed: 0.26,
    heartScale: 1.18
  },
  // 5: Contact CTA (#contact) — reassembled luminous copper-ringed beacon
  {
    camPos: [0.0, 0.15, 7.6],
    lookAt: [0.0, 0.0, 0.0],
    coreOffset: [0.0, 0.1, -1.2],
    mobileCoreOffset: [0.0, 0.2, -2.1],
    coreScale: 1.06,
    explode: 0.0,
    ringScale: 1.18,
    ringTilt: [0.28, -0.18],
    spinSpeed: 0.28,
    heartScale: 1.0
  }
];

function createCircleParticleTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.85)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.2)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

class MHBSceneController {
  constructor() {
    this.canvas = document.getElementById('scene3d');
    this.state = {
      theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
      rtl: document.documentElement.dir === 'rtl',
      category: 'all',
      activeChapter: 0,
      motionEnabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      webgl: false
    };

    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.pulseEnergy = 0;
    this.rafId = null;
    this.lastTime = 0;
    this.elapsed = 0;
    this.isMobile = window.innerWidth < 960;
    this.heroVisualNdcX = null;
    this.scrollProgress = 0;
    this.chapterWeights = { index: 0, next: 0, alpha: 0 };

    // Smoothed live interpolation values
    this.cur = {
      camPos: new THREE.Vector3(0, 0.35, 8.2),
      lookAt: new THREE.Vector3(0, 0, 0),
      coreOffset: new THREE.Vector3(2.15, 0.15, 0),
      coreScale: 1.0,
      explode: 0.04,
      ringScale: 1.0,
      ringTiltX: 0.42,
      ringTiltZ: 0.25,
      spinSpeed: 0.22,
      heartScale: 0.85,
      dirSign: this.state.rtl ? -1 : 1
    };

    this.blocks = [];
    this.init();
  }

  init() {
    if (!this.canvas) return;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      document.documentElement.classList.add('no-webgl');
      return;
    }

    this.state.webgl = true;
    document.documentElement.classList.add('has-webgl');

    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.updatePixelRatio();

    this.scene = new THREE.Scene();
    const t = THEMES[this.state.theme];
    this.scene.fog = new THREE.FogExp2(t.fogColor, t.fogDensity);

    this.camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    this.camera.position.copy(this.cur.camPos);

    this.buildLights(t);
    this.buildCoreSculpture(t);
    this.buildOrbitalRings(t);
    this.buildConstellation(t);

    this.handleResize();
    this.computeScrollState();
    this.snapToCurrentChapter();
    this.bindEvents();

    // Render initial crisp frame immediately (even if reduced motion is active)
    this.renderFrame(0.016);
    if (this.state.motionEnabled) {
      this.startLoop();
    }
  }

  updatePixelRatio() {
    if (!this.renderer) return;
    const cap = this.isMobile ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  }

  buildLights(t) {
    this.ambientLight = new THREE.AmbientLight(t.ambientColor, t.ambientIntensity);
    this.scene.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight(t.hemiSky, t.hemiGround, t.hemiIntensity);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(t.keyColor, t.keyIntensity);
    this.keyLight.position.set(5, 7, 8);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.PointLight(t.rimColor, t.rimIntensity, 24, 1.4);
    this.rimLight.position.set(-4.5, -2.5, 4.5);
    this.scene.add(this.rimLight);

    this.fillLight = new THREE.PointLight(t.fillColor, t.fillIntensity, 22, 1.5);
    this.fillLight.position.set(4.5, -3.5, -3.0);
    this.scene.add(this.fillLight);
  }

  buildCoreSculpture(t) {
    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    this.coreGroup = new THREE.Group();
    // Classic MHB isometric view angle
    this.coreGroup.rotation.set(0.58, Math.PI / 4, 0.0);
    this.stageGroup.add(this.coreGroup);

    // Shared materials
    this.navyMat = new THREE.MeshStandardMaterial({
      color: t.navyBlockColor,
      emissive: t.navyBlockEmissive,
      roughness: t.navyBlockRoughness,
      metalness: t.navyBlockMetalness
    });

    this.copperMat = new THREE.MeshStandardMaterial({
      color: t.copperBlockColor,
      emissive: t.copperBlockEmissive,
      roughness: 0.22,
      metalness: 0.86
    });

    this.edgeMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: t.edgeOpacity
    });

    const blockGeo = new THREE.BoxGeometry(0.49, 0.49, 0.49);
    const blockEdgesGeo = new THREE.EdgesGeometry(blockGeo);
    const spacing = 0.56;

    // 26 architectural isometric sub-blocks around the luminous center heart
    let idx = 0;
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue;

          // Iconic copper architectural pillar (mirrors the copper lower-left bar in MHB cube emblem)
          const isCopperPillar = (x === -1 && z === 1) || (x === 1 && y === 1 && z === 1);
          const mesh = new THREE.Mesh(blockGeo, isCopperPillar ? this.copperMat : this.navyMat);
          const edges = new THREE.LineSegments(blockEdgesGeo, this.edgeMat);
          mesh.add(edges);

          const homePos = new THREE.Vector3(x * spacing, y * spacing, z * spacing);
          const radial = homePos.clone().normalize();
          const explodePos = homePos.clone().addScaledVector(radial, 0.88 + (idx % 3) * 0.16);

          // Precompute 5 category morph formations
          const formations = this.computeBlockFormations(x, y, z, idx, spacing, homePos);

          mesh.position.copy(homePos);
          this.coreGroup.add(mesh);

          this.blocks.push({
            mesh,
            homePos,
            explodePos,
            formations,
            curPos: homePos.clone(),
            phase: idx * 0.41,
            grid: [x, y, z],
            isCopper: isCopperPillar
          });
          idx++;
        }
      }
    }

    // Center Luminous Architectural Heart (revealed on exploded blueprint & AI/Robotics morphs)
    this.heartGroup = new THREE.Group();
    this.heartMat = new THREE.MeshStandardMaterial({
      color: t.heartColor,
      emissive: t.heartEmissive,
      emissiveIntensity: 0.72,
      roughness: 0.18,
      metalness: 0.9
    });
    const heartCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), this.heartMat);
    const heartWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.62, 0)),
      new THREE.LineBasicMaterial({ color: t.ringSecondaryColor, transparent: true, opacity: 0.6 })
    );
    this.heartWireMat = heartWire.material;
    this.heartGroup.add(heartCore, heartWire);
    this.coreGroup.add(this.heartGroup);
  }

  computeBlockFormations(x, y, z, idx, spacing, homePos) {
    // 1. ALL — Canonical Isometric MHB Cube
    const all = homePos.clone();

    // 2. FLUTTER — Clean Architecture 3-Layer Floating UI Strata (Domain / Data / Presentation)
    const flutter = new THREE.Vector3(
      x * 0.74 + z * 0.14,
      y * 0.92,
      z * 0.74 - x * 0.14
    );

    // 3. AI & VISION — 3D Multi-Layer Neural Lattice (Input -> Hidden -> Output planes)
    const layerAngle = ((idx % 9) / 9) * Math.PI * 2;
    const ringR = x === 0 ? 1.25 : 0.95;
    const ai = new THREE.Vector3(
      x * 1.15,
      Math.cos(layerAngle) * ringR * 0.85,
      Math.sin(layerAngle) * ringR * 0.85
    );

    // 4. ROBOTICS — Dual-Axis Kinematic Gimbal / Articulated Arm Cluster
    const armSign = idx % 2 === 0 ? 1 : -1;
    const step = (idx % 13) / 12;
    const robotics = new THREE.Vector3(
      armSign * (0.45 + step * 1.15),
      (step - 0.5) * 1.55,
      Math.sin(step * Math.PI * 2) * 0.55 * armSign
    );

    // 5. DESKTOP & SYSTEMS — Precision Diamond Crystalline Matrix
    const systems = new THREE.Vector3(
      (x - z) * spacing * 0.88,
      y * spacing * 1.08,
      (x + z) * spacing * 0.88
    );

    return { all, flutter, ai, robotics, systems };
  }

  buildOrbitalRings(t) {
    this.ringGroup = new THREE.Group();
    this.stageGroup.add(this.ringGroup);

    // Primary Brushed-Copper MHB Ring
    this.ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: t.ringPrimaryColor,
      emissive: t.ringPrimaryEmissive,
      roughness: 0.24,
      metalness: 0.88
    });
    this.ringPrimary = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.028, 16, 128),
      this.ringPrimaryMat
    );
    this.ringGroup.add(this.ringPrimary);

    // Precision architectural degree ticks around the primary copper ring
    const tickPositions = [];
    const tickCount = 48;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0;
      const rIn = major ? 1.92 : 1.98;
      const rOut = 2.04;
      tickPositions.push(
        Math.cos(a) * rIn, Math.sin(a) * rIn, 0,
        Math.cos(a) * rOut, Math.sin(a) * rOut, 0
      );
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    this.tickMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: 0.45
    });
    this.ringPrimary.add(new THREE.LineSegments(tickGeo, this.tickMat));

    // Secondary Precision Gimbal Ring
    this.ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: t.ringSecondaryColor,
      roughness: 0.3,
      metalness: 0.82,
      transparent: true,
      opacity: 0.78
    });
    this.ringSecondary = new THREE.Mesh(
      new THREE.TorusGeometry(2.44, 0.013, 12, 128),
      this.ringSecondaryMat
    );
    this.ringSecondary.rotation.set(Math.PI / 3.1, Math.PI / 5, 0);
    this.ringGroup.add(this.ringSecondary);

    // 4 Orbiting Diamond Nodes on secondary gimbal
    const nodeGeo = new THREE.OctahedronGeometry(0.068, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, this.copperMat);
      node.position.set(Math.cos(a) * 2.44, Math.sin(a) * 2.44, 0);
      this.ringSecondary.add(node);
    }

    // Outer Architectural Blueprint Halo
    const haloPts = [];
    const haloSegs = 96;
    for (let i = 0; i <= haloSegs; i++) {
      const a = (i / haloSegs) * Math.PI * 2;
      haloPts.push(new THREE.Vector3(Math.cos(a) * 2.95, Math.sin(a) * 2.95, 0));
    }
    const haloGeo = new THREE.BufferGeometry().setFromPoints(haloPts);
    this.haloMat = new THREE.LineBasicMaterial({
      color: t.haloColor,
      transparent: true,
      opacity: t.haloOpacity
    });
    this.haloRing = new THREE.LineLoop(haloGeo, this.haloMat);
    this.haloRing.rotation.set(-Math.PI / 4, Math.PI / 6, 0);
    this.ringGroup.add(this.haloRing);
  }

  buildConstellation(t) {
    this.constellationGroup = new THREE.Group();
    this.scene.add(this.constellationGroup);

    const count = this.isMobile ? 54 : 124;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.particleCoords = [];

    const cPrimary = new THREE.Color(t.particlePrimary);
    const cSecondary = new THREE.Color(t.particleSecondary);

    // Deterministic pseudo-random distribution for repeatable aesthetic composition
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * 18;
      const y = (rand() - 0.5) * 11;
      const z = (rand() - 0.5) * 9 - 2.6;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.particleCoords.push(new THREE.Vector3(x, y, z));

      const isCopper = i % 3 === 0;
      const col = isCopper ? cPrimary : cSecondary;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.particleGeo = pGeo;

    this.particleMat = new THREE.PointsMaterial({
      size: this.isMobile ? 0.11 : 0.13,
      map: createCircleParticleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: t.particleOpacity,
      depthWrite: false
    });
    this.particles = new THREE.Points(pGeo, this.particleMat);
    this.constellationGroup.add(this.particles);

    // Sparse delicate neural-blueprint struts between nearby points
    const linePos = [];
    const maxDist = this.isMobile ? 2.4 : 2.55;
    let segments = 0;
    const maxSegments = this.isMobile ? 65 : 155;
    for (let i = 0; i < count && segments < maxSegments; i++) {
      for (let j = i + 1; j < count && segments < maxSegments; j++) {
        if (this.particleCoords[i].distanceTo(this.particleCoords[j]) < maxDist) {
          linePos.push(
            this.particleCoords[i].x, this.particleCoords[i].y, this.particleCoords[i].z,
            this.particleCoords[j].x, this.particleCoords[j].y, this.particleCoords[j].z
          );
          segments++;
        }
      }
    }

    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePos, 3));
    this.constellationLineMat = new THREE.LineBasicMaterial({
      color: t.constellationLineColor,
      transparent: true,
      opacity: t.constellationLineOpacity
    });
    this.constellationLines = new THREE.LineSegments(lGeo, this.constellationLineMat);
    this.constellationGroup.add(this.constellationLines);
  }

  computeScrollState() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = Math.max(window.innerHeight, 1);
    // Keep Hero strictly anchored at Chapter 0 (alpha=0) at top of page,
    // then ramp lead-in smoothly as the user scrolls down.
    const lead = Math.min(scrollY * 0.72, vh * 0.36);
    const probe = scrollY + lead;

    const anchors = CHAPTER_IDS.map((id, i) => {
      const el = document.getElementById(id);
      if (!el) return i * vh;
      return i === 0 ? 0 : el.offsetTop;
    });

    let activeIdx = 0;
    for (let i = 0; i < anchors.length; i++) {
      if (probe >= anchors[i]) activeIdx = i;
    }

    const nextIdx = Math.min(activeIdx + 1, anchors.length - 1);
    let alpha = 0;
    if (nextIdx > activeIdx) {
      const span = Math.max(anchors[nextIdx] - anchors[activeIdx], 1);
      alpha = THREE.MathUtils.clamp((probe - anchors[activeIdx]) / span, 0, 1);
      // Smoothstep easing for architectural camera glide
      alpha = alpha * alpha * (3 - 2 * alpha);
    }

    this.chapterWeights = { index: activeIdx, next: nextIdx, alpha };

    if (this.state.activeChapter !== activeIdx) {
      this.state.activeChapter = activeIdx;
      window.dispatchEvent(new CustomEvent('mhb:chapter', { detail: { index: activeIdx, id: CHAPTER_IDS[activeIdx] } }));
    }
  }

  getTargetChapterState() {
    const { index, next, alpha } = this.chapterWeights;
    const a = CHAPTERS[index] || CHAPTERS[0];
    const b = CHAPTERS[next] || a;
    const dirSign = this.state.rtl ? -1 : 1;

    const offA = this.isMobile ? a.mobileCoreOffset : a.coreOffset;
    const offB = this.isMobile ? b.mobileCoreOffset : b.coreOffset;

    const scaleFactor = this.isMobile ? 0.62 : window.innerWidth < 1180 ? 0.78 : 1.0;

    // On desktop Hero (Chapter 0), lock the MHB Core's horizontal position precisely
    // over the .hero-visual column so it floats unobstructed above the portrait at all widths (1024px–1920px+, LTR & RTL).
    let heroX = offA[0] * dirSign;
    if (!this.isMobile && this.heroVisualNdcX !== null && this.camera) {
      const camZ = a.camPos[2];
      const depth = camZ - offA[2];
      const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * depth;
      const halfW = halfH * this.camera.aspect;
      heroX = this.heroVisualNdcX * halfW;
    }

    const xA = index === 0 && !this.isMobile ? heroX : offA[0] * dirSign;
    const xB = next === 0 && !this.isMobile ? heroX : offB[0] * dirSign;

    return {
      camPos: new THREE.Vector3(
        THREE.MathUtils.lerp(a.camPos[0], b.camPos[0], alpha) * dirSign,
        THREE.MathUtils.lerp(a.camPos[1], b.camPos[1], alpha),
        THREE.MathUtils.lerp(a.camPos[2], b.camPos[2], alpha) + (this.isMobile ? 1.15 : 0)
      ),
      lookAt: new THREE.Vector3(
        THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], alpha),
        THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], alpha),
        THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], alpha)
      ),
      coreOffset: new THREE.Vector3(
        THREE.MathUtils.lerp(xA, xB, alpha),
        THREE.MathUtils.lerp(offA[1], offB[1], alpha),
        THREE.MathUtils.lerp(offA[2], offB[2], alpha)
      ),
      coreScale: THREE.MathUtils.lerp(a.coreScale, b.coreScale, alpha) * scaleFactor,
      explode: THREE.MathUtils.lerp(a.explode, b.explode, alpha),
      ringScale: THREE.MathUtils.lerp(a.ringScale, b.ringScale, alpha) * scaleFactor,
      ringTiltX: THREE.MathUtils.lerp(a.ringTilt[0], b.ringTilt[0], alpha),
      ringTiltZ: THREE.MathUtils.lerp(a.ringTilt[1], b.ringTilt[1], alpha) * dirSign,
      spinSpeed: THREE.MathUtils.lerp(a.spinSpeed, b.spinSpeed, alpha),
      heartScale: THREE.MathUtils.lerp(a.heartScale, b.heartScale, alpha)
    };
  }

  snapToCurrentChapter() {
    const tgt = this.getTargetChapterState();
    this.cur.camPos.copy(tgt.camPos);
    this.cur.lookAt.copy(tgt.lookAt);
    this.cur.coreOffset.copy(tgt.coreOffset);
    this.cur.coreScale = tgt.coreScale;
    this.cur.explode = tgt.explode;
    this.cur.ringScale = tgt.ringScale;
    this.cur.ringTiltX = tgt.ringTiltX;
    this.cur.ringTiltZ = tgt.ringTiltZ;
    this.cur.spinSpeed = tgt.spinSpeed;
    this.cur.heartScale = tgt.heartScale;
  }

  renderFrame(dt) {
    if (!this.renderer || !this.scene || !this.camera) return;

    const damp = 1 - Math.exp(-4.8 * dt);
    const morphDamp = 1 - Math.exp(-5.5 * dt);
    const tgt = this.getTargetChapterState();

    // Pointer parallax damping
    this.pointer.x += (this.pointer.tx - this.pointer.x) * (1 - Math.exp(-5.0 * dt));
    this.pointer.y += (this.pointer.ty - this.pointer.y) * (1 - Math.exp(-5.0 * dt));

    // Pulse decay
    this.pulseEnergy = Math.max(0, this.pulseEnergy - dt * 1.65);
    const pulseBoost = this.pulseEnergy * this.pulseEnergy;

    // Smooth camera & sculpture transforms
    this.cur.camPos.lerp(tgt.camPos, damp);
    this.cur.lookAt.lerp(tgt.lookAt, damp);
    this.cur.coreOffset.lerp(tgt.coreOffset, damp);
    this.cur.coreScale += (tgt.coreScale - this.cur.coreScale) * damp;
    this.cur.explode += (tgt.explode - this.cur.explode) * damp;
    this.cur.ringScale += (tgt.ringScale - this.cur.ringScale) * damp;
    this.cur.ringTiltX += (tgt.ringTiltX - this.cur.ringTiltX) * damp;
    this.cur.ringTiltZ += (tgt.ringTiltZ - this.cur.ringTiltZ) * damp;
    this.cur.spinSpeed += (tgt.spinSpeed - this.cur.spinSpeed) * damp;
    this.cur.heartScale += (tgt.heartScale - this.cur.heartScale) * damp;

    if (this.state.motionEnabled) {
      this.elapsed += dt * (1 + pulseBoost * 2.4);
    }

    // Apply subtle parallax to camera
    const px = this.isMobile ? 0 : this.pointer.x * 0.42;
    const py = this.isMobile ? 0 : this.pointer.y * 0.28;
    this.camera.position.set(
      this.cur.camPos.x + px,
      this.cur.camPos.y - py,
      this.cur.camPos.z
    );
    this.camera.lookAt(this.cur.lookAt);

    // Position the stage group
    const bob = this.state.motionEnabled ? Math.sin(this.elapsed * 0.72) * 0.08 : 0;
    this.stageGroup.position.set(
      this.cur.coreOffset.x,
      this.cur.coreOffset.y + bob,
      this.cur.coreOffset.z
    );

    // Core rotation & scale
    const s = this.cur.coreScale * (1 + pulseBoost * 0.06);
    this.coreGroup.scale.setScalar(s);
    this.coreGroup.rotation.y = Math.PI / 4 + this.elapsed * this.cur.spinSpeed + px * 0.28;
    this.coreGroup.rotation.x = 0.58 + Math.sin(this.elapsed * 0.35) * 0.12 + py * 0.22;

    // Update each architectural sub-block: category morph + scroll explosion + micro-breath
    const cat = this.state.category;
    const explodeAmt = this.cur.explode + pulseBoost * 0.22;
    const catMorphWeight = cat === 'all' ? 0 : 1;

    for (let i = 0; i < this.blocks.length; i++) {
      const b = this.blocks[i];
      const baseTarget = catMorphWeight > 0 ? b.formations[cat] || b.homePos : b.homePos;
      // Compute target blending base formation + scroll explosion offset
      const radialDir = baseTarget.lengthSq() > 0.001 ? baseTarget.clone().normalize() : new THREE.Vector3(0, 1, 0);
      const targetPos = baseTarget.clone().addScaledVector(radialDir, explodeAmt * 0.78);

      if (this.state.motionEnabled) {
        const wave = Math.sin(this.elapsed * 1.15 + b.phase) * (0.015 + explodeAmt * 0.04);
        targetPos.y += wave;
      }

      b.curPos.lerp(targetPos, morphDamp);
      b.mesh.position.copy(b.curPos);

      // Subtle architectural twist on exploded/morphed blocks
      const twist = explodeAmt * 0.16 + (cat === 'robotics' ? 0.35 : cat === 'systems' ? 0.785 : 0);
      b.mesh.rotation.y += (twist - b.mesh.rotation.y) * morphDamp;
    }

    // Center heart glow & spin
    const hs = this.cur.heartScale * (1 + Math.sin(this.elapsed * 2.1) * 0.06 + pulseBoost * 0.25);
    this.heartGroup.scale.setScalar(hs);
    this.heartGroup.rotation.y = -this.elapsed * 0.85;
    this.heartGroup.rotation.x = this.elapsed * 0.55;

    // Orbital copper gimbal rings
    const rs = this.cur.ringScale * (1 + pulseBoost * 0.08);
    this.ringGroup.scale.setScalar(rs);
    this.ringGroup.rotation.x = this.cur.ringTiltX + py * 0.18;
    this.ringGroup.rotation.z = this.cur.ringTiltZ - px * 0.15;

    this.ringPrimary.rotation.z = this.elapsed * 0.14;
    this.ringSecondary.rotation.z = -this.elapsed * 0.24;
    this.ringSecondary.rotation.y = Math.PI / 5 + Math.sin(this.elapsed * 0.28) * 0.2;
    this.haloRing.rotation.z = this.elapsed * 0.06;

    // Orbiting warm copper rim light for living metallic speculars
    this.rimLight.position.x = Math.cos(this.elapsed * 0.4) * 5.2;
    this.rimLight.position.y = Math.sin(this.elapsed * 0.32) * 3.2;

    // Subtle deep parallax drift on spatial constellation
    this.constellationGroup.rotation.y = this.elapsed * 0.018 + px * 0.06;
    this.constellationGroup.rotation.x = -py * 0.04;

    this.renderer.render(this.scene, this.camera);
  }

  startLoop() {
    if (this.rafId !== null || !this.state.webgl) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.renderFrame(dt);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  bindEvents() {
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => this.handleResize(), 80);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      this.computeScrollState();
      if (!this.state.motionEnabled && this.state.webgl) {
        this.snapToCurrentChapter();
        this.renderFrame(0.016);
      }
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (this.isMobile) return;
      this.pointer.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      this.pointer.ty = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.lastTime = performance.now();
      }
    });
  }

  measureHeroVisualAnchor() {
    const hv = document.querySelector('.hero-visual');
    if (!hv || this.isMobile) {
      this.heroVisualNdcX = null;
      return;
    }
    const r = hv.getBoundingClientRect();
    const cx = r.left + r.width * 0.5;
    this.heroVisualNdcX = (cx / Math.max(window.innerWidth, 1)) * 2 - 1;
  }

  handleResize() {
    if (!this.renderer || !this.camera) return;
    this.isMobile = window.innerWidth < 960;
    this.updatePixelRatio();
    const w = window.innerWidth;
    const h = Math.max(window.innerHeight, 1);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.measureHeroVisualAnchor();
    this.computeScrollState();
    if (!this.state.motionEnabled) {
      this.snapToCurrentChapter();
      this.renderFrame(0.016);
    }
  }

  setTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    this.state.theme = mode;
    if (!this.state.webgl) return;

    const t = THEMES[mode];
    this.scene.fog.color.setHex(t.fogColor);
    this.scene.fog.density = t.fogDensity;

    this.ambientLight.color.setHex(t.ambientColor);
    this.ambientLight.intensity = t.ambientIntensity;
    this.hemiLight.color.setHex(t.hemiSky);
    this.hemiLight.groundColor.setHex(t.hemiGround);
    this.hemiLight.intensity = t.hemiIntensity;
    this.keyLight.color.setHex(t.keyColor);
    this.keyLight.intensity = t.keyIntensity;
    this.rimLight.color.setHex(t.rimColor);
    this.rimLight.intensity = t.rimIntensity;
    this.fillLight.color.setHex(t.fillColor);
    this.fillLight.intensity = t.fillIntensity;

    this.navyMat.color.setHex(t.navyBlockColor);
    this.navyMat.emissive.setHex(t.navyBlockEmissive);
    this.navyMat.roughness = t.navyBlockRoughness;
    this.navyMat.metalness = t.navyBlockMetalness;

    this.copperMat.color.setHex(t.copperBlockColor);
    this.copperMat.emissive.setHex(t.copperBlockEmissive);

    this.edgeMat.color.setHex(t.edgeColor);
    this.edgeMat.opacity = t.edgeOpacity;

    this.ringPrimaryMat.color.setHex(t.ringPrimaryColor);
    this.ringPrimaryMat.emissive.setHex(t.ringPrimaryEmissive);
    this.tickMat.color.setHex(t.edgeColor);
    this.ringSecondaryMat.color.setHex(t.ringSecondaryColor);
    this.haloMat.color.setHex(t.haloColor);
    this.haloMat.opacity = t.haloOpacity;

    this.heartMat.color.setHex(t.heartColor);
    this.heartMat.emissive.setHex(t.heartEmissive);
    this.heartWireMat.color.setHex(t.ringSecondaryColor);

    this.particleMat.opacity = t.particleOpacity;
    this.constellationLineMat.color.setHex(t.constellationLineColor);
    this.constellationLineMat.opacity = t.constellationLineOpacity;

    // Recolor particle attribute buffer for crisp contrast in Light vs Dark mode
    const colAttr = this.particleGeo.getAttribute('color');
    const cPrimary = new THREE.Color(t.particlePrimary);
    const cSecondary = new THREE.Color(t.particleSecondary);
    for (let i = 0; i < colAttr.count; i++) {
      const col = i % 3 === 0 ? cPrimary : cSecondary;
      colAttr.setXYZ(i, col.r, col.g, col.b);
    }
    colAttr.needsUpdate = true;

    this.pulseTransition();
    if (!this.state.motionEnabled) this.renderFrame(0.016);
  }

  setRTL(isRTL) {
    this.state.rtl = Boolean(isRTL);
    requestAnimationFrame(() => this.measureHeroVisualAnchor());
    this.pulseTransition();
    if (!this.state.motionEnabled && this.state.webgl) {
      this.measureHeroVisualAnchor();
      this.snapToCurrentChapter();
      this.renderFrame(0.016);
    }
  }

  setCategory(cat) {
    const valid = ['all', 'flutter', 'ai', 'robotics', 'systems'];
    this.state.category = valid.includes(cat) ? cat : 'all';
    this.pulseTransition();
    if (!this.state.motionEnabled && this.state.webgl) {
      // Advance a few frames so static morph reflects selected category
      for (let i = 0; i < 16; i++) this.renderFrame(0.04);
    }
  }

  setMotionEnabled(enabled) {
    this.state.motionEnabled = Boolean(enabled);
    if (this.state.motionEnabled) {
      this.startLoop();
    } else {
      this.stopLoop();
      if (this.state.webgl) this.renderFrame(0.016);
    }
  }

  pulseTransition() {
    this.pulseEnergy = 1.0;
  }

  getState() {
    return { ...this.state };
  }
}

const controller = new MHBSceneController();

window.MHBScene = {
  setTheme: (theme) => controller.setTheme(theme),
  setRTL: (isRTL) => controller.setRTL(isRTL),
  setCategory: (cat) => controller.setCategory(cat),
  setMotionEnabled: (bool) => controller.setMotionEnabled(bool),
  pulseTransition: () => controller.pulseTransition(),
  getState: () => controller.getState()
};

window.dispatchEvent(new CustomEvent('mhb:scene-ready', { detail: controller.getState() }));
