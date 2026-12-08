// Question 237: sign 1.6 warns of an equal crossroads — overtaking the truck is allowed only if we finish before the junction (Rule 81(2)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, main: { lanes: 1, laneW: 3.6, center: 'dashed' }, seed: 237 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.6', x: 5.6, z: 74, size: 1.1 }],
  me: { path: [[1.5, 130], [1.5, 88], [-1.7, 74], [-1.7, 46], [1.5, 30], [1.5, -400]], intro: [[0, 0], [3.5, 24], [7, 43.8]], answer: [[0, 43.8], [2, 56], [5, 91], [7, 105], [9, 116]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [3.5, 'right'], [6.5, null]] } },
  actors: [{ kind: 'truck', color: 0xf4f4f4, cab: 0xf4f4f4, path: [[1.8, 110], [1.8, -400]], intro: [[0, 0], [7, 38]], answer: [[0, 38], [9, 70]] }]
});
