// Question 3: moped in the left lane of a road with two lanes each way signals left.
// Exam answer: prohibited (more than one lane in its direction) → it goes straight in the answer clip.
import { mopedTurnScene } from './tpl-moped-turn.js';
export const build = mopedTurnScene({
  main: { lanes: 2, laneW: 3.5, center: 'double' },
  cross: { lanes: 2, laneW: 3.5, center: 'double' },
  tram: false, lane: 1, answer: 'straight', mopedOffset: -0.8, seed: 31,
  arrow: true                                       // light has the extra green right-arrow section (as in the picture)
});
