// Question 360: its lane is not right-turn only — the dark car may wait for the main green and then go straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', main: { lanes: 2, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 360 },
  duration: 6, answerDuration: 8,
  view: { look: [3, 0, 18], offset: [-9, 12, 22], fov: 48 },
  props: [{ type: 'lanearrow', x: 5.25, z: 26, dirs: 'SR' }, { type: 'lanearrow', x: 1.75, z: 26, dirs: 'S' }],
  lights: [{ x: 8.4, z: 9.8, arrow: true, intro: 'red', arrowIntro: true, answer: [[0, 'red'], [3, 'redyellow'], [3.8, 'green']], arrowAnswer: [[0, true], [3, false]] }],
  actors: [
    { kind: 'hatch', color: 0x15181d, path: [[5.25, 21], [5.25, -300]], intro: [[0, 0]], answer: [[0, 0], [4, 0], [5, 2], [8, 34]], blink: null },
    { kind: 'car', color: 0x1f5fd1, path: [[1.75, 21], [1.75, -300]], intro: [[0, 0]], answer: [[0, 0]], blink: null }
  ],
  badges: [{ ok: true, pos: [5.25, 2.8, -8], from: 4, size: 1.1 }]
});
