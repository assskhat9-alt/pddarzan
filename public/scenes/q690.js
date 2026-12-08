// Question 690: outside a town the shoulder is too narrow to pull fully off: we may stop partly on the carriageway with the hazard lights on (Rule 44).
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 690 },
  duration: 7, answerDuration: 8,
  signs: [{ code: '1.25', x: 5.2, z: -4, size: 1.4 }],
  ghosts: [{ kind: 'car', x: 3.1, z: -26, label: '', labelDz: 3 }],
  arrows: [{ path: [[1.45, 4], [1.45, -12], [3.1, -22], [3.1, -26]], color: 'yellow' }],
  me: {
    path: [[1.45, 80], [1.45, 20], [2.4, 6], [3.1, -14], [3.1, -18]], intro: [[0, 0], [7, 75.6]], answer: [[0, 75.6], [5, 90], [6.5, 94]],
    blink: { intro: [[4, 'right']], answer: [[0, 'right'], [4.5, 'hazard']] }
  },
  labels: [{ text: 'авариялық сигнал', pos: [2, 3.0, -30], answer: true, from: 4.5, size: 1.4 }]
});
