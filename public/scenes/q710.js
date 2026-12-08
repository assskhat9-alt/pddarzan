// Question 710: tram stop without an island: we give way to people walking to the standing tram and to people walking from it (Rule 99).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down', 'down'], laneW: 3.6, center: 'double', city: true, seed: 710 },
  duration: 7, answerDuration: 8,
  props: [{ type: 'rails', x: 0, z0: 200, z1: -400 }, { type: 'busstop', x: 8.4, z: -20, rotY: 0 }],
  peds: [
    { x: 7.4, z: -6, rotY: -Math.PI / 2, walk: [-0.58, 0], look: { top: 0x3a86ff } },
    { x: 1.4, z: -8.5, rotY: Math.PI / 2, walk: [0.5, 0], look: { top: 0xe76f51 } },
    { x: 8.6, z: -17, rotY: 0, look: { top: 0x2a9d8f } }, { x: 8.2, z: -14, rotY: 2.6, look: { top: 0x6d597a } }
  ],
  me: { path: [[3.6, 60], [3.6, -400]], intro: [[0, 0], [5, 47], [7, 54]], answer: [[0, 54], [1.8, 60.5], [4.6, 60.6], [8, 86]] },
  actors: [{ kind: 'tram', color: 0xb8312f, path: [[0, -24], [0, -400]], intro: [[0, 0]], answer: [[0, 0], [5, 0.2], [8, 12]] }]
});
