// Question 244: there is no dividing strip, only road markings — the road has a single carriageway.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'solid', seed: 244 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'guardrail', x: 8.4, z0: 200, z1: -500 }, { type: 'guardrail', x: -8.4, z0: 200, z1: -500 }],
  me: { path: [[1.75, 110], [1.75, -900]], intro: [[0, 0], [7, 100]], answer: [[0, 100], [7, 200]] },
  labels: [{ text: '1', pos: [0, 2.6, -40], from: 0.3, size: 2.0 }]
});
