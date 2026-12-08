// Question 232: (side view) the bus stands right before the pedestrian crossing (less than 5 m) — violation; the red car is 15 m from the junction — also a violation (less than 30 m).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, lamps: false, seed: 232 },
  duration: 6, answerDuration: 7,
  view: { offset: [-17, 14, -22], look: [0, 0, 20], fov: 48 },
  props: [{ type: 'zebra', z: 22, x0: -3.6, x1: 3.6 }],
  peds: [{ x: 6.0, z: 24, rotY: Math.PI / 2, look: { top: 0x222222 } }, { x: 6.8, z: 25, rotY: Math.PI / 2, look: { top: 0xc1121f, h: 1.62 } }],
  arrows: [
    { path: [[-3.4, 3.8], [3.4, 3.8]], color: 'yellow', width: 0.2 },
    { path: [[3.2, 31], [3.2, 4.4]], color: 'yellow', width: 0.22, hideAt: 99 },
    { path: [[-0.5, 12.5], [-0.5, 4.4]], color: 'yellow', width: 0.22, hideAt: 99 }
  ],
  labels: [{ text: '30 м', pos: [4.2, 1.2, 13], phase: 'both', size: 1.8 }, { text: '15 м', pos: [-1.4, 1.2, 9], phase: 'both', size: 1.8 }],
  actors: [
    { kind: 'coach', color: 0xf2f2f2, path: [[1.8, 31], [1.8, -300]], intro: [[0, 0]], answer: [[0, 0]] },
    { kind: 'hatch', color: 0xd62828, path: [[-1.8, 15], [-1.8, 300]], intro: [[0, 0]], answer: [[0, 0]] }
  ],
  badges: [{ ok: false, actor: 0, h: 4.8, from: 0.4, size: 1.1 }, { ok: false, actor: 1, h: 3.2, from: 0.4, size: 1.0 }]
});
