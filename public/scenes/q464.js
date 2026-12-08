// Question 464: speed limit when towing after this sign: тіркемемен: ≤ 70 км/сағ.
import { driveScene } from './tpl-drive.js';

export const build = driveScene({
  world: { type: 'rural', seed: 464 },
  duration: 7, answerDuration: 7,
  signs: [{ code: 'townend', arg: 'ҚАРАҒАНДЫ', x: 5.8, z: -4, size: 1.6 }],
  me: { path: [[1.45, 90], [1.45, -900]], intro: [[0, 0], [7, 86.2]], answer: [[0, 86.2], [7, 150]] },
  actors: [{ kind: 'bus', color: 0x2e8b57, lights: true, path: [[-1.8, -400], [-1.8, 400]], intro: [[0, 340], [7, 392]], answer: [[0, 392], [7, 480]] }],
  labels: [{ text: 'тіркемемен: ≤ 70 км/сағ', pos: [0, 3.2, -45], from: 0.4, size: 1.7 }]
});
