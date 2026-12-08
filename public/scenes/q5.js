// Question 5: motorcycle with a pillion passenger on the seat provided by the design → allowed.
import { towScene } from './tpl-tow.js';
export const build = towScene({ tower: 'moto', towed: null, passenger: true, leadColor: 0xb01818, answer: 'allow', seed: 51 });
