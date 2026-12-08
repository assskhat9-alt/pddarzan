// Template: third-person view of vehicles on a street (towing, motorcycle with passenger).
// Question clip: the convoy drives towards a camera placed ahead-left and above (like the exam picture).
// Answer clip variants:
//   'measure' — keeps driving, a "4–6 м" label + ✓ appear over the rope
//   'board'   — stops, ✕ over the empty towed car, a driver gets in, ✓, drives on
//   'forbid'  — stops at the kerb, ✕ over the rope, the rope is removed
//   'allow'   — keeps driving, ✓ appears over the rope (or over the passenger)
import * as THREE from 'three';
import { addSky, addMountains, addGround, makeCar } from './kit.js';
import { makePedestrian } from './kit-city.js';
import { addJunction } from './kit-junction.js';
import { makeMotorcycle, makeSUV, makeLabel, makeVerdict, makeRope } from './kit-props.js';

const LEN = { suv: 4.9, car: 4.6, moto: 1.9 };

export function towScene({ tower = 'suv', towed = 'car', sidecar = false, towedSidecar = false, leadColor = 0x1f3f8f, passenger = false, answer = 'allow', ropeLen = 5, seed = 5 } = {}) {
  return function build({ scene, THREE: _T }) {
    addSky(scene);
    addMountains(scene, { distance: 1000, height: 300 });
    addGround(scene);
    const J = addJunction(scene, { main: { lanes: 1, laneW: 3.6, center: 'dashed' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, zebra: false, lamps: false, seed });
    const X = J.laneX(0);

    const lead = tower === 'suv' ? makeSUV(0x0d1015) : makeMotorcycle({ body: leadColor, helmet: 0xdddddd, jacket: 0x2a3550, sidecar, passenger });
    scene.add(lead);
    let back = null;
    if (towed === 'car') back = makeCar(0xc0392b);
    else if (towed === 'moto') back = makeMotorcycle({ body: 0xb01818, helmet: 0xc0261a, sidecar: towedSidecar });
    if (back) scene.add(back);
    const rope = back ? makeRope() : null;
    if (rope) scene.add(rope);
    const L1 = LEN[tower], L2 = towed ? LEN[towed] : 0;
    const hookH = tower === 'suv' ? 0.62 : 0.55, hookH2 = towed === 'car' ? 0.45 : 0.6;

    // pedestrian who will get into the towed car ('board')
    const ped = makePedestrian({ top: 0x2f4f7f, bottom: 0x24252a });
    ped.visible = answer === 'board';
    scene.add(ped);

    const label = makeLabel('4–6 м', { size: 0.9 });
    label.visible = false;
    scene.add(label);
    const verdict = makeVerdict(answer !== 'forbid', 1.1);
    verdict.visible = false;
    scene.add(verdict);
    const bad = makeVerdict(false, 1.1);
    bad.visible = false;
    scene.add(bad);

    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 3000);
    const focus = new THREE.Vector3();
    const camOff = tower === 'suv' ? new THREE.Vector3(-9, 6.5, -12) : new THREE.Vector3(-6, 4.2, -8);

    // ---------------------------------------------------------------- kinematics
    const T = 7, V = 15 / 3.6;
    const z0 = 34;                               // lead's centre at t = 0
    const state = { z: z0, v: V, x: X, d: 0 };
    const place = (s, wall) => {
      lead.position.set(s.x, 0, s.z);
      if (lead.userData.spin) lead.userData.spin(s.d);
      const backZ = s.z + L1 / 2 + (rope && rope.visible ? ropeLen : ropeLen) + L2 / 2;
      if (back) {
        back.position.set(s.xb ?? s.x, 0, backZ + (s.extra || 0));
        if (back.userData.spin) back.userData.spin(s.d);
      }
      if (rope && rope.visible) {
        rope.userData.update(new THREE.Vector3(s.x, hookH, s.z + L1 / 2 + 0.05), new THREE.Vector3(s.xb ?? s.x, hookH2, backZ + (s.extra || 0) - L2 / 2 - 0.05));
      }
      // camera: follows the middle of the convoy
      const mid = back ? (s.z + backZ) / 2 : s.z;
      focus.set(X, 0.8, mid);
      camera.position.copy(focus).add(camOff).add(s.camAdd || new THREE.Vector3());
      camera.lookAt(focus);
      const ropeMid = new THREE.Vector3(s.x, 1.9, s.z + L1 / 2 + ropeLen / 2);
      label.position.copy(ropeMid);
      verdict.position.copy(ropeMid).add(new THREE.Vector3(0, 1.05, 0));
      if (answer === 'board' && back) verdict.position.set(back.position.x, 2.6, back.position.z), bad.position.set(back.position.x, 2.6, back.position.z);
      if (answer === 'forbid') bad.position.copy(ropeMid).add(new THREE.Vector3(0, 0.4, 0));
      if (!back) verdict.position.set(s.x, 2.6, s.z + 0.3);
    };

    let a = null;
    return {
      duration: T,
      camera, focus,
      reset() {
        label.visible = verdict.visible = bad.visible = false;
        if (rope) rope.visible = true;
        ped.visible = answer === 'board';
      },
      startAnswer() {
        a = { z: z0 - V * T, v: V, x: X, d: V * T, xb: X, camAdd: new THREE.Vector3(), pedT: 0 };
        if (rope) rope.visible = true;
        label.visible = verdict.visible = bad.visible = false;
        this.answerDuration = answer === 'board' ? 10 : 8;
      },
      update(t, dt, phase, wall = t) {
        if (phase === 'intro') {
          state.z = z0 - V * t; state.d = V * t;
          place(state, wall);
          ped.position.set(-J.WM - 2.2, J.H, z0 - V * T + 6);
          ped.rotation.y = -Math.PI / 2;
          return;
        }
        const s = a;
        const k = Math.min(1, t / 2.5);
        s.camAdd.set(1.2 * k, -0.8 * k, 1.8 * k);           // come a little closer
        if (answer === 'measure' || answer === 'allow') {
          s.z -= V * dt; s.d += V * dt;
          label.visible = answer === 'measure' && t > 0.6;
          verdict.visible = t > (answer === 'measure' ? 1.4 : 0.8);
        } else if (answer === 'forbid') {
          // pull over to the kerb and stop
          s.v = Math.max(0, V - V * t / 2.2);
          s.z -= s.v * dt; s.d += s.v * dt;
          s.x = X + Math.min(1, t / 2.2) * 0.6; s.xb = s.x;
          bad.visible = t > 1.0;
          if (rope) rope.visible = t < 3.6;
        } else if (answer === 'board') {
          // stop, show ✕, a driver walks to the towed car and gets in, ✓, drive on
          if (t < 2) s.v = Math.max(0, V * (1 - t / 2));
          else if (t < 7.2) s.v = 0;
          else s.v = Math.min(V, (t - 7.2) * 2);
          s.z -= s.v * dt; s.d += s.v * dt;
          bad.visible = t > 1.2 && t < 6.2;
          verdict.visible = t >= 6.2;
          const backZ = s.z + L1 / 2 + ropeLen + L2 / 2;
          const door = new THREE.Vector3(X - 1.1, J.H, backZ - 0.4);
          if (t > 2.2 && t < 6) {
            const start = new THREE.Vector3(-J.WM - 2.2, J.H, z0 - V * T + 6);
            const u = Math.min(1, (t - 2.2) / 3.4);
            ped.position.lerpVectors(start, door, u);
            ped.position.y = u > 0.4 ? 0 : J.H;
            ped.rotation.y = Math.atan2(-(door.x - start.x), -(door.z - start.z));
            ped.userData.walk((t - 2.2) * 5);
            ped.visible = true;
          } else if (t >= 6) ped.visible = false;
        }
        place(s, wall);
      }
    };
  };
}
