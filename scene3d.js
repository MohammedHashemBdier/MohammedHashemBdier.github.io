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
import { SVGLoader } from './assets/vendor/SVGLoader.js';
import { RoomEnvironment } from './assets/vendor/RoomEnvironment.js';

// ---- Official MHB brand vectors (exact paths from Asset 15.svg, viewBox 0 0 962.3 962.3) ----
const MHB_SVG_CENTER = 481.15;
const MHB_SVG_RING_OUTER = 481.15;
const MHB_SVG_RING_INNER = 451.83;
const MHB_WORLD_RADIUS = 1.72;
const MHB_PATH_B = 'M840.15,290.12,529.09,467.94a75.15,75.15,0,0,0-37.94,65V889.27l1,0v.19l-1,.14v2.53l67-38.68v-.33l243.23-139a74.85,74.85,0,0,0,37.77-64.75Zm-282,289.94a84.38,84.38,0,0,1,42.7-73.21l158.3-90.51V462a58.61,58.61,0,0,1-30.35,51.36L558.15,607.27Zm215,65A58.64,58.64,0,0,1,742.8,696.4L572.15,790.32V763.11a84.41,84.41,0,0,1,42.7-73.22l158.3-90.5Z';
const MHB_PATH_MH = 'M520.39,96.13a83.52,83.52,0,0,0-83.55,0L167.93,251.39a83.54,83.54,0,0,0-41.78,72.36V634.21a83.05,83.05,0,0,0,41.53,71.94l22.47,13V383c0-39.15,21.64-75.56,56.48-95L449.75,174.47l46.38,26.77-227,126.91c-20.31,11.35-32.93,32.38-32.93,54.88v93l94,46.62V459.57c0-39.14,21.65-75.56,56.49-95L586.28,253l46.37,26.77-223.57,125c-20.31,11.34-32.93,32.37-32.93,54.87V826.28l88,50.81V523a94.42,94.42,0,0,1,47.62-81.7L816.52,267.1Z';
const MHB_PILLAR_PTS = [[236.15, 745.86], [330.15, 800.14], [330.15, 573.39], [236.15, 526.88]];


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
    navyColor: 0x0a3456,
    navyEmissive: 0x010d18,
    navyRoughness: 0.3,
    navyMetalness: 0.28,
    navyEnv: 0.85,
    navyClearcoat: 0.85,
    copperColor: 0xd28b5c,
    copperEmissive: 0x241005,
    copperRoughness: 0.27,
    copperMetalness: 1.0,
    copperEnv: 1.2,
    innerCenter: 0xfff6ec,
    innerMid: 0xf1ddc9,
    innerEdge: 0xd3a684,
    innerLine: 0xa24f22,
    innerGlow: 0xffffff,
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
    fogDensity: 0.01,
    ambientColor: 0xdce6f0,
    ambientIntensity: 0.58,
    hemiSky: 0xf7fbff,
    hemiGround: 0x8ea9c2,
    hemiIntensity: 0.38,
    keyColor: 0xfff6ee,
    keyIntensity: 1.65,
    rimColor: 0xc97b46,
    rimIntensity: 1.65,
    fillColor: 0x4c7fa4,
    fillIntensity: 0.65,
    // Official MHB Brand Logo colors on porcelain (1.png / Artboard 1-100.jpg)
    navyColor: 0x00263e,
    navyEmissive: 0x000000,
    navyRoughness: 0.44,
    navyMetalness: 0.12,
    navyEnv: 0.22,
    navyClearcoat: 0.32,
    copperColor: 0xd28b5c,
    copperEmissive: 0x241004,
    copperRoughness: 0.28,
    copperMetalness: 0.92,
    copperEnv: 0.85,
    innerCenter: 0xfff8f0,
    innerMid: 0xf3e1cf,
    innerEdge: 0xd8ad8c,
    innerLine: 0xa24f22,
    innerGlow: 0xffffff,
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
   * Builds the official MHB emblem in true 3D, extruded straight from the brand's
   * exact vector paths (Asset 15.svg / FAVCON.svg). Each brand element is ONE smooth
   * solid with rounded bevels (no stacked parts, no edge lines, no protrusions):
   * - Navy M/H isometric body + Navy B face (lacquered enamel with clearcoat)
   * - Brushed copper H pillar + brushed copper brand ring
   * - Recessed luminous inner medallion (animated isometric blueprint lattice)
   *   replacing the plain white, keeping strong contrast against the navy letters.
   */
  buildSculptedMHBLogo(t) {
    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    this.logoHeadlight = new THREE.PointLight(t.copperColor, 0.35, 11, 1.6);
    this.logoHeadlight.position.set(-2.2, 1.8, 3.6);
    this.stageGroup.add(this.logoHeadlight);

    // Studio reflections so lacquer + copper read as real premium materials
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.logoPivot = new THREE.Group();
    this.logoPivot.rotation.order = 'YXZ';
    this.stageGroup.add(this.logoPivot);

    this.navyMat = new THREE.MeshPhysicalMaterial({
      color: t.navyColor,
      emissive: t.navyEmissive,
      roughness: t.navyRoughness,
      metalness: t.navyMetalness,
      clearcoat: t.navyClearcoat,
      clearcoatRoughness: 0.2,
      envMap: this.envMap,
      envMapIntensity: t.navyEnv,
      fog: false
    });

    this.copperMat = new THREE.MeshPhysicalMaterial({
      color: t.copperColor,
      emissive: t.copperEmissive,
      roughness: t.copperRoughness,
      metalness: t.copperMetalness,
      clearcoat: 0.45,
      clearcoatRoughness: 0.24,
      envMap: this.envMap,
      envMapIntensity: t.copperEnv,
      fog: false
    });

    // Kept for theme-sync compatibility (no visible edge lines on the emblem anymore)
    this.edgeMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: t.edgeOpacity
    });

    const C = MHB_SVG_CENTER;
    const S = MHB_WORLD_RADIUS / MHB_SVG_RING_OUTER; // world units per SVG unit
    const DEPTH = 62; // SVG units (~0.22 world)
    const baseOpts = {
      bevelEnabled: true,
      bevelThickness: 10,
      bevelSize: 6.5,
      bevelOffset: -6.5, // keep bevel INSIDE the brand outline so gaps stay exact
      bevelSegments: 8,
      curveSegments: 48
    };

    const toGeo = (shapes, depth = DEPTH, overrides = {}) => {
      const g = new THREE.ExtrudeGeometry(shapes, { ...baseOpts, ...overrides, depth });
      g.translate(-C, -C, 0);
      // (S, -S, -S) = flip SVG y-down while keeping a proper rotation (winding stays valid).
      g.scale(S, -S, -S);
      g.translate(0, 0, (depth * S) / 2);
      return g;
    };

    const loader = new SVGLoader();
    const parseShapes = (d) => {
      const data = loader.parse(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 962.3 962.3"><path d="${d}"/></svg>`
      );
      const shapes = [];
      data.paths.forEach((p) => shapes.push(...SVGLoader.createShapes(p)));
      return shapes;
    };

    const registerPart = (obj, offsetDir) => {
      this.logoPivot.add(obj);
      this.sculptParts.push({ obj, homePos: obj.position.clone(), normal: offsetDir.clone() });
    };

    // 1. Navy M/H isometric body (single smooth solid)
    const mhMesh = new THREE.Mesh(toGeo(parseShapes(MHB_PATH_MH)), this.navyMat);
    registerPart(mhMesh, new THREE.Vector3(0, 0, 0.5));

    // 2. Navy B face with its two exact cut-outs
    const bMesh = new THREE.Mesh(toGeo(parseShapes(MHB_PATH_B)), this.navyMat);
    registerPart(bMesh, new THREE.Vector3(0.06, 0, 0.85));

    // 3. Signature brushed-copper H pillar
    const pillarShape = new THREE.Shape(MHB_PILLAR_PTS.map(([x, y]) => new THREE.Vector2(x, y)));
    const pillarMesh = new THREE.Mesh(
      toGeo([pillarShape], DEPTH * 0.94, { bevelSize: 5, bevelOffset: -5, bevelThickness: 8 }),
      this.copperMat
    );
    registerPart(pillarMesh, new THREE.Vector3(-0.04, 0, 1.25));

    // 4. Brushed-copper brand ring (exact outer/inner radii from the brand file)
    const ringShape = new THREE.Shape();
    ringShape.absarc(C, C, MHB_SVG_RING_OUTER, 0, Math.PI * 2, false);
    const ringHole = new THREE.Path();
    ringHole.absarc(C, C, MHB_SVG_RING_INNER, 0, Math.PI * 2, true);
    ringShape.holes.push(ringHole);
    const brandRing = new THREE.Mesh(
      toGeo([ringShape], DEPTH * 1.25, {
        bevelSize: 6,
        bevelOffset: -6,
        bevelThickness: 9,
        curveSegments: 180
      }),
      this.copperMat
    );
    registerPart(brandRing, new THREE.Vector3(0, 0, -0.18));

    // 5. Recessed luminous inner medallion: animated isometric blueprint lattice
    this.innerUniforms = {
      uTime: { value: 0 },
      uCenter: { value: new THREE.Color(t.innerCenter) },
      uMid: { value: new THREE.Color(t.innerMid) },
      uEdge: { value: new THREE.Color(t.innerEdge) },
      uLine: { value: new THREE.Color(t.innerLine) },
      uGlow: { value: new THREE.Color(t.innerGlow) },
      uDimColor: { value: new THREE.Color(t.fogColor) },
      uDim: { value: 0 }
    };

    const innerMat = new THREE.ShaderMaterial({
      uniforms: this.innerUniforms,
      toneMapped: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uCenter;
        uniform vec3 uMid;
        uniform vec3 uEdge;
        uniform vec3 uLine;
        uniform vec3 uGlow;
        uniform vec3 uDimColor;
        uniform float uDim;
        varying vec2 vUv;

        float gridLine(vec2 p, vec2 n, float freq) {
          float d = dot(p, n) * freq;
          float g = abs(fract(d - 0.5) - 0.5);
          float w = fwidth(d) * 1.35;
          return 1.0 - smoothstep(0.0, w, g);
        }

        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);

          // Warm porcelain-to-champagne medallion (high luminance => strong contrast with navy)
          vec3 col = mix(uCenter, uMid, smoothstep(0.0, 0.8, r));
          col = mix(col, uEdge, smoothstep(0.6, 1.0, r));

          // Isometric cube lattice (vertical + ±30° families) echoing the MHB cube geometry
          float freq = 6.5;
          float g1 = gridLine(p, vec2(1.0, 0.0), freq);
          float g2 = gridLine(p, vec2(-0.5, 0.8660254), freq);
          float g3 = gridLine(p, vec2(0.5, 0.8660254), freq);
          float grid = max(max(g1, g2), g3);

          // Lattice nodes where all three families meet
          float node = g1 * g2 * g3;

          // Pointy-top hexagon distance = the isometric cube silhouette of the MHB mark
          vec2 a = abs(p);
          float hexD = max(a.y, a.y * 0.5 + a.x * 0.8660254);

          // Lattice breathes outward in hexagonal waves from the core
          float pulse = 0.5 + 0.5 * sin(hexD * 13.0 - uTime * 1.3);
          float fadeEdge = 1.0 - smoothstep(0.82, 0.99, r);
          col = mix(col, uLine, grid * (0.12 + 0.2 * pulse) * fadeEdge);
          col = mix(col, uLine, node * 0.6 * fadeEdge);

          // Expanding hexagonal "signal" outlines (cube silhouettes) radiating from the centre
          float hw = fract(hexD * 2.2 - uTime * 0.16);
          float hexRing = (1.0 - smoothstep(0.0, fwidth(hexD * 2.2) * 2.2, abs(hw - 0.5) - 0.0));
          hexRing *= smoothstep(0.08, 0.3, hexD) * fadeEdge;
          col = mix(col, uLine, hexRing * 0.32);

          // Warm glowing core behind the cube
          col += uGlow * (1.0 - smoothstep(0.0, 0.55, r)) * 0.06;

          // Slow rotating studio light sweep
          float ang = atan(p.y, p.x);
          float sweep = pow(max(0.0, cos(ang - uTime * 0.32)), 22.0) * smoothstep(1.0, 0.15, r);
          col += uGlow * sweep * 0.08;

          // Soft inner shadow near the copper ring for real recessed depth
          col *= 1.0 - smoothstep(0.8, 1.0, r) * 0.2;

          col = mix(col, uDimColor, uDim);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `
    });

    const innerDisc = new THREE.Mesh(
      new THREE.CircleGeometry(MHB_SVG_RING_INNER * S * 1.01, 160),
      innerMat
    );
    innerDisc.position.z = -(DEPTH * S) * 0.55;
    registerPart(innerDisc, new THREE.Vector3(0, 0, -0.45));
    this.innerDisc = innerDisc;

    // 6. Navy back cap so the medallion is a closed, solid object from any angle
    const backCap = new THREE.Mesh(
      new THREE.CircleGeometry(MHB_SVG_RING_OUTER * S * 0.995, 160),
      this.navyMat
    );
    backCap.rotation.y = Math.PI;
    backCap.position.z = -(DEPTH * S * 1.25) * 0.5;
    registerPart(backCap, new THREE.Vector3(0, 0, -0.18));
  }

  /**
   * Minimal precision orbit: one hairline tick ring behind the emblem (no clutter crossing
   * in front). The kinematic gimbal ring only appears for the Robotics filter.
   */
  buildOrbitalRings(t) {
    this.ringGroup = new THREE.Group();
    this.logoPivot.add(this.ringGroup);

    this.ringPrimaryMat = new THREE.MeshStandardMaterial({
      color: t.ringPrimaryColor,
      emissive: t.ringPrimaryEmissive,
      roughness: 0.3,
      metalness: 0.85,
      transparent: true,
      opacity: 0.22
    });
    this.ringPrimary = new THREE.Mesh(
      new THREE.TorusGeometry(MHB_WORLD_RADIUS * 1.2, 0.007, 8, 180),
      this.ringPrimaryMat
    );
    this.ringPrimary.position.z = -0.16;
    this.ringGroup.add(this.ringPrimary);

    const tickPositions = [];
    const tickCount = 72;
    const R = MHB_WORLD_RADIUS * 1.2;
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0;
      const rIn = R - (major ? 0.09 : 0.045);
      tickPositions.push(Math.cos(a) * rIn, Math.sin(a) * rIn, 0, Math.cos(a) * R, Math.sin(a) * R, 0);
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPositions, 3));
    this.tickMat = new THREE.LineBasicMaterial({
      color: t.edgeColor,
      transparent: true,
      opacity: 0.26
    });
    this.ringPrimary.add(new THREE.LineSegments(tickGeo, this.tickMat));

    // Robotics-only kinematic gimbal (hidden by default)
    this.ringSecondaryMat = new THREE.MeshStandardMaterial({
      color: t.ringSecondaryColor,
      roughness: 0.3,
      metalness: 0.82,
      transparent: true,
      opacity: 0.7
    });
    this.ringSecondary = new THREE.Mesh(
      new THREE.TorusGeometry(MHB_WORLD_RADIUS * 1.38, 0.012, 10, 160),
      this.ringSecondaryMat
    );
    this.ringSecondary.scale.setScalar(0.001);
    this.ringGroup.add(this.ringSecondary);

    const nodeGeo = new THREE.OctahedronGeometry(0.05, 0);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, this.copperMat);
      node.position.set(Math.cos(a) * MHB_WORLD_RADIUS * 1.38, Math.sin(a) * MHB_WORLD_RADIUS * 1.38, 0);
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
      const r = MHB_WORLD_RADIUS * 1.32;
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
        if (pts[i].distanceTo(pts[j]) < MHB_WORLD_RADIUS * 1.62) {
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
    // Pointy-top hexagonal prism = the isometric cube silhouette of the MHB mark
    const hexPrism = new THREE.CylinderGeometry(MHB_WORLD_RADIUS * 1.24, MHB_WORLD_RADIUS * 1.24, 0.62, 6, 1);
    hexPrism.rotateX(Math.PI / 2);
    const cageGeo = new THREE.EdgesGeometry(hexPrism);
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
    // Account for the emblem's +0.95 Z clearance ahead of the conduit so it centers dead-on above the portrait
    let heroX = 2.48 * dirSign;
    if (this.isMobile) {
      heroX = 0.0;
    } else if (this.heroVisualNdcX !== null && this.camera) {
      const depth = 8.8 - (-0.35 + 0.95);
      const halfH = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5)) * depth;
      const halfW = halfH * this.camera.aspect;
      heroX = this.heroVisualNdcX * halfW;
    }

    const xAmp = this.isMobile ? 0.42 : window.innerWidth < 1180 ? 0.78 : 1.0;

    // 8 sculpted control points from Hero (y=+1.35) down to Contact (y=-25.0)
    const pts = [
      new THREE.Vector3(heroX, this.isMobile ? -1.4 : 1.5, this.isMobile ? -2.4 : -0.35),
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
    this.stageGroup.position.set(pt.x, pt.y, pt.z + 0.95);
    const heroBlend = 1 - THREE.MathUtils.smoothstep(this.smoothU, 0.0, 0.14);
    const camY = THREE.MathUtils.lerp(pt.y, 0.24, heroBlend);
    const camX = THREE.MathUtils.lerp(pt.x * 0.18, 0.0, heroBlend);
    const camZ = this.isMobile ? 9.8 : 8.8;
    this.cur.camPos.set(camX, camY, camZ);
    this.cur.lookAt.set(THREE.MathUtils.lerp(pt.x * 0.16, 0.0, heroBlend), THREE.MathUtils.lerp(pt.y, 0.12, heroBlend), pt.z - 0.15);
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

    // Emblem floats slightly in front of the conduit so the path always emerges from BEHIND it
    this.stageGroup.position.set(logoPt.x, logoPt.y + bob, logoPt.z + 0.95);

    // Adaptive scale so the sculpted MHB Logo looks sculptural at every viewport & chapter
    const baseScale = this.isMobile ? 0.48 : window.innerWidth < 1180 ? 0.58 : 0.66;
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

    // 3. MHB Emblem Orientation — steady & composed: always faces the viewer,
    // with a calm sway that reveals the bevels/depth (no spinning, no edge-on views).
    const camP = this.camera.position;
    const dz = Math.max(camP.z - logoPt.z, 0.5);
    const faceYaw = Math.atan2(camP.x - logoPt.x, dz);
    const facePitch = -Math.atan2(camP.y - logoPt.y, dz);
    const sway = this.state.motionEnabled ? Math.sin(this.elapsed * 0.4) : 0;
    const swayX = this.state.motionEnabled ? Math.sin(this.elapsed * 0.29 + 1.3) : 0;
    const dirSign = this.state.rtl ? -1 : 1;
    const pathTurn = Math.sin(u * Math.PI * 4.0) * 0.2 * (1 - heroBlend);
    this.logoPivot.rotation.y = faceYaw - 0.16 * dirSign + sway * 0.14 + pathTurn + px * 0.32;
    this.logoPivot.rotation.x = facePitch - 0.06 + swayX * 0.05 - py * 0.14;
    this.logoPivot.rotation.z = 0;

    // Inner medallion animation + legibility dimming when the emblem drifts behind content
    if (this.innerUniforms) {
      this.innerUniforms.uTime.value = this.elapsed;
      const travelDim = 0.4 * (1 - heroBlend) * (1 - contactBlend);
      this.innerUniforms.uDim.value = this.isMobile ? Math.max(travelDim, 0.42) : travelDim;
    }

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

    const robo = this.cur.roboWeight;
    this.ringGroup.rotation.x = robo * 0.95;
    this.ringGroup.rotation.y = robo * Math.sin(this.elapsed * 0.3) * 0.35;
    this.ringPrimary.rotation.z = this.elapsed * (0.05 + robo * 0.45);
    this.ringSecondary.scale.setScalar(Math.max(0.001, robo));
    this.ringSecondary.rotation.x = Math.PI / 2.4;
    this.ringSecondary.rotation.z = -this.elapsed * 0.55;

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

    window.addEventListener('load', () => this.handleResize(), { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => this.handleResize());
    }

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

    this.navyMat.envMapIntensity = t.navyEnv;
    this.navyMat.clearcoat = t.navyClearcoat;
    this.copperMat.envMapIntensity = t.copperEnv;
    if (this.innerUniforms) {
      this.innerUniforms.uCenter.value.setHex(t.innerCenter);
      this.innerUniforms.uMid.value.setHex(t.innerMid);
      this.innerUniforms.uEdge.value.setHex(t.innerEdge);
      this.innerUniforms.uLine.value.setHex(t.innerLine);
      this.innerUniforms.uGlow.value.setHex(t.innerGlow);
      this.innerUniforms.uDimColor.value.setHex(t.fogColor);
    }

    this.edgeMat.color.setHex(t.edgeColor);
    this.edgeMat.opacity = t.edgeOpacity;

    if (this.logoHeadlight) this.logoHeadlight.color.setHex(t.copperColor);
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
