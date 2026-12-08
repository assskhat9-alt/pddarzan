// Question 35: sign 3.24 "50" with plate 7.16 "Wet surface" — the limit applies only while the road is wet.
// The road here is wet, so the answer clip slows us from 70 to 50 km/h.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, wet: true, seed: 35 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '3.24', arg: '50', plates: ['7.16'], x: 5.4, z: -8, size: 0.8 }],
  me: { path: [[1.45, 150], [1.45, -900]], intro: [[0, 0], [7, 150]], answer: [[0, 150], [2, 169], [4, 198], [8, 253]] },
  actors: [
    { kind: 'car', color: 0x34495e, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 200], [7, 330]], answer: [[0, 330], [8, 440]] }
  ]
});
