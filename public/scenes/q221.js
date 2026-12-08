// Question 221: each lane has its own signal: green over the bus and the truck lanes, red over the car lane — only the bus and the truck may go (Rule 24).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up', 'up', 'up'], laneW: 3.5, center: 'solid', city: true, seed: 221 },
  duration: 7, answerDuration: 8,
  gantries: [{ z: 8, x0: -4, x1: 7.4, items: [] }],
  lights: [{ x: -1.75, z: 8, y: 2.0, poleH: 0.2, scale: 1.5, intro: 'green' }, { x: 1.75, z: 8, y: 2.0, poleH: 0.2, scale: 1.5, intro: 'green' }, { x: 5.25, z: 8, y: 2.0, poleH: 0.2, scale: 1.5, intro: 'red' }],
  me: { path: [[1.75, 80], [1.75, -900]], intro: [[0, 0], [7, 52]], answer: [[0, 52], [2, 53.5], [8, 92]] },
  actors: [
    { kind: 'coach', color: 0xf2f2f2, path: [[-1.75, -3], [-1.75, -900]], intro: [[0, 0]], answer: [[0, 0], [1, 1], [8, 70]], blink: 'left' },
    { kind: 'dump', color: 0xe8681a, cab: 0xe8681a, path: [[1.75, -2], [1.75, -900]], intro: [[0, 0]], answer: [[0, 0], [1, 1], [8, 66]] },
    { kind: 'car', color: 0x1f5fd1, path: [[5.25, -4], [5.25, -900]], intro: [[0, 0]], answer: [[0, 0]], blink: 'right' }
  ],
  badges: [{ ok: false, actor: 2, h: 2.8, from: 0.5, size: 1.1 }]
});
