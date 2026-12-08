// Question 122: centre line 1.11 is BROKEN on our side — it may be crossed, so overtaking is allowed after
// making sure the oncoming lane is clear. Answer clip: check, then overtake.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'multilane', lanes: ['up', 'down'], laneW: 3.6, center: '11theirs', seed: 122 },
  duration: 7, answerDuration: 8,
  me: {
    path: [[1.45, 90], [1.45, 36], [-1.6, 22], [-1.6, -14], [1.45, -32], [1.45, -900]],
    intro: [[0, 0], [7, 50]], answer: [[0, 50], [2, 70], [4, 96], [6, 124], [8, 150]],
    blink: { intro: [[4.5, 'left']], answer: [[0, 'left'], [1.2, null], [4.2, 'right'], [6.2, null]] }
  },
  actors: [{ kind: 'suv', color: 0xc9ccd1, path: [[1.8, 64], [1.8, -900]], intro: [[0, 0], [7, 40]], answer: [[0, 40], [8, 86]] }]
});
