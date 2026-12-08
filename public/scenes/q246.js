// Question 246: sign 1.20 only warns of a crossing ahead; outside town a U-turn here is allowed only if the road is visible for at least 100 m (Rule 58(5)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 246 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.20', x: 5.2, z: -6, size: 1.1 }],
  arrows: [{ path: [[1.6, 16], [2.4, 6], [1.4, -1], [-0.6, -3.4], [-2.4, -1], [-2.4, 8]], color: 'yellow' }],
  labels: [{ text: '≥ 100 м', pos: [0, 2.6, -30], from: 0.3, size: 1.6 }],
  me: { path: [[1.45, 70], [1.45, 12], [2.4, 4], [1.6, -3], [-0.6, -5.6], [-2.6, -3.5], [-2.4, 4], [-2.2, 30], [-2.2, 300]], intro: [[0, 0], [3.5, 30], [7, 60.2]], answer: [[0, 60.2], [2, 63.76], [5, 70], [8, 92]], blink: 'left' }
});
