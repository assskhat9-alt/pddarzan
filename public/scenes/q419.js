// Question 419: the exemption for residents does not apply to sign 3.1 "No entry" — they may reach home only from the other direction.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 419 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.1', x: 4.8, z: -5.5, size: 1.3 }],
  peds: [{ x: 6.2, z: 5, rotY: 0, look: { top: 0xe9c46a } }, { x: 6.8, z: 6, rotY: 0, look: { top: 0x264653, h: 1.6 } }, { x: -6.6, z: -7, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 46.8]], answer: [[0, 46.8], [2.5, 52.8], [8, 53]] },
  labels: [{ text: 'тек қарсы жақтан', pos: [1.5, 3.4, -10], from: 0.4, size: 1.0 }],
  badges: [{ ok: false, pos: [1.5, 2.4, -10], from: 0.4, to: 5, size: 1.1 }]
});
