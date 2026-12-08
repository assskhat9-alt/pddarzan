// Question 4: one lane each way, no tram tracks → the moped may turn left; it does so in the answer clip.
import { mopedTurnScene } from './tpl-moped-turn.js';
export const build = mopedTurnScene({
  main: { lanes: 1, laneW: 3.6, center: 'dashed' },
  cross: { lanes: 1, laneW: 3.5, center: 'dashed' },
  tram: false, answer: 'left', mopedOffset: -1.0, seed: 41,
  signals: false                                    // unregulated junction: no traffic lights in the picture
});
