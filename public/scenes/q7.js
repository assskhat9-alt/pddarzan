// Question 7: flexible tow without a driver in the towed car → prohibited (Rule 142).
import { towScene } from './tpl-tow.js';
export const build = towScene({ tower: 'suv', towed: 'car', answer: 'board', seed: 71 });
