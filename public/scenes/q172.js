// Question 172: the lane arrow (1.18) on our middle lane allows only straight on.
import { driveScene } from './tpl-drive.js';
export const build = driveScene({
  world: { type: 'junction', main: { lanes: 3, laneW: 3.5, center: 'double' }, cross: { lanes: 2, laneW: 3.5, center: 'double' }, seed: 172 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'lanearrow', x: 1.75, z: 22, dirs: 'SL' }, { type: 'lanearrow', x: 5.25, z: 22, dirs: 'S' }, { type: 'lanearrow', x: 8.75, z: 22, dirs: 'SR' }],
  lights: [{ x: 11.8, z: 14.6, intro: 'green' }, { x: -11.8, z: -9, intro: 'green' }],
  me: { path: [[4.9, 70], [4.9, -400]], intro: [[0, 0], [7, 44]], answer: [[0, 44], [8, 120]] },
  peds: [{ x: 12.2, z: 16, rotY: -Math.PI / 2, look: { top: 0xffffff, bottom: 0xd9b08c } }],
  actors: [{ kind: 'car', color: 0xc9ccd1, path: [[1.75, 8], [1.75, -300]], intro: [[0, 0], [7, 30]], answer: [[0, 30], [8, 110]] },
    { kind: 'hatch', color: 0xe9c46a, path: [[-5.25, -200], [-5.25, 300]], intro: [[0, 150], [7, 188]], answer: [[0, 188], [8, 290]] }]
});
