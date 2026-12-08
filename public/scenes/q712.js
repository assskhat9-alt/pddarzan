// Question 712: a bus with the "Children" plate and a flashing beacon stands at the kerb: we slow down so that we can stop and let the children cross if needed (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down', 'down'], laneW: 3.75, center: 'solid', city: true, seed: 712 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.6, z: -24, rotY: 3.4, look: { top: 0xf2c200 } }, { x: 7.2, z: -26, rotY: 3.0, look: { top: 0x3a86ff } }, { x: 6.9, z: -40, rotY: 0, look: { top: 0xe76f51 } }],
  me: { path: [[0, 90], [0, -400]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [3, 104], [8, 128]] },
  actors: [{ kind: 'bus', color: 0x3c9a4a, kids: true, beacon: 'orange', path: [[4.3, -28], [4.3, -400]], intro: [[0, 0]], answer: [[0, 0]], blink: 'hazard' }],
  labels: [{ text: 'жылдамдықты азайту', pos: [0, 3.2, -40], from: 0.3, to: 3, size: 1.5 }]
});
