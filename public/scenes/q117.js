// Question 117: equal crossroads — the truck comes from the right (Rule 103) and the tram has priority over
// trackless vehicles. Going straight we give way to both.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, crossTram: true, seed: 117 },
  duration: 7, answerDuration: 10,
  peds: [{ x: 6.5, z: 10, rotY: Math.PI, look: { top: 0x264653 } }, { x: 7.3, z: 10.6, rotY: Math.PI, look: { top: 0xffffff } }],
  me: { path: [[1.4, 60], [1.4, -300]], intro: [[0, 0], [3.5, 28], [7, 46]], answer: [[0, 46], [2, 50.1], [6.4, 51.1], [8, 58.1], [10, 76.1]] },
  actors: [
    { kind: 'dump', color: 0xf2c230, cab: 0xf2c230, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 100], [7, 139.2]], answer: [[0, 139.2], [2.5, 150], [5, 175], [10, 230]] },
    { kind: 'tram', color: 0xf0f0f0, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 140], [7, 179]], answer: [[0, 179], [4, 205], [10, 250]] }
  ]
});
