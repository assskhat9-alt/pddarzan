// Question 528: sign 3.2 does not apply to route vehicles and to vehicles of residents and workers of the zone.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 528 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.2', x: 4.8, z: -5.5, size: 1.3 }],
  peds: [{ x: 6.2, z: 5, rotY: 0, look: { top: 0xe9c46a } }, { x: -6.6, z: -7, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 46.8]], answer: [[0, 46.8], [3, 60], [8, 96]] },
  labels: [{ text: 'тұрғындар мен маршрутты көлікке рұқсат', pos: [1.5, 3.4, -10], from: 0.4, size: 0.9 }],
  badges: [{ ok: true, pos: [1.5, 2.4, -10], from: 0.4, to: 5, size: 1.1 }]
});
