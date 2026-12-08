// Question 281: the car is leaving a filling station (adjacent territory) — it gives way to traffic on the road, so we pass first (Rule 49).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 281 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'gas', x: 12, z: -24 }],
  me: { path: [[1.45, 70], [1.45, -900]], intro: [[0, 0], [7, 62]], answer: [[0, 62], [7, 140]] },
  actors: [{ kind: 'car', color: 0xf2a30f, lights: true, path: [[11, -17], [6.4, -17], [3.0, -20], [1.7, -28], [1.7, -400]], intro: [[0, 0], [7, 3.6]], answer: [[0, 3.6], [4.5, 4], [7, 14]], blink: 'right' }],
  badges: [{ ok: true, pos: [1.45, 3.0, -30], from: 0.4, to: 3.5, size: 1.1 }]
});
