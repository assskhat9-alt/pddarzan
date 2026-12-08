// Question 325: in the zone of this sign parking is prohibited.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.8, center: 'dashed', city: true, seed: 325 },
  duration: 7, answerDuration: 7,
  signs: [{ code: '3.27', x: 5.4, z: -6, size: 1.3 }],
  me: { path: [[1.45, 80], [1.45, -400]], intro: [[0, 0], [7, 78]], answer: [[0, 78], [7, 116]] },
  actors: [{ kind: 'taxi', color: 0xf2c230, lights: true, path: [[-1.9, -400], [-1.9, 400]], intro: [[0, 330], [7, 362]], answer: [[0, 362], [7, 430]] }],
  labels: [{ text: 'тұрақ тыйым салынады', pos: [2.5, 3.0, -24], from: 0.4, size: 1.2 }],
  badges: [{ ok: false, pos: [3.0, 2.2, -14], from: 0.3, to: 4.5, size: 1.1 }]
});
