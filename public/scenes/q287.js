// Question 287: (side view) outside town only car "A", on the right-hand shoulder, stopped correctly; "B" stands on the carriageway and "C" on the left side.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up'], laneW: 3.8, center: 'dashed', seed: 287 },
  duration: 6, answerDuration: 7,
  view: { look: [3.2, 0, -2], offset: [-17, 10, 9], fov: 46 },
  actors: [
    { kind: 'suv', color: 0xa7adb3, path: [[5.0, -14], [5.0, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'hatch', color: 0xd62828, path: [[2.5, -2], [2.5, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'car', color: 0xf2f2f2, path: [[3.9, 10], [3.9, 300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  labels: [{ text: 'А', pos: [5.0, 3.0, -14], phase: 'both', size: 1.5 }, { text: 'В', pos: [2.5, 3.0, -2], phase: 'both', size: 1.5 }, { text: 'С', pos: [3.9, 3.0, 10], phase: 'both', size: 1.5 }],
  badges: [{ ok: true, pos: [5.0, 4.6, -14], from: 0.3, size: 1.2 }, { ok: false, pos: [2.5, 4.6, -2], from: 0.3, size: 1.2 }, { ok: false, pos: [3.9, 4.6, 10], from: 0.3, size: 1.2 }]
});
