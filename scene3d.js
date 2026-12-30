/**
 * MHB Architectural Spatial Observatory — Three.js (r170) Engine (Iteration 2)
 * 1. Exact CNC-Sculpted 3D MHB Brand Logo Cube (beveled M top ribs curving into
 *    front-left H + iconic solid brushed-copper #D28B5C lower-center pillar +
 *    front-right beveled B with twin rounded cavities + matching 360° back relief +
 *    brushed-copper outer brand ring).
 * 2. Continuous 3D Architectural Scroll Path (CatmullRomCurve3 + blueprint conduit +
 *    progressive illuminated copper TubeGeometry synced to scroll + 6 tangent-aligned
 *    3D waypoint portal rings + travelling light sparks + smooth camera glide).
 * 3. Live Dark/Light theme sync, EN/AR RTL mirroring, 5 category morphs, and adaptive DPR.
 */
import * as THREE from './assets/vendor/three.module.min.js';

const THEMES = {
  dark: {
    fogColor: 0x00101c,
    fogDensity: 0.032,
    ambientColor: 0x5483a8,
    ambientIntensity: 0.95,
    hemiSky: 0xaad4f5,
    hemiGround: 0x00101c,
    hemiIntensity: 0.65,
    keyColor: 0xffe8d6,
    keyIntensity: 2.95,
    rimColor: 0xd28b5c,
    rimIntensity: 3.1,
    fillColor: 0x3b95d1,
    fillIntensity: 1.85,
    // Sculpted MHB Brand Cube materials (Dark Observatory)
    navyColor: 0x11456b,
    navyEmissive: 0x041d30,
    navyRoughness: 0.23,
    navyMetalness: 0.64,
    copperColor: 0xe09562,
    copperEmissive: 0x6b3212,
    copperRoughness: 0.19,
    copperMetalness: 0.85,
    coreColor: 0xe8f2fa,
    coreEmissive: 0x648aa8,
    coreEmissiveIntensity: 0.72,
    edgeColor: 0xebb995,
    edgeOpacity: 0.52,
    ringPrimaryColor: 0xd28b5c,
    ringPrimaryEmissive: 0x46200b,
    ringSecondaryColor: 0xebb995,
    // 3D Scroll Path materials
    guideTubeColor: 0x4f7f9e,
    guideTubeOpacity: 0.22,
    activeTubeColor: 0xd28b5c,
    activeTubeEmissive: 0x7c3d18,
    filamentColor: 0xd28b5c,
    filamentOpacity: 0.18,
    waypointBaseColor: 0x477391,
    waypointActiveColor: 0xebb995,
    particlePrimary: 0xd28b5c,
    particleSecondary: 0x8eb8d6,
    particleOpacity: 0.62,
    constellationLineColor: 0xd28b5c,
    constellationLineOpacity: 0.11
  },
  light: {
    fogColor: 0xf3f6fa,
    fogDensity: 0.026,
    ambientColor: 0xdce6f0,
    ambientIntensity: 1.05,
    hemiSky: 0xf7fbff,
    hemiGround: 0xaec4d8,
    hemiIntensity: 0.68,
    keyColor: 0xfff6ee,
    keyIntensity: 2.05,
    rimColor: 0xc97b46,
    rimIntensity: 1.75,
    fillColor: 0x4c7fa4,
    fillIntensity: 0.85,
    // Official MHB Brand Logo colors on porcelain (1.png / Artboard 1-100.jpg)
    navyColor: 0x022136,
    navyEmissive: 0x000c17,
    navyRoughness: 0.27,
    navyMetalness: 0.34,
    copperColor: 0xd28b5c,
    copperEmissive: 0x3b1b08,
    copperRoughness: 0.24,
    copperMetalness: 0.78,
    coreColor: 0xf8fbfe,
    coreEmissive: 0xd8e6f2,
    coreEmissiveIntensity: 0.55,
    edgeColor: 0x1e4663,
    edgeOpacity: 0.34,
    ringPrimaryColor: 0xc87a46,
    ringPrimaryEmissive: 0x2b1204,
    ringSecondaryColor: 0x00263e,
    // 3D Scroll Path materials (Light Mode)
    guideTubeColor: 0x00263e,
    guideTubeOpacity: 0.14,
    activeTubeColor: 0xb86a38,
    activeTubeEmissive: 0x4a230b,
    filamentColor: 0x00263e,
    filamentOpacity: 0.12,
    waypointBaseColor: 0x274c66,
    waypointActiveColor: 0xb86a38,
    particlePrimary: 0xb86a38,
    particleSecondary: 0x274c66,
    particleOpacity: 0.38,
    constellationLineColor: 0x274c66,
    constellationLineOpacity: 0.08
  }
};

const CHAPTER_IDS = ['top', 'craft', 'projects', 'experience', 'skills', 'contact'];
const WAYPOINT_T = [0.0, 0.22, 0.38, 0.68, 0.84, 1.0];

function createCircleParticleTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.38, 'rgba(255,255,255,0.82)');
  grad.addColorStop(0.72, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Helper: builds a 2D rounded-corner rectangle path with per-corner radii
 * (tl = top-left, tr = top-right, br = bottom-right, bl = bottom-left).
 */
function buildRoundedRectPath(x0, y0, x1, y1, rTL, rTR, rBR, rBL, isHole = false) {
  const p = isHole ? new THREE.Path() : new THREE.Shape();
  p.moveTo(x0 + rBL, y0);
  p.lineTo(x1 - rBR, y0);
  if (rBR > 0) p.absarc(x1 - rBR, y0 + rBR, rBR, -Math.PI / 2, 0, false);
  p.lineTo(x1, y1 - rTR);
  if (rTR > 0) p.absarc(x1 - rTR, y1 - rTR, rTR, 0, Math.PI / 2, false);
  p.lineTo(x0 + rTL, y1);
  if (rTL > 0) p.absarc(x0 + rTL, y1 - rTL, rTL, Math.PI / 2, Math.PI, false);
  p.lineTo(x0, y0 + rBL);
  if (rBL > 0) p.absarc(x0 + rBL, y0 + rBL, rBL, Math.PI, Math.PI * 1.5, false);
  p.closePath();
  return p;
}

class MHBSceneController {
  constructor() {
    this.canvas = document.getElementById('scene3d');
    this.state = {
      theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
      rtl: document.documentElement.dir === 'rtl',
      category: 'all',
      activeChapter: 0,
      scrollProgress: 0,
      pathActive: true,
      logoType: 'mhb-brand-cube',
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

    this.targetU = 0;
    this.smoothU = 0;
    this.cur = {
      camPos: new THREE.Vector3(0, 0.25, 8.8),
      lookAt: new THREE.Vector3(0, 0.2, -0.35),
      explode: 0,
      aiWeight: 0,
      roboWeight: 0,
      sysWeight: 0
    };

    this.sculptParts = [];
    this.waypoints = [];
    this.sparks = [];
    this.pathDisposable = [];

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
    this.renderer.toneMappingExposure = 1.14;
    this.updatePixelRatio();

    this.scene = new THREE.Scene();
    const t = THEMES[this.state.theme];
    this.scene.fog = new THREE.FogExp2(t.fogColor, t.fogDensity);

    this.camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      120
    );
    this.camera.position.copy(this.cur.camPos);

    this.buildLights(t);
    this.buildSculptedMHBLogo(t);
    this.buildOrbitalRings(t);
    this.buildMorphAttachments(t);

    this.pathGroup = new THREE.Group();
    this.scene.add(this.pathGroup);

    this.buildConstellation(t);

    this.handleResize();
    this.computeScrollState();
    this.smoothU = this.targetU;
    this.snapCameraAndLogo();
    this.bindEvents();

    // Pre-compile WebGL shaders before initial paint for crisp immediate first frame
    this.renderer.compile(this.scene, this.camera);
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
    this.keyLight.position.set(6, 9, 10);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.PointLight(t.rimColor, t.rimIntensity, 28, 1.3);
    this.rimLight.position.set(-4.5, 2.0, 5.5);
    this.scene.add(this.rimLight);

    this.fillLight = new THREE.PointLight(t.fillColor, t.fillIntensity, 26, 1.4);
    this.fillLight.position.set(5.0, -3.0, -2.5);
    this.scene.add(this.fillLight);
  }

  /**
   * Builds the exact CNC-sculpted 3D MHB Brand Logo Cube matching 1.png & Artboard 1-100.jpg:
   * - Top (+Y) geometric M with 3 parallel beveled ribs & solid back spine
   * - Front-Left (+Z) continuous H stems curving smoothly over the +Y/+Z ridge +
   *   iconic brushed-copper (#D28B5C) lower-center pillar below the crisp horizontal gap
   * - Front-Right (+X) geometric B slab with twin rounded-D cavity cutouts
   * - Recessed luminous architectural inner core so M-H-B negative space pops cleanly
   * - Matching back-face M-H-B relief craft for full 360° polish
   */
  buildSculptedMHBLogo(t) {
    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    // Mounted copper headlight travels with the MHB Logo to illuminate the 3D scroll path & portals
    this.logoHeadlight = new THREE.PointLight(t.copperColor, 2.4, 10.5, 1.5);
    this.logoHeadlight.position.set(0, 0.3, 1.4);
    this.stageGroup.add(this.logoHeadlight);

    this.logoPivot = new THREE.Group();
    // Classic MHB Isometric view: Ry(-45°) puts +Z front-left (H) and +X front-right (B),
    // then Rx(+34°) reveals +Y top (M)!
    this.logoPivot.rotation.set(0.58, -Math.PI / 4, 0.0);
    this.stageGroup.add(this.logoPivot);

    // Shared PBR materials
    this.navyMat = new THREE.MeshStandardMaterial({
      color: t.navyColor,
      emissive: t.navyEmissive,
      roughness: t.navyRoughness,
      metalness: t.navyMetalness
    });

    this.copperMat = new THREE.MeshStandardMaterial({
      color: t.copperColor,
      emissive: t.copperEmissive,
      roughness: t.copperRoughness,
      metalness: t.copperMetalness
    });

    this.coreMat = new THREE.MeshStandardMaterial({
      color: t.coreColor,
      emissive: t.coreEmissive,
      emissiveIntensity: t.coreEmissiveIntensity,
      roughness: 0.32,
      metalness: 0.12
    });

    this.edgeMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: t.edgeOpacity
    });

    const H = 0.86; // Cube half-extent (total width ~1.88 with bevels)
    const wall = 0.24; // Sculpted plate thickness
    const bevel = {
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.018,
      bevelSegments: 3,
      curveSegments: 18
    };

    // 0. Recessed Inner Architectural Core (seals interior cleanly behind carved M, H, B channels & twin B cutouts)
    const coreSize = 1.5;
    const coreMesh = new THREE.Mesh(
      new THREE.BoxGeometry(coreSize, coreSize, coreSize),
      this.coreMat
    );
    this.logoPivot.add(coreMesh);
    this.innerCoreMesh = coreMesh;

    // Helper: creates a curved Y-Z L-rib wrapping from Top (+Y) over the rounded +Y/+Z shoulder onto Front-Left (+Z)
    // Under rotation.y = +Math.PI/2: shape X -> world -Z, shape Y -> world +Y, extrude Z -> world +X
    const makeCurvedRib = (xStart, xEnd, yBottom, roundBottomFront, backEndZ = -H) => {
      const s = new THREE.Shape();
      const R = 0.29;
      const rIn = 0.08;
      const rBot = roundBottomFront ? 0.22 : 0.0;
      const frontX = -H; // maps to world +Z
      const backX = -backEndZ; // maps to world backEndZ (-H -> +H)

      s.moveTo(frontX + rBot, yBottom);
      if (rBot > 0) {
        s.absarc(frontX + rBot, yBottom + rBot, rBot, -Math.PI / 2, -Math.PI, true);
      } else {
        s.lineTo(frontX, yBottom);
      }
      s.lineTo(frontX, H - R);
      s.absarc(frontX + R, H - R, R, Math.PI, Math.PI / 2, true);
      s.lineTo(backX, H);
      s.lineTo(backX, H - wall);
      s.lineTo(frontX + wall + rIn, H - wall);
      s.absarc(frontX + wall + rIn, H - wall - rIn, rIn, Math.PI / 2, Math.PI, false);
      s.lineTo(frontX + wall, yBottom);
      s.closePath();

      const depth = xEnd - xStart;
      const geo = new THREE.ExtrudeGeometry(s, { depth, ...bevel });
      const mesh = new THREE.Mesh(geo, this.navyMat);
      mesh.rotation.y = Math.PI / 2;
      mesh.position.x = xStart;
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), this.edgeMat));
      return mesh;
    };

    const registerPart = (obj, normalVec) => {
      this.logoPivot.add(obj);
      this.sculptParts.push({
        obj,
        homePos: obj.position.clone(),
        normal: normalVec.clone().normalize()
      });
    };

    // 1. Rib 1 — Left outer stem of M & H (rounded bottom-left corner)
    const rib1 = makeCurvedRib(-H, -0.45, -H, true);
    registerPart(rib1, new THREE.Vector3(-0.35, 0.5, 0.78));

    // 2. Rib 2 — Center stem of M curving into upper H crossbar (stops at y = +0.05)
    const rib2 = makeCurvedRib(-0.24, 0.17, 0.05, false);
    registerPart(rib2, new THREE.Vector3(0.0, 0.58, 0.8));

    // 3. Rib 3 — Right stem of M & H (full height, leaving crisp vertical groove before B face)
    const rib3 = makeCurvedRib(0.38, 0.74, -H, false);
    registerPart(rib3, new THREE.Vector3(0.22, 0.5, 0.78));

    // 4. Back Spine of M (top face +Y connecting all 3 ribs across z in [-H, -0.34])
    const spineShape = buildRoundedRectPath(-H, -H, 0.74, -0.34, 0.04, 0.04, 0.06, 0.24);
    const spineGeo = new THREE.ExtrudeGeometry(spineShape, { depth: wall, ...bevel });
    // Rotate X by +90°: shape (x, y) -> world (x, z), extrude +Z -> world -Y
    const spineMesh = new THREE.Mesh(spineGeo, this.navyMat);
    spineMesh.rotation.x = Math.PI / 2;
    spineMesh.position.y = H;
    spineMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(spineGeo, 28), this.edgeMat));
    registerPart(spineMesh, new THREE.Vector3(0, 1, -0.25));

    // 5. THE ICONIC BRUSHED-COPPER PILLAR — Lower center of Front-Left H face (+Z)
    const pillarShape = buildRoundedRectPath(-0.24, -H, 0.17, -0.14, 0.02, 0.02, 0.02, 0.02);
    const pillarGeo = new THREE.ExtrudeGeometry(pillarShape, { depth: wall, ...bevel });
    const copperPillar = new THREE.Mesh(pillarGeo, this.copperMat);
    copperPillar.position.z = H - wall;
    copperPillar.add(new THREE.LineSegments(new THREE.EdgesGeometry(pillarGeo, 26), this.edgeMat));
    this.copperPillarMesh = copperPillar;
    registerPart(copperPillar, new THREE.Vector3(0, -0.2, 1.0));

    // 6. FRONT-RIGHT FACE (+X) — Geometric B with twin rounded-D cutouts (matching 1.png exactly!)
    const buildBFaceMesh = (mat, isBack = false) => {
      // Shape coords (u, v) under Ry(+90°): u in [-0.74, +0.86] maps to world z in [+0.74, -0.86]
      const bShape = buildRoundedRectPath(-0.74, -H, H, 0.74, 0.24, 0.02, 0.24, 0.02);

      // Upper B cutout hole (rounded top-left + rounded bottom-right, exact match to 1.png)
      const upperHole = buildRoundedRectPath(-0.42, 0.05, 0.56, 0.43, 0.19, 0.02, 0.19, 0.02, true);
      // Lower B cutout hole
      const lowerHole = buildRoundedRectPath(-0.42, -0.53, 0.56, -0.15, 0.19, 0.02, 0.19, 0.02, true);
      bShape.holes.push(upperHole, lowerHole);

      const bGeo = new THREE.ExtrudeGeometry(bShape, { depth: wall, ...bevel });
      const bMesh = new THREE.Mesh(bGeo, mat);
      bMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(bGeo, 28), this.edgeMat));
      if (!isBack) {
        bMesh.rotation.y = Math.PI / 2;
        bMesh.position.x = H - wall;
      } else {
        bMesh.rotation.y = -Math.PI / 2;
        bMesh.position.x = -(H - wall);
      }
      return bMesh;
    };

    const bFrontFace = buildBFaceMesh(this.navyMat, false);
    registerPart(bFrontFace, new THREE.Vector3(1, 0, 0));

    // 7. 360° BACK-FACE CRAFT (-X, -Z, -Y) so full-orbit angles look equally CNC-sculpted
    const bBackFace = buildBFaceMesh(this.navyMat, true);
    registerPart(bBackFace, new THREE.Vector3(-1, 0, 0));

    // Back -Z face: matching architectural H relief + brushed-copper center bar
    const backHGroup = new THREE.Group();
    const backBarGeo = new THREE.ExtrudeGeometry(
      buildRoundedRectPath(-0.74, -0.74, 0.74, 0.74, 0.18, 0.18, 0.18, 0.18),
      { depth: 0.16, ...bevel }
    );
    const backPlate = new THREE.Mesh(backBarGeo, this.navyMat);
    backPlate.rotation.y = Math.PI;
    backPlate.position.z = -(H - 0.16);
    backPlate.add(new THREE.LineSegments(new THREE.EdgesGeometry(backBarGeo, 28), this.edgeMat));
    backHGroup.add(backPlate);

    const backCopperBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.66, 0.08),
      this.copperMat
    );
    backCopperBar.position.set(0, -0.34, -H + 0.02);
    backHGroup.add(backCopperBar);
    registerPart(backHGroup, new THREE.Vector3(0, 0, -1));

    // Bottom -Y architectural cap
    const bottomCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.16, 1.48),
      this.navyMat
    );
    bottomCap.position.y = -(H - 0.08);
    registerPart(bottomCap, new THREE.Vector3(0, -1, 0));
  }

  buildOrbitalRings(t) {
    this.ringGroup = new THREE.Group();
    this.stageGroup.add(this.ringGroup);

    // Signature Brushed-Copper Brand Ring (echoing Artboard 1-100.jpg)
    this.ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: t.ringPrimaryColor,
      emissive: t.ringPrimaryEmissive,
      roughness: 0.22,
      metalness: 0.88
    });
    this.ringPrimary = new THREE.Mesh(
      new THREE.TorusGeometry(1.76, 0.044, 18, 128),
      this.ringPrimaryMat
    );
    this.ringGroup.add(this.ringPrimary);

    // Fine architectural degree ticks inside primary brand ring
    const tickPositions = [];
    const tickCount = 48;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0;
      const rIn = major ? 1.6 : 1.66;
      const rOut = 1.71;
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
      opacity: 0.42
    });
    this.ringPrimary.add(new THREE.LineSegments(tickGeo, this.tickMat));

    // Secondary Precision Kinematic Gimbal Ring
    this.ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: t.ringSecondaryColor,
      roughness: 0.3,
      metalness: 0.82,
      transparent: true,
      opacity: 0.72
    });
    this.ringSecondary = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.014, 12, 128),
      this.ringSecondaryMat
    );
    this.ringSecondary.rotation.set(Math.PI / 3.2, Math.PI / 5, 0);
    this.ringGroup.add(this.ringSecondary);

    // 4 Diamond Orbital Nodes on secondary gimbal
    const nodeGeo = new THREE.OctahedronGeometry(0.062, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, this.copperMat);
      node.position.set(Math.cos(a) * 2.08, Math.sin(a) * 2.08, 0);
      this.ringSecondary.add(node);
    }
  }

  /**
   * Category-specific 3D morph attachments around the MHB Logo Cube:
   * - 'ai': Orbiting copper neural synapse halo + filament lattice
   * - 'systems': Precision architectural wireframe bounding cage
   */
  buildMorphAttachments(t) {
    // AI Neural Synapse Halo
    this.aiHaloGroup = new THREE.Group();
    this.aiHaloGroup.scale.setScalar(0.001);
    this.stageGroup.add(this.aiHaloGroup);

    const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
    const pts = [];
    for (let i = 0; i < 12; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 12);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.56;
      const v = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      pts.push(v);
      const n = new THREE.Mesh(nodeGeo, this.copperMat);
      n.position.copy(v);
      this.aiHaloGroup.add(n);
    }
    const synLines = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.95) {
          synLines.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    const synGeo = new THREE.BufferGeometry();
    synGeo.setAttribute('position', new THREE.Float32BufferAttribute(synLines, 3));
    this.aiLineMat = new THREE.LineBasicMaterial({
      color: t.copperColor,
      transparent: true,
      opacity: 0.52
    });
    this.aiHaloGroup.add(new THREE.LineSegments(synGeo, this.aiLineMat));

    // Systems Precision Wireframe Architectural Bounding Cage
    this.sysCageMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: 0.0
    });
    const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.18, 2.18, 2.18));
    this.sysCage = new THREE.LineSegments(cageGeo, this.sysCageMat);
    this.logoPivot.add(this.sysCage);
  }

  /**
   * Builds (or rebuilds on resize/RTL toggle) the continuous 3D Scroll Path:
   * - CatmullRomCurve3 weaving gracefully from Hero (y=+1.35) down to Contact (y=-25.0)
   * - Full translucent blueprint guide tube
   * - Progressive illuminated metallic copper TubeGeometry driven by setDrawRange(scrollProgress)
   * - Twin offset micro-filaments for architectural depth
   * - 6 tangent-oriented 3D Waypoint Portal Rings at each chapter anchor
   * - 4 travelling copper light sparks
   */
  rebuildScrollPath() {
    if (!this.pathGroup) return;

    // Cleanly dispose previous geometries/meshes
    while (this.pathGroup.children.length > 0) {
      this.pathGroup.remove(this.pathGroup.children[0]);
    }
    this.pathDisposable.forEach((d) => {
      if (d && typeof d.dispose === 'function') d.dispose();
    });
    this.pathDisposable = [];
    this.waypoints = [];
    this.sparks = [];

    const t = THEMES[this.state.theme];
    const dirSign = this.state.rtl ? -1 : 1;

    // Compute exact world X for Hero (t=0) aligned to .hero-visual column on desktop
    let heroX = 2.48 * dirSign;
    if (this.isMobile) {
      heroX = 0.0;
    } else if (this.heroVisualNdcX !== null && this.camera) {
      const depth = 8.8 - (-0.35);
      const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * depth;
      const halfW = halfH * this.camera.aspect;
      heroX = this.heroVisualNdcX * halfW;
    }

    const xAmp = this.isMobile ? 0.42 : window.innerWidth < 1180 ? 0.78 : 1.0;

    // 8 sculpted control points from Hero (y=+1.35) down to Contact (y=-25.0)
    const pts = [
      new THREE.Vector3(heroX, this.isMobile ? -1.4 : 1.32, this.isMobile ? -2.4 : -0.35),
      new THREE.Vector3(heroX * 0.35, -1.65, this.isMobile ? -2.2 : 0.28),
      new THREE.Vector3(-2.35 * dirSign * xAmp, -4.4, this.isMobile ? -2.1 : 0.3),
      new THREE.Vector3(2.65 * dirSign * xAmp, -9.0, this.isMobile ? -2.3 : -0.55),
      new THREE.Vector3(-2.45 * dirSign * xAmp, -13.6, this.isMobile ? -2.2 : -0.45),
      new THREE.Vector3(0.0, -17.5, this.isMobile ? -2.3 : -0.82),
      new THREE.Vector3(2.15 * dirSign * xAmp, -21.2, this.isMobile ? -2.1 : 0.12),
      new THREE.Vector3(0.0, -25.0, this.isMobile ? -2.2 : -0.88)
    ];

    this.scrollCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.45);

    // 1. Full Blueprint Guide Conduit
    const guideGeo = new THREE.TubeGeometry(this.scrollCurve, 220, 0.02, 8, false);
    this.guideTubeMat = new THREE.MeshBasicMaterial({
      color: t.guideTubeColor,
      transparent: true,
      opacity: t.guideTubeOpacity
    });
    const guideTube = new THREE.Mesh(guideGeo, this.guideTubeMat);
    this.pathGroup.add(guideTube);
    this.pathDisposable.push(guideGeo, this.guideTubeMat);

    // 2. Progressive Illuminated Brushed-Copper Rail (drawRange grows with scrollProgress!)
    const activeGeo = new THREE.TubeGeometry(this.scrollCurve, 220, 0.044, 10, false);
    this.activeTubeGeo = activeGeo;
    this.activeTubeTotalIndices = activeGeo.index ? activeGeo.index.count : 0;
    this.activeTubeMat = new THREE.MeshStandardMaterial({
      color: t.activeTubeColor,
      emissive: t.activeTubeEmissive,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.85
    });
    const activeTube = new THREE.Mesh(activeGeo, this.activeTubeMat);
    this.pathGroup.add(activeTube);
    this.pathDisposable.push(activeGeo, this.activeTubeMat);

    // 3. Twin Parallel Architectural Micro-Filaments
    const samplePts = this.scrollCurve.getPoints(160);
    this.filamentMat = new THREE.LineBasicMaterial({
      color: t.filamentColor,
      transparent: true,
      opacity: t.filamentOpacity
    });
    this.pathDisposable.push(this.filamentMat);

    [-0.17, 0.17].forEach((offset) => {
      const fPts = samplePts.map((v, i) => {
        const wave = Math.sin(i * 0.14) * 0.05;
        return new THREE.Vector3(v.x + offset, v.y, v.z + wave * Math.sign(offset));
      });
      const fGeo = new THREE.BufferGeometry().setFromPoints(fPts);
      this.pathGroup.add(new THREE.Line(fGeo, this.filamentMat));
      this.pathDisposable.push(fGeo);
    });

    // 4. Six 3D Waypoint Portal Rings oriented perpendicular to the curve tangent
    const ringGeo = new THREE.TorusGeometry(0.68, 0.018, 12, 64);
    const tickDiamondGeo = new THREE.OctahedronGeometry(0.048, 0);
    this.pathDisposable.push(ringGeo, tickDiamondGeo);

    WAYPOINT_T.forEach((wt, idx) => {
      const pt = this.scrollCurve.getPointAt(wt);
      const tan = this.scrollCurve.getTangentAt(wt).normalize();

      const wpGroup = new THREE.Group();
      wpGroup.position.copy(pt);
      wpGroup.lookAt(pt.clone().add(tan));

      const mat = new THREE.MeshStandardMaterial({
        color: t.waypointBaseColor,
        emissive: t.waypointBaseColor,
        emissiveIntensity: 0.25,
        roughness: 0.3,
        metalness: 0.8,
        transparent: true,
        opacity: idx === 0 ? 0.18 : 0.42
      });
      this.pathDisposable.push(mat);

      const ring = new THREE.Mesh(ringGeo, mat);
      wpGroup.add(ring);

      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const d = new THREE.Mesh(tickDiamondGeo, mat);
        d.position.set(Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0);
        wpGroup.add(d);
      }

      this.pathGroup.add(wpGroup);
      this.waypoints.push({ group: wpGroup, mat, t: wt, index: idx });
    });

    // 5. Four Travelling Copper Light Sparks streaming along the active illuminated conduit
    const sparkGeo = new THREE.OctahedronGeometry(0.072, 0);
    this.sparkMat = new THREE.MeshBasicMaterial({
      color: t.waypointActiveColor,
      transparent: true,
      opacity: 0.92
    });
    this.pathDisposable.push(sparkGeo, this.sparkMat);

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(sparkGeo, this.sparkMat);
      this.pathGroup.add(mesh);
      this.sparks.push({ mesh, phase: i * 0.25 });
    }
  }

  buildConstellation(t) {
    this.constellationGroup = new THREE.Group();
    this.scene.add(this.constellationGroup);

    const count = this.isMobile ? 64 : 165;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    this.particleCoords = [];

    const cPrimary = new THREE.Color(t.particlePrimary);
    const cSecondary = new THREE.Color(t.particleSecondary);

    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Distribute ambient spatial constellation across the entire 3D scroll corridor (y = +5 down to -29)
    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * 20;
      const y = 5.0 - rand() * 34.0;
      const z = (rand() - 0.5) * 8 - 3.2;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      this.particleCoords.push(new THREE.Vector3(x, y, z));

      const col = i % 3 === 0 ? cPrimary : cSecondary;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.particleGeo = pGeo;

    this.particleMat = new THREE.PointsMaterial({
      size: this.isMobile ? 0.11 : 0.135,
      map: createCircleParticleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: t.particleOpacity,
      depthWrite: false
    });
    this.constellationGroup.add(new THREE.Points(pGeo, this.particleMat));

    const linePos = [];
    const maxDist = this.isMobile ? 2.8 : 2.95;
    let segments = 0;
    const maxSegments = this.isMobile ? 70 : 185;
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
    this.constellationGroup.add(new THREE.LineSegments(lGeo, this.constellationLineMat));
  }

  /**
   * Maps real DOM scroll position piecewise onto the exact 6 3D Waypoint curve parameters
   * so the MHB 3D Logo arrives at each chapter's 3D portal ring right as that section enters view.
   */
  computeScrollState() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = Math.max(window.innerHeight, 1);
    const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);

    const anchors = CHAPTER_IDS.map((id, i) => {
      if (i === 0) return 0;
      if (i === CHAPTER_IDS.length - 1) return maxScroll;
      const el = document.getElementById(id);
      if (!el) return (i / (CHAPTER_IDS.length - 1)) * maxScroll;
      const docTop = el.getBoundingClientRect().top + scrollY;
      return THREE.MathUtils.clamp(docTop - vh * 0.28, 1, maxScroll - 1);
    });

    // Guarantee monotonic anchor progression
    for (let i = 1; i < anchors.length; i++) {
      if (anchors[i] <= anchors[i - 1]) anchors[i] = anchors[i - 1] + 1;
    }

    let seg = 0;
    for (let i = 0; i < anchors.length - 1; i++) {
      if (scrollY >= anchors[i]) seg = i;
    }
    const span = Math.max(anchors[seg + 1] - anchors[seg], 1);
    const localT = THREE.MathUtils.clamp((scrollY - anchors[seg]) / span, 0, 1);
    const u = THREE.MathUtils.lerp(WAYPOINT_T[seg], WAYPOINT_T[seg + 1], localT);

    this.targetU = THREE.MathUtils.clamp(u, 0, 1);
    this.state.scrollProgress = Number(this.targetU.toFixed(4));

    // Active chapter index
    const probe = scrollY + Math.min(scrollY * 0.65, vh * 0.34);
    let activeIdx = 0;
    for (let i = 0; i < anchors.length; i++) {
      const checkPos = i === 0 ? 0 : anchors[i];
      if (probe >= checkPos) activeIdx = i;
    }
    if (scrollY >= maxScroll - 30) activeIdx = CHAPTER_IDS.length - 1;

    if (this.state.activeChapter !== activeIdx) {
      this.state.activeChapter = activeIdx;
      window.dispatchEvent(
        new CustomEvent('mhb:chapter', { detail: { index: activeIdx, id: CHAPTER_IDS[activeIdx] } })
      );
    }

    window.dispatchEvent(
      new CustomEvent('mhb:scroll-progress', {
        detail: { progress: this.targetU, chapter: activeIdx }
      })
    );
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

  snapCameraAndLogo() {
    if (!this.scrollCurve) return;
    const pt = this.scrollCurve.getPointAt(this.smoothU);
    this.stageGroup.position.copy(pt);
    const heroBlend = 1 - THREE.MathUtils.smoothstep(this.smoothU, 0.0, 0.14);
    const camY = THREE.MathUtils.lerp(pt.y, 0.24, heroBlend);
    const camZ = this.isMobile ? 9.7 : 8.8;
    this.cur.camPos.set(pt.x * 0.14, camY, camZ);
    this.cur.lookAt.set(pt.x * 0.12, camY - 0.12, pt.z - 0.2);
    this.camera.position.copy(this.cur.camPos);
    this.camera.lookAt(this.cur.lookAt);
  }

  renderFrame(dt) {
    if (!this.renderer || !this.scene || !this.camera || !this.scrollCurve) return;

    const damp = 1 - Math.exp(-5.4 * dt);
    const morphDamp = 1 - Math.exp(-5.6 * dt);

    // Smooth scroll progress along the 3D spline
    this.smoothU += (this.targetU - this.smoothU) * damp;
    const u = THREE.MathUtils.clamp(this.smoothU, 0, 1);

    // Pointer parallax damping
    this.pointer.x += (this.pointer.tx - this.pointer.x) * (1 - Math.exp(-5.0 * dt));
    this.pointer.y += (this.pointer.ty - this.pointer.y) * (1 - Math.exp(-5.0 * dt));

    // Energy pulse decay
    this.pulseEnergy = Math.max(0, this.pulseEnergy - dt * 1.65);
    const pulseBoost = this.pulseEnergy * this.pulseEnergy;

    if (this.state.motionEnabled) {
      this.elapsed += dt * (1 + pulseBoost * 2.2);
    }

    // 1. Place the Sculpted MHB Brand Logo Cube directly on the 3D Scroll Curve
    const logoPt = this.scrollCurve.getPointAt(u);
    const logoTan = this.scrollCurve.getTangentAt(u).normalize();
    const bob = this.state.motionEnabled ? Math.sin(this.elapsed * 0.82) * 0.065 : 0;

    this.stageGroup.position.set(logoPt.x, logoPt.y + bob, logoPt.z);

    // Adaptive scale so the sculpted MHB Logo looks sculptural at every viewport & chapter
    const baseScale = this.isMobile ? 0.56 : window.innerWidth < 1180 ? 0.72 : 0.88;
    const contactBoost = THREE.MathUtils.smoothstep(u, 0.88, 1.0) * 0.14;
    const s = (baseScale + contactBoost) * (1 + pulseBoost * 0.055);
    this.stageGroup.scale.setScalar(s);

    // 2. Smooth 3D Camera Flight gliding continuously along the Scroll Conduit
    const heroBlend = 1 - THREE.MathUtils.smoothstep(u, 0.0, 0.14);
    const contactBlend = THREE.MathUtils.smoothstep(u, 0.84, 1.0);
    const px = this.isMobile ? 0 : this.pointer.x * 0.4;
    const py = this.isMobile ? 0 : this.pointer.y * 0.24;

    const targetCamY = THREE.MathUtils.lerp(
      logoPt.y + 0.15 - contactBlend * 0.62,
      0.24,
      heroBlend
    );
    const targetCamX = THREE.MathUtils.lerp(logoPt.x * 0.18, 0.0, heroBlend);
    const targetCamZ = (this.isMobile ? 9.8 : 8.8) + Math.sin(u * Math.PI) * 0.65;

    this.cur.camPos.lerp(new THREE.Vector3(targetCamX + px, targetCamY - py, targetCamZ), damp);
    this.camera.position.copy(this.cur.camPos);

    const aheadPt = this.scrollCurve.getPointAt(Math.min(u + 0.04, 1));
    const targetLook = new THREE.Vector3(
      THREE.MathUtils.lerp(aheadPt.x * 0.16, 0.0, heroBlend),
      THREE.MathUtils.lerp(aheadPt.y - contactBlend * 0.48, 0.12, heroBlend),
      logoPt.z - 0.15
    );
    this.cur.lookAt.lerp(targetLook, damp);
    this.camera.lookAt(this.cur.lookAt);

    // 3. MHB Brand Logo Orientation:
    // At Hero (u ≈ 0), negate horizontal perspective angle so both LTR (right) and RTL (left)
    // present the exact balanced 45° symmetric M-H-B isometric view matching 1.png!
    const perspCompY = -Math.atan2(logoPt.x, Math.max(targetCamZ - logoPt.z, 1)) * heroBlend;
    const heroSpin = Math.sin(this.elapsed * 0.48) * 0.08;
    const pathSpin = u * Math.PI * 2.25;
    this.logoPivot.rotation.y =
      -Math.PI / 4 + perspCompY + heroSpin * heroBlend + pathSpin * (1 - heroBlend * 0.85) + px * 0.3;
    this.logoPivot.rotation.x = 0.56 + Math.sin(this.elapsed * 0.36 + u * 5.0) * 0.07 + py * 0.2;
    this.logoPivot.rotation.z = logoTan.x * 0.16 * (1 - heroBlend);

    // 4. Category Morph Animations + Sculpted Explode Transitions
    const cat = this.state.category;
    // Subtle blueprint separation near Chapter 2 (#craft, u ≈ 0.22) OR when Flutter category is selected
    const craftProximity = Math.exp(-Math.pow((u - 0.22) / 0.09, 2));
    const targetExplode = cat === 'flutter' ? 0.28 : craftProximity * 0.14 + pulseBoost * 0.08;
    this.cur.explode += (targetExplode - this.cur.explode) * morphDamp;

    for (let i = 0; i < this.sculptParts.length; i++) {
      const part = this.sculptParts[i];
      part.obj.position.copy(part.homePos).addScaledVector(part.normal, this.cur.explode);
    }

    // AI Neural Halo
    const targetAi = cat === 'ai' ? 1.0 : 0.0;
    this.cur.aiWeight += (targetAi - this.cur.aiWeight) * morphDamp;
    this.aiHaloGroup.scale.setScalar(Math.max(0.001, this.cur.aiWeight));
    this.aiHaloGroup.rotation.y = this.elapsed * 0.45;
    this.aiHaloGroup.rotation.x = Math.sin(this.elapsed * 0.3) * 0.35;

    // Systems Wireframe Cage
    const targetSys = cat === 'systems' ? 0.56 : 0.0;
    this.cur.sysWeight += (targetSys - this.cur.sysWeight) * morphDamp;
    this.sysCageMat.opacity = this.cur.sysWeight;

    // Robotics Dual-Axis Kinematic Gyroscope Rings
    const targetRobo = cat === 'robotics' ? 1.0 : 0.0;
    this.cur.roboWeight += (targetRobo - this.cur.roboWeight) * morphDamp;

    this.ringGroup.rotation.x = 0.22 + this.cur.roboWeight * 0.85 + py * 0.18;
    this.ringGroup.rotation.y = -0.18 + Math.sin(this.elapsed * 0.28) * 0.16 + px * 0.22;
    this.ringPrimary.rotation.z = this.elapsed * (0.14 + this.cur.roboWeight * 0.5);
    this.ringSecondary.rotation.z = -this.elapsed * (0.24 + this.cur.roboWeight * 0.65);
    this.ringSecondary.rotation.x = Math.PI / 3.2 + this.cur.roboWeight * (Math.PI / 4);

    // 5. Progressive Illuminated Copper Tube (setDrawRange synced live to scroll!)
    if (this.activeTubeGeo && this.activeTubeTotalIndices > 0) {
      const visibleFrac = THREE.MathUtils.clamp(u + 0.018, 0.018, 1.0);
      const count = Math.floor((this.activeTubeTotalIndices * visibleFrac) / 3) * 3;
      this.activeTubeGeo.setDrawRange(0, count);
    }

    // 6. Illuminate & Pulse 6 Waypoint Portal Rings as MHB Logo glides through them
    const themeDef = THEMES[this.state.theme];
    const baseC = new THREE.Color(themeDef.waypointBaseColor);
    const activeC = new THREE.Color(themeDef.waypointActiveColor);

    for (let i = 0; i < this.waypoints.length; i++) {
      const wp = this.waypoints[i];
      // Keep Hero Waypoint Ring 0 completely clear at rest (u < 0.08) so no ring grazes behind the B cutouts
      if (wp.index === 0) {
        const heroRingReveal = THREE.MathUtils.smoothstep(u, 0.08, 0.18);
        wp.group.visible = heroRingReveal > 0.01;
        wp.mat.opacity = heroRingReveal * 0.45;
        continue;
      }

      const dist = Math.abs(u - wp.t);
      const proximity = Math.exp(-Math.pow(dist / 0.085, 2));
      const passed = u >= wp.t - 0.02 ? 1 : 0;

      const ringScale = 0.92 + proximity * 0.36;
      wp.group.scale.setScalar(ringScale);
      wp.group.children[0].rotation.z = this.elapsed * (0.25 + proximity * 0.8) * (i % 2 === 0 ? 1 : -1);

      const mix = Math.max(proximity, passed * 0.55);
      wp.mat.color.copy(baseC).lerp(activeC, mix);
      wp.mat.emissive.copy(baseC).lerp(activeC, mix);
      wp.mat.emissiveIntensity = 0.2 + proximity * 1.15;
      wp.mat.opacity = 0.34 + proximity * 0.58;
    }

    // 7. Stream 4 Luminous Copper Sparks along the active path
    for (let i = 0; i < this.sparks.length; i++) {
      const sp = this.sparks[i];
      const spanU = Math.max(u, 0.12);
      const st = ((this.elapsed * 0.09 + sp.phase) % 1.0) * spanU;
      const sPt = this.scrollCurve.getPointAt(THREE.MathUtils.clamp(st, 0, 1));
      sp.mesh.position.copy(sPt);
      sp.mesh.rotation.y = this.elapsed * 2.2 + i;
      sp.mesh.rotation.x = this.elapsed * 1.5;
    }

    // 8. Orbiting Rim Light tracks the camera corridor
    this.rimLight.position.set(
      Math.cos(this.elapsed * 0.42) * 5.4,
      this.camera.position.y + Math.sin(this.elapsed * 0.34) * 2.6,
      5.2
    );
    this.fillLight.position.y = this.camera.position.y - 2.8;

    // Gentle parallax drift on constellation
    this.constellationGroup.position.x = px * 0.35;
    this.constellationGroup.rotation.y = this.elapsed * 0.012;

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
      resizeTimer = setTimeout(() => this.handleResize(), 85);
    }, { passive: true });

    window.addEventListener('scroll', () => {
      this.computeScrollState();
      if (!this.state.motionEnabled && this.state.webgl) {
        this.smoothU = this.targetU;
        this.renderFrame(0.016);
      }
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
      if (this.isMobile) return;
      this.pointer.tx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      this.pointer.ty = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) this.lastTime = performance.now();
    });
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
    this.rebuildScrollPath();
    this.computeScrollState();
    if (!this.state.motionEnabled) {
      this.smoothU = this.targetU;
      this.snapCameraAndLogo();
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

    this.navyMat.color.setHex(t.navyColor);
    this.navyMat.emissive.setHex(t.navyEmissive);
    this.navyMat.roughness = t.navyRoughness;
    this.navyMat.metalness = t.navyMetalness;

    this.copperMat.color.setHex(t.copperColor);
    this.copperMat.emissive.setHex(t.copperEmissive);
    this.copperMat.roughness = t.copperRoughness;
    this.copperMat.metalness = t.copperMetalness;

    this.coreMat.color.setHex(t.coreColor);
    this.coreMat.emissive.setHex(t.coreEmissive);
    this.coreMat.emissiveIntensity = t.coreEmissiveIntensity;

    this.edgeMat.color.setHex(t.edgeColor);
    this.edgeMat.opacity = t.edgeOpacity;

    this.ringPrimaryMat.color.setHex(t.ringPrimaryColor);
    this.ringPrimaryMat.emissive.setHex(t.ringPrimaryEmissive);
    this.tickMat.color.setHex(t.edgeColor);
    this.ringSecondaryMat.color.setHex(t.ringSecondaryColor);
    this.aiLineMat.color.setHex(t.copperColor);
    this.sysCageMat.color.setHex(t.edgeColor);

    if (this.guideTubeMat) {
      this.guideTubeMat.color.setHex(t.guideTubeColor);
      this.guideTubeMat.opacity = t.guideTubeOpacity;
    }
    if (this.activeTubeMat) {
      this.activeTubeMat.color.setHex(t.activeTubeColor);
      this.activeTubeMat.emissive.setHex(t.activeTubeEmissive);
    }
    if (this.filamentMat) {
      this.filamentMat.color.setHex(t.filamentColor);
      this.filamentMat.opacity = t.filamentOpacity;
    }
    if (this.sparkMat) {
      this.sparkMat.color.setHex(t.waypointActiveColor);
    }

    this.particleMat.opacity = t.particleOpacity;
    this.constellationLineMat.color.setHex(t.constellationLineColor);
    this.constellationLineMat.opacity = t.constellationLineOpacity;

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
    requestAnimationFrame(() => {
      this.measureHeroVisualAnchor();
      this.rebuildScrollPath();
      if (!this.state.motionEnabled && this.state.webgl) {
        this.snapCameraAndLogo();
        this.renderFrame(0.016);
      }
    });
    this.pulseTransition();
  }

  setCategory(cat) {
    const valid = ['all', 'flutter', 'ai', 'robotics', 'systems'];
    this.state.category = valid.includes(cat) ? cat : 'all';
    this.pulseTransition();
    if (!this.state.motionEnabled && this.state.webgl) {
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
