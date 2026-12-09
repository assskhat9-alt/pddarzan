// Question 26: left turn on green. We give way to the oncoming car going straight (Rule 95) and to the
// pedestrians crossing the road we turn into. Answer clip: wait, let them pass, then turn.
import { driveScene } from './tpl-drive.js';

const LEFT_TURN = [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]];

export const build = driveScene({
  world: { type: 'junction', seed: 26 },
  duration: 7, answerDuration: 8,
  // vertical pole at the road edge, a horizontal arm (90°) out over the road; the light hangs on the arm towards
  // the middle of the road and the main-road sign hangs right beside the light, on the same arm
  props: [{ type: 'pole', x: 6.2, z: 10.1, h: 5.0 }, { type: 'pole', x: -6.2, z: -10.1, h: 5.0 }],
  lights: [{ x: 2.5, z: 10.1, poleH: 3.9, intro: 'green', mount: [6.2, 10.1] }, { x: -4.8, z: -6, intro: 'green' },
    { x: -2.5, z: -10.1, poleH: 3.9, rotY: Math.PI, intro: 'green', mount: [-6.2, -10.1] }],   // same installation for the oncoming direction
  signs: [{ code: '2.1', x: 3.55, z: 10.1, poleH: 3.86, mount: [6.2, 10.1] },
    { code: '2.1', x: -3.55, z: -10.1, poleH: 3.86, rotY: Math.PI, mount: [-6.2, -10.1] }],
  peds: [
    { x: -6.0, z: -9.0, rotY: Math.PI, walk: [0, 1.25], look: { top: 0x3d5a80 } },
    { x: -7.0, z: -10.5, rotY: Math.PI, walk: [0, 1.3], look: { top: 0xb5523b, h: 1.64 } }
  ],
  me: { path: LEFT_TURN, intro: [[0, 0], [3.5, 18], [7, 28]], answer: [[0, 28], [2, 38], [4.6, 42], [6, 47], [8, 60]], blink: 'left' },
  actors: [
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-1.75, -120], [-1.75, 150]], intro: [[0, 40], [7, 88]], answer: [[0, 88], [4, 125], [8, 160]] }
  ]
});
