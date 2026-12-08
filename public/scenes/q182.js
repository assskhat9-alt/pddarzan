// Question 182 (side view): after a forced stop in town the warning triangle goes at least 15 m behind the car.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, city: true, seed: 182 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [-7, 6, 16], fov: 46 },
  props: [{ type: 'triangle', x: 1.8, z: 15 }],
  labels: [{ text: '15 м', pos: [0.2, 1.4, 7.5], phase: 'both', size: 0.6 }],
  actors: [{ kind: 'car', color: 0xe9ecef, path: [[1.8, 0], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  badges: [{ ok: true, pos: [1.8, 1.6, 15], from: 0.3, size: 0.9 }]
});
