// Question 26: left turn on green. We give way to the oncoming car going straight (Rule 95) and to the
// pedestrians crossing the road we turn into. Answer clip: wait, let them pass, then turn.
import { driveScene } from './tpl-drive.js';

const LEFT_TURN = [[1.4, 55], [1.4, 14], [1.3, 6], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]];

export const build = driveScene({
  world: { type: 'junction', seed: 26 },
  duration: 7, answerDuration: 8,
  // Installation as on Marat's reference photo: ONE tall grey pole at the right corner;
  //  - large light on the LEFT side of the pole at mid height (on a short bracket), facing us, turned slightly;
  //  - smaller light higher and further LEFT on its own short horizontal bracket;
  //  - blue lane-direction board at the top, extending to the LEFT, above the small light;
  //  - yellow main-road diamond on a short bracket on the RIGHT side of the pole, upper section.
  props: [{ type: 'pole', x: 6.0, z: 10.1, h: 6.0 }],
  lights: [
    { x: 5.45, z: 10.1, poleH: 2.1, scale: 1.12, rotY: 0.12, intro: 'green', mount: [6.0, 10.1] },
    { x: 3.85, z: 10.1, poleH: 3.45, scale: 0.85, intro: 'green', mount: [6.0, 10.1] },
    { x: -4.8, z: -6, intro: 'green' }
  ],
  signs: [
    { code: '5.8.1.three', x: 4.45, z: 10.05, poleH: 4.0, size: 1.3, mount: [6.0, 10.1] },
    { code: '2.1', x: 6.75, z: 10.1, poleH: 3.55, rotY: -0.12, mount: [6.0, 10.1] }
  ],
  peds: [
    { x: -6.0, z: -9.0, rotY: Math.PI, walk: [0, 1.25], look: { top: 0x3d5a80 } },
    { x: -7.0, z: -10.5, rotY: Math.PI, walk: [0, 1.3], look: { top: 0xb5523b, h: 1.64 } }
  ],
  me: { path: LEFT_TURN, intro: [[0, 0], [3.5, 19], [7, 29]], answer: [[0, 29], [2, 39], [4.6, 42], [6, 47], [8, 60]], blink: 'left' },
  actors: [
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[-1.75, -120], [-1.75, 150]], intro: [[0, 40], [7, 88]], answer: [[0, 88], [4, 125], [8, 160]] }
  ]
});
