// Question 211: T-junction with only a left side road and a mandatory sign: we may turn left or make a U-turn, not go straight (and there is no road to the right).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, noRight: true, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 1, laneW: 3.5, center: 'dashed' }, seed: 211 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '4.1.6', x: 8.2, z: 8, size: 0.9 }],
  peds: [{ x: -11, z: -7, rotY: 1.2, look: { top: 0x222222 } }],
  me: { path: [[1.75, 60], [1.75, 10], [1.4, 4], [0, 0.5], [-4, -1.6], [-10, -1.75], [-60, -1.75], [-250, -1.75]], intro: [[0, 0], [3.5, 24], [7, 42.6]], answer: [[0, 42.6], [2, 48], [4, 59], [8, 84]], blink: 'left' },
  actors: [
    { kind: 'car', color: 0xd62828, path: [[5.25, -8], [5.25, -400]], intro: [[0, 0], [7, 18]], answer: [[0, 18], [8, 80]] },
    { kind: 'car', color: 0x5fa8c9, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 137]], answer: [[0, 137]] }
  ],
  badges: [{ ok: false, pos: [1.75, 2.6, -14], from: 0.3, to: 3.5, size: 1.1 }, { ok: true, pos: [-10, 2.6, -1.75], from: 0.6, to: 3.5, size: 1.1 }]
});
