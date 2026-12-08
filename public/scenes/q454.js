// Question 454: the place is under an overpass — stopping there is prohibited (Rule 87(3)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 454 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'overpass', z: -12, half: 7.6 }],
  arrows: [{ path: [[4.9, 14], [5.2, 6], [6.0, -2], [6.0, -10]], color: 'green' }],
  me: { path: [[4.9, 70], [4.9, -400]], intro: [[0, 0], [7, 50]], answer: [[0, 50], [7, 100]], blink: { intro: [[4, 'right']], answer: [[0, null]] } },
  actors: [{ kind: 'truck', color: 0x1f5fa8, cab: 0x1f5fa8, lights: true, path: [[-1.75, -400], [-1.75, 400]], intro: [[0, 385], [7, 392]], answer: [[0, 392], [7, 440]] }],
  badges: [{ ok: false, pos: [6.0, 2.2, -8], from: 0.3, to: 4.5, size: 1.1 }]
});
