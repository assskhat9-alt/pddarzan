// Question 245: the motorcyclist holds the left arm straight out — signalling a left turn or a U-turn (Rule 48).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, seed: 245 },
  duration: 7, answerDuration: 8,
  peds: [{ x: 6.0, z: -9, rotY: 0, look: { top: 0xffffff } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 22], [7, 36]], answer: [[0, 36], [3, 39], [5, 40], [8, 56]] },
  actors: [
    { kind: 'moto', color: 0x7a1010, handSide: true, hand: { intro: true, answer: [[0, true], [4, false]] }, path: [[1.9, 48], [1.9, 8], [1.2, 3], [-2, 0.2], [-12, -1.75], [-300, -1.75]], intro: [[0, 20], [3.5, 30], [7, 36]], answer: [[0, 36], [3, 43], [8, 72]] },
    { kind: 'car', color: 0xf2f2f2, path: [[-150, 1.75], [150, 1.75]], intro: [[0, 137]], answer: [[0, 137]] }
  ]
});
