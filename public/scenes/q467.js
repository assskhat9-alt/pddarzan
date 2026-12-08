// Question 467: sign 1.6 warns of an equal crossroads — overtaking is allowed only if it is finished before the junction.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, sidewalks: false, lamps: false, main: { lanes: 1, laneW: 3.6, center: 'dashed' }, seed: 467 },
  duration: 7, answerDuration: 9,
  signs: [{ code: '1.6', plates: [{ code: 'text', arg: '200 м' }], x: 5.6, z: 74, size: 1.2 }],
  me: { path: [[1.5, 130], [1.5, 88], [-1.7, 74], [-1.7, 46], [1.5, 30], [1.5, -400]], intro: [[0, 0], [3.5, 24], [7, 43.8]], answer: [[0, 43.8], [2, 56], [5, 91], [7, 105], [9, 116]], blink: { intro: [[3, 'left']], answer: [[0, 'left'], [3.5, 'right'], [6.5, null]] } },
  actors: [{ kind: 'bus', color: 0xc23b78, path: [[1.8, 110], [1.8, -400]], intro: [[0, 0], [7, 38]], answer: [[0, 38], [9, 70]] }]
});
