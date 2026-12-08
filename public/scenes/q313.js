// Question 313: level crossing — barrier is OPEN but the red signal is flashing.
// The driver approaches at 40 km/h and slows down; the correct answer is "prohibited".
import {
  addSky, addMountains, addGround, addRoad, addRailway, crossingProfile,
  makeBarrier, makeCrossingSignal, makeCar, makeTrain, addTrees
} from './kit.js';

export const question = {
  id: 313,
  correctIndex: 2,
  kk: {
    question: 'Бұл жағдайда, Сізге темiржол өткелiнен өтуге рұқсат етiледi ме?',
    options: [
      'Рұқсат етіледі, себебі шлагбаум ашық.',
      'Жақындап келе жатқан поезд жоқ болғандықтан рұқсат етіледі.',
      'Бағдаршамның тыйым салатын сигналы қосылғандықтан тыйым салынады.'
    ],
    explanation: 'ЖЖҚ 115-тармағының 2-тармақшасы: бағдаршамның тыйым салатын сигналы кезінде шлагбаумның жағдайына және болуына қарамастан теміржол өткеліне шығуға тыйым салынады. Шлагбаум ашық, поезд көрінбейді, бірақ қызыл жыпылықтайтын сигнал қосулы. Мұндай жағдайда жүргізуші стоп-сызықтың, 2.5 белгісінің немесе бағдаршамның алдында тоқтайды (116-тармақ).'
  },
  ru: {
    question: 'В данной ситуации разрешается ли Вам проехать железнодорожный переезд?',
    options: [
      'Разрешается, так как открыт шлагбаум.',
      'Разрешается, так как нет приближающегося поезда.',
      'Запрещается, так как включён запрещающий сигнал светофора.'
    ],
    explanation: 'Пункт 115, пп. 2 ПДД РК: запрещается выезжать на железнодорожный переезд при запрещающем сигнале светофора независимо от положения и наличия шлагбаума. Шлагбаум открыт и поезда не видно, но красный мигающий сигнал включён. В этом случае водитель останавливается у стоп-линии, знака 2.5 или светофора (п. 116).'
  },
  en: {
    question: 'In this situation, are you allowed to cross the railway crossing?',
    options: [
      'Allowed, as the barrier is open.',
      'Allowed, as there is no train approaching.',
      'Prohibited, as the stop signal of the traffic light is on.'
    ],
    explanation: 'Rule 115(2): driving onto a level crossing is prohibited when the traffic light shows a stop signal, whatever the position of the barrier or whether there is one. The barrier is open and no train is visible, but the flashing red signal is on. In this case the driver stops at the stop line, sign 2.5 or the traffic light (Rule 116).'
  }
};

export function build({ scene, driver }) {
  const profile = crossingProfile(0, 2.3, 7, 0.12);

  addSky(scene);
  addMountains(scene);
  addMountains(scene, { distance: 1300, arc: [Math.PI * 0.2, Math.PI * 0.8], height: 200, seed: 11 }); // seen in the mirror
  addGround(scene);
  addRoad(scene, {
    height: profile,
    centerSolid: [60, -60],
    gaps: [[2.4, -2.4]],
    stopLines: [{ z: 12, side: 'right' }, { z: -12, side: 'left' }]
  });
  addRailway(scene, { z: 0 });
  addTrees(scene, { count: 900, keepOut: (x, z) => Math.abs(x) < 11 || Math.abs(z) < 11 });

  // our side: signal + open barrier on the right
  const signal = makeCrossingSignal();
  signal.group.position.set(4.7, 0, 10);
  scene.add(signal.group);
  const barrier = makeBarrier({ dir: 1 });
  barrier.group.position.set(6.2, 0, 6.2);
  barrier.setOpen(1);
  scene.add(barrier.group);

  // opposite side
  const signal2 = makeCrossingSignal();
  signal2.group.position.set(-4.9, 0, -9.5);
  signal2.group.rotation.y = Math.PI;
  scene.add(signal2.group);
  const barrier2 = makeBarrier({ dir: 1 });
  barrier2.group.position.set(-5.6, 0, -7);
  barrier2.group.rotation.y = Math.PI;
  barrier2.setOpen(1);
  scene.add(barrier2.group);

  // oncoming car waiting at its stop line, car behind us (visible in the mirror)
  const oncoming = makeCar(0x2c3e50, { lights: true });
  oncoming.position.set(-1.8, 0, -15.5);
  oncoming.rotation.y = Math.PI;
  scene.add(oncoming);
  const follower = makeCar(0xb8bec7, { lights: true });
  scene.add(follower);

  const train = makeTrain({ wagons: 5 });
  train.visible = false;
  scene.add(train);

  // QUESTION: 9 s loop, 40 -> 12 km/h, from 92 m to 27 m before the crossing
  const T = 9, v0 = 40 / 3.6, v1 = 12 / 3.6, z0 = 92;
  driver.rig.position.x = 1.45;

  // ANSWER (same for every option): stop before the stop line, the train passes
  const STOP_Z = 15.4;          // eye position when the bumper is at the stop line (z = 12)
  const ANSWER_START = { z: 26, v: 18 / 3.6 };
  const TRAIN_V = 20;           // m/s (72 km/h)
  const cur = { z: z0, v: v0 };
  let sim = null, trainX0 = 0, followerZ = z0 + 17, simT = 0, pitch = 0;

  const step = (s, dt) => {     // driver behaviour after the answer: brake to the stop line at once
    const dist = s.z - STOP_Z;
    if (s.v <= 0.02 || dist <= 0.01) { s.v = 0; return 0; }
    const a = s.v * s.v / (2 * dist);
    s.v = Math.max(0, s.v - a * dt);
    s.z -= s.v * dt;
    return a;
  };

  const place = (z, v, dt, t, pitch = 0) => {   // t = wall time (lamps keep flashing on a held frame)
    driver.rig.position.z = z;
    driver.rig.position.y = profile(z);
    driver.setSpeed(v * 3.6);
    driver.bob(dt, v * 3.6);
    driver.setPitch(pitch);
    const target = z + 7 + v * 1.1;            // car behind keeps its distance and stops too
    followerZ += (target - followerZ) * Math.min(1, dt * 2);
    followerZ = Math.max(followerZ, z + 6.5);
    follower.position.set(1.8, profile(followerZ), followerZ);
    signal.update(t, true);
    signal2.update(t + 0.2, true);
  };

  return {
    duration: T,
    reset() { train.visible = false; driver.setPitch(0); },
    startAnswer() {
      // the answer clip always starts at the same point: 26 m before the crossing, 18 km/h
      sim = { ...ANSWER_START };
      simT = 0;
      pitch = 0;
      followerZ = sim.z + 7 + sim.v * 1.1;
      // when does the car stop? schedule the train to reach the road 1 s later
      const probe = { ...sim };
      let ts = 0;
      while (probe.v > 0 && ts < 30) { step(probe, 1 / 120); ts += 1 / 120; }
      trainX0 = -6 - TRAIN_V * (ts + 0.6);
      train.visible = true;
      // clip ends a moment after the last wagon has cleared the road
      this.answerDuration = ts + 0.6 + (train.userData.length + 12) / TRAIN_V + 1.2;
    },
    update(t, dt, phase, wall = t) {
      if (phase === 'intro') {
        const v = v0 + (v1 - v0) * (t / T);
        const z = z0 - (v0 * t + (v1 - v0) * t * t / (2 * T));
        cur.z = z; cur.v = v;
        followerZ = z + 17;
        place(z, v, dt, wall);
        return;
      }
      // answer phase: fixed-step integration for smooth, repeatable motion
      let a = 0;
      while (simT < t) { a = step(sim, 1 / 120); simT += 1 / 120; }
      pitch += ((a > 0 ? -0.55 : 0) - pitch) * Math.min(1, dt * 4);   // nose dips while braking
      place(sim.z, sim.v, dt, wall, pitch);
      train.position.set(trainX0 + TRAIN_V * t, 0.02, 0);
    }
  };
}
