// Question 618: (side view) the maximum speed when towing a motor vehicle is 50 km/h (Rule 75(2)).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'up', 'down', 'down'], laneW: 3.5, center: 'double', city: true, seed: 618 },
  duration: 6, answerDuration: 7,
  view: { follow: 0, offset: [-11, 9, 16], fov: 48 },
  actors: [
    { kind: 'suv', color: 0x14171c, path: [[1.75, 40], [1.75, -900]], intro: [[0, 0], [6, 50]], answer: [[0, 50], [7, 108]] },
    { kind: 'hatch', color: 0xd62828, path: [[1.75, 49], [1.75, -900]], intro: [[0, 0], [6, 50]], answer: [[0, 50], [7, 108]], blink: 'hazard' }
  ],
  labels: [{ text: '≤ 50 км/сағ', actor: 0, h: 3.6, from: 0.4, size: 1.2 }]
});
