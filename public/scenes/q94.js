// Question 94: the "Dangerous curve" sign warns about the bend but does not forbid turning left onto the
// adjoining road. Answer clip: we turn left.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, buildings: false, sidewalks: false, lamps: false, stopLines: false, seed: 94 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.11.2', x: 4.6, z: 9, size: 0.9 }],
  me: {
    path: [[1.4, 70], [1.4, 12], [1.3, 5], [0.4, 0.5], [-3, -1.3], [-9, -1.4], [-60, -1.4], [-250, -1.4]],
    intro: [[0, 0], [3.5, 30], [7, 52.6]], answer: [[0, 52.6], [2, 58], [4, 68], [8, 92]], blink: { intro: [[3, 'left']], answer: 'left' }
  }
});
