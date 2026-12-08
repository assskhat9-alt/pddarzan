// Question 168: stopping on a bridge is prohibited when there are fewer than three lanes in our direction (Rule 87(3)).
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, seed: 168 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'guardrail', x: 7.4, z0: 200, z1: -400 }, { type: 'guardrail', x: -7.4, z0: 200, z1: -400 }],
  peds: [{ x: 6.4, z: -14, rotY: -Math.PI / 2, look: { top: 0x111111, bottom: 0x2b2b30 } }],
  me: { path: [[4.9, 90], [4.9, -900]], intro: [[0, 0], [7, 88]], answer: [[0, 88], [7, 140]], blink: { intro: [[4, 'right']], answer: [[0, 'right'], [0.8, null]] } },
  actors: [{ kind: 'suv', color: 0xc9ccd1, path: [[1.75, 60], [1.75, -900]], intro: [[0, 0], [7, 68]], answer: [[0, 68], [7, 130]] }],
  badges: [{ ok: false, pos: [5.6, 1.8, -12], from: 0.3, to: 3, size: 1.2 }]
});
