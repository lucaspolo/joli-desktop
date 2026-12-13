// Quem não fala português puro: a Luma e a Picoça falam portunhol, e a Picolla, português com sotaque italiano. O que é só
// delas já está escrito assim em falas.js, entre-eles.js e recados.js; o que qualquer um diz tem uma versão em
// portunhol.js e outra em italiano.js.
import { ITALIANO } from './italiano.js';
import { PORTUNHOL } from './portunhol.js';

/** na ordem em que aparecem nas conversas escritas em todas (CONVERSAS, SOBRE) */
export const LINGUAS = ['portugues', 'portunhol', 'italiano'];
const DE = { luma: 'portunhol', picoca: 'portunhol', picolla: 'italiano' };
const VERSOES = { portunhol: PORTUNHOL, italiano: ITALIANO };

export const linguaDe = quem => DE[quem] ?? 'portugues';
/** a lista na língua de quem fala; sem versão, a própria */
export function naLingua(quem, lista) {
  const v = VERSOES[linguaDe(quem)]?.get(lista);
  return v ? v[quem] ?? v : lista;
}
