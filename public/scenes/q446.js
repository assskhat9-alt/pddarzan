// Question 446: sign 1.14 does not forbid overtaking by itself — it is banned only at the end of the climb, where visibility is limited (Rule 81(6)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 446 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '1.14', x: 5.2, z: -4, size: 1.4 }],
  me: { path: [[1.45, 90], [1.45, -500]], intro: [[0, 0], [7, 85.8]], answer: [[0, 85.8], [7, 108]], blink: { intro: [[4, 'left']], answer: [[0, null]] } },
  actors: [{ kind: 'bus', color: 0xc23b78, path: [[1.7, 8], [1.7, -500]], intro: [[0, 0], [7, 24]], answer: [[0, 24], [7, 66]] }],
  labels: [{ text: 'тек өрдің соңында тыйым салынады', pos: [0, 3.4, -50], from: 0.4, size: 1.5 }]
});
