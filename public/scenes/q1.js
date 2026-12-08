// Question 1: a moped rides along the SIDEWALK ahead of us. Is that allowed? — No (Rule 68).
// Question clip: we drive behind it in the right lane, pedestrians are coming towards it.
// Answer clip (same for every option): the moped slows, rolls off the kerb onto the
// carriageway and continues along its right edge; we keep our distance behind it.
import {
  addSky, addMountains, addGround, addRoad, makeCar
} from './kit.js';
import {
  addSidewalk, addEmbankment, addRailing, addBuildings, makeStreetLamp, makePedestrian, makeScooter
} from './kit-city.js';

export const question = {
  id: 1,
  correctIndex: 0,
  kk: {
    question: 'Бұл жағдайда мопед жүргізушісіне («А1» кіші санаты бойынша) тротуар бойынша қозғалуға рұқсат етіледі ме?',
    options: [
      'Тротуар бойымен жүруге тыйым салынады',
      'Тротуар бойынша жүруге рұқсат етіледі',
      'Жаяу жүргіншілерге қауіп төндірмесе, тротуар бойынша жүруге рұқсат етіледі.'
    ],
    explanation: 'ЖЖҚ 68-тармағы: көлік құралдарының тротуарлармен және жаяу жүргіншілер жолдарымен жүруіне жол берілмейді. Мопед — көлік құралы, сондықтан мопед жүргізушісі жаяу жүргіншілер болмаса да тротуармен емес, жолдың жүру бөлігімен жүреді.'
  },
  ru: {
    question: 'В данной ситуации разрешается ли водителю мопеда (подкатегории «А1») движение по тротуару?',
    options: [
      'Движение по тротуару запрещается',
      'Движение по тротуару разрешается',
      'Движение по тротуару разрешается, если не создаёт опасность для пешеходов.'
    ],
    explanation: 'Пункт 68 ПДД РК: движение транспортных средств по тротуарам и пешеходным дорожкам не допускается. Мопед — транспортное средство, поэтому водитель мопеда едет по проезжей части, а не по тротуару, даже если пешеходов рядом нет.'
  },
  en: {
    question: 'In this situation, is the moped driver (“A1” subcategory) allowed to drive on the sidewalk?',
    options: [
      'Traffic on the sidewalk is prohibited',
      'Traffic on the sidewalk is allowed',
      'Traffic on the sidewalk is allowed, if it does not endanger pedestrians.'
    ],
    explanation: 'Rule 68 of the RK Traffic Rules: vehicles must not be driven on sidewalks or footpaths. A moped is a vehicle, so its rider uses the carriageway, not the sidewalk, even when no pedestrians are around.'
  }
};

const KERB_X = 3.9;          // road edge (lane 3.6 m + 0.3 m)
const SW_H = 0.15;           // sidewalk height

export function build({ scene, driver }) {
  // ---------------------------------------------------------------- world
  addSky(scene);
  addMountains(scene, { distance: 1000, height: 300 });
  addMountains(scene, { distance: 1300, arc: [Math.PI * 0.2, Math.PI * 0.8], height: 200, seed: 11 }); // mirror
  addGround(scene);
  addRoad(scene);                                   // two lanes, dashed centre line

  // right: wide sidewalk, railing over the lower car park, buildings behind
  addSidewalk(scene, { x0: KERB_X, x1: 9.0, h: SW_H, kerbSide: 'left' });
  addRailing(scene, { x: 8.8, y: SW_H });
  addSidewalk(scene, { x0: 9.0, x1: 26, h: 0.02, kerbSide: 'left' });
  addBuildings(scene, { x: 26, side: 1, seed: 4, zFrom: 140, zTo: -460 });
  // left: narrow sidewalk, granite embankment wall with railing, buildings further back
  addSidewalk(scene, { x0: -6.2, x1: -KERB_X, h: SW_H, kerbSide: 'right' });
  addEmbankment(scene, { x: -6.5, h: 1.3 });
  addSidewalk(scene, { x0: -30, x1: -6.8, h: 1.3, kerbSide: 'right' });
  addBuildings(scene, { x: -30, side: -1, seed: 9, zFrom: 140, zTo: -460, palette: ['#c7b8a2', '#b8a58c', '#d3c4aa', '#a89a88'] });

  for (let z = 120; z > -400; z -= 32) {
    const r = makeStreetLamp({ dir: -1 });
    r.position.set(KERB_X + 0.6, SW_H, z);
    scene.add(r);
    const l = makeStreetLamp({ dir: 1 });
    l.position.set(-KERB_X - 0.6, SW_H, z - 16);
    scene.add(l);
  }

  // parked cars in the lower car park behind the railing (as in the exam picture)
  const parkColors = [0x2a2d33, 0xd8dade, 0x3b4c63, 0x8c8f94, 0x1f2a36, 0xb9bcc2];
  for (let i = 0; i < 22; i++) {
    const c = makeCar(parkColors[i % parkColors.length]);
    c.rotation.y = Math.PI / 2;
    c.position.set(12.5, 0.02, 60 - i * 6.2);
    scene.add(c);
  }

  // ---------------------------------------------------------------- actors
  const moped = makeScooter({ body: 0x9b2f2a, jacket: 0x5a9bd8 });
  scene.add(moped);

  // pedestrians on the right sidewalk (two walking towards the moped, one ahead of it)
  const peds = [
    { m: makePedestrian({ top: 0xe0e0dc, bottom: 0x3a4a63 }), x: 6.6, z0: -12, v: 1.35 },
    { m: makePedestrian({ top: 0x8a2f3b, bottom: 0x24252a, hair: 0x5a3a22, h: 1.64 }), x: 7.3, z0: -16, v: 1.3 },
    { m: makePedestrian({ top: 0x2f6b4f, bottom: 0x2b2b30 }), x: 7.6, z0: -40, v: -1.2 },
    { m: makePedestrian({ top: 0x4a4f8a, bottom: 0x2b2b30, h: 1.68 }), x: -5.2, z0: 20, v: -1.25 },
    { m: makePedestrian({ top: 0xc8a24a, bottom: 0x3a3a40, h: 1.62 }), x: -5.0, z0: -30, v: 1.3 }
  ];
  for (const p of peds) {
    p.m.rotation.y = p.v > 0 ? Math.PI : 0;       // walking towards +Z faces the camera
    scene.add(p.m);
  }

  const follower = makeCar(0xb8bec7, { lights: true });
  scene.add(follower);

  // ---------------------------------------------------------------- question clip
  // we: 22 -> 16 km/h from z = 60; moped on the sidewalk at 16 km/h, 16 m ahead
  const T = 8;
  const CAR_X = 1.45;                 // driver's eye (left of the lane centre 1.8)
  const car0 = { z: 60, v: 22 / 3.6 }, car1v = 16 / 3.6;
  const MOPED_X = 5.0, mopedV = 16 / 3.6, moped0 = 44;
  driver.rig.position.x = CAR_X;

  const carZ = (t) => car0.z - (car0.v * t + (car1v - car0.v) * t * t / (2 * T));
  const carV = (t) => car0.v + (car1v - car0.v) * (t / T);

  const placeMoped = (x, z, yaw, dist) => {
    // rolling off the kerb: height follows the sidewalk until the wheels pass the kerb edge
    const k = Math.min(1, Math.max(0, (x - (KERB_X - 0.35)) / 0.7));
    moped.position.set(x, SW_H * k * k * (3 - 2 * k), z);
    moped.rotation.y = yaw;
    moped.rotation.z = 0;
    moped.userData.spin(dist);
  };
  const placePeds = (t) => {
    for (const p of peds) {
      const z = p.z0 + p.v * t;
      p.m.position.set(p.x, SW_H, z);
      p.m.userData.walk(Math.abs(p.v) * t / 0.36);
    }
  };
  let followerZ = car0.z + 12;
  const placeCar = (z, v, dt, pitch = 0) => {
    driver.rig.position.z = z;
    driver.rig.position.y = 0;
    driver.setSpeed(v * 3.6);
    driver.bob(dt, v * 3.6);
    driver.setPitch(pitch);
    const target = z + 8 + v * 1.2;
    followerZ += (target - followerZ) * Math.min(1, dt * 2);
    followerZ = Math.max(followerZ, z + 7);
    follower.position.set(1.8, 0, followerZ);
  };

  // ---------------------------------------------------------------- answer clip
  // moped: brake 16 -> 5 km/h (1.2 s), steer left off the kerb to x = 2.9 (2.2 s),
  // then ride along the right edge of the carriageway and speed up to 22 km/h.
  // our car keeps >= 9 m behind it.
  const ANSWER_T = 8;
  const ROAD_X = 3.15;               // moped's right side stays inside the edge line
  let sim = null, simT = 0, pitch = 0;
  const DT = 1 / 120;
  const startState = () => ({
    t: 0,
    cz: carZ(T), cv: carV(T),
    mz: moped0 - mopedV * T, mx: MOPED_X, mv: mopedV, mdist: mopedV * T, yaw: 0, a: 0
  });
  const mopedTargetV = (t) => (t < 1.2 ? mopedV + (5 / 3.6 - mopedV) * (t / 1.2) : t < 3.4 ? 5 / 3.6 : Math.min(22 / 3.6, 5 / 3.6 + (t - 3.4) * 1.1));
  const step = (s) => {
    s.t += DT;
    // moped
    s.mv = mopedTargetV(s.t);
    let vx = 0;
    if (s.t > 1.0 && s.mx > ROAD_X) {
      const f = Math.min(1, (s.t - 1.0) / 0.6);              // ease into the turn
      vx = -Math.min(1.25, (s.mx - ROAD_X) * 1.6 + 0.15) * f;
    }
    const vz = -Math.sqrt(Math.max(0.01, s.mv * s.mv - vx * vx));
    s.mx = Math.max(ROAD_X, s.mx + vx * DT);
    s.mz += vz * DT;
    s.mdist += s.mv * DT;
    const yawT = Math.atan2(-vx, -vz);
    s.yaw += (yawT - s.yaw) * Math.min(1, DT * 6);
    // our car: follow gently, keep about 7 m to the moped (measured from our eye to its rear)
    const gap = s.cz - s.mz - 3.2;
    const vTarget = Math.max(6 / 3.6, Math.min(22 / 3.6, s.mv + (gap - 7) * 0.4));
    const acc = Math.max(-2.2, Math.min(1.2, (vTarget - s.cv) * 1.2));
    s.a = acc;
    s.cv = Math.max(0, s.cv + acc * DT);
    s.cz -= s.cv * DT;
  };

  return {
    duration: T,
    reset() { driver.setPitch(0); followerZ = car0.z + 12; },
    startAnswer() {
      sim = startState();
      simT = 0;
      pitch = 0;
      this.answerDuration = ANSWER_T;
    },
    update(t, dt, phase) {
      if (phase === 'intro') {
        const z = carZ(t), v = carV(t);
        const mz = moped0 - mopedV * t;
        placeMoped(MOPED_X, mz, 0, mopedV * t);
        placePeds(t);
        placeCar(z, v, dt);
        return;
      }
      while (simT < t) { step(sim); simT += DT; }
      pitch += ((sim.a < -0.4 ? -0.45 : 0) - pitch) * Math.min(1, dt * 4);
      placeMoped(sim.mx, sim.mz, sim.yaw, sim.mdist);
      placePeds(T + t);
      placeCar(sim.cz, sim.cv, dt, pitch);
    }
  };
}
