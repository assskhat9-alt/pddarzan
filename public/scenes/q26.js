// Question 26: left turn on green. We give way to the oncoming car going straight (Rule 95) and to the
// pedestrians crossing the road we turn into. Answer clip: wait, let them pass, then turn.
import { driveScene } from './tpl-drive.js';

const LEFT_TURN = [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]];

export const build = driveScene({
  world: { type: 'junction', seed: 26 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 5.1, z: 10.1, poleH: 2.9, intro: 'green', mount: [5.6, 10.1] }, { x: -4.8, z: -6, intro: 'green' }],
  // as on real Kazakh junctions: ONE tall pole; the main-road sign fixed on the pole near its top,
  // the traffic light hung on the side of the same pole (road side), just below the sign
  signs: [{ code: '2.1', x: 5.6, z: 10.1, poleH: 4.0 }],
  peds: [
    { x: -6.0, z: -9.0, rotY: Math.PI, walk: [0, 1.25], look: { top: 0x3d5a80 } },
    { x: -7.0, z: -10.5, rotY: Math.PI, walk: [0, 1.3], look: { top: 0xb5523b, h: 1.64 } }
  ],
  me: { path: LEFT_TURN, intro: [[0, 0], [3.5, 20], [7, 33]], answer: [[0, 33], [2, 40], [4.6, 42], [6, 47], [8, 60]], blink: 'left' },
  actors: [
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-1.75, -120], [-1.75, 150]], intro: [[0, 40], [7, 88]], answer: [[0, 88], [4, 125], [8, 160]] }
  ]
});
