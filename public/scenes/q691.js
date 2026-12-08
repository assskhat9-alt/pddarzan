// Question 691: a tall truck stopped here may hide the road sign from other drivers: stopping is allowed only if the sign stays visible (Rule 87).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up'], laneW: 3.6, center: 'dashed', seed: 691 },
  duration: 6, answerDuration: 7,
  view: { offset: [-3, 15, 18], look: [3, 0, -6], fov: 46 },
  signs: [{ code: '3.24', arg: '50', x: 4.8, z: -14, size: 1.4 }],
  actors: [
    { kind: 'semi', color: 0xd62828, path: [[1.8, 60], [1.8, 20], [2.6, 10], [2.7, -2], [2.7, -4]], intro: [[0, 0], [6, 58]], answer: [[0, 58], [7, 58]],
      blink: { intro: [[3, 'right'], [5.8, 'hazard']], answer: [[0, 'hazard']] } }],
  labels: [{ text: 'белгі көрінуі тиіс', pos: [4.8, 4.2, -14], answer: true, from: 0.5, size: 1.2 }]
});
