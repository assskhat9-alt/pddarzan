// Question 431: the right lane marked "A" is reserved for route and other public transport moving with the general flow.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', city: true, seed: 431 },
  duration: 7, answerDuration: 7,
  props: [{ type: 'yellowline', x: 7.0, z0: 200, z1: -400 }],
  labels: [{ text: 'А', pos: [5.4, 0.8, -6], phase: 'both', size: 1.6 }, { text: 'тек қоғамдық көлік', pos: [5.4, 3.2, -22], from: 0.4, size: 1.3 }],
  me: { path: [[1.8, 100], [1.8, -900]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [7, 160]] },
  actors: [{ kind: 'bus', color: 0x2a9d8f, path: [[5.4, 92], [5.4, -900]], intro: [[0, 0], [7, 106]], answer: [[0, 106], [7, 196]] },
    { kind: 'car', color: 0xd62828, lights: true, path: [[-5.4, -300], [-5.4, 300]], intro: [[0, 190], [7, 276]], answer: [[0, 276], [7, 376]] }]
});
