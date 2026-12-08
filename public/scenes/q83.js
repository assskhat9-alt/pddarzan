// Question 83: the main road (2.1 + 7.13) turns left; we drive straight on. As given by the exam answer
// we give way to nobody here; the truck and the car wait. (Explanation text gives the details.)
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', seed: 83 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', plates: ['7.13-left'], x: 4.6, z: 11.5 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 26], [7, 44]], answer: [[0, 44], [3, 58], [8, 92]] },
  actors: [
    { kind: 'semi', color: 0xd9d9d9, cab: 0x22313f, lights: true, path: [[-1.75, -150], [-1.75, 150]], intro: [[0, 104], [7, 127]], answer: [[0, 127], [5, 128], [8, 145]] },
    { kind: 'car', color: 0x2f6fd8, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 110], [7, 135]], answer: [[0, 135], [5.5, 136], [8, 140]] }
  ]
});
