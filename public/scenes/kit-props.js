// PDD ARZAN — more props for the 3D kit: motorcycle (with sidecar / pillion), SUV,
// text labels and ✓/✕ badges, tow rope with warning flags.
import * as THREE from 'three';
import { mat } from './kit.js';
import { modelSUV } from './kit-models.js';

function capsuleBetween(parent, a, b, r, m) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const len = A.distanceTo(B);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 4, 8), m);
  mesh.position.copy(A).add(B).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

/** Seated rider. z0 = hip position along the bike, lean = forward lean (rad). */
export function addRider(parent, { z0 = 0.2, seatY = 0.86, jacket = 0x1d1f24, helmet = 0xb3261e, lean = 0.45, gripZ = -0.55, gripY = 1.05, footZ = -0.05, gripX = 0.3 } = {}) {
  const jk = mat.std(jacket, 0.8), tr = mat.std(0x1e1f24, 0.85), sk = mat.std(0xd9b08c, 0.7);
  const hip = [0, seatY + 0.08, z0];
  const sh = [0, seatY + 0.08 + 0.55 * Math.cos(lean), z0 - 0.55 * Math.sin(lean)];
  capsuleBetween(parent, hip, sh, 0.17, jk).scale.set(1, 1, 0.75);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 14), mat.paint(helmet));
  helm.position.set(0, sh[1] + 0.2, sh[2] - 0.06);
  helm.castShadow = true;
  parent.add(helm);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.152, 18, 10, -0.9, 1.8, 1.25, 0.6), mat.glass());
  visor.rotation.y = Math.PI;
  visor.position.copy(helm.position);
  parent.add(visor);
  for (const sx of [-1, 1]) {
    const knee = [sx * 0.17, seatY + 0.02, z0 - 0.32];
    capsuleBetween(parent, [sx * 0.11, hip[1], hip[2]], knee, 0.075, tr);
    capsuleBetween(parent, knee, [sx * 0.15, 0.38, footZ], 0.065, tr);
    const elbow = [sx * (gripX - 0.04), (sh[1] + gripY) / 2 - 0.02, (sh[2] + gripZ) / 2];
    capsuleBetween(parent, [sx * 0.2, sh[1] - 0.05, sh[2]], elbow, 0.055, jk);
    capsuleBetween(parent, elbow, [sx * gripX, gripY, gripZ], 0.05, jk);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), sk);
    hand.position.set(sx * gripX, gripY, gripZ - 0.03);
    parent.add(hand);
  }
}

/** Motorcycle. Front faces −Z. sidecar → sidecar on the right; passenger → pillion rider. */
export function makeMotorcycle({ body = 0xa31d1d, jacket = 0x1d1f24, helmet = 0xb3261e, sidecar = false, passenger = false, rider = true } = {}) {
  const g = new THREE.Group();
  const paint = mat.paint(body), dark = mat.std(0x161616, 0.6), chrome = mat.std(0xc9ccd1, 0.25, 0.9), tyre = mat.std(0x121212, 0.9);
  const wheels = [];
  const wheel = (x, z, r = 0.32) => {
    const w = new THREE.Group();
    const t = new THREE.Mesh(new THREE.TorusGeometry(r - 0.06, 0.07, 10, 26), tyre);
    t.rotation.y = Math.PI / 2;
    w.add(t);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.1, r - 0.1, 0.06, 18), mat.std(0x2b2b2b, 0.4, 0.6));
    rim.rotation.z = Math.PI / 2;
    w.add(rim);
    w.position.set(x, r, z);
    g.add(w);
    wheels.push({ w, r });
  };
  wheel(0, -0.75); wheel(0, 0.72);
  const add = (geo, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.x = rx; g.add(o); return o; };
  add(new THREE.BoxGeometry(0.22, 0.32, 1.1), dark, 0, 0.52, 0);
  add(new THREE.CapsuleGeometry(0.19, 0.38, 6, 12), paint, 0, 0.86, -0.22, Math.PI / 2 + 0.15).scale.set(1.1, 1, 0.8);
  add(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), paint, 0, 0.92, -0.6, -1.2).scale.set(0.9, 1, 1.2);
  add(new THREE.PlaneGeometry(0.36, 0.28), mat.glass(), 0, 1.18, -0.68, -0.6);
  add(new THREE.BoxGeometry(0.3, 0.1, 0.8), dark, 0, 0.86, 0.3);
  add(new THREE.BoxGeometry(0.28, 0.2, 0.35), paint, 0, 0.86, 0.78, -0.2);
  add(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 8), chrome, 0, 0.68, -0.68, -0.4);
  add(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 10), chrome, 0.2, 0.45, 0.45, Math.PI / 2 - 0.15);
  add(new THREE.CircleGeometry(0.08, 16), mat.emissive(0xfff6d8, 1.6), 0, 0.95, -0.86).rotation.y = Math.PI;
  add(new THREE.BoxGeometry(0.16, 0.06, 0.03), mat.emissive(0xd0100a, 1.3), 0, 0.9, 0.96);
  for (const sx of [-1, 1]) for (const z of [-0.05, 0.42]) {          // footrests (rider + passenger)
    const fr = add(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 6), chrome, sx * 0.2, 0.36, z);
    fr.rotation.z = Math.PI / 2;
  }
  add(new THREE.TorusGeometry(0.14, 0.018, 6, 16, Math.PI), chrome, 0, 0.95, 0.72, -Math.PI / 2); // grab handle
  if (rider) addRider(g, { z0: 0.12, jacket, helmet });
  if (passenger) addRider(g, { z0: 0.6, seatY: 1.0, jacket: 0x5a6270, helmet: 0x3a3d44, lean: 0.12, gripZ: 0.45, gripY: 0.98, footZ: 0.42, gripX: 0.16 });
  if (sidecar) {
    const sc = new THREE.Group();
    sc.position.set(0.95, 0, 0.1);
    const tub = new THREE.Mesh(new THREE.CapsuleGeometry(0.33, 0.9, 6, 14), paint);
    tub.rotation.x = Math.PI / 2;
    tub.position.set(0, 0.62, 0);
    tub.scale.set(1, 1, 0.75);
    sc.add(tub);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), mat.glass());
    nose.position.set(0, 0.88, -0.35);
    nose.rotation.x = -0.4;
    sc.add(nose);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.06, 0.06), chrome);
    arm.position.set(-0.4, 0.4, -0.2);
    sc.add(arm);
    g.add(sc);
    wheel(0.95, 0.25, 0.27);
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData.spin = (dist) => { for (const { w, r } of wheels) w.rotation.x = -dist / r; };
  return g;
}

/** Large SUV (front faces −Z). */
export function makeSUV(color = 0x14161a) {
  return modelSUV(color).g;
}

export function makeSUVLegacy(color = 0x14161a) {
  const g = new THREE.Group();
  const paint = mat.paint(color), tyre = mat.std(0x121212, 0.9), rim = mat.std(0xb8bcc2, 0.3, 0.8);
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  add(new THREE.BoxGeometry(1.9, 0.95, 4.7), paint, 0, 0.95, 0);
  add(new THREE.BoxGeometry(1.78, 0.75, 3.0), mat.glass(), 0, 1.78, 0.35);
  add(new THREE.BoxGeometry(1.8, 0.08, 2.9), paint, 0, 2.18, 0.4);
  for (const [x, z] of [[-0.86, -1.5], [0.86, -1.5], [-0.86, 1.5], [0.86, 1.5]]) {
    add(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 22), tyre, x, 0.42, z).rotation.z = Math.PI / 2;
    add(new THREE.CylinderGeometry(0.25, 0.25, 0.31, 14), rim, x, 0.42, z).rotation.z = Math.PI / 2;
  }
  for (const x of [-0.7, 0.7]) {
    add(new THREE.BoxGeometry(0.3, 0.18, 0.05), mat.emissive(0xd0100a, 0.9), x, 1.15, 2.36);
    add(new THREE.BoxGeometry(0.4, 0.14, 0.05), mat.emissive(0xfff6dd, 0.8), x, 1.05, -2.36);
  }
  add(new THREE.CylinderGeometry(0.38, 0.38, 0.25, 20), tyre, 0, 1.25, 2.48).rotation.x = Math.PI / 2;
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

/** Text sprite (canvas), always on top. .userData.set(text) to change it. */
export function makeLabel(text, { color = '#ffffff', bg = 'rgba(20,20,30,0.78)', size = 1.4 } = {}) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const draw = (txt) => {
    g.clearRect(0, 0, 512, 256);
    g.fillStyle = bg;
    g.beginPath(); g.roundRect(16, 40, 480, 176, 60); g.fill();
    g.fillStyle = color;
    g.font = '800 120px Montserrat, Inter, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(txt, 256, 132);
    t.needsUpdate = true;
  };
  draw(text);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.renderOrder = 20;
  s.scale.set(size * 2, size, 1);
  s.userData.set = draw;
  return s;
}

/** Round badge sprite: ✓ (green) or ✕ (red), always on top. */
export function makeVerdict(ok, size = 1.3) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = ok ? '#16a34a' : '#dc2626';
  g.beginPath(); g.arc(128, 128, 116, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#fff'; g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath();
  if (ok) { g.moveTo(70, 132); g.lineTo(112, 174); g.lineTo(190, 88); }
  else { g.moveTo(82, 82); g.lineTo(174, 174); g.moveTo(174, 82); g.lineTo(82, 174); }
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.renderOrder = 21;
  s.scale.set(size, size, 1);
  return s;
}

/** Tow rope between two points with red/white warning flags. .userData.update(a, b) each frame. */
export function makeRope() {
  const g = new THREE.Group();
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 6), mat.std(0x3a3a3a, 0.8));
  rope.castShadow = true;
  g.add(rope);
  const c = document.createElement('canvas'); c.width = 64; c.height = 32;
  const x = c.getContext('2d');
  for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#e01b1b'; x.fillRect(i * 16, 0, 16, 32); }
  const ft = new THREE.CanvasTexture(c); ft.colorSpace = THREE.SRGBColorSpace;
  const flags = [];
  for (let i = 0; i < 2; i++) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), new THREE.MeshStandardMaterial({ map: ft, side: THREE.DoubleSide, roughness: 0.7 }));
    g.add(f);
    flags.push(f);
  }
  const A = new THREE.Vector3(), B = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), D = new THREE.Vector3();
  g.userData.update = (a, b) => {
    A.copy(a); B.copy(b);
    D.subVectors(B, A);
    rope.position.copy(A).add(B).multiplyScalar(0.5);
    rope.scale.set(1, D.length(), 1);
    rope.quaternion.setFromUnitVectors(up, D.clone().normalize());
    flags.forEach((f, i) => {
      f.position.lerpVectors(A, B, (i + 1) / 3);
      f.position.y += 0.08;
      f.rotation.set(0, Math.atan2(D.x, D.z) + Math.PI / 2, 0);
    });
  };
  return g;
}
