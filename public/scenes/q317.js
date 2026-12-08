// Question 317: we approach the officer's left side with the right arm forward — a U-turn is allowed, giving way to the truck (Rule 33).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 317 },
  duration: 7, answerDuration: 10,
  props: [{ type: 'officer', x: -1.6, z: -1.2, rotY: Math.PI / 2 + 0.5, pose: 'forward' }],
  peds: [{ x: 12.5, z: -12, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.75, 55], [1.75, 14], [1.4, 9], [0, 6.6], [-1.4, 9], [-1.75, 14], [-1.75, 60], [-1.75, 300]], intro: [[0, 0], [3.5, 18], [7, 30]], answer: [[0, 30], [2, 38], [5.5, 38.4], [8, 54], [10, 74]], blink: 'left' },
  actors: [{ kind: 'semi', color: 0xf4f4f4, cab: 0xf4f4f4, lights: true, path: [[-150, 5.25], [150, 5.25]], intro: [[0, 100], [7, 141]], answer: [[0, 141], [3, 150], [6, 178], [10, 220]] }]
});
