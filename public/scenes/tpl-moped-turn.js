// Template: we follow a moped to a signalised junction; the moped signals a left turn.
// Answer clip: the moped either turns left (allowed) or cancels the signal and goes straight
// (left turn not allowed for it here). We continue straight behind it.
import { addSky, addMountains, addGround, makeCar } from './kit.js';
import { makeScooter, makePedestrian } from './kit-city.js';
import { addJunction, makeTrafficLight, makePath } from './kit-junction.js';

/**
 * opts: main {lanes, laneW, center}, cross {...}, tram, lane (our lane index, 0 = rightmost),
 *       answer: 'left' | 'straight', mopedOffset (x shift of the moped inside the lane, − = to the left)
 */
export function mopedTurnScene(opts) {
  const {
    main = { lanes: 1, laneW: 3.5, center: 'dashed' },
    cross = { lanes: 1, laneW: 3.5, center: 'dashed' },
    tram = false, lane = 0, answer = 'straight', mopedOffset = -0.9, seed = 3,
    arrow = false,                                  // our lights have a green right-arrow extra section, lit
    signals = true                                  // false: unregulated junction, no lights and no cars waiting at red
  } = opts;

  return function build({ scene, driver }) {
    addSky(scene);
    addMountains(scene, { distance: 1000, height: 320 });
    addMountains(scene, { distance: 1300, arc: [Math.PI * 0.2, Math.PI * 0.8], height: 200, seed: 11 });
    addGround(scene);
    const J = addJunction(scene, { main, cross, tram, seed });

    // traffic lights: ours green (near right + far left), cross street red
    const lights = [];
    const tl = (x, z, rotY, withArrow = false) => {
      const l = makeTrafficLight({ arrow: withArrow });
      l.group.position.set(x, J.H, z);
      l.group.rotation.y = rotY;
      scene.add(l.group);
      lights.push(l);
      return l;
    };
    if (signals) {
      const ours = [tl(J.WM + 1.3, J.stopZ + 0.6, 0, arrow), tl(-J.WM - 1.3, -J.WC - 2.5, 0, arrow)];
      const theirs = [tl(J.stopZ + 0.6, -J.WC - 1.3, Math.PI / 2), tl(-J.stopZ - 0.6, J.WC + 1.3, -Math.PI / 2)];
      ours.forEach(l => l.set('green', arrow));
      theirs.forEach(l => l.set('red'));
    }

    // cross traffic waiting at red, an oncoming car far away, pedestrians on the corners
    const w1 = makeCar(0x34495e, { lights: true });
    w1.rotation.y = Math.PI / 2;                     // heading −X, comes from +X, keeps to z < 0
    w1.position.set(J.stopZ + 3, 0, -cross.laneW / 2);
    if (signals) scene.add(w1);
    const w2 = makeCar(0xd0d3d6, { lights: true });
    w2.rotation.y = -Math.PI / 2;
    w2.position.set(-J.stopZ - 3, 0, cross.laneW / 2);
    if (signals) scene.add(w2);
    const peds = [
      makePedestrian({ top: 0x3d5a80 }), makePedestrian({ top: 0xb5523b, h: 1.64 }), makePedestrian({ top: 0x6d6875, h: 1.7 })
    ];
    peds[0].position.set(J.WM + 2.2, J.H, J.WC + 3); peds[0].rotation.y = 0.6;
    peds[1].position.set(-J.WM - 2.5, J.H, -J.WC - 3.5); peds[1].rotation.y = 2.4;
    peds[2].position.set(-J.WM - 3.2, J.H, J.WC + 6); peds[2].rotation.y = -1.2;
    peds.forEach(p => scene.add(p));

    const moped = makeScooter({ body: 0x9b2f2a, jacket: 0x1d1f24 });
    scene.add(moped);
    const follower = makeCar(0xb8bec7, { lights: true });
    scene.add(follower);

    // ---------------------------------------------------------------- question clip
    const T = 7;
    const laneX = J.laneX(lane);
    const carX = laneX - 0.35;                       // driver's eye
    const mopedX = laneX + mopedOffset;
    const mv0 = 24 / 3.6, mv1 = 9 / 3.6;
    const mEnd = J.stopZ + 2.2;                       // moped front close to the stop line at the end
    const mStart = mEnd + (mv0 + mv1) / 2 * T;
    const cv0 = 30 / 3.6, cv1 = 12 / 3.6;
    const cEnd = mEnd + 12;
    const cStart = cEnd + (cv0 + cv1) / 2 * T;
    const lin = (a, b, t) => a + (b - a) * (t / T);
    const posAt = (start, v0, v1, t) => start - (v0 * t + (v1 - v0) * t * t / (2 * T));
    driver.rig.position.x = carX;

    let followerZ = cStart + 12;
    const placeCar = (z, v, dt, pitch = 0) => {
      driver.rig.position.z = z;
      driver.setSpeed(v * 3.6);
      driver.bob(dt, v * 3.6);
      driver.setPitch(pitch);
      const target = z + 8 + v * 1.2;
      followerZ += (target - followerZ) * Math.min(1, dt * 2);
      followerZ = Math.max(followerZ, z + 7);
      follower.position.set(laneX, 0, followerZ);
    };
    const placeMoped = (x, z, yaw, dist, ind, wall) => {
      moped.position.set(x, 0, z);
      moped.rotation.y = yaw;
      // lean into the turn a little
      moped.rotation.z = 0;
      moped.userData.spin(dist);
      moped.userData.indicator(ind, wall);
    };

    // ---------------------------------------------------------------- answer clip
    const DT = 1 / 120;
    let sim = null, simT = 0, pitch = 0, path = null;
    const buildPath = (x0, z0) => {
      if (answer === 'left') {
        // end in the right lane of the side street heading −X (z < 0)
        const zt = -cross.laneW * 0.5;
        return makePath([[x0, z0], [x0, J.WC + 2], [x0 - 1.2, J.WC * 0.2], [-J.WM * 0.4, zt * 0.9], [-J.WM - 4, zt], [-J.WM - 30, zt], [-200, zt]]);
      }
      return makePath([[x0, z0], [x0, z0 - 6], [laneX + mopedOffset * 0.5, z0 - 30], [laneX, -60], [laneX, -300]]);
    };

    return {
      duration: T,
      reset() { driver.setPitch(0); followerZ = cStart + 12; },
      startAnswer() {
        const mz = posAt(mStart, mv0, mv1, T);
        path = buildPath(mopedX, mz);
        sim = { t: 0, d: 0, mv: mv1, cz: posAt(cStart, cv0, cv1, T), cv: cv1, a: 0, wheel: mStart - mz };
        simT = 0; pitch = 0;
        this.answerDuration = 8;
      },
      update(t, dt, phase, wall = t) {
        if (phase === 'intro') {
          const mz = posAt(mStart, mv0, mv1, t);
          placeMoped(mopedX, mz, 0, mStart - mz, 'left', wall);
          placeCar(posAt(cStart, cv0, cv1, t), lin(cv0, cv1, t), dt);
          return;
        }
        while (simT < t) {
          const s = sim;
          s.t += DT;
          const vmax = answer === 'left' ? 16 / 3.6 : 30 / 3.6;
          s.mv = Math.min(vmax, s.mv + 1.4 * DT);
          s.d += s.mv * DT;
          // our car: go straight, keep >= 8 m behind the moped while it is in our path
          const m = path.at(s.d);
          const inPath = Math.abs(m.x - carX) < 1.8 && m.z < s.cz;
          const gap = inPath ? s.cz - m.z - 3.2 : 99;
          const vTarget = Math.max(0, Math.min(28 / 3.6, (gap - 8) * 0.5 + (inPath ? s.mv : 6)));
          const acc = Math.max(-2.5, Math.min(1.2, (vTarget - s.cv) * 1.2));
          s.a = acc;
          s.cv = Math.max(0, s.cv + acc * DT);
          s.cz -= s.cv * DT;
          simT += DT;
        }
        const m = path.at(sim.d);
        const ind = answer === 'left' && sim.d < path.length * 0.35 ? 'left' : null;
        placeMoped(m.x, m.z, m.yaw, sim.wheel + sim.d, ind, wall);
        pitch += ((sim.a < -0.4 ? -0.45 : 0) - pitch) * Math.min(1, dt * 4);
        placeCar(sim.cz, sim.cv, dt, pitch);
      }
    };
  };
}
