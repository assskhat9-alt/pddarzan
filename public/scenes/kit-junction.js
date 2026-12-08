// PDD ARZAN — junction template: a main street along Z crossing a side street along X at z = 0.
// Multi-lane roads, markings, stop lines, zebra crossings, rounded sidewalks, tram tracks,
// traffic lights. Used by all "intersection" questions.
import * as THREE from 'three';
import { tex, mat, addTrees } from './kit.js';
import { cityTex, addBuildings, addSidewalk, makeStreetLamp } from './kit-city.js';

const WHITE = () => new THREE.MeshStandardMaterial({ color: 0xf3f3ef, roughness: 0.6 });

function flat(w, d, material, x, z, y = 0.03) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  m.receiveShadow = true;
  return m;
}

/**
 * opts:
 *  main: { lanes: per direction, laneW, center: 'dashed'|'solid'|'double' }, along Z
 *  cross: { lanes, laneW, center }, along X
 *  zebra: true → crossings on all four arms; tram: true → tram tracks along the main street
 *  extent: half length of the streets; sidewalk: width; buildings: true
 * returns geometry facts: { WM, WC, stopZ (our stop line, +Z side), laneX(i) for our lanes }
 */
export function addJunction(scene, {
  main = { lanes: 1, laneW: 3.5, center: 'dashed' },
  cross = { lanes: 1, laneW: 3.5, center: 'dashed' },
  zebra = true, tram = false, crossTram = false, extent = 320, sidewalk = 5, buildings = true, trees = true, lamps = true, sidewalks = true, stopLines = true, mainSurface = 'asphalt', noRight = false, noAhead = false, seed = 3
} = {}) {
  const WM = main.lanes * main.laneW, WC = cross.lanes * cross.laneW;
  const group = new THREE.Group();
  scene.add(group);

  // asphalt: main street full length, side street split so nothing overlaps
  const asph = (w, d) => {
    const t = tex.asphalt();
    t.repeat.set(w / 6, d / 6);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 });
  };
  if (mainSurface === 'dirt') {                 // unpaved approach road (ours, +Z side)
    const t = tex.gravel(); t.repeat.set(WM / 2, extent / 2);
    const dm = new THREE.MeshStandardMaterial({ map: t, color: 0xb59a76, roughness: 1 });
    group.add(flat(WM * 2 + 0.6, extent - WC - 0.3, dm, 0, (extent + WC + 0.3) / 2, 0.02));
    group.add(flat(WM * 2 + 0.6, WC * 2 + 0.6, asph(WM * 2, WC * 2), 0, 0, 0.021));
  } else if (noAhead) {                        // T-junction: the main road ends at the side street
    const L = extent + WC + 0.3;
    group.add(flat(WM * 2 + 0.6, L, asph(WM * 2, L), 0, (extent - WC - 0.3) / 2, 0.02));
  } else group.add(flat(WM * 2 + 0.6, extent * 2, asph(WM * 2, extent * 2), 0, 0, 0.02));
  for (const s of noRight ? [-1] : [-1, 1]) group.add(flat(extent - WM - 0.3, WC * 2 + 0.6, asph(extent, WC * 2), s * (WM + 0.3 + (extent - WM - 0.3) / 2), 0, 0.02));

  // ------------------------------------------------ markings
  const white = WHITE();
  const zebraFrom = WC + 1.0, zebraW = 4.0;                    // crossing strip outside the junction box
  const stopOff = zebra ? WC + zebraW + 2.0 : WC + 2.0;        // stop line distance from the centre
  const armStart = stopOff;                                    // markings start behind the stop line
  // along one arm: draws lines between distance a..b from the centre, rotated to the arm direction
  const lineAlong = (axis, sign, offset, a, b, w = 0.15) => {
    const len = b - a, mid = sign * (a + b) / 2;
    if (axis === 'z') group.add(flat(w, len, white, offset, mid, 0.031));
    else group.add(flat(len, w, white, mid, offset, 0.031));
  };
  const dashed = (axis, sign, offset, a, b, dash = 3, gap = 6) => {
    for (let d = a; d < b; d += dash + gap) lineAlong(axis, sign, offset, d, Math.min(b, d + dash));
  };
  const armMarkings = (axis, R, W) => {
    for (const sign of [-1, 1]) {
      if (noRight && axis === 'x' && sign === 1) continue;     // T-junction: no right arm
      if (noAhead && axis === 'z' && sign === -1) continue;    // T-junction: no arm ahead
      // centre line
      if (R.center === 'double') { lineAlong(axis, sign, -0.12, armStart, extent); lineAlong(axis, sign, 0.12, armStart, extent); }
      else if (R.center === 'solid') lineAlong(axis, sign, 0, armStart, extent);
      else { lineAlong(axis, sign, 0, armStart, armStart + 20); dashed(axis, sign, 0, armStart + 26, extent); }
      // lane dividers (solid near the junction, dashed further)
      for (let i = 1; i < R.lanes; i++) for (const side of [-1, 1]) {
        lineAlong(axis, sign, side * i * R.laneW, armStart, armStart + 20);
        dashed(axis, sign, side * i * R.laneW, armStart + 26, extent);
      }
      // edge lines
      for (const side of [-1, 1]) lineAlong(axis, sign, side * (W - 0.15), armStart, extent, 0.12);
      // stop line across the incoming half (incoming traffic drives towards the centre on its right)
      // main (axis z): traffic from +Z drives −Z, keeps right → x > 0; from −Z → x < 0
      // cross (axis x): traffic from +X drives −X, keeps right → z < 0; from −X → z > 0
      const half = axis === 'z' ? sign : -sign;
      const x0 = half > 0 ? 0.15 : -W, x1 = half > 0 ? W : -0.15;
      if (stopLines && axis === 'z') group.add(flat(x1 - x0, 0.4, white, (x0 + x1) / 2, sign * stopOff, 0.032));
      else if (stopLines) group.add(flat(0.4, x1 - x0, white, sign * stopOff, (x0 + x1) / 2, 0.032));
      // zebra
      if (zebra) {
        for (let o = -W + 0.3; o < W - 0.3; o += 1.0) {
          if (axis === 'z') group.add(flat(0.5, zebraW, white, o + 0.25, sign * (zebraFrom + zebraW / 2), 0.032));
          else group.add(flat(zebraW, 0.5, white, sign * (zebraFrom + zebraW / 2), o + 0.25, 0.032));
        }
      }
    }
  };
  if (main.center !== 'none') armMarkings('z', main, WM);
  armMarkings('x', cross, WC);

  // ------------------------------------------------ tram tracks along the side street
  if (crossTram) {
    const rail = new THREE.MeshStandardMaterial({ color: 0x8e9196, metalness: 0.8, roughness: 0.35 });
    const groove = mat.std(0x2a2b2e, 0.9);
    for (const c of [-1.55, 1.55]) for (const r of [-0.76, 0.76]) {
      group.add(flat(extent * 2, 0.12, groove, 0, c + r, 0.035));
      group.add(flat(extent * 2, 0.06, rail, 0, c + r + 0.05, 0.036));
    }
  }
  // ------------------------------------------------ tram tracks along the main street
  if (tram) {
    const rail = new THREE.MeshStandardMaterial({ color: 0x8e9196, metalness: 0.8, roughness: 0.35 });
    const groove = mat.std(0x2a2b2e, 0.9);
    for (const c of [-1.55, 1.55]) for (const r of [-0.76, 0.76]) {
      group.add(flat(0.12, extent * 2, groove, c + r, 0, 0.033));
      group.add(flat(0.06, extent * 2, rail, c + r + 0.05, 0, 0.034));
    }
    // catenary poles
    for (let z = -extent + 20; z < extent; z += 36) {
      if (Math.abs(z) < WC + 10) continue;
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 8.5, 8), mat.std(0x6f757b, 0.5, 0.6));
        p.position.set(s * (WM + 1.2), 4.25, z);
        p.castShadow = true;
        group.add(p);
      }
      const span = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, WM * 2 + 2.4, 4), mat.std(0x222222));
      span.rotation.z = Math.PI / 2;
      span.position.set(0, 7.6, z);
      group.add(span);
    }
    for (const c of [-1.55, 1.55]) {
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, extent * 2, 4), mat.std(0x222222));
      wire.rotation.x = Math.PI / 2;
      wire.position.set(c, 7.0, 0);
      group.add(wire);
    }
  }

  // ------------------------------------------------ sidewalks: 4 L-shaped slabs with rounded corners
  const R = 7, SW = sidewalk, H = 0.15;
  const pav = cityTex.paving();
  pav.repeat.set(1 / 2.2, 1 / 2.2);
  const pavMat = new THREE.MeshStandardMaterial({ map: pav, roughness: 0.95 });
  if (sidewalks && noRight) addSidewalk(group, { x0: WM + 0.3, x1: WM + 0.3 + SW, zFrom: extent, zTo: -extent, kerbSide: 'left' });
  if (sidewalks && noAhead) {                   // one straight sidewalk along the far side of the side street
    const slab = new THREE.Mesh(new THREE.BoxGeometry(extent * 2, H, SW), pavMat);
    slab.position.set(0, H / 2, -(WC + 0.3 + SW / 2));
    slab.receiveShadow = true;
    group.add(slab);
  }
  if (sidewalks) for (const sx of noRight ? [-1] : [-1, 1]) for (const sz of noAhead ? [1] : [-1, 1]) {
    const pts = [];
    const P = (x, z) => pts.push(new THREE.Vector2(sx * x, -sz * z));   // shape y = −world z
    P(WM + 0.3, extent);
    P(WM + 0.3, WC + 0.3 + R);
    for (let i = 1; i < 12; i++) {                                     // rounded kerb corner
      const a = Math.PI + (i / 12) * (Math.PI / 2);
      P(WM + 0.3 + R + R * Math.cos(a), WC + 0.3 + R + R * Math.sin(a));
    }
    P(WM + 0.3 + R, WC + 0.3);
    P(extent, WC + 0.3);
    P(extent, WC + 0.3 + SW);
    P(WM + 0.3 + SW, WC + 0.3 + SW);
    P(WM + 0.3 + SW, extent);
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: H, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, pavMat);
    m.receiveShadow = true;
    group.add(m);
  }

  // ------------------------------------------------ surroundings
  const edgeM = WM + 0.3 + SW, edgeC = WC + 0.3 + SW;
  if (buildings) {
    if (noRight) addBuildings(scene, { x: edgeM + 9, side: 1, seed: seed + 23, zFrom: edgeC + 12, zTo: -edgeC - 12 });
    for (const s of [-1, 1]) {
      addBuildings(scene, { x: s * (edgeM + 9), side: s, seed: seed + (s > 0 ? 1 : 7), zFrom: extent - 20, zTo: edgeC + 12 });
      addBuildings(scene, { x: s * (edgeM + 9), side: s, seed: seed + (s > 0 ? 3 : 5), zFrom: -edgeC - 12, zTo: -extent + 20 });
      // along the side street too (built in a group rotated so its local Z runs along world X)
      const g = new THREE.Group();
      g.rotation.y = -Math.PI / 2;                 // local (x, z) → world (−z, x)
      if (!noRight) addBuildings(g, { x: s * (edgeC + 9), side: s, seed: seed + (s > 0 ? 9 : 13), zFrom: -(edgeM + 34), zTo: -extent + 20 });
      addBuildings(g, { x: s * (edgeC + 9), side: s, seed: seed + (s > 0 ? 17 : 19), zFrom: extent - 20, zTo: edgeM + 34 });
      scene.add(g);
    }
  }
  if (lamps) for (let z = edgeC + 12; z < extent; z += 30) for (const sz of noAhead ? [1] : [-1, 1]) for (const sx of [-1, 1]) {
    const l = makeStreetLamp({ dir: -sx });
    l.position.set(sx * (WM + 0.9), H, sz * z);
    group.add(l);
  }
  if (trees) {
    addTrees(scene, {
      count: 260, seed: seed + 11, area: [-extent * 0.6, extent * 0.6, -extent * 0.8, extent * 0.8],
      keepOut: (x, z) => Math.abs(x) < edgeM + 1.5 || Math.abs(z) < edgeC + 1.5 || (buildings && Math.abs(x) > edgeM + 7 && Math.abs(x) < edgeM + 30)
    });
  }

  return {
    WM, WC, stopZ: stopOff, H,
    // centre of our lane i (0 = rightmost) when driving towards −Z
    laneX: (i) => WM - main.laneW * (i + 0.5)
  };
}

/** Three-section traffic light facing +Z (towards drivers coming from +Z). set('red'|'yellow'|'green'|'redyellow'|'off'). */
export function makeTrafficLight({ poleH = 3.3, arrow = false } = {}) {
  const g = new THREE.Group();
  const grey = mat.std(0x3a3d41, 0.5, 0.5);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, poleH, 10), grey);
  pole.position.y = poleH / 2;
  pole.castShadow = true;
  g.add(pole);
  const head = new THREE.Group();
  head.position.set(0, poleH + 0.5, 0.1);
  g.add(head);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.05, 0.26), mat.std(0x16181a, 0.6));
  box.castShadow = true;
  head.add(box);
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.25, 0.03), mat.std(0x111111, 0.7));
  back.position.z = -0.14;
  head.add(back);
  const lamps = {};
  const glowTex = {};
  const mk = (name, y, color, x = 0, parent = head) => {
    const lm = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, emissive: color, emissiveIntensity: 0, roughness: 0.25 });
    let lens;
    if (name === 'arrow') {
      const dark = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), mat.std(0x0b0b0b, 0.4));
      dark.position.set(x, y, 0.134);
      parent.add(dark);
      const s = new THREE.Shape();
      s.moveTo(-0.08, 0.022); s.lineTo(0.015, 0.022); s.lineTo(0.015, 0.065); s.lineTo(0.085, 0);
      s.lineTo(0.015, -0.065); s.lineTo(0.015, -0.022); s.lineTo(-0.08, -0.022); s.closePath();
      lens = new THREE.Mesh(new THREE.ShapeGeometry(s), lm);
      lens.position.set(x, y, 0.136);
    } else {
      lens = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), lm);
      lens.position.set(x, y, 0.135);
    }
    parent.add(lens);
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.14, 16, 1, true, -Math.PI / 2, Math.PI), mat.std(0x101010, 0.6));
    visor.rotation.x = Math.PI / 2;
    visor.position.set(x, y + 0.02, 0.2);
    parent.add(visor);
    const key = color.toString(16);
    glowTex[key] = glowTex[key] || tex.glow(`rgba(${(color >> 16) & 255},${(color >> 8) & 255},${color & 255},0.9)`);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex[key], blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
    sp.scale.set(0.9, 0.9, 1);
    sp.position.set(x, y, 0.2);
    parent.add(sp);
    lamps[name] = (on) => { lm.emissiveIntensity = on ? 5 : 0; lm.color.set(on ? color : 0x1a1a1a); sp.material.opacity = on ? 0.9 : 0; };
  };
  mk('red', 0.33, 0xff2a14);
  mk('yellow', 0, 0xffb000);
  mk('green', -0.33, 0x19e36a);
  if (arrow) {                                       // extra section on the right with a green arrow
    const side = new THREE.Group();
    side.position.set(0.36, -0.33, 0);
    head.add(side);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.24), mat.std(0x16181a, 0.6));
    side.add(b2);
    mk('arrow', 0, 0x19e36a, 0, side);
  }
  const api = {
    group: g,
    set(state, arrowOn = false) {
      lamps.red(state === 'red' || state === 'redyellow');
      lamps.yellow(state === 'yellow' || state === 'redyellow');
      lamps.green(state === 'green');
      if (lamps.arrow) lamps.arrow(arrowOn);
    }
  };
  api.set('green');
  return api;
}

/** Point along a smooth path (CatmullRom through [x, z] points) by distance; returns {x, z, yaw}. */
export function makePath(points) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const length = curve.getLength();
  const at = (d) => {
    const u = Math.min(1, Math.max(0, d / length));
    const p = curve.getPointAt(u), t = curve.getTangentAt(u);
    return { x: p.x, z: p.z, yaw: Math.atan2(-t.x, -t.z) };
  };
  return { length, at };
}
