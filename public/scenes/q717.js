// Question 717: a blind pedestrian with a white cane is crossing: we give way to him (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', city: true, seed: 717 },
  duration: 7, answerDuration: 9,
  peds: [{ x: 7.4, z: -12, rotY: Math.PI / 2, walk: [-0.68, 0], look: { top: 0xe0e0e0 } }],
  arrows: [{ path: [[6.4, -12], [-5, -12]], color: 'yellow' }],
  me: { path: [[1.8, 70], [1.8, -400]], intro: [[0, 0], [5, 56], [7, 66]], answer: [[0, 66], [2.2, 73], [6, 73.1], [9, 96]] },
  labels: [{ text: 'ақ таяқты жаяу жүргінші', pos: [2, 3.0, -16], from: 0.3, size: 1.3 }]
});
