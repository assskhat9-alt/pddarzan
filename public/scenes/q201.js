// Question 201: the driver ahead holds the left arm straight out — signal for a left turn or U-turn.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 201 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 5.4, z: 14, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  signs: [{ code: '2.1', x: 4.6, z: 9, size: 0.9 }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 20], [7, 42.6]], answer: [[0, 42.6], [3, 43.71], [5, 43.9], [8, 50]] },
  actors: [{ kind: 'car', color: 0xa7adb3, path: [[1.75, 48], [1.75, 8], [1.2, 3], [-2, 0.5], [-12, -1.75], [-300, -1.75]], intro: [[0, 14], [3.5, 26], [7, 33]], answer: [[0, 33], [3, 38.5], [5, 39], [8, 62]], hand: { intro: true, answer: [[0, true], [5, false]] }, handSide: true, blink: { answer: [[0, 'left']] } },
    { kind: 'bus', color: 0x2e6fd1, lights: true, path: [[-1.75, -200], [-1.75, 200]], intro: [[0, 110], [7, 168]], answer: [[0, 168], [8, 240]] }]
});
