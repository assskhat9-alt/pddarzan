// Question 353: our light is green; going straight we give way to nobody — the oncoming car turning left yields to us and the side road waits.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 353 },
  duration: 7, answerDuration: 8,
  lights: [{ x: 4.8, z: 5.4, intro: 'green' }, { x: -4.8, z: -6, intro: 'green' }, { x: 6.1, z: -4.8, rotY: Math.PI / 2, intro: 'red' }],
  signs: [{ code: '2.4', plates: ['7.13-up-right'], x: 6.2, z: 8, size: 0.9 }],
  me: { path: [[1.5, 55], [1.5, -300]], intro: [[0, 0], [3.5, 28], [7, 44]], answer: [[0, 44], [3, 60], [8, 94]] },
  actors: [
    { kind: 'car', color: 0x1f5fd1, lights: true, path: [[-1.75, -150], [-1.75, -10], [-1.2, -4], [1.6, 0.9], [12, 1.75], [150, 1.75]], intro: [[0, 100], [7, 139]], answer: [[0, 139], [3.5, 139.4], [6, 152], [8, 172]], blink: 'left' },
    { kind: 'suv', color: 0xf2f2f2, lights: true, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 140]], answer: [[0, 140], [8, 140.3]] }
  ],
  badges: [{ ok: true, pos: [1.5, 2.8, -12], from: 0.3, to: 3.5, size: 1.1 }]
});
