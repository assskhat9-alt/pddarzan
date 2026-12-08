// Question 13: sign 5.38 "Residential zone" (as in the picture: we drive towards a T-junction, the sign
// stands on the right facing us, a children's playground behind the junction). Up to 20 km/h is allowed;
// through traffic and driving lessons are not. Answer clip: we turn right into the zone at 20 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, noAhead: true, seed: 13 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.38', x: 4.7, z: 9, rotY: 0, size: 0.85 }],
  props: [{ type: 'playground', x: 1, z: -17, scale: 1.3 }],
  peds: [
    { x: -3, z: -15.5, rotY: 0.4, look: { top: 0xe58e26, h: 1.2 } },
    { x: 2.5, z: -16, rotY: -0.6, walk: [0.4, 0], look: { top: 0x6a4c93, h: 1.15 } },
    { x: 6.5, z: -20, rotY: 2.6, look: { top: 0x2a9d8f, h: 1.25 } },
    { x: -6.5, z: -21.6, rotY: 0, look: { top: 0xd1495b, h: 1.1 } },
    { x: 8.5, z: -13.2, rotY: -1.2, look: { top: 0x3d5a80 } }
  ],
  me: {
    path: [[1.4, 50], [1.4, 12], [1.9, 6], [4.5, 2.2], [9, 1.4], [30, 1.4], [200, 1.4]],
    intro: [[0, 0], [3.5, 22], [7, 34]],
    answer: [[0, 34], [2, 41], [4, 52], [8, 74]],
    blink: { intro: 'right', answer: [[0, 'right'], [3, null]] }
  }
});
