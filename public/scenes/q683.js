// Question 683: leaving the town does not raise the limit for people carried in a truck body: ≤ 60 км/сағ (Rule 75).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'up'], laneW: 3.6, center: 'dashed', seed: 683 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'townend', arg: 'АЛМАТЫ', x: 5.6, z: -12, size: 2.0 }],
  me: { path: [[1.8, 110], [1.8, -900]], intro: [[0, 0], [7, 113.8]], answer: [[0, 113.8], [7, 180]] },
  actors: [
    { kind: 'bus', color: 0xe8f0ea, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 340], [7, 400]], answer: [[0, 400], [7, 480]] },
    { kind: 'bus', color: 0xc2185b, lights: true, path: [[-1.8, -600], [-1.8, 400]], intro: [[0, 420], [7, 480]], answer: [[0, 480], [7, 560]] }
  ],
  labels: [{ text: 'шанақта адам: ≤ 60 км/сағ', pos: [1, 3.0, -60], from: 0.4, size: 1.8 }]
});
