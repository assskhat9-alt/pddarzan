// Question 8: motorcycle without a sidecar towing a motorcycle → prohibited (Rule 145(4)).
import { towScene } from './tpl-tow.js';
export const build = towScene({ tower: 'moto', towed: 'moto', answer: 'forbid', ropeLen: 4.5, seed: 81 });
