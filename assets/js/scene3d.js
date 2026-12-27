/* ==========================================================================
   GLOBAL EMPIRE DREAM TEAM — 100% ORIGINAL THREE.JS 3D CONSTELLATION UNIVERSE
   Zero copied coastline/roads/cars/boats!
   Act 1 (Hero): Brushed-Platinum Sovereign Globe wrapped in Champagne-Gold
                 orbital ribbons + 10 orbiting White & Blue 3D Diamonds.
   Act 2 (Scroll): Illuminated 3D Holographic Earth Horizon with pulsing
                 continental network arcs + 5 Floating Architectural Milestone
                 Citadels connected by a glowing 3D Golden Orbital Light-Stream,
                 flying Golden Crown-Comet Beacon, particle fountains & 3D
                 projected HTML landmark pins.
   ========================================================================== */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const canvas = document.getElementById('scene');
const mobile = matchMedia('(max-width: 720px)').matches;
const tablet = matchMedia('(max-width: 1024px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch {
  document.body.classList.add('no-webgl');
}

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const FOG = new THREE.Color('#03090c');
  scene.fog = new THREE.Fog(FOG, 58, 155);
  const camera = new THREE.PerspectiveCamera(mobile ? 55 : 42, innerWidth / innerHeight, 0.1, 420);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;

  /* Luxury 3-Point Lighting */
  scene.add(new THREE.HemisphereLight(0xbbe8ff, 0x241908, 1.1));
  const keyLight = new THREE.DirectionalLight(0xffe6b0, 2.3);
  keyLight.position.set(-22, 42, 24);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x60d5ff, 1.15);
  rimLight.position.set(28, 18, -26);
  scene.add(rimLight);

  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  function createDiamondGeo(r, hTop, hBot, seg = 8) {
    const top = new THREE.CylinderGeometry(r * 0.62, r, hTop, seg).translate(0, hTop * 0.5, 0).toNonIndexed();
    const bot = new THREE.CylinderGeometry(r, 0.001, hBot, seg).translate(0, -hBot * 0.5, 0).toNonIndexed();
    return mergeGeometries([top, bot]);
  }

  const goldMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4cc6e, metalness: 0.94, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06, envMap: envTex, envMapIntensity: 1.65, emissive: 0x3b2604, emissiveIntensity: 0.3
  });
  const platinumMat = new THREE.MeshPhysicalMaterial({
    color: 0xdbe5ef, metalness: 0.85, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, envMap: envTex, envMapIntensity: 1.5
  });
  const obsidianMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1822, metalness: 0.55, roughness: 0.25, clearcoat: 1, envMap: envTex
  });
  const blueDiamMat = new THREE.MeshPhysicalMaterial({
    color: 0x60d5ff, emissive: 0x0ea5e9, emissiveIntensity: 0.42, roughness: 0.05, metalness: 0.22, clearcoat: 1, iridescence: 1, envMap: envTex, flatShading: true
  });
  const whiteDiamMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.05, metalness: 0.2, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.6, envMap: envTex, flatShading: true
  });

  /* =============== ACT 1: SOVEREIGN GLOBE & DIAMONDS (HERO) =============== */
  const emblem = new THREE.Group();
  emblem.add(new THREE.Mesh(new THREE.SphereGeometry(2.65, 48, 48), platinumMat));
  const wireGlobe = new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.74, 2),
    new THREE.MeshBasicMaterial({ color: 0x7ecbff, wireframe: true, transparent: true, opacity: 0.18 })
  );
  emblem.add(wireGlobe);

  [
    [2.88, 0.11, 0.42, 0.15, 0.0],
    [2.98, 0.095, -0.55, 0.88, 0.35],
    [3.08, 0.09, 1.15, -0.62, 0.5],
    [3.18, 0.08, 0.2, 1.45, -0.45]
  ].forEach(([r, tubeR, rx, ry, rz]) => {
    const tor = new THREE.Mesh(new THREE.TorusGeometry(r, tubeR, 18, 120), goldMat);
    tor.rotation.set(rx, ry, rz);
    emblem.add(tor);
  });

  const emblemRig = new THREE.Group();
  emblemRig.add(emblem);
  emblemRig.position.set(0, 16, 0);
  scene.add(emblemRig);

  const diamGeo = createDiamondGeo(0.46, 0.22, 0.62, 8);
  const octGeo = new THREE.OctahedronGeometry(0.44, 0);
  const gems = [];
  for (let i = 0; i < 10; i++) {
    const isBlue = i === 1 || i === 6;
    const isGold = i === 3 || i === 8;
    const m = new THREE.Mesh(isGold ? octGeo : diamGeo, isBlue ? blueDiamMat : isGold ? goldMat : whiteDiamMat);
    m.scale.setScalar(isBlue ? 1.35 : 0.95);
    emblemRig.add(m);
    gems.push({ m, r: 5.4 + (i % 3) * 1.15, s: 0.32 + i * 0.05, o: i * 0.63, tilt: ((i % 4) - 1.5) * 0.42 });
  }

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.032, 8, 200), new THREE.MeshBasicMaterial({ color: 0xf7e29c, transparent: true, opacity: 0.75 }));
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(8.1, 0.024, 8, 200), new THREE.MeshBasicMaterial({ color: 0x60d5ff, transparent: true, opacity: 0.65 }));
  ringA.rotation.x = 1.25;
  ringB.rotation.x = 1.42;
  ringB.rotation.y = 0.45;
  emblemRig.add(ringA, ringB);

  /* =============== ACT 2: ILLUMINATED GLOBAL EMPIRE CONSTELLATION =============== */
  const worldRig = new THREE.Group();
  worldRig.position.y = -48;
  scene.add(worldRig);

  /* Giant Illuminated Obsidian-Sapphire Earth Sphere below the Constellation */
  const earthGroup = new THREE.Group();
  earthGroup.position.set(0, -15.5, 1.5);
  worldRig.add(earthGroup);

  const EARTH_R = 14.2;
  const earthU = { uTime: { value: 0 } };
  const earthCore = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_R, 64, 64),
    new THREE.ShaderMaterial({
      uniforms: earthU,
      vertexShader: `varying vec3 vN, vP, vV;
        void main(){
          vP = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `uniform float uTime; varying vec3 vN, vP, vV;
        void main(){
          float fres = pow(1. - clamp(dot(vN, vV), 0., 1.), 2.8);
          vec3 n = normalize(vP);
          float lat = abs(sin(n.y * 16.));
          float lon = abs(sin(atan(n.z, n.x) * 12. + uTime * .12));
          float grid = smoothstep(.96, 1., lat) + smoothstep(.97, 1., lon);
          float pulse = sin(n.x * 5. + uTime * .8) * cos(n.z * 5. - uTime * .6);
          vec3 base = vec3(.018, .055, .085);
          vec3 glow = mix(vec3(.22, .68, .96), vec3(.95, .82, .45), smoothstep(-.3, .8, pulse));
          vec3 col = base + glow * grid * .28 + vec3(.32, .78, 1.) * fres * .58;
          gl_FragColor = vec4(col, 1.);
        }`
    })
  );
  earthGroup.add(earthCore);

  const earthCage = new THREE.Mesh(
    new THREE.IcosahedronGeometry(EARTH_R + 0.28, 3),
    new THREE.MeshBasicMaterial({ color: 0xe8c674, wireframe: true, transparent: true, opacity: 0.14 })
  );
  earthGroup.add(earthCage);

  /* Equatorial & Orbital Gold/Blue Rings encircling the Global Empire Earth */
  const eqRing1 = new THREE.Mesh(new THREE.TorusGeometry(EARTH_R + 2.4, 0.06, 12, 180), goldMat);
  eqRing1.rotation.set(1.35, 0.25, 0);
  const eqRing2 = new THREE.Mesh(new THREE.TorusGeometry(EARTH_R + 4.1, 0.04, 10, 180), new THREE.MeshBasicMaterial({ color: 0x60d5ff, transparent: true, opacity: 0.55 }));
  eqRing2.rotation.set(1.65, -0.35, 0.3);
  earthGroup.add(eqRing1, eqRing2);

  /* Network Arcs curving over the Earth surface connecting global hubs */
  const hubCoords = [
    [-6, 11.5, -5], [6, 11.8, -3], [10.5, 7.5, 6], [-9, 8.2, 7.5],
    [0, 13.5, 3], [8.5, 9.2, -7.5], [-10.2, 8.5, -2.5], [2.5, 10.5, 9.5]
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize().multiplyScalar(EARTH_R + 0.18));

  hubCoords.forEach((pt, i) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xf7e29c : 0x60d5ff }));
    dot.position.copy(pt);
    earthGroup.add(dot);
    const next = hubCoords[(i + 2) % hubCoords.length];
    const mid = pt.clone().add(next).multiplyScalar(0.5).normalize().multiplyScalar(EARTH_R + 3.4);
    const arcCurve = new THREE.CatmullRomCurve3([pt, mid, next]);
    earthGroup.add(new THREE.Mesh(
      new THREE.TubeGeometry(arcCurve, 32, 0.035, 6, false),
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0xe8c674 : 0x60d5ff, transparent: true, opacity: 0.55 })
    ));
  });

  /* =============== 5 FLOATING 3D ARCHITECTURAL MILESTONE CITADELS =============== */
  const nodePositions = [
    new THREE.Vector3(-11.5, 3.2, -10.5), // 01 Mogadore & USMC Roots
    new THREE.Vector3(-4.0, 4.4, -4.5),   // 02 Florida & Lifestyle Rewards
    new THREE.Vector3(4.8, 5.4, -1.5),    // 03 Global Empire $158M Arena
    new THREE.Vector3(-2.8, 6.8, 6.2),    // 04 XAB Club & Vortex Capital Hub
    new THREE.Vector3(7.2, 8.8, 13.5)     // 05 Worldwide First · 2X Blue Diamond
  ];

  function makePedestal(pos, accentColor) {
    const g = new THREE.Group();
    g.position.copy(pos);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.85, 0.35, 8), obsidianMat);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 10, 48), new THREE.MeshBasicMaterial({ color: accentColor }));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.12;
    const underHalo = new THREE.Mesh(
      new THREE.RingGeometry(1.9, 2.3, 48),
      new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    underHalo.rotation.x = -Math.PI / 2;
    underHalo.position.y = -0.15;
    g.add(base, rim, underHalo);
    return g;
  }

  const animNodes = [];

  /* Citadel 01: Mogadore & USMC Beacon Monolith */
  const n1 = makePedestal(nodePositions[0], 0xe8c674);
  const spire1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.55, 2.8, 6), goldMat);
  spire1.position.y = 1.5;
  const star1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), whiteDiamMat);
  star1.position.y = 3.35;
  n1.add(spire1, star1);
  worldRig.add(n1);
  animNodes.push({ g: n1, spinner: star1, baseY: nodePositions[0].y });

  /* Citadel 02: Florida Luxury Crown Pavilion */
  const n2 = makePedestal(nodePositions[1], 0xe8c674);
  const dome2 = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), platinumMat);
  dome2.position.y = 0.2;
  const crown2 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 12, 48), goldMat);
  crown2.position.y = 1.65;
  crown2.rotation.x = 1.1;
  const gem2 = new THREE.Mesh(createDiamondGeo(0.55, 0.24, 0.68, 8), goldMat);
  gem2.position.y = 2.4;
  n2.add(dome2, crown2, gem2);
  worldRig.add(n2);
  animNodes.push({ g: n2, spinner: gem2, ring: crown2, baseY: nodePositions[1].y });

  /* Citadel 03: $158M Global Empire Executive Tower + Particle Fountain */
  const n3 = makePedestal(nodePositions[2], 0xf7e29c);
  for (const xOff of [-0.42, 0.42]) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.9, 0.55), obsidianMat);
    t.position.set(xOff, 1.55, 0);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.62), goldMat);
    cap.position.set(xOff, 3.04, 0);
    n3.add(t, cap);
  }
  const crownRing3 = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.05, 10, 48), goldMat);
  crownRing3.position.y = 2.3;
  crownRing3.rotation.x = Math.PI / 2.2;
  n3.add(crownRing3);
  worldRig.add(n3);
  animNodes.push({ g: n3, ring: crownRing3, baseY: nodePositions[2].y });

  /* Citadel 04: XAB Club & Vortex Capital AI Gyroscope */
  const n4 = makePedestal(nodePositions[3], 0x60d5ff);
  const gyroA = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.055, 12, 64), new THREE.MeshBasicMaterial({ color: 0x60d5ff }));
  const gyroB = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.045, 12, 64), goldMat);
  gyroA.position.y = 2.1; gyroB.position.y = 2.1;
  gyroA.rotation.x = 0.9; gyroB.rotation.y = 0.9;
  const core4 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.68, 0), blueDiamMat);
  core4.position.y = 2.1;
  n4.add(gyroA, gyroB, core4);
  worldRig.add(n4);
  animNodes.push({ g: n4, spinner: core4, ring: gyroA, ring2: gyroB, baseY: nodePositions[3].y });

  /* Citadel 05: Worldwide First · 2X Blue Diamond Sovereign Pinnacle */
  const n5 = makePedestal(nodePositions[4], 0x60d5ff);
  const mainDiam5 = new THREE.Mesh(createDiamondGeo(1.15, 0.52, 1.55, 8), blueDiamMat);
  mainDiam5.position.y = 2.85;
  const halo5 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.06, 12, 64), goldMat);
  halo5.position.y = 2.55;
  halo5.rotation.x = Math.PI / 2.4;
  const miniRing5 = new THREE.Group();
  miniRing5.position.y = 2.55;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sd = new THREE.Mesh(createDiamondGeo(0.24, 0.11, 0.32, 6), whiteDiamMat);
    sd.position.set(Math.cos(a) * 2.25, Math.sin(a * 2) * 0.25, Math.sin(a) * 2.25);
    miniRing5.add(sd);
  }
  n5.add(mainDiam5, halo5, miniRing5);
  worldRig.add(n5);
  animNodes.push({ g: n5, spinner: mainDiam5, ring: halo5, ring2: miniRing5, baseY: nodePositions[4].y });

  /* Golden Particle Fountain at Citadel 03 */
  const FN = 240, fSeed = new Float32Array(FN);
  for (let i = 0; i < FN; i++) fSeed[i] = Math.random();
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(FN * 3), 3));
  fGeo.setAttribute('aSeed', new THREE.BufferAttribute(fSeed, 1));
  const fountU = { uTime: { value: 0 }, uColor: { value: new THREE.Color(0xf7e29c) }, uPR: { value: renderer.getPixelRatio() } };
  const fountain = new THREE.Points(fGeo, new THREE.ShaderMaterial({
    uniforms: fountU, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime,uPR; attribute float aSeed; varying float vA;
      void main(){ float T = 1.6; float t = mod(uTime + aSeed * T, T) / T; float ang = aSeed * 6.2831 * 7.;
        float r = .1 + .9 * t * (.4 + .6 * fract(aSeed * 13.)); float h = 1.8 + fract(aSeed * 7.) * 1.4;
        vec3 p = vec3(cos(ang) * r, 4. * t * (1. - t) * h, sin(ang) * r);
        vec4 mv = modelViewMatrix * vec4(p,1.); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * 24. / -mv.z; vA = 1. - t * .5; }`,
    fragmentShader: `uniform vec3 uColor; varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(mix(vec3(1.), uColor, .6), vA * (1. - d * 2.)); }`
  }));
  fountain.position.copy(nodePositions[2]).add(new THREE.Vector3(0, 0.3, 0));
  fountain.frustumCulled = false;
  worldRig.add(fountain);

  /* =============== SCROLL-DRIVEN 3D ORBITAL ROUTE & GOLDEN COMET BEACON =============== */
  const routePts = [
    nodePositions[0].clone().add(new THREE.Vector3(0, 1.4, 0)),
    new THREE.Vector3(-8.2, 5.2, -7.2),
    nodePositions[1].clone().add(new THREE.Vector3(0, 1.4, 0)),
    new THREE.Vector3(0.4, 6.2, -3.2),
    nodePositions[2].clone().add(new THREE.Vector3(0, 1.6, 0)),
    new THREE.Vector3(1.5, 7.6, 2.5),
    nodePositions[3].clone().add(new THREE.Vector3(0, 1.5, 0)),
    new THREE.Vector3(2.2, 9.2, 9.8),
    nodePositions[4].clone().add(new THREE.Vector3(0, 1.8, 0))
  ];
  const routeCurve = new THREE.CatmullRomCurve3(routePts, false, 'centripetal');
  const NSEG = 520, RAD = 7;
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(routeCurve, NSEG, 0.11, RAD, false),
    new THREE.MeshStandardMaterial({ color: 0xf7e29c, roughness: 0.2, metalness: 0.7, emissive: 0xd4a64a, emissiveIntensity: 0.65 })
  );
  tube.geometry.setDrawRange(0, 0);
  worldRig.add(tube);

  const ghost = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(routeCurve.getSpacedPoints(450)),
    new THREE.LineDashedMaterial({ color: 0x60d5ff, dashSize: 0.45, gapSize: 0.35, transparent: true, opacity: 0.45 })
  );
  ghost.computeLineDistances();
  worldRig.add(ghost);

  /* Golden Crown-Comet Beacon + Sparkle Trail */
  const comet = new THREE.Group();
  const cometCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), goldMat);
  const cometRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 40), new THREE.MeshBasicMaterial({ color: 0x60d5ff }));
  cometRing.rotation.x = Math.PI / 2;
  comet.add(cometCore, cometRing);
  worldRig.add(comet);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.2, 48),
    new THREE.MeshBasicMaterial({ color: 0xf7e29c, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false })
  );
  halo.rotation.x = -Math.PI / 2;
  worldRig.add(halo);

  /* Trail Sparks */
  const TN = 260, tPos = new Float32Array(TN * 3), tAge = new Float32Array(TN).fill(99);
  let tHead = 0;
  const tGeo = new THREE.BufferGeometry();
  tGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
  tGeo.setAttribute('aAge', new THREE.BufferAttribute(tAge, 1));
  const trail = new THREE.Points(tGeo, new THREE.ShaderMaterial({
    uniforms: { uPR: { value: renderer.getPixelRatio() } },
    transparent: true, depthWrite: false,
    vertexShader: `uniform float uPR; attribute float aAge; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * (20. - aAge * 8.) / -mv.z; vA = 1. - clamp(aAge / 1.8, 0., 1.); }`,
    fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5 || vA <= 0.) discard; gl_FragColor = vec4(1., .88, .48, vA * .75 * (1. - d * 2.)); }`
  }));
  trail.frustumCulled = false;
  worldRig.add(trail);
  const spawnTrail = p => {
    tPos[tHead * 3] = p.x + (Math.random() - 0.5) * 0.35;
    tPos[tHead * 3 + 1] = p.y + (Math.random() - 0.5) * 0.35;
    tPos[tHead * 3 + 2] = p.z + (Math.random() - 0.5) * 0.35;
    tAge[tHead] = 0;
    tHead = (tHead + 1) % TN;
  };

  /* 3D Projected Landmark Pin Labels */
  const pinData = [
    ['Mogadore · USMC Roots', 'fa-flag-usa', nodePositions[0], 3.8],
    ['Florida · Lifestyle & Villa', 'fa-house-chimney', nodePositions[1], 3.4],
    ['Global Empire · $158M Arena', 'fa-crown', nodePositions[2], 3.8],
    ['XAB Club & Vortex AI Hub', 'fa-microchip', nodePositions[3], 3.8],
    ['Worldwide First · 2X Blue Diamond', 'fa-gem', nodePositions[4], 4.4]
  ];
  const labelsEl = document.getElementById('mapLabels');
  const pinAnchors = pinData.map(([name, icon, pos, lift]) => {
    const anchor = new THREE.Object3D();
    anchor.position.copy(pos).add(new THREE.Vector3(0, lift, 0));
    worldRig.add(anchor);
    const el = document.createElement('div');
    el.className = 'pin-label';
    el.innerHTML = `<i class="fa-solid ${icon}"></i>${name}`;
    labelsEl.appendChild(el);
    return { anchor, pos, el };
  });

  /* Deep-Space Gold & Cyan Dust Starfield */
  const SN = mobile ? 220 : 480;
  const sPos = new Float32Array(SN * 3), sCol = new Float32Array(SN * 3);
  for (let i = 0; i < SN; i++) {
    sPos[i * 3] = (Math.random() - 0.5) * 70;
    sPos[i * 3 + 1] = Math.random() * 52 - 8;
    sPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    const gold = i % 3 !== 0;
    sCol[i * 3] = gold ? 0.98 : 0.45;
    sCol[i * 3 + 1] = gold ? 0.86 : 0.85;
    sCol[i * 3 + 2] = gold ? 0.55 : 1.0;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(sCol, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.24, vertexColors: true, transparent: true, opacity: 0.78 }));
  scene.add(stars);

  /* =============== CAMERA CHOREOGRAPHY =============== */
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const heroPos = mobile ? V(0, 15, 34) : V(0, 16.2, 23.5);
  const heroTgt = mobile ? V(0, 11.2, 0) : (tablet ? V(0, 15, 0) : V(-3.0, 15.6, 0));
  const EMK = mobile ? 0.58 : 1;
  const overPos = V(-10, 26, 36), overTgt = V(0, -1, 2);
  const S = window.XS || { view: 'home', a: 0, j: 0, day: 0, end: 0 };
  const cPos = heroPos.clone(), cTgt = heroTgt.clone(), wPosC = new THREE.Vector3(), wTgt = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  const focus = new THREE.Vector3(), dir = new THREE.Vector3();
  const mouse = new THREE.Vector2(), mS = new THREE.Vector2();

  addEventListener('mousemove', e => mouse.set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1), { passive: true });
  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });

  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const dayRanges = [[0, 0.22], [0.22, 0.45], [0.45, 0.68], [0.68, 0.88], [0.88, 1.0]];
  const jOff = mobile ? V(-4, 9, 14) : V(-6.0, 7.6, 15.0);
  const jTgtOff = mobile ? V(0, 0, -2) : (tablet ? V(0, 0, 0) : V(1.65, 0.8, 0.6));
  const endPos = V(6, 28, 42), endTgt = V(0, 0, 2);

  let tShown = 0, prevU = 0, emScale = 1, trailT = 0;
  const clock = new THREE.Clock();
  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { clock.getDelta(); loop(); } });

  function loop() {
    if (!running) return;
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime * (reduce ? 0.3 : 1);
    mS.lerp(mouse, Math.min(dt * 2.5, 1));

    const k = Math.min(Math.floor(S.day), dayRanges.length - 1);
    const f = clamp(S.day - k, 0, 1);
    let tRoute = dayRanges[k][0] + ease(f) * (dayRanges[k][1] - dayRanges[k][0]);
    if (S.view !== 'home' || S.end > 0.05) tRoute = 1;
    else if (S.j < 0.05) tRoute = 0;
    tShown += (tRoute - tShown) * Math.min(dt * 2.4, 1);

    const uClamped = clamp(tShown, 0.0001, 0.9999);
    routeCurve.getPointAt(uClamped, focus);
    routeCurve.getTangentAt(uClamped, dir);
    const moved = Math.abs(tShown - prevU);
    prevU = tShown;

    /* Camera Motion */
    if (S.view === 'home') {
      const a = ease(S.a);
      wPosC.copy(heroPos).lerp(overPos, a);
      wTgt.copy(heroTgt).lerp(overTgt, a);
      if (S.j > 0) {
        const jb = ease(S.j);
        tmp2.copy(focus).add(jOff);
        wPosC.lerp(tmp2, jb);
        tmp2.copy(focus).add(jTgtOff).addScaledVector(dir, 1.5);
        wTgt.lerp(tmp2, jb);
      }
      if (S.end > 0) {
        const e = ease(S.end);
        wPosC.lerp(endPos, e);
        wTgt.lerp(endTgt, e);
      }
    } else {
      const ang = time * 0.06;
      wPosC.set(Math.sin(ang) * 32, 20, Math.cos(ang) * 32 + 2);
      wTgt.set(0, 1, 2);
    }
    wPosC.x += mS.x * 1.4;
    wPosC.y += -mS.y * 0.8;
    cPos.lerp(wPosC, Math.min(dt * 2.6, 1));
    cTgt.lerp(wTgt, Math.min(dt * 3, 1));
    camera.position.copy(cPos);
    camera.lookAt(cTgt);

    /* Hero Sovereign Emblem */
    const wantEm = S.view === 'home' ? Math.max(1 - S.a * 1.55, 0) : 0;
    const rise = S.view === 'home' ? ease(Math.min(S.a * 1.3, 1)) : 1;
    worldRig.position.y += ((rise - 1) * 48 - worldRig.position.y) * Math.min(dt * 5, 1);
    emScale += (wantEm - emScale) * Math.min(dt * 4, 1);
    emblemRig.visible = emScale > 0.01;
    emblemRig.scale.setScalar(Math.max(emScale, 0.001) * EMK);
    emblem.rotation.y = time * 0.22 + mS.x * 0.45;
    emblem.rotation.x = Math.sin(time * 0.3) * 0.14 - mS.y * 0.18;
    emblemRig.position.y = 16 + Math.sin(time * 0.8) * 0.35;
    wireGlobe.rotation.y = -time * 0.12;
    gems.forEach(g => {
      const an = time * g.s + g.o;
      g.m.position.set(Math.cos(an) * g.r, Math.sin(an) * g.r * Math.sin(g.tilt) * 0.6 + Math.sin(an * 2) * 0.35, Math.sin(an) * g.r * 0.5);
      g.m.rotation.y += dt * 0.9;
      g.m.rotation.x += dt * 0.4;
    });
    ringA.rotation.z = time * 0.2;
    ringB.rotation.z = -time * 0.16;
    stars.rotation.y = time * 0.02 + mS.x * 0.04;

    /* Illuminated Global Empire Constellation */
    const worldOn = worldRig.position.y > -36;
    if (worldOn) {
      earthU.uTime.value = time;
      earthGroup.rotation.y = time * 0.05;
      eqRing1.rotation.z = time * 0.08;
      eqRing2.rotation.z = -time * 0.06;

      animNodes.forEach((n, idx) => {
        n.g.position.y = n.baseY + Math.sin(time * 1.1 + idx * 1.2) * 0.24;
        if (n.spinner) n.spinner.rotation.y = time * (0.65 + idx * 0.08);
        if (n.ring) n.ring.rotation.z = time * 0.5;
        if (n.ring2) n.ring2.rotation.y = -time * 0.45;
      });

      tube.geometry.setDrawRange(0, Math.floor(tShown * NSEG) * RAD * 6);
      comet.position.copy(focus);
      comet.rotation.y = time * 2.2;
      cometRing.rotation.z = time * 1.8;
      halo.position.copy(focus).add(new THREE.Vector3(0, -0.5, 0));
      const ph = (time * 1.15) % 1;
      halo.scale.setScalar(1 + ph * 1.5);
      halo.material.opacity = 0.72 * (1 - ph);
      halo.visible = comet.visible = S.view === 'home' && S.j > 0.05;

      if (moved > 0.0005 && S.j > 0.05) {
        trailT += dt;
        while (trailT > 0.025) { trailT -= 0.025; spawnTrail(focus); }
      }
      for (let i = 0; i < TN; i++) tAge[i] += dt;
      tGeo.attributes.position.needsUpdate = true;
      tGeo.attributes.aAge.needsUpdate = true;

      fountU.uTime.value = time;
      const ci = Math.floor(time / 2.2) % 3;
      fountU.uColor.value.setHex([0xf7e29c, 0x60d5ff, 0xffffff][ci]);
    }

    /* Projected 3D Landmark Pin Labels */
    let nearest = -1, nd = 1e9;
    pinAnchors.forEach((pa, i) => {
      const d = pa.pos.distanceTo(focus);
      if (d < nd) { nd = d; nearest = i; }
    });
    const showLabels = S.view === 'home' ? S.j : 0;
    pinAnchors.forEach((pa, i) => {
      const active = S.view === 'home' && S.j > 0.28 && i === nearest && nd < 5.5;
      pa.anchor.getWorldPosition(tmp2);
      tmp2.project(camera);
      const vis = tmp2.z < 1 && Math.abs(tmp2.x) < 0.86 && Math.abs(tmp2.y) < 0.92;
      const op = vis ? (active ? showLabels : (mobile ? 0 : showLabels * 0.45)) : 0;
      pa.el.style.opacity = op.toFixed(2);
      pa.el.style.transform = `translate(${(tmp2.x * 0.5 + 0.5) * innerWidth}px, ${(-tmp2.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-130%)`;
      pa.el.classList.toggle('active', active);
    });

    renderer.render(scene, camera);
  }
  loop();
}
