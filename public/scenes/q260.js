// Question 260: (side view) the warning triangle goes far enough back to warn other drivers in time in the actual conditions (Rule 45).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: 'dashed', seed: 260 },
  duration: 6, answerDuration: 7,
  view: { look: [0.5, 0, 6], offset: [-8, 5, -17], fov: 46 },
  props: [{ type: 'triangle', x: 1.8, z: 20 }],
  peds: [{ x: 0.2, z: -2.6, rotY: 2.6, look: { top: 0xcfc8b8, bottom: 0x3b4a63 } }],
  actors: [{ kind: 'hatch', color: 0x5d7fa8, path: [[1.9, 0], [1.9, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  labels: [{ text: 'дер кезінде ескертетін қашықтық', pos: [0.5, 2.6, 11], from: 0.3, size: 1.3 }],
  badges: [{ ok: true, pos: [1.8, 1.6, 20], from: 0.3, size: 0.9 }]
});
