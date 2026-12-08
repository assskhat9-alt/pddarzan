// Question 210: (side view) a police car with beacons and siren catches up with the blue car in its lane — the blue car moves into the right lane (Rule 41).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 210 },
  duration: 6, answerDuration: 8,
  view: { follow: 0, offset: [-12, 7, 17], fov: 46 },
  actors: [
    { kind: 'police', beacon: 'blue', lights: true, path: [[1.75, 90], [1.75, -900]], intro: [[0, 0], [6, 66]], answer: [[0, 66], [3, 94], [8, 164]] },
    { kind: 'car', color: 0x1f5fd1, path: [[1.75, 76], [1.75, 6], [5.25, -22], [5.25, -900]], intro: [[0, 0], [6, 62]], answer: [[0, 62], [2, 78], [4.5, 106], [8, 138]], blink: { answer: [[0, 'right'], [4.5, null]] } },
    { kind: 'bus', color: 0xf2c230, path: [[5.25, 94], [5.25, -900]], intro: [[0, 0], [6, 62]], answer: [[0, 62], [8, 122]] }
  ]
});
