// PDD ARZAN — distinct vehicle models built from side silhouettes (front faces −Z, origin on the ground at
// the centre of the vehicle). Every builder returns { g, spec, wheels, length, width, armY, roofY } — the
// light positions (spec) and wheel list are used by kit-vehicles.js to add indicators, brake lights and spin.
import * as THREE from 'three';
import { mat } from './kit.js';
// lighter, reflective glass so windows read as windows instead of black holes
const glassMat = () => new THREE.MeshPhysicalMaterial({ color: 0x2a3844, roughness: 0.06, metalness: 0.5, clearcoat: 1, envMapIntensity: 1.1 });
const darkGlass = () => new THREE.MeshPhysicalMaterial({ color: 0x141c24, roughness: 0.05, metalness: 0.35, clearcoat: 1, envMapIntensity: 0.8 });

// ------------------------------------------------------------------ helpers

/** Extrude a side profile. points: [u, v] with u along the length (+u = front), v = height. */
function prof(points, width, material, bevel = 0.05) {
  const s = new THREE.Shape(points.map(([u, v]) => new THREE.Vector2(u, v)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: width - bevel * 2, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 8 });
  geo.translate(0, 0, -(width - bevel * 2) / 2);
  geo.rotateY(Math.PI / 2);                    // +u → −Z (front)
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
const box = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; return o; };

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Wheel with tyre, rim, hub; dual = twin rear wheels for trucks. */
function wheel(g, x, z, r, w = 0.24, { dual = false, rim = 0xb8bcc2 } = {}) {
  const grp = new THREE.Group();
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 24), mat.std(0x121212, 0.92));
  tyre.rotation.z = Math.PI / 2;
  grp.add(tyre);
  const rimM = mat.std(rim, 0.3, 0.8);
  const rimMesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.01, 16), rimM);
  rimMesh.rotation.z = Math.PI / 2;
  grp.add(rimMesh);
  for (let i = 0; i < 5; i++) {                // spokes so the spin is visible
    const sp = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, r * 0.1, r * 1.1), mat.std(0x5d6166, 0.4, 0.6));
    sp.rotation.x = (i / 5) * Math.PI;
    grp.add(sp);
  }
  grp.position.set(x, r, z);
  grp.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.add(grp);
  const list = [{ o: grp, r }];
  if (dual) {
    const g2 = grp.clone();
    g2.position.x = x + Math.sign(x) * (w + 0.04);
    g.add(g2);
    list.push({ o: g2, r });
  }
  return list;
}

/** Black wheel-arch half rings on both sides. */
function arches(g, list, halfW, r) {
  const m = mat.std(0x0e0e0e, 0.9);
  for (const z of list) for (const sx of [-1, 1]) {
    const a = new THREE.Mesh(new THREE.TorusGeometry(r + 0.06, 0.05, 6, 16, Math.PI), m);
    a.rotation.y = Math.PI / 2;
    a.position.set(sx * (halfW + 0.005), r, z);
    g.add(a);
  }
}

function lightsFront(g, hw, y, z, w = 0.36) {
  const m = mat.emissive(0xfff6dd, 0.6);
  for (const sx of [-1, 1]) g.add(box(w, 0.13, 0.04, m, sx * (hw - w / 2 - 0.06), y, z - 0.01));
}
function grille(g, w, h, y, z) { g.add(box(w, h, 0.03, mat.std(0x15171a, 0.5, 0.4), 0, y, z - 0.015)); }
function plate(g, y, z, back = false) {
  const t = canvasTex(128, 32, (x, w, h) => { x.fillStyle = '#f4f4f4'; x.fillRect(0, 0, w, h); x.strokeStyle = '#222'; x.lineWidth = 3; x.strokeRect(1, 1, w - 2, h - 2); x.fillStyle = '#1a1a1a'; x.font = '700 20px Arial'; x.textAlign = 'center'; x.fillText('123 ABC 02', w / 2, 23); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.12), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }));
  p.position.set(0, y, z);
  if (!back) p.rotation.y = Math.PI;
  g.add(p);
}
function mirrors(g, hw, y, z, m) {
  for (const sx of [-1, 1]) g.add(box(0.12, 0.1, 0.18, m, sx * (hw + 0.08), y, z));
}

// ------------------------------------------------------------------ cars

/** Sedan (three-box). variant: 'sedan' | 'hatch' | 'police' | 'taxi' | 'learner' */
export function modelCar(color = 0xd8dade, variant = 'sedan') {
  const g = new THREE.Group();
  const hatch = variant === 'hatch';
  const L = hatch ? 4.05 : 4.65, W = 1.8, h = L / 2;
  const paint = mat.paint(variant === 'police' ? 0xf4f6f8 : variant === 'taxi' ? 0xf2c200 : color);
  const glass = glassMat();
  const body = hatch
    ? [[-h, 0.34], [h, 0.34], [h + 0.04, 0.58], [h - 0.12, 0.8], [0.95, 0.9], [-h + 0.1, 0.95], [-h, 0.85]]
    : [[-h, 0.34], [h, 0.34], [h + 0.04, 0.58], [h - 0.12, 0.78], [1.05, 0.88], [-1.4, 0.93], [-h + 0.06, 0.9], [-h - 0.02, 0.62]];
  g.add(prof(body, W, paint, 0.06));
  const gh = hatch
    ? [[0.92, 0.9], [0.12, 1.42], [-1.6, 1.43], [-h + 0.06, 0.95]]
    : [[1.0, 0.88], [0.18, 1.38], [-0.95, 1.4], [-1.45, 0.93]];
  g.add(prof(gh, W - 0.16, glass, 0.03));
  // roof panel (paint) over the glasshouse so windows read as windows
  const roof = hatch ? [[0.1, 1.42], [-1.58, 1.43], [-1.58, 1.47], [0.08, 1.46]] : [[0.16, 1.38], [-0.93, 1.4], [-0.93, 1.44], [0.14, 1.42]];
  g.add(prof(roof, W - 0.12, paint, 0.03));
  // door pillars (B-pillar) so the side shows two windows
  for (const sx of [-1, 1]) g.add(box(0.03, 0.42, 0.09, paint, sx * (W / 2 - 0.08), 1.15, hatch ? 0.15 : 0.0));
  // lower black sills and bumpers
  const dark = mat.std(0x1b1c1f, 0.7);
  for (const sx of [-1, 1]) g.add(box(0.04, 0.1, L - 1.6, dark, sx * (W / 2 + 0.005), 0.4, 0));
  g.add(box(W - 0.05, 0.16, 0.06, dark, 0, 0.42, -h - 0.02));
  g.add(box(W - 0.05, 0.16, 0.06, dark, 0, 0.42, h + 0.02));
  lightsFront(g, W / 2, 0.66, -h - 0.02);
  grille(g, 0.7, 0.14, 0.52, -h - 0.02);
  plate(g, 0.45, -h - 0.06); plate(g, 0.5, h + 0.06, true);
  mirrors(g, W / 2, 0.98, -0.75, paint);
  const wb = hatch ? 1.3 : 1.42;
  const wheels = [...wheel(g, -0.8, -wb, 0.33), ...wheel(g, 0.8, -wb, 0.33), ...wheel(g, -0.8, wb, 0.33), ...wheel(g, 0.8, wb, 0.33)];
  arches(g, [-wb, wb], W / 2, 0.33);
  const roofY = hatch ? 1.47 : 1.44, roofZ = hatch ? 0.74 : 0.38;
  if (variant === 'police') {
    const blue = mat.std(0x1f4fa8, 0.5);
    for (const sx of [-1, 1]) g.add(box(0.02, 0.16, L - 0.6, blue, sx * (W / 2 + 0.01), 0.68, 0));
    const t = canvasTex(256, 48, (x, w, hh) => { x.fillStyle = '#1f4fa8'; x.font = '800 34px Arial'; x.textAlign = 'center'; x.fillText('ПОЛИЦИЯ', w / 2, 36); });
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.26), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      p.position.set(sx * (W / 2 + 0.02), 0.82, 0);
      p.rotation.y = sx * Math.PI / 2;
      g.add(p);
    }
  }
  if (variant === 'taxi') {
    const t = canvasTex(128, 48, (x, w, hh) => { x.fillStyle = '#ffd400'; x.fillRect(0, 0, w, hh); x.fillStyle = '#111'; x.font = '800 30px Arial'; x.textAlign = 'center'; x.fillText('TAXI', w / 2, 35); });
    const sign = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.22), [mat.std(0xffd400), mat.std(0xffd400), mat.std(0xffd400), mat.std(0xffd400), new THREE.MeshBasicMaterial({ map: t }), new THREE.MeshBasicMaterial({ map: t })]);
    sign.position.set(0, roofY + 0.1, roofZ);
    g.add(sign);
    // checker strip
    const ct = canvasTex(256, 32, (x, w, hh) => { for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#f2c200'; x.fillRect(i * 16, j * 16, 16, 16); } });
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.15), new THREE.MeshBasicMaterial({ map: ct }));
      p.position.set(sx * (W / 2 + 0.02), 0.72, 0);
      p.rotation.y = sx * Math.PI / 2;
      g.add(p);
    }
  }
  if (variant === 'learner') {
    const t = canvasTex(128, 128, (x, w) => {
      x.fillStyle = '#d4202a'; x.beginPath(); x.moveTo(64, 6); x.lineTo(124, 118); x.lineTo(4, 118); x.closePath(); x.fill();
      x.fillStyle = '#fff'; x.beginPath(); x.moveTo(64, 30); x.lineTo(104, 106); x.lineTo(24, 106); x.closePath(); x.fill();
      x.fillStyle = '#111'; x.font = '800 46px Arial'; x.textAlign = 'center'; x.fillText('У', 64, 98);
    });
    for (const rot of [0, Math.PI]) {
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide }));
      s.position.set(0, roofY + 0.24, roofZ);
      s.rotation.y = rot;
      g.add(s);
    }
    g.add(box(0.5, 0.04, 0.12, mat.std(0x222222), 0, roofY + 0.02, roofZ));
  }
  return { g, spec: { hw: W / 2 - 0.02, fy: 0.64, fz: -h - 0.03, ry: 0.72, rz: h + 0.04 }, wheels, length: L, width: W, armY: 1.12, roofY, roofZ };
}

/** Big SUV — tall, square, spare wheel on the tailgate, roof rails. */
export function modelSUV(color = 0x14161a) {
  const g = new THREE.Group();
  const L = 4.85, W = 1.95, h = L / 2;
  const paint = mat.paint(color), glass = glassMat(), dark = mat.std(0x1b1c1f, 0.7);
  g.add(prof([[-h, 0.5], [h, 0.5], [h + 0.05, 0.92], [h - 0.1, 1.12], [1.25, 1.2], [-h + 0.02, 1.2], [-h, 1.0]], W, paint, 0.07));
  g.add(prof([[1.2, 1.2], [0.6, 1.8], [-h + 0.12, 1.82], [-h + 0.04, 1.2]], W - 0.14, glass, 0.03));
  g.add(prof([[0.58, 1.8], [-h + 0.1, 1.82], [-h + 0.1, 1.88], [0.56, 1.86]], W - 0.1, paint, 0.03));
  for (const sx of [-1, 1]) {
    g.add(box(0.035, 0.58, 0.1, paint, sx * (W / 2 - 0.07), 1.5, -0.2));
    g.add(box(0.035, 0.58, 0.1, paint, sx * (W / 2 - 0.07), 1.5, 1.05));
    g.add(box(0.05, 0.05, 2.6, mat.std(0x8f949a, 0.4, 0.7), sx * 0.75, 1.93, 0.3));     // roof rails
    g.add(box(0.06, 0.16, L - 1.8, dark, sx * (W / 2 + 0.01), 0.58, 0));                  // cladding
  }
  g.add(box(W, 0.22, 0.08, dark, 0, 0.6, -h - 0.03));
  g.add(box(W, 0.22, 0.08, dark, 0, 0.6, h + 0.03));
  grille(g, 1.1, 0.3, 0.95, -h - 0.04);
  lightsFront(g, W / 2, 1.0, -h - 0.04, 0.38);
  plate(g, 0.72, -h - 0.09); plate(g, 0.8, h + 0.09, true);
  mirrors(g, W / 2, 1.3, -0.95, paint);
  const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.24, 20), mat.std(0x121212, 0.9));
  spare.rotation.x = Math.PI / 2; spare.position.set(0, 1.3, h + 0.16);
  g.add(spare);
  const wb = 1.45, r = 0.4;
  const wheels = [...wheel(g, -0.86, -wb, r, 0.28), ...wheel(g, 0.86, -wb, r, 0.28), ...wheel(g, -0.86, wb, r, 0.28), ...wheel(g, 0.86, wb, r, 0.28)];
  arches(g, [-wb, wb], W / 2, r);
  return { g, spec: { hw: W / 2 - 0.02, fy: 1.0, fz: -h - 0.05, ry: 1.05, rz: h + 0.05 }, wheels, length: L, width: W, armY: 1.6, roofY: 1.9, roofZ: 0.86 };
}

/** Van (GAZelle-like): short sloped nose, tall body. ambulance → white with red stripe and cross. */
export function modelVan(color = 0xf4f4f4, ambulance = true) {
  const g = new THREE.Group();
  const L = 5.6, W = 2.0, h = L / 2;
  const paint = mat.paint(color), glass = glassMat();
  g.add(prof([[-h, 0.45], [h, 0.45], [h + 0.05, 0.9], [h - 0.25, 1.25], [1.95, 1.42], [1.45, 2.25], [-h, 2.3], [-h - 0.02, 0.9]], W, paint, 0.07));
  g.add(prof([[1.9, 1.42], [1.42, 2.2], [0.95, 2.2], [0.95, 1.42]], W + 0.02, glass, 0.01));   // windscreen + cab side windows
  for (const sx of [-1, 1]) g.add(box(0.02, 0.5, 1.6, glass, sx * (W / 2 + 0.012), 1.85, -0.6));
  const dark = mat.std(0x1b1c1f, 0.7);
  g.add(box(W, 0.2, 0.08, dark, 0, 0.55, -h - 0.04));
  g.add(box(W, 0.2, 0.08, dark, 0, 0.55, h + 0.04));
  lightsFront(g, W / 2, 0.95, -h - 0.05);
  grille(g, 1.0, 0.22, 0.8, -h - 0.05);
  plate(g, 0.6, -h - 0.1); plate(g, 0.75, h + 0.1, true);
  mirrors(g, W / 2, 1.75, 1.6, mat.std(0x1b1c1f, 0.6));
  if (!ambulance) {
    // cargo van: roof rack, black side moulding, sliding-door and rear-door seams, delivery decal
    const blk = mat.std(0x1b1c1f, 0.7), steel = mat.std(0x8d949b, 0.4, 0.6);
    for (const sx of [-1, 1]) {
      g.add(box(0.03, 0.14, L - 0.9, blk, sx * (W / 2 + 0.012), 0.9, 0.1));
      g.add(box(0.02, 1.3, 0.03, blk, sx * (W / 2 + 0.013), 1.35, -0.2));
      g.add(box(0.05, 0.05, 3.4, steel, sx * 0.75, 2.42, 0.4));
    }
    for (let z = -1.0; z <= 1.8; z += 0.7) g.add(box(1.55, 0.04, 0.05, steel, 0, 2.43, z));
    g.add(box(0.03, 1.5, 0.02, blk, 0, 1.4, h + 0.06));
    const t = canvasTex(256, 64, (x, w, hh) => { x.fillStyle = '#ffffff'; x.font = '800 40px Arial'; x.textAlign = 'center'; x.fillText('КАРГО', w / 2, 46); });
    for (const [px, rot] of [[W / 2 + 0.02, Math.PI / 2], [-W / 2 - 0.02, -Math.PI / 2]]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      c.position.set(px, 1.7, 1.0); c.rotation.y = rot; g.add(c);
    }
  }
  if (ambulance) {
    const red = mat.std(0xd62828, 0.6);
    for (const sx of [-1, 1]) g.add(box(0.02, 0.24, L - 0.4, red, sx * (W / 2 + 0.013), 1.15, 0));
    const t = canvasTex(128, 128, (x) => { x.fillStyle = '#d62828'; x.fillRect(44, 12, 40, 104); x.fillRect(12, 44, 104, 40); });
    for (const [px, rot] of [[W / 2 + 0.02, Math.PI / 2], [-W / 2 - 0.02, -Math.PI / 2]]) {
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      c.position.set(px, 1.75, 1.2); c.rotation.y = rot; g.add(c);
    }
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
    back.position.set(0, 1.6, h + 0.05); g.add(back);
  }
  const wheels = [...wheel(g, -0.88, -1.8, 0.37, 0.24), ...wheel(g, 0.88, -1.8, 0.37, 0.24), ...wheel(g, -0.84, 1.65, 0.37, 0.22, { dual: true }), ...wheel(g, 0.84, 1.65, 0.37, 0.22, { dual: true })];
  arches(g, [-1.8, 1.65], W / 2, 0.37);
  return { g, spec: { hw: W / 2 - 0.02, fy: 0.95, fz: -h - 0.06, ry: 1.0, rz: h + 0.06 }, wheels, length: L, width: W, armY: 1.9, roofY: 2.32, roofZ: 0.0 };
}

// ------------------------------------------------------------------ buses

/** City bus (low floor, big windows, doors) or coach (tall, sloped windscreen, luggage bays). */
export function modelBus(color = 0x2e6fd1, coach = false) {
  const g = new THREE.Group();
  const L = coach ? 12.2 : 11.6, W = 2.55, h = L / 2, H = coach ? 3.45 : 3.05;
  const paint = mat.paint(color), glass = glassMat(), white = mat.std(0xeceff1, 0.6);
  const bodyPts = coach
    ? [[-h, 0.55], [h, 0.55], [h + 0.05, 1.2], [h - 0.35, H - 0.1], [-h + 0.1, H], [-h, H - 0.3]]
    : [[-h, 0.38], [h, 0.38], [h + 0.04, 1.0], [h, H - 0.15], [h - 0.2, H], [-h + 0.15, H], [-h, H - 0.2]];
  g.add(prof(bodyPts, W, paint, 0.08));
  // window band
  const y0 = coach ? 2.0 : 1.35, y1 = H - 0.25;
  for (const sx of [-1, 1]) g.add(box(0.03, y1 - y0, L - 1.4, glass, sx * (W / 2 + 0.01), (y0 + y1) / 2, 0.2));
  const fz = coach ? -h - 0.06 : -h - 0.15;
  const blk = mat.std(0x141518, 0.6), chrome = mat.std(0xd5d9de, 0.2, 0.9);
  const lamp = mat.emissive(0xfff6dd, 0.6);
  if (!coach) {
    // CITY BUS: one huge flat windscreen almost to the bumper, black lower panel with slim
    // rectangular lamps at the corners, wide black wrap-around bumper, no grille (rear engine)
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.18, 1.9), darkGlass());
    ws.position.set(0, 1.98, fz); ws.rotation.y = Math.PI; g.add(ws);
    g.add(box(W - 0.1, 0.42, 0.05, blk, 0, 0.82, fz + 0.02));
    for (const sx of [-1, 1]) {
      g.add(box(0.5, 0.1, 0.04, lamp, sx * (W / 2 - 0.33), 0.92, fz - 0.01));
      g.add(box(0.5, 0.07, 0.04, mat.emissive(0xffa21a, 0.4), sx * (W / 2 - 0.33), 0.78, fz - 0.01));
    }
    g.add(box(W + 0.04, 0.3, 0.18, mat.std(0x2a2c30, 0.8), 0, 0.5, fz + 0.05));
    for (const sx of [-1, 1]) g.add(box(0.18, 0.3, 0.7, mat.std(0x2a2c30, 0.8), sx * (W / 2 - 0.05), 0.5, fz + 0.35));
    for (const sx of [-1, 1]) g.add(box(0.04, 0.9, 0.04, blk, sx * 0.35, 1.45, fz - 0.02));     // wipers
  } else {
    // COACH: raked windscreen split by a centre pillar, chrome band with a badge, triple round lamps
    // in a black strip, tall grey bumper with fog lamps
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(W / 2 - 0.12, 1.45), glass);
      p.position.set(sx * (W / 4 + 0.02), 2.5, fz + 0.12); p.rotation.set(-0.16, Math.PI, 0); g.add(p);
    }
    g.add(box(0.07, 1.45, 0.06, blk, 0, 2.5, fz + 0.1));
    g.add(box(W - 0.2, 0.16, 0.05, chrome, 0, 1.55, fz - 0.01));
    g.add(box(0.36, 0.22, 0.05, mat.std(0x1f4fa8, 0.4, 0.5), 0, 1.55, fz - 0.03));            // badge
    g.add(box(W - 0.1, 0.3, 0.05, blk, 0, 1.15, fz - 0.01));
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 16), lamp);
      c.rotation.x = Math.PI / 2; c.position.set(sx * (W / 2 - 0.22 - i * 0.2), 1.15, fz - 0.04); g.add(c);
    }
    g.add(box(W + 0.02, 0.5, 0.2, mat.std(0x8d949b, 0.5, 0.4), 0, 0.72, fz + 0.04));
    for (const sx of [-1, 1]) g.add(box(0.26, 0.1, 0.05, mat.emissive(0xfffbe6, 0.5), sx * 0.85, 0.72, fz - 0.07));
  }
  const rw = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.4, 0.9), glass);
  rw.position.set(0, H - 0.75, h + 0.06); g.add(rw);
  // window pillars
  for (let z = -h + 1.6; z < h - 0.8; z += coach ? 1.5 : 1.3) for (const sx of [-1, 1]) g.add(box(0.04, y1 - y0, 0.08, paint, sx * (W / 2 + 0.03), (y0 + y1) / 2, z));
  if (!coach) {
    // doors on the right side (darker glass panels down to the floor)
    for (const z of [-h + 1.2, -0.4, h - 2.4]) g.add(box(0.03, 2.2, 1.1, mat.std(0x23282e, 0.3, 0.5), W / 2 + 0.02, 1.5, z));
    g.add(box(1.8, 0.35, 2.6, white, 0, H + 0.17, 1.0));                                         // roof AC unit
    // route display
    const t = canvasTex(256, 48, (x, w, hh) => { x.fillStyle = '#111'; x.fillRect(0, 0, w, hh); x.fillStyle = '#ffb300'; x.font = '700 32px Arial'; x.textAlign = 'center'; x.fillText('12  ВОКЗАЛ', w / 2, 35); });
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.28), new THREE.MeshBasicMaterial({ map: t }));
    d.position.set(0, H - 0.35, -h - 0.07); d.rotation.y = Math.PI; g.add(d);
  } else {
    for (const sx of [-1, 1]) for (const z of [-2.5, 0, 2.5]) g.add(box(0.02, 0.8, 2.0, mat.std(0x9aa1a8, 0.4, 0.6), sx * (W / 2 + 0.015), 1.05, z));   // luggage doors
    for (const sx of [-1, 1]) g.add(box(0.02, 0.12, L - 0.6, white, sx * (W / 2 + 0.02), 1.75, 0));
  }
  plate(g, coach ? 0.45 : 0.68, -h - 0.17); plate(g, 0.7, h + 0.1, true);
  mirrors(g, W / 2, H - 0.6, -h + 0.2, mat.std(0x1b1c1f, 0.6));
  const r = 0.52, wf = coach ? -h + 2.3 : -h + 2.2, wr = coach ? h - 3.2 : h - 2.9;
  const wheels = [...wheel(g, -1.17, wf, r, 0.3), ...wheel(g, 1.17, wf, r, 0.3), ...wheel(g, -0.9, wr, r, 0.28, { dual: true }), ...wheel(g, 0.9, wr, r, 0.28, { dual: true })];
  if (coach) wheels.push(...wheel(g, -1.17, wr + 1.3, r, 0.28), ...wheel(g, 1.17, wr + 1.3, r, 0.28));
  arches(g, [wf, wr], W / 2, r);
  return { g, spec: { hw: W / 2 - 0.05, fy: coach ? 1.0 : 0.75, fz: -h - 0.05, ry: 0.9, rz: h + 0.06 }, wheels, length: L, width: W, armY: 2, roofY: H };
}

// ------------------------------------------------------------------ trucks

/**
 * Truck cab, front at z0. Returns the depth used behind z0.
 * style 'euro'     — tall flat cab-over (box trucks): sun visor, chrome horizontal slats, square lamps in a deep bumper.
 * style 'kamaz'    — cab-over with split windscreen, big black grille, round twin lamps in a grey steel bumper, bull bar.
 * style 'longnose' — American conventional tractor: long bonnet, tall chrome grille, round lamps on the fenders,
 *                    exhaust stacks, sleeper cab.
 */
function truckCab(g, color, z0, W = 2.45, style = 'euro') {
  const paint = mat.paint(color), glass = glassMat();
  const U = (u) => u - z0;                                     // profile u for a world offset behind the front
  const blk = mat.std(0x15171a, 0.5), chrome = mat.std(0xd5d9de, 0.2, 0.9), steel = mat.std(0x8d949b, 0.5, 0.5);
  const lamp = mat.emissive(0xfff6dd, 0.6);
  const mirrorsBig = (z) => { for (const sx of [-1, 1]) g.add(box(0.12, 0.5, 0.06, mat.std(0x1b1c1f, 0.6), sx * (W / 2 + 0.22), 2.3, z)); };
  if (style === 'longnose') {
    const hoodL = 2.0, D = hoodL + 2.3;
    // bonnet
    g.add(prof([[U(0), 0.95], [U(0), 1.75], [U(-0.2), 1.95], [U(-hoodL), 2.05], [U(-hoodL), 0.95]], W - 0.6, paint, 0.08));
    for (const sx of [-1, 1]) {                                // fenders
      const f = prof([[U(-0.1), 0.75], [U(-0.15), 1.25], [U(-1.2), 1.35], [U(-1.6), 0.75]], 0.35, paint, 0.05);
      f.position.x = sx * (W / 2 - 0.15);
      g.add(f);
    }
    // tall chrome grille with vertical bars
    g.add(box(W - 0.9, 0.85, 0.06, chrome, 0, 1.35, z0 - 0.03));
    for (let x = -0.6; x <= 0.6; x += 0.12) g.add(box(0.03, 0.8, 0.04, blk, x, 1.35, z0 - 0.07));
    for (const sx of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16), lamp);
      c.rotation.x = Math.PI / 2; c.position.set(sx * (W / 2 - 0.25), 1.28, z0 + 0.12); g.add(c);
    }
    g.add(box(W + 0.05, 0.28, 0.2, chrome, 0, 0.78, z0 - 0.05));                              // chrome bumper
    // cab + sleeper
    g.add(prof([[U(-hoodL), 0.95], [U(-hoodL), 2.05], [U(-hoodL - 0.4), 3.05], [U(-D), 3.25], [U(-D), 0.95]], W, paint, 0.08));
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.35, 0.8), glass);
    ws.position.set(0, 2.55, z0 + hoodL + 0.2); ws.rotation.set(-0.42, Math.PI, 0); g.add(ws);
    for (const sx of [-1, 1]) {
      g.add(box(0.03, 0.65, 0.8, glass, sx * (W / 2 + 0.01), 2.45, z0 + hoodL + 0.8));
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 10), chrome);   // exhaust stacks
      st.position.set(sx * (W / 2 + 0.05), 2.4, z0 + D - 0.2); g.add(st);
    }
    mirrorsBig(z0 + hoodL + 0.3);
    return D;
  }
  const D = 2.1;
  if (style === 'kamaz') {
    g.add(prof([[U(0), 0.95], [U(0), 2.9], [U(-0.25), 3.1], [U(-D), 3.1], [U(-D), 0.95]], W, paint, 0.1));
    for (const sx of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(W / 2 - 0.2, 0.9), glass);
      p.position.set(sx * (W / 4 + 0.03), 2.4, z0 - 0.11); p.rotation.y = Math.PI; g.add(p);
    }
    g.add(box(0.08, 0.9, 0.04, paint, 0, 2.4, z0 - 0.12));
    g.add(box(1.5, 0.75, 0.05, blk, 0, 1.55, z0 - 0.11));                                    // big black grille
    for (let y = 1.3; y <= 1.85; y += 0.11) g.add(box(1.4, 0.03, 0.04, mat.std(0x3a3d41, 0.5), 0, y, z0 - 0.14));
    g.add(box(0.3, 0.16, 0.04, mat.std(0xeeeeee, 0.4), 0, 1.92, z0 - 0.15));                  // badge
    g.add(box(W + 0.05, 0.42, 0.2, steel, 0, 0.88, z0 - 0.05));                               // steel bumper
    for (const sx of [-1, 1]) for (const dx of [0, 0.26]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 16), lamp);
      c.rotation.x = Math.PI / 2; c.position.set(sx * (W / 2 - 0.25 - dx), 0.9, z0 - 0.16); g.add(c);
    }
    for (const sx of [-1, 1]) g.add(box(0.06, 0.06, 0.6, steel, sx * 0.55, 1.2, z0 - 0.3));   // bull bar
    g.add(box(1.2, 0.06, 0.06, steel, 0, 1.25, z0 - 0.58));
    mirrorsBig(z0 + 0.3);
    return D;
  }
  // euro
  g.add(prof([[U(0), 0.95], [U(0), 3.0], [U(-0.1), 3.35], [U(-D), 3.4], [U(-D), 0.95]], W, paint, 0.08));
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.25, 1.0), glass);
  ws.position.set(0, 2.45, z0 - 0.09); ws.rotation.y = Math.PI; g.add(ws);
  g.add(box(W - 0.1, 0.12, 0.35, mat.std(0x2a2c30, 0.6), 0, 3.05, z0 - 0.2));                 // sun visor
  for (let y = 1.45; y <= 1.85; y += 0.13) g.add(box(W - 0.6, 0.06, 0.04, chrome, 0, y, z0 - 0.1));   // horizontal slats
  g.add(box(W + 0.03, 0.55, 0.22, mat.std(0x3a3d41, 0.7), 0, 0.9, z0 - 0.05));               // deep plastic bumper
  for (const sx of [-1, 1]) g.add(box(0.42, 0.16, 0.05, lamp, sx * (W / 2 - 0.32), 1.0, z0 - 0.17));
  for (const sx of [-1, 1]) g.add(box(0.3, 0.12, 0.05, blk, sx * 0.55, 0.78, z0 - 0.17));    // steps
  g.add(box(W - 0.4, 0.5, 1.0, mat.std(color, 0.6), 0, 3.6, z0 + 1.2));                      // high roof
  for (const sx of [-1, 1]) g.add(box(0.03, 0.7, 0.9, glass, sx * (W / 2 + 0.01), 2.45, z0 + 0.55));
  mirrorsBig(z0 + 0.3);
  return D;
}

/** kind: 'box' (van body) | 'dump' | 'semi' (tractor + long trailer) */
export function modelTruck({ cab = 0x2e5aa8, body = 0xd9d9d9, kind = 'box' } = {}) {
  const g = new THREE.Group();
  const W = 2.5;
  const L = kind === 'semi' ? 16.5 : kind === 'dump' ? 8.2 : 8.6;
  const h = L / 2, zf = -h;
  const D = truckCab(g, cab, zf, 2.45, kind === 'semi' ? 'longnose' : kind === 'dump' ? 'kamaz' : 'euro');
  const chassis = mat.std(0x1a1a1a, 0.7);
  g.add(box(1.1, 0.3, L - 0.6, chassis, 0, 0.85, 0.1));
  const wheels = [];
  const r = 0.52;
  wheels.push(...wheel(g, -1.05, zf + 1.3, r, 0.32), ...wheel(g, 1.05, zf + 1.3, r, 0.32));
  if (kind === 'box') {
    g.add(box(W, 2.7, 5.9, mat.std(body, 0.7), 0, 2.45, zf + D + 0.3 + 2.95));
    g.add(box(W + 0.02, 0.12, 5.9, mat.std(0x8d949b, 0.5), 0, 1.15, zf + D + 0.3 + 2.95));
    for (const z of [h - 2.3, h - 1.1]) wheels.push(...wheel(g, -0.95, z, r, 0.28, { dual: true }), ...wheel(g, 0.95, z, r, 0.28, { dual: true }));
  } else if (kind === 'dump') {
    const bm = mat.std(body, 0.55, 0.25);
    g.add(prof([[2.6, 1.15], [-2.7, 1.15], [-2.9, 2.6], [2.6, 2.6]].map(([u, v]) => [u - (zf + D + 3.0), v]), W, bm, 0.04));
    for (const sx of [-1, 1]) for (let z = zf + D + 0.6; z < h - 0.2; z += 0.9) g.add(box(0.06, 1.3, 0.08, bm, sx * (W / 2 + 0.03), 1.9, z));   // ribs
    g.add(box(W, 0.12, 0.6, bm, 0, 2.95, zf + D + 0.1));                                         // cab guard
    for (const z of [h - 2.2, h - 0.9]) wheels.push(...wheel(g, -0.95, z, r, 0.28, { dual: true }), ...wheel(g, 0.95, z, r, 0.28, { dual: true }));
  } else {
    // tractor rear axles + fifth wheel, then a long box trailer
    for (const z of [zf + 4.4, zf + 5.7]) wheels.push(...wheel(g, -0.95, z, r, 0.28, { dual: true }), ...wheel(g, 0.95, z, r, 0.28, { dual: true }));
    const tl = 11.9, tz = h - tl / 2;
    g.add(box(W, 2.9, tl, mat.std(body, 0.65), 0, 2.65, tz));
    g.add(box(W + 0.02, 0.1, tl, mat.std(0xd62828, 0.6), 0, 1.25, tz));
    for (const z of [h - 3.4, h - 2.1, h - 0.8]) wheels.push(...wheel(g, -0.95, z, r, 0.28, { dual: true }), ...wheel(g, 0.95, z, r, 0.28, { dual: true }));
  }
  plate(g, 0.95, h + 0.05, true);
  const fy = kind === 'semi' ? 1.0 : kind === 'dump' ? 1.15 : 1.25;
  return { g, spec: { hw: W / 2 - 0.02, fy, fz: zf - 0.18, ry: 1.0, rz: h + 0.04 }, wheels, length: L, width: W, armY: 2.4, roofY: kind === 'semi' ? 3.3 : 3.4 };
}

// ------------------------------------------------------------------ two-wheelers and machines

/** Bicycle with a rider pedalling. */
export function modelBicycle(jacket = 0x2a9d8f) {
  const g = new THREE.Group();
  const frameM = mat.std(0x1f6feb, 0.4, 0.5), dark = mat.std(0x111111, 0.8);
  const wheels = [];
  for (const z of [-0.55, 0.55]) {
    const w = new THREE.Group();
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.025, 8, 28), dark);
    t.rotation.y = Math.PI / 2; w.add(t);
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.64, 0.01), mat.std(0xcccccc, 0.3, 0.8)); s.rotation.x = i * Math.PI / 6; w.add(s); }
    w.position.set(0, 0.35, z); g.add(w);
    wheels.push({ o: w, r: 0.35 });
  }
  const tube = (a, b, r = 0.022) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), frameM);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    g.add(m);
  };
  tube([0, 0.35, 0.55], [0, 0.4, 0.05]); tube([0, 0.4, 0.05], [0, 0.85, 0.12]); tube([0, 0.85, 0.12], [0, 0.82, -0.42]);
  tube([0, 0.4, 0.05], [0, 0.82, -0.42]); tube([0, 0.82, -0.42], [0, 0.35, -0.55]); tube([0, 0.85, 0.12], [0, 0.35, 0.55]);
  g.add(box(0.5, 0.03, 0.03, dark, 0, 1.0, -0.45));                                           // handlebar
  g.add(box(0.12, 0.05, 0.22, dark, 0, 0.9, 0.15));                                           // saddle
  // rider
  const jk = mat.std(jacket, 0.8), tr = mat.std(0x22252a, 0.85), sk = mat.std(0xd9b08c, 0.7);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.38, 4, 8), jk);
  torso.position.set(0, 1.28, 0.0); torso.rotation.x = -0.45; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), sk); head.position.set(0, 1.62, -0.18); g.add(head);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat.std(0xff4d00, 0.5)); helm.position.copy(head.position); g.add(helm);
  const legs = [];
  for (const sx of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sx * 0.1, 0.92, 0.12);
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.32, 4, 6), tr); th.position.y = -0.2; leg.add(th);
    g.add(leg); legs.push(leg);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.42, 4, 6), jk);
    arm.position.set(sx * 0.2, 1.22, -0.25); arm.rotation.x = -1.0; g.add(arm);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const api = { g, spec: null, wheels, length: 1.8, width: 0.6, armY: 1.3, roofY: 1.8 };
  g.userData.pedal = (d) => { const a = d / 0.35; legs[0].rotation.x = Math.sin(a) * 0.6; legs[1].rotation.x = -Math.sin(a) * 0.6; };
  return api;
}

/** Front loader (yellow) with a bucket. */
export function modelLoader(color = 0xf2b705) {
  const g = new THREE.Group();
  const paint = mat.paint(color), dark = mat.std(0x222222, 0.7), glass = glassMat();
  g.add(box(1.9, 1.0, 3.4, paint, 0, 1.3, 0.5));
  g.add(box(1.4, 1.5, 1.4, glass, 0, 2.5, 0.2));
  g.add(box(1.5, 0.1, 1.5, paint, 0, 3.3, 0.2));
  g.add(box(1.7, 0.6, 1.0, paint, 0, 1.6, 2.4));                                               // engine/counterweight
  for (const sx of [-1, 1]) { const arm = box(0.14, 0.14, 2.2, paint, sx * 0.7, 1.5, -1.6); arm.rotation.x = 0.35; g.add(arm); }
  g.add(prof([[0, 0], [0.6, 0.15], [0.8, 0.9], [0, 0.8]].map(([u, v]) => [u + 2.4, v + 0.3]), 2.3, mat.std(0x5a5a5a, 0.6, 0.4), 0.02));   // bucket
  const wheels = [];
  for (const z of [-0.7, 1.9]) for (const sx of [-1, 1]) wheels.push(...wheel(g, sx * 1.0, z, 0.62, 0.45, { rim: 0xf2b705 }));
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { g, spec: { hw: 0.95, fy: 1.5, fz: -1.2, ry: 1.6, rz: 2.92 }, wheels, length: 6.0, width: 2.3, armY: 2.4, roofY: 3.35 };
}
