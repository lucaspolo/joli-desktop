// Quem não fala português puro: a Luma e a Picoça falam portunhol, e a Picolla, português com sotaque italiano. O que é só
// de uma delas já se escreve na língua dela; o que qualquer um diz se escreve nas três, com `emTres`.

/** na ordem em que aparecem em `emTres` e nas conversas escritas em todas (QUALQUER_DUPLA, SOBRE) */
export const LINGUAS = ['portugues', 'portunhol', 'italiano'];
const DE = { luma: 'portunhol', picoca: 'portunhol', picolla: 'italiano' };
export const linguaDe = quem => DE[quem] ?? 'portugues';

const VERSOES = new Map();
/** Uma lista que qualquer um usa: a em português, a da Luma e da Picoça (ou { luma, picoca }, quando cada uma diria de um
 *  jeito) e a da Picolla. `so` é de quem fala português mas diria outra coisa: { jaca: [...], lucia: [...] }, que não são porquinhos.
 *  Devolve a primeira, que é a chave das outras: `diz` e `dizer` trocam sozinhos. */
export function emTres(portugues, portunhol, italiano, so) { VERSOES.set(portugues, { portunhol, italiano, so }); return portugues; }

/** a lista na língua de quem fala; sem versão, a própria */
export function naLingua(quem, lista) {
  const versoes = VERSOES.get(lista), v = versoes?.so?.[quem] ?? versoes?.[linguaDe(quem)];
  return v ? v[quem] ?? v : lista;
}
