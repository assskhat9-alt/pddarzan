// Question 746: overtaking before an unregulated crossing is allowed only while nobody is on the crossing; here it is empty, so we overtake (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 746 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '5.19.1', x: 4.8, z: -40, size: 2.8 }, { code: '5.19.1', x: -4.8, z: -44, rotY: Math.PI, size: 2.8 }],
  props: [{ type: 'zebra', z: -42, x0: -3.8, x1: 3.8 }],
  peds: [{ x: -6.6, z: -38, rotY: 1.2, look: { top: 0xf1faee } }, { x: -7.6, z: -35, rotY: 0.4, look: { top: 0x2a9d8f } }],
  me: { path: [[1.9, 90], [1.9, 26], [-2.2, 10], [-2.2, -12], [1.9, -28], [1.9, -400]], intro: [[0, 0], [7, 79.4]], answer: [[0, 79.4], [8, 180]], blink: { intro: [[5, 'left']], answer: [[0, 'left'], [1.6, null], [3.2, 'right'], [5, null]] } },
  actors: [{ kind: 'van', color: 0xf4f4f4, path: [[1.9, 46], [1.9, -400]], intro: [[0, 0], [7, 38]], answer: [[0, 38], [8, 90]] }],
  labels: [{ text: 'өткелде адам жоқ', pos: [0, 3.0, -48], from: 0.3, to: 4, size: 1.3 }]
});
