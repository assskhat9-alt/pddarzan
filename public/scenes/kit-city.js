// PDD ARZAN — city parts for the 3D kit: sidewalks with kerbs, facades, railings,
// street lamps, pedestrians and a moped (scooter) with rider. Reused by city scenes.
import * as THREE from 'three';
import { mat } from './kit.js';

// deterministic random so every replay / every viewer sees the same street
export function rng(seed = 1) {
  let r = seed;
  return () => (r = (r * 16807) % 2147483647) / 2147483647;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

// ---------------------------------------------------------------- textures

export const cityTex = {
  // grey concrete paving blocks (like the sidewalk in the exam pictures)
  paving: () => canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#a7a7a3'; g.fillRect(0, 0, w, w);
    const n = 8, s = w / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n * 2; x++) {
      const off = (y % 2) * s / 2;
      const v = 150 + Math.floor(Math.random() * 30);
      g.fillStyle = `rgb(${v},${v},${v - 4})`;
      g.fillRect(x * s / 2 + off + 2, y * s + 2, s / 2 - 4, s - 4);
    }
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(0,0,0,${Math.random() * 0.12})`;
      g.fillRect(Math.random() * w, Math.random() * w, 1.5, 1.5);
    }
  }),
  stone: () => canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#8d8c88'; g.fillRect(0, 0, w, h);
    const bw = 128, bh = 64;
    for (let y = 0; y < h / bh; y++) for (let x = -1; x < w / bw + 1; x++) {
      const v = 120 + Math.floor(Math.random() * 30);
      g.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      g.fillRect(x * bw + (y % 2) * bw / 2 + 3, y * bh + 3, bw - 6, bh - 6);
    }
  }),
  // facade: wall colour + rows of windows with frames and sills
  facade: (wall, frame = '#f1ede4') => canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = wall; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) {
      g.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`;
      g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    const cols = 4, rows = 4, cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      g.fillStyle = 'rgba(0,0,0,0.08)';                       // floor cornice line
      g.fillRect(0, r * rh, w, 6);
      for (let c = 0; c < cols; c++) {
        const x = c * cw + cw * 0.28, y = r * rh + rh * 0.22, ww = cw * 0.44, hh = rh * 0.56;
        g.fillStyle = frame; g.fillRect(x - 6, y - 6, ww + 12, hh + 12);
        const gr = g.createLinearGradient(x, y, x + ww, y + hh);
        const lit = Math.random() < 0.15;
        gr.addColorStop(0, lit ? '#6f7f8f' : '#2d3a47');
        gr.addColorStop(1, lit ? '#9fb2c2' : '#4f6272');
        g.fillStyle = gr; g.fillRect(x, y, ww, hh);
        g.fillStyle = frame;
        g.fillRect(x + ww / 2 - 3, y, 6, hh);                 // mullion
        g.fillRect(x, y + hh * 0.35, ww, 5);                  // transom
        g.fillRect(x - 10, y + hh + 6, ww + 20, 8);           // sill
      }
    }
  })
};

// ---------------------------------------------------------------- street pieces

/**
 * Raised sidewalk along Z between x0 and x1 with a granite kerb on the road side.
 * kerbSide: 'left' or 'right' — which edge faces the road. Returns the top height.
 */
export function addSidewalk(scene, { x0, x1, zFrom = 220, zTo = -600, h = 0.15, kerbSide = 'left' } = {}) {
  const g = new THREE.Group();
  const len = zFrom - zTo, w = x1 - x0;
  const t = cityTex.paving();
  t.repeat.set(w / 2.2, len / 2.2);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h, len), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
  slab.position.set((x0 + x1) / 2, h / 2, (zFrom + zTo) / 2);
  slab.receiveShadow = true;
  g.add(slab);
  const kx = kerbSide === 'left' ? x0 : x1;
  const kerb = new THREE.Mesh(new THREE.BoxGeometry(0.18, h + 0.02, len), mat.std(0xd2d0c8, 0.75));
  kerb.position.set(kx, (h + 0.02) / 2, (zFrom + zTo) / 2);
  kerb.receiveShadow = true;
  g.add(kerb);
  scene.add(g);
  return h;
}

/** Low granite retaining wall with a cast-iron railing on top (left side of the exam picture). */
export function addEmbankment(scene, { x, zFrom = 220, zTo = -600, h = 1.4, railing = true } = {}) {
  const g = new THREE.Group();
  const len = zFrom - zTo;
  const t = cityTex.stone();
  t.repeat.set(len / 5, 1);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.6, h, len), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
  wall.position.set(x, h / 2, (zFrom + zTo) / 2);
  wall.castShadow = wall.receiveShadow = true;
  g.add(wall);
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, len), mat.std(0x9c9a95, 0.8));
  top.position.set(x, h + 0.06, (zFrom + zTo) / 2);
  g.add(top);
  scene.add(g);
  if (railing) addRailing(scene, { x, y: h + 0.12, zFrom, zTo });
}

/** Cast-iron railing: posts + two rails + balusters (instanced). */
export function addRailing(scene, { x, y = 0, zFrom = 220, zTo = -600, height = 1.0, step = 0.14 } = {}) {
  const g = new THREE.Group();
  const iron = mat.std(0x1b1d20, 0.55, 0.6);
  const len = zFrom - zTo, mid = (zFrom + zTo) / 2;
  for (const hy of [0.12, height]) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, len), iron);
    r.position.set(x, y + hy, mid);
    g.add(r);
  }
  const n = Math.floor(len / step);
  const bal = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, height - 0.12, 0.02), iron, n);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { m4.makeTranslation(x, y + 0.12 + (height - 0.12) / 2, zFrom - i * step); bal.setMatrixAt(i, m4); }
  g.add(bal);
  const pn = Math.floor(len / 2.6);
  const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.09, height + 0.1, 0.09), iron, pn);
  for (let i = 0; i < pn; i++) { m4.makeTranslation(x, y + (height + 0.1) / 2, zFrom - i * 2.6); posts.setMatrixAt(i, m4); }
  posts.castShadow = true;
  g.add(posts);
  scene.add(g);
}

/** Row of classic 4–6 storey buildings along Z. side = +1 (right of the road) or -1 (left). */
export function addBuildings(scene, { x, side = 1, zFrom = 120, zTo = -420, seed = 5, palette } = {}) {
  const rnd = rng(seed);
  const walls = palette || ['#d8c8a4', '#cbb994', '#e2d6bb', '#bfa98a', '#d6cfc0', '#c9b28c'];
  const mats = walls.map(c => {
    const t = cityTex.facade(c);
    return { t, c };
  });
  const roofMat = mat.std(0x5b5f63, 0.8, 0.2);
  let z = zFrom;
  while (z > zTo) {
    let w = 22 + rnd() * 26;            // along the street
    if (z - w < zTo) { w = z - zTo; if (w < 8) break; }   // never run past zTo into a side street
    const d = 14 + rnd() * 6;           // depth
    const floors = 4 + Math.floor(rnd() * 3);
    const H = floors * 3.4 + 1.2;
    const m = mats[Math.floor(rnd() * mats.length)];
    const tex = m.t.clone();
    tex.needsUpdate = true;
    tex.repeat.set(w / 13, floors / 4);
    const wallMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
    const plain = new THREE.MeshStandardMaterial({ color: m.c, roughness: 0.9 });
    // facade (windows) on the street side and both ends, plain material on the back
    // box faces: [+X, −X, +Y, −Y, +Z, −Z]; the street side is −X for side=+1, +X for side=−1
    const faces = side > 0 ? [plain, wallMat, plain, plain, wallMat, wallMat] : [wallMat, plain, plain, plain, wallMat, wallMat];
    const b = new THREE.Mesh(new THREE.BoxGeometry(d, H, w), faces);
    b.position.set(x + side * d / 2, H / 2, z - w / 2);
    b.castShadow = b.receiveShadow = true;
    scene.add(b);
    // cornice + plinth
    const cor = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, w), mat.std(0xeee9dd, 0.8));
    cor.position.set(x - side * 0.15, H - 0.4, z - w / 2);
    scene.add(cor);
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.1, w), mat.std(0x8a8378, 0.9));
    plinth.position.set(x - side * 0.1, 0.55, z - w / 2);
    scene.add(plinth);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(d - 1, 1.6, w - 0.4), roofMat);
    roof.position.set(x + side * d / 2, H + 0.8, z - w / 2);
    scene.add(roof);
    z -= w + (rnd() < 0.2 ? 6 + rnd() * 8 : 0.2);
  }
}

/** Street lamp: tall pole with a curved arm towards the road. side = which way the arm points (−1 = −X). */
export function makeStreetLamp({ h = 9, arm = 2.2, dir = -1 } = {}) {
  const g = new THREE.Group();
  const grey = mat.std(0x9ea3a8, 0.4, 0.7);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, h, 10), grey);
  pole.position.y = h / 2;
  pole.castShadow = true;
  g.add(pole);
  const a = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, arm, 8), grey);
  a.rotation.z = Math.PI / 2;
  a.position.set(dir * arm / 2, h - 0.1, 0);
  g.add(a);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.3), grey);
  head.position.set(dir * arm, h - 0.18, 0);
  g.add(head);
  return g;
}

// ---------------------------------------------------------------- people

/** Simple stylised pedestrian. Faces −Z. Call .userData.walk(phase) to swing legs/arms. */
export function makePedestrian({ top = 0x2f5d9e, bottom = 0x2b2b30, skin = 0xd9b08c, hair = 0x2a1e16, h = 1.72 } = {}) {
  const g = new THREE.Group();
  const s = h / 1.72;
  const topM = mat.std(top, 0.85), botM = mat.std(bottom, 0.85), skinM = mat.std(skin, 0.7);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17 * s, 0.42 * s, 4, 10), topM);
  torso.position.y = 1.18 * s;
  torso.scale.z = 0.7;
  g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 14, 10), skinM);
  head.position.y = 1.6 * s;
  g.add(head);
  const hairM = new THREE.Mesh(new THREE.SphereGeometry(0.115 * s, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat.std(hair, 0.9));
  hairM.position.y = 1.615 * s;
  g.add(hairM);
  const limb = (r, l, m) => {
    const geo = new THREE.CapsuleGeometry(r, l, 4, 8);
    geo.translate(0, -l / 2 - r, 0);                  // pivot at the top
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = true;
    return mesh;
  };
  const legL = limb(0.07 * s, 0.72 * s, botM), legR = limb(0.07 * s, 0.72 * s, botM);
  legL.position.set(-0.09 * s, 0.9 * s, 0); legR.position.set(0.09 * s, 0.9 * s, 0);
  const armL = limb(0.05 * s, 0.5 * s, topM), armR = limb(0.05 * s, 0.5 * s, topM);
  armL.position.set(-0.23 * s, 1.42 * s, 0); armR.position.set(0.23 * s, 1.42 * s, 0);
  g.add(legL, legR, armL, armR);
  g.userData.arms = { armL, armR };
  torso.castShadow = head.castShadow = true;
  g.userData.walk = (p) => {
    const a = Math.sin(p) * 0.45;
    legL.rotation.x = a; legR.rotation.x = -a;
    armL.rotation.x = -a * 0.8; armR.rotation.x = a * 0.8;
  };
  return g;
}

/** Moped / scooter with a helmeted rider. Front faces −Z, origin on the ground between the wheels. */
export function makeScooter({ body = 0x9b2f2a, jacket = 0x5a9bd8, trousers = 0x1d1d22, helmet = 0x111111 } = {}) {
  const g = new THREE.Group();
  const paint = mat.paint(body);
  const dark = mat.std(0x1a1a1a, 0.6), chrome = mat.std(0xc9ccd1, 0.25, 0.9);
  const tyre = mat.std(0x141414, 0.9);
  const wheel = (z) => {
    const w = new THREE.Group();
    const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.065, 10, 24), tyre);
    t.rotation.y = Math.PI / 2;
    w.add(t);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 16), chrome);
    rim.rotation.z = Math.PI / 2;
    w.add(rim);
    w.position.set(0, 0.265, z);
    w.traverse(o => { o.castShadow = true; });
    g.add(w);
    return w;
  };
  const wf = wheel(-0.62), wr = wheel(0.58);
  // floor deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.1, 0.62), dark);
  deck.position.set(0, 0.33, -0.05);
  g.add(deck);
  // rear body (rounded box)
  const rear = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.55, 6, 12), paint);
  rear.rotation.x = Math.PI / 2 + 0.12;
  rear.position.set(0, 0.52, 0.48);
  rear.scale.set(1, 1, 0.85);
  g.add(rear);
  // seat
  const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 4, 10), dark);
  seat.rotation.x = Math.PI / 2;
  seat.position.set(0, 0.74, 0.36);
  seat.scale.set(1.05, 1, 0.55);
  g.add(seat);
  // leg shield + front column
  const shield = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.62, 0.1), paint);
  shield.position.set(0, 0.66, -0.4);
  shield.rotation.x = -0.32;
  g.add(shield);
  const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 8), chrome);
  fork.position.set(0, 0.5, -0.56);
  fork.rotation.x = -0.32;
  g.add(fork);
  const fender = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), paint);
  fender.position.set(0, 0.32, -0.62);
  fender.scale.set(0.6, 0.55, 1);
  g.add(fender);
  const headTube = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.18), paint);
  headTube.position.set(0, 1.02, -0.6);
  g.add(headTube);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.68, 8), chrome);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.12, -0.55);
  g.add(bar);
  const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), mat.emissive(0xfff6d8, 1.4));
  lamp.position.set(0, 1.02, -0.695);
  lamp.rotation.y = Math.PI;
  g.add(lamp);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.03), mat.emissive(0xd0100a, 1.2));
  tail.position.set(0, 0.6, 0.86);
  g.add(tail);
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.42, 10), chrome);
  exhaust.rotation.x = Math.PI / 2;
  exhaust.position.set(0.17, 0.3, 0.55);
  g.add(exhaust);

  // rider (seated)
  const jk = mat.std(jacket, 0.8), tr = mat.std(trousers, 0.85), sk = mat.std(0xd9b08c, 0.7);
  const rider = new THREE.Group();
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.4, 4, 10), jk);
  torso.position.set(0, 1.18, 0.3);
  torso.rotation.x = -0.12;
  torso.scale.z = 0.72;
  rider.add(torso);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 14), mat.paint(helmet));
  helm.position.set(0, 1.62, 0.25);
  rider.add(helm);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.157, 18, 10, -0.9, 1.8, 1.25, 0.6), mat.glass());
  visor.rotation.y = Math.PI;
  visor.position.copy(helm.position);
  rider.add(visor);
  const seg = (a, b, r, m) => {                   // capsule between two points
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const len = A.distanceTo(B);
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len - 2 * r), 4, 8), m);
    mesh.position.copy(A).add(B).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
    mesh.castShadow = true;
    rider.add(mesh);
  };
  for (const sx of [-1, 1]) {
    seg([sx * 0.11, 0.86, 0.32], [sx * 0.13, 0.86, -0.08], 0.075, tr);   // thigh
    seg([sx * 0.13, 0.86, -0.08], [sx * 0.13, 0.42, -0.14], 0.065, tr);  // shin
    seg([sx * 0.13, 0.4, -0.14], [sx * 0.13, 0.4, -0.3], 0.05, mat.std(0x222222, 0.8)); // shoe
    seg([sx * 0.2, 1.38, 0.27], [sx * 0.26, 1.15, -0.1], 0.055, jk);     // upper arm
    seg([sx * 0.26, 1.15, -0.1], [sx * 0.3, 1.13, -0.5], 0.05, jk);      // forearm
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), sk);
    hand.position.set(sx * 0.31, 1.13, -0.53);
    rider.add(hand);
  }
  torso.castShadow = helm.castShadow = true;
  g.add(rider);
  // turn indicators (amber), front and rear, both sides
  const ind = { left: [], right: [] };
  for (const [side, sx] of [['left', -1], ['right', 1]]) {
    for (const [y, z] of [[1.02, -0.66], [0.62, 0.84]]) {
      const m = new THREE.MeshStandardMaterial({ color: 0x553300, emissive: 0xffa21a, emissiveIntensity: 0, roughness: 0.3 });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), m);
      l.position.set(sx * 0.2, y, z);
      g.add(l);
      ind[side].push(m);
    }
  }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  g.userData.spin = (dist) => { wf.rotation.x = wr.rotation.x = -dist / 0.265; };
  // side: 'left' | 'right' | null; t: wall time (blinks at 1.5 Hz)
  g.userData.indicator = (side, t) => {
    const on = Math.floor(t * 3) % 2 === 0;
    for (const s of ['left', 'right']) for (const m of ind[s]) {
      const lit = side === s && on;
      m.emissiveIntensity = lit ? 4 : 0;
      m.color.set(lit ? 0xffb02e : 0x553300);
    }
  };
  return g;
}
