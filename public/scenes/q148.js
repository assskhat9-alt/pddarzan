// Question 148: green changes to yellow without a flashing green first. If we cannot stop without emergency
// braking we may continue straight (Rule 37). Answer clip: we are too close to stop, so we carry on.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, crossTram: true, seed: 148 },
  duration: 7, answerDuration: 6,
  signs: [{ code: '2.1', x: 4.6, z: 9.5, size: 0.6, y: 0.9 }],
  lights: [
    { x: 4.8, z: 6.6, intro: [[0, 'green'], [6.4, 'yellow']], answer: [[0, 'yellow'], [1.5, 'red']] },
    { x: -4.8, z: -6, intro: [[0, 'green'], [6.4, 'yellow']], answer: [[0, 'yellow'], [1.5, 'red']] }
  ],
  me: { path: [[1.4, 100], [1.4, -300]], intro: [[0, 0], [7, 84]], answer: [[0, 84], [6, 156]] },
  actors: [
    { kind: 'tram', color: 0xf4f4f4, path: [[-200, 1.55], [200, 1.55]], intro: [[0, 180]], answer: [[0, 180], [2, 180.2], [6, 205]] },
    { kind: 'car', color: 0x3a9bdc, path: [[150, -1.75], [-150, -1.75]], intro: [[0, 140]], answer: [[0, 140], [2.5, 140.2], [6, 160]] }
  ]
});
