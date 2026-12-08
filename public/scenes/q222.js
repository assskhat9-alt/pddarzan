// Question 222: the yellow car stops beside the kerb parking; the line next to it on our side is broken (1.11), so the 3 m rule for a solid line does not apply — stopping is allowed.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 4.0, center: '11theirs', city: true, seed: 222 },
  duration: 7, answerDuration: 8,
  arrows: [{ path: [[0.35, -2], [3.85, -2]], color: 'yellow', width: 0.5 }],
  labels: [{ text: '4 м', pos: [2.1, 0.9, -2], phase: 'both', size: 0.6 }],
  peds: [{ x: 1.7, z: -13.5, rotY: 0, look: { top: 0xe9ecef, bottom: 0x24252a } }],
  me: { path: [[1.4, 70], [1.4, 18], [-0.4, 8], [-0.4, -26], [1.8, -40], [1.8, -300]], intro: [[0, 0], [7, 60]], answer: [[0, 60], [3, 74], [8, 122]], blink: { intro: [[5, 'left']], answer: [[0, 'left'], [4, null]] } },
  actors: [
    { kind: 'taxi', color: 0xf2c230, path: [[3.0, -14], [3.0, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' },
    { kind: 'car', color: 0xb5401c, y: 0.12, path: [[5.1, -8], [5.1, -300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: true, actor: 0, h: 2.8, from: 0.4, size: 1.1 }]
});
