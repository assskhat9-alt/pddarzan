// PDD ARZAN — vehicle factory for driven scenes: car, SUV, bus, truck, tractor, motorcycle, moped,
// each with turn indicators, brake lights and wheel spin. makeVehicle(kind, opts) → Group with userData API:
//   .spin(dist)  .blink(side|null, wallTime)  .brake(on)  .hand(on)  .length  .width
import * as THREE from 'three';
import { mat, makeCar } from './kit.js';
import { makeScooter } from './kit-city.js';
import { makeMotorcycle, makeSUV, addRider } from './kit-props.js';
import { modelCar, modelSUV, modelVan, modelBus, modelTruck, modelBicycle, modelLoader } from './kit-models.js';

function lamp(color, w = 0.18, h = 0.1) {
  const m = new THREE.MeshStandardMaterial({ color: 0x331a00, emissive: color, emissiveIntensity: 0, roughness: 0.3 });
  return { mesh: new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), m), m, color };
}

/** Indicators + brake lights on a box-shaped vehicle: half width hw, front z (−), rear z (+). */
function fitLights(g, { hw, fy, fz, ry, rz }) {
  const ind = { left: [], right: [] }, brakes = [];
  for (const [s, sx] of [['left', -1], ['right', 1]]) {
    for (const [y, z] of [[fy, fz], [ry, rz]]) {
      const l = lamp(0xffa21a, 0.16, 0.1);
      l.mesh.position.set(sx * hw, y, z);
      g.add(l.mesh);
      ind[s].push(l);
    }
    const b = lamp(0xff1a10, 0.3, 0.12);
    b.mesh.position.set(sx * (hw - 0.25), ry + 0.12, rz + 0.01);
    g.add(b.mesh);
    brakes.push(b);
  }
  g.userData.blink = (side, t = 0) => {
    const on = Math.floor(t * 3) % 2 === 0;
    for (const s of ['left', 'right']) for (const l of ind[s]) {
      const lit = (side === s || side === 'hazard') && on;
      l.m.emissiveIntensity = lit ? 4 : 0;
      l.m.color.set(lit ? 0xffb02e : 0x331a00);
    }
  };
  g.userData.brake = (on) => { for (const b of brakes) { b.m.emissiveIntensity = on ? 4 : 0.3; b.m.color.set(on ? 0xff2a1a : 0x441010); } };
  g.userData.brake(false);
}

function wheelsSpin(g, list) {
  g.userData.spin = (d) => { for (const { o, r } of list) o.rotation.x = -d / r; };
}

export function makeBus(color = 0x2e6fd1) {
  const g = new THREE.Group();
  const paint = mat.paint(color), glass = mat.glass(), tyre = mat.std(0x121212, 0.9);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.7, 11.5), paint);
  body.position.y = 1.75;
  g.add(body);
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.1, 10.4), glass);
    w.position.set(sx * 1.26, 2.35, 0.1);
    g.add(w);
  }
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.5, 0.05), glass);
  ws.position.set(0, 2.25, -5.76);
  g.add(ws);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.25, 9), mat.std(0xe8e8e8, 0.6));
  roof.position.set(0, 3.2, 0);
  g.add(roof);
  const wl = [];
  for (const z of [-3.6, 3.4]) for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 20), tyre);
    w.rotation.z = Math.PI / 2;
    w.position.set(sx * 1.1, 0.5, z);
    g.add(w);
    wl.push({ o: w, r: 0.5 });
  }
  fitLights(g, { hw: 1.2, fy: 0.9, fz: -5.78, ry: 0.9, rz: 5.78 });
  wheelsSpin(g, []);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.length = 11.5; g.userData.width = 2.5;
  return g;
}

export function makeTruck({ cab = 0xe2671d, box = 0x3f4a55, kind = 'box' } = {}) {
  const g = new THREE.Group();
  const paint = mat.paint(cab), tyre = mat.std(0x121212, 0.9);
  const c = new THREE.Mesh(new THREE.BoxGeometry(2.45, 2.2, 2.2), paint);
  c.position.set(0, 1.9, -3.2);
  g.add(c);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 0.05), mat.glass());
  ws.position.set(0, 2.45, -4.31);
  g.add(ws);
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.35, 8.2), mat.std(0x1a1a1a, 0.7));
  chassis.position.set(0, 0.85, 0);
  g.add(chassis);
  const bx = kind === 'dump'
    ? new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.4, 5.4), mat.std(box, 0.6, 0.2))
    : new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.6, 5.6), mat.std(box, 0.75));
  bx.position.set(0, kind === 'dump' ? 1.8 : 2.35, 1.0);
  g.add(bx);
  for (const z of [-3.1, 1.6, 2.9]) for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.34, 20), tyre);
    w.rotation.z = Math.PI / 2;
    w.position.set(sx * 1.05, 0.52, z);
    g.add(w);
  }
  fitLights(g, { hw: 1.2, fy: 1.2, fz: -4.32, ry: 0.95, rz: 3.85 });
  wheelsSpin(g, []);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.length = 8.6; g.userData.width = 2.5;
  return g;
}

export function makeTractor(color = 0xc0281e) {
  const g = new THREE.Group();
  const paint = mat.paint(color), tyre = mat.std(0x121212, 0.9);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.9), paint);
  hood.position.set(0, 1.35, -0.9);
  g.add(hood);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.6, 1.5), mat.glass());
  cab.position.set(0, 2.2, 0.6);
  g.add(cab);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 1.6), paint);
  roof.position.set(0, 3.05, 0.6);
  g.add(roof);
  const wl = [];
  for (const [z, r, w] of [[-1.3, 0.55, 0.35], [0.8, 0.85, 0.5]]) for (const sx of [-1, 1]) {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), tyre);
    o.rotation.z = Math.PI / 2;
    o.position.set(sx * 0.95, r, z);
    g.add(o);
    wl.push({ o, r });
  }
  fitLights(g, { hw: 0.75, fy: 1.5, fz: -1.86, ry: 1.3, rz: 1.4 });
  wheelsSpin(g, wl);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
  g.userData.length = 3.8; g.userData.width = 2.0;
  return g;
}

/** Any vehicle with the common API. kind: car | suv | bus | truck | dump | tractor | moto | moto-sidecar | scooter */
export function makeVehicle(kind = 'car', { color, cab, lights = false, hand = false, beacon = null, handSide = false, kids = false } = {}) {
  let g, model = null;
  // detailed silhouette models (kit-models.js)
  const M = {
    car: () => modelCar(color ?? 0xd8dade, 'sedan'),
    hatch: () => modelCar(color ?? 0xc0392b, 'hatch'),
    police: () => modelCar(0xf4f6f8, 'police'),
    taxi: () => modelCar(0xf2c200, 'taxi'),
    learner: () => modelCar(color ?? 0xf4f4f4, 'learner'),
    suv: () => modelSUV(color ?? 0x14161a),
    van: () => modelVan(color ?? 0x3d6fb6, false),
    ambulance: () => modelVan(0xf4f4f4, true),
    bus: () => modelBus(color ?? 0x2e6fd1, false),
    coach: () => modelBus(color ?? 0xeef1f4, true),
    truck: () => modelTruck({ cab: cab ?? 0x2e5aa8, body: color ?? 0xd9d9d9, kind: 'box' }),
    dump: () => modelTruck({ cab: cab ?? 0xe2671d, body: color ?? 0xe2671d, kind: 'dump' }),
    semi: () => modelTruck({ cab: cab ?? 0x22313f, body: color ?? 0xd9d9d9, kind: 'semi' }),
    bicycle: () => modelBicycle(color ?? 0x2a9d8f),
    loader: () => modelLoader(color ?? 0xf2b705)
  };
  if (M[kind]) {
    model = M[kind]();
    g = model.g;
    if (model.spec) fitLights(g, model.spec);
    wheelsSpin(g, model.wheels);
    if (kind === 'bicycle') { const s = g.userData.spin; g.userData.spin = (d) => { s(d); g.userData.pedal(d); }; }
    g.userData.length = model.length; g.userData.width = model.width;
    if (lights) g.traverse(o => { if (o.isMesh && o.material && o.material.emissive && o.material.emissive.getHex() === 0xfff6dd) o.material.emissiveIntensity = 3; });
  }
  else if (kind === 'tram') g = makeTram(color ?? 0xf2d024);
  else if (kind === 'tractor') g = makeTractor(color);
  else if (kind === 'moto' || kind === 'moto-sidecar') {
    g = makeMotorcycle({ body: color ?? 0xa31d1d, sidecar: kind === 'moto-sidecar' });
    fitLights(g, { hw: 0.22, fy: 0.95, fz: -0.8, ry: 0.85, rz: 0.95 });
    g.userData.length = 2.1; g.userData.width = 0.8;
  } else if (kind === 'scooter') {
    g = makeScooter({ body: color ?? 0x9b2f2a });
    g.userData.blink = (s, t) => g.userData.indicator(s, t);
    g.userData.brake = () => {};
    g.userData.length = 1.8; g.userData.width = 0.7;
  }
  g.userData.kind = kind;
  if (!g.userData.spin) g.userData.spin = () => {};
  if (!g.userData.brake) g.userData.brake = () => {};
  if (!g.userData.blink) g.userData.blink = () => {};
  // driver's arm out of the window (hand signals), cars only
  if (model && model.spec && !['bus', 'coach', 'truck', 'dump', 'semi', 'loader'].includes(kind)) {
    const arm = new THREE.Group();
    const skin = mat.std(0xd9b08c, 0.7), sleeve = mat.std(0x2b3a55, 0.8);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.55, 4, 8), sleeve);
    up.position.set(0, 0.32, 0);
    arm.add(up);
    const handM = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), skin);
    handM.position.set(0, 0.7, 0);
    arm.add(handM);
    arm.position.set(-(g.userData.width / 2 + 0.05), model.armY, kind === 'suv' ? -0.6 : -0.25);
    if (handSide) { arm.rotation.z = Math.PI / 2; arm.position.y -= 0.15; }   // arm straight out to the left
    arm.visible = hand;
    g.add(arm);
    g.userData.hand = (on) => { arm.visible = on; };
  } else if (kind === 'moto' || kind === 'moto-sidecar') {
    // left arm raised and bent up at the elbow = signal for a right turn
    const arm = new THREE.Group();
    const sleeve = mat.std(0x1d1f24, 0.8);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.28, 4, 8), sleeve);
    upper.rotation.z = Math.PI / 2; upper.position.set(-0.2, 0, 0);
    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.28, 4, 8), sleeve);
    fore.position.set(-0.38, 0.2, 0);
    arm.add(upper, fore);
    arm.position.set(-0.2, 1.42, 0.0);
    if (handSide) { fore.rotation.z = Math.PI / 2; fore.position.set(-0.62, 0, 0); upper.scale.set(1, 1.1, 1); }
    arm.visible = hand;
    g.add(arm);
    g.userData.hand = (on) => { arm.visible = on; };
  } else g.userData.hand = () => {};
  // roof beacon (blue for emergency services, orange for road works), flashes with .beacon(wallTime)
  if (beacon) {
    const col = beacon === 'orange' ? 0xff9a1a : 0x2a6bff;
    const h = model ? model.roofY + 0.08 : kind === 'bus' ? 3.35 : 1.5;
    const bar = new THREE.Group();
    const lamps = [];
    for (const sx of [-0.35, 0.35]) {
      const m = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: sx < 0 ? col : (beacon === 'orange' ? col : 0xff2020), emissiveIntensity: 0, roughness: 0.3 });
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.24), m);
      l.position.x = sx;
      bar.add(l);
      lamps.push(m);
    }
    bar.position.set(0, h, model && model.roofZ !== undefined ? model.roofZ : -0.2);
    g.add(bar);
    g.userData.beacon = (t) => { const p = Math.floor(t * 6) % 2; lamps[0].emissiveIntensity = p ? 6 : 0.2; lamps[1].emissiveIntensity = p ? 0.2 : 6; };
  } else g.userData.beacon = () => {};
  // "Children transported" plate (yellow square, red border) on the rear and behind the windscreen
  if (kids) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const k = c.getContext('2d');
    k.fillStyle = '#f6c400'; k.fillRect(0, 0, 256, 256);
    k.strokeStyle = '#d4202a'; k.lineWidth = 22; k.strokeRect(11, 11, 234, 234);
    k.fillStyle = '#111';
    for (const [x, s] of [[100, 1], [160, 0.8]]) {
      k.beginPath(); k.arc(x, 82 + (1 - s) * 40, 20 * s, 0, Math.PI * 2); k.fill();
      k.beginPath(); k.roundRect(x - 22 * s, 108 + (1 - s) * 40, 44 * s, 60 * s, 8); k.fill();
      k.fillRect(x - 18 * s, 165 + (1 - s) * 30, 14 * s, 45 * s); k.fillRect(x + 4 * s, 165 + (1 - s) * 30, 14 * s, 45 * s);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const box = new THREE.Box3().setFromObject(g);
    const plateM = new THREE.MeshBasicMaterial({ map: t });
    const rear = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), plateM);
    rear.position.set(-0.5, box.max.y * 0.62, box.max.z + 0.03);
    const front = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), plateM);
    front.position.set(0.55, box.max.y * 0.62, box.min.z - 0.03); front.rotation.y = Math.PI;
    g.add(rear, front);
  }
  g.userData.blink(null, 0);
  return g;
}

/** Low-floor tram (three sections). Front faces −Z. */
export function makeTram(color = 0xf2d024) {
  const g = new THREE.Group();
  const paint = mat.paint(color), glass = mat.glass(), dark = mat.std(0x2b2f33, 0.6);
  for (const [z, len] of [[-6.5, 9], [2.3, 8], [10.9, 9]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.9, len), paint);
    b.position.set(0, 1.85, z);
    g.add(b);
    for (const sx of [-1, 1]) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.2, len - 0.8), glass);
      w.position.set(sx * 1.26, 2.3, z);
      g.add(w);
    }
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.5, len), dark);
    skirt.position.set(0, 0.55, z);
    g.add(skirt);
  }
  const nose = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.6, 0.05), glass);
  nose.position.set(0, 2.4, -11.02);
  g.add(nose);
  const pant = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 1.4), dark);
  pant.position.set(0, 3.7, 2.3);
  pant.rotation.x = 0.4;
  g.add(pant);
  fitLights(g, { hw: 1.2, fy: 1.1, fz: -11.02, ry: 1.1, rz: 15.42 });
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.length = 26.4; g.userData.width = 2.5;
  return g;
}

/** Minibus / van (ambulance style when white). Front faces −Z. */
export function makeVan(color = 0xf4f4f4, stripe = 0xd62828) {
  const g = new THREE.Group();
  const paint = mat.paint(color), tyre = mat.std(0x121212, 0.9);
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.9, 5.4), paint);
  body.position.set(0, 1.35, 0.2);
  g.add(body);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.9, 0.9), paint);
  nose.position.set(0, 0.85, -2.85);
  g.add(nose);
  const ws = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.8, 0.05), mat.glass());
  ws.position.set(0, 1.75, -2.5);
  ws.rotation.x = -0.35;
  g.add(ws);
  for (const sx of [-1, 1]) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 5.3), mat.std(stripe, 0.6));
    s.position.set(sx * 1.01, 1.1, 0.2);
    g.add(s);
  }
  for (const [x, z] of [[-0.88, -2.1], [0.88, -2.1], [-0.88, 1.9], [0.88, 1.9]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.26, 20), tyre);
    w.rotation.z = Math.PI / 2;
    w.position.set(x, 0.38, z);
    g.add(w);
  }
  fitLights(g, { hw: 0.98, fy: 0.85, fz: -3.32, ry: 0.9, rz: 2.92 });
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.userData.length = 6.3; g.userData.width = 2.0;
  return g;
}
