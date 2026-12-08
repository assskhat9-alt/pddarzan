// Question 2: moped signals left on a street with tram tracks. Exam answer: left turn and U-turn prohibited
// (old wording of Rule 171), so in the answer clip the moped cancels the signal and goes straight.
import { mopedTurnScene } from './tpl-moped-turn.js';
export const build = mopedTurnScene({
  main: { lanes: 1, laneW: 3.6, center: 'dashed' },
  cross: { lanes: 1, laneW: 3.5, center: 'dashed' },
  tram: true, answer: 'straight', mopedOffset: -0.9, seed: 21
});
