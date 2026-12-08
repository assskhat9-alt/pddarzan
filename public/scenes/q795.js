// Question 795: the traffic lights are working, so we obey them, not the priority signs: on red we stop even on the main road (Rule 37).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 795 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '2.1', x: 4.8, z: 11, size: 1.2 }],
  lights: [{ x: 4.8, z: 6.6, intro: [[0, 'green'], [3, 'yellow'], [4.5, 'red']], answer: [[0, 'red'], [4.5, 'green']] }, { x: -4.8, z: -6, intro: [[0, 'green'], [3, 'yellow'], [4.5, 'red']], answer: [[0, 'red'], [4.5, 'green']] }],
  peds: [{ x: -7.2, z: 10, rotY: 0.6, look: { top: 0xf1faee } }, { x: -7.8, z: 12, rotY: 2.8, look: { top: 0x264653 } }],
  me: { path: [[1.6, 60], [1.6, -300]], intro: [[0, 0], [4, 34], [7, 44]], answer: [[0, 44], [2, 45.6], [4.6, 45.7], [8, 80]] },
  actors: [{ kind: 'police', path: [[60, -1.75], [-300, -1.75]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [3, 80], [8, 140]], beacon: 'blue' }],
  labels: [{ text: 'бағдаршамға бағынамыз', pos: [1.6, 3.4, -6], from: 0.3, size: 1.4 }]
});
