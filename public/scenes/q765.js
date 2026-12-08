// Question 765: the grey car's driver holds his left arm straight out: he is going to turn left (or make a U-turn) (Rule 47).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, seed: 765 },
  duration: 7, answerDuration: 8,
  me: { path: [[1.75, 70], [1.75, -300]], intro: [[0, 0], [7, 42]], answer: [[0, 42], [3, 50], [5, 51], [8, 70]] },
  actors: [
    { kind: 'car', color: 0x8d9399, path: [[1.75, 58], [1.75, 8], [1.2, 3], [-2, 0.5], [-12, -1.75], [-300, -1.75]], intro: [[0, 14], [7, 46]], answer: [[0, 46], [3, 52], [8, 82]], hand: { intro: true, answer: [[0, true], [4, false]] }, handSide: true },
    { kind: 'hatch', color: 0xd62828, path: [[-40, 1.75], [-12, 1.75], [300, 1.75]], intro: [[0, 0], [5, 24], [7, 26]], answer: [[0, 26], [8, 26.1]] }
  ],
  labels: [{ text: 'солға бұрылады', pos: [-2, 3.2, -2], from: 0.3, size: 1.4 }]
});
