// Question 682: end of the built-up area; people carried in a truck body: ≤ 60 км/сағ on any road (Rule 75).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['down', 'down', 'up', 'up'], laneW: 3.6, center: 'double', seed: 682 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'townend', arg: 'АЛМАТЫ', x: 9.2, z: -10, size: 2.0 }],
  me: { path: [[1.8, 110], [1.8, -900]], intro: [[0, 0], [7, 109.2]], answer: [[0, 109.2], [7, 180]] },
  actors: [{ kind: 'bus', color: 0x2a9d8f, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 300], [7, 370]], answer: [[0, 370], [7, 450]] }],
  labels: [{ text: 'шанақта адам: ≤ 60 км/сағ', pos: [1, 3.0, -60], from: 0.4, size: 1.8 }]
});
