// Question 502: the main green has a contour arrow straight ahead and the side sections are off — only straight on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, zebra: false, seed: 502 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 3, x0: -3, x1: 8, items: [] }],
  lights: [{ x: 1.75, z: 3.2, y: 2.9, poleH: 0.2, scale: 1.5, intro: 'green', arrow: true, arrowIntro: false, answer: 'green', arrowAnswer: false }],
  labels: [{ text: 'тек тура', pos: [1.75, 5.6, -6], from: 0.2, size: 0.9 }],
  me: { path: [[1.75, 62], [1.75, -300]], intro: [[0, 0], [3.5, 24], [7, 36]], answer: [[0, 36], [3, 52], [8, 90]] },
  actors: [{ kind: 'van', color: 0xf4f4f4, path: [[5.25, -12], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0], [8, 60]] }],
  badges: [{ ok: true, pos: [1.75, 2.8, -15], from: 0.3, to: 4, size: 1.0 }, { ok: false, pos: [-9, 2.4, -1.75], from: 0.5, to: 5, size: 0.9 }, { ok: false, pos: [13, 2.4, 5.25], from: 0.5, to: 5, size: 0.9 }]
});
