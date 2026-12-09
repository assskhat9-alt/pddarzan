// Question 24: the car ahead signals a left turn and brakes → overtaking it is prohibited (Rule 77(3)).
// As in the exam picture: a narrow street of private houses without centre line, the white car close ahead
// with brake lights and left blinker, a blue car waiting in the side street on the right.
// Answer clip: we stay behind until it has turned, then continue straight.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'junction', zebra: false, stopLines: false, buildings: false, lamps: false,
    main: { lanes: 1, laneW: 3.2, center: 'none' }, cross: { lanes: 1, laneW: 3.2, center: 'none' }, seed: 24 },
  duration: 7, answerDuration: 8,
  props: [
    { type: 'house', x: 17, z: -12, rotY: -Math.PI / 2, w: 12, d: 10, wall: 0xf3e7c9, roof: 0x5a3b2e },
    { type: 'house', x: 18, z: 16, rotY: -Math.PI / 2, w: 11, d: 9, wall: 0xeadfca, roof: 0x7a4a36 },
    { type: 'house', x: 17, z: 34, rotY: -Math.PI / 2, w: 10, d: 9, wall: 0xf6efe0, roof: 0x5a3b2e },
    { type: 'house', x: -17, z: 14, rotY: Math.PI / 2, w: 12, d: 10, wall: 0xe4e0d8, roof: 0x55606a },
    { type: 'house', x: -18, z: 32, rotY: Math.PI / 2, w: 10, d: 9, wall: 0xf1e6cf, roof: 0x6b4a3a },
    { type: 'house', x: -17, z: -14, rotY: Math.PI / 2, w: 11, d: 10, wall: 0xdcd6cc, roof: 0x55606a }
  ],
  me: { path: [[1.6, 70], [1.6, -300]], intro: [[0, 0], [3.5, 30], [7, 50.5]], answer: [[0, 50.5], [2.5, 52], [5, 55], [6.5, 60], [8, 70]],
    blink: { intro: [[2, 'left']], answer: [[0, 'left'], [1, null]] } },
  actors: [
    // white car close ahead: braking, left blinker on, turns left into the side street
    { kind: 'car', color: 0xe2e3e6, path: [[1.6, 40], [1.6, 9], [1.2, 4], [-2, 1.4], [-12, 1.6], [-300, 1.6]],
      intro: [[0, 0], [3.5, 22], [7, 29.5]], answer: [[0, 29.5], [2, 31], [5, 42], [8, 62]], blink: 'left', brakeWhenSlow: true },
    // blue car waiting in the side street on the right, facing left
    { kind: 'car', color: 0x48b4d8, path: [[9.5, -1.6], [-150, -1.6]], intro: [[0, 0]], answer: [[0, 0], [5.5, 0], [8, 12]] }
  ]
});
