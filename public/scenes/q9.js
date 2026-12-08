// Question 9: motorcycle WITH a sidecar towing a motorcycle → allowed.
import { towScene } from './tpl-tow.js';
export const build = towScene({ tower: 'moto', towed: 'moto', towedSidecar: true, answer: 'allow', ropeLen: 4.5, seed: 91 });
