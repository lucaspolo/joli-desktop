// Quem mora na área de trabalho e o que cada um gosta de fazer. Os pesos são relativos: um comportamento de peso 4 sai
// duas vezes mais que um de peso 2. As chaves são as de src/tela/comportamentos.js; um teste confere.
const DE_TODOS = { passear: 6, reparar: 3, cumprimentar: 1, pular: 1, lama: 1, bilhete: 1, recado: 4, manha: 3, perseguirMouse: 2, nanar: 1, disco: 0.4 };

/** o que dá para pedir a qualquer um no menu do botão direito, depois da `mania` dele */
export const PEDIDOS = [['Escrever um recado', 'recado'], ['Dar um lanche', 'lanche'], ['Fazer um truque', 'truque'], ['Hora de nanar', 'nanar'], ['Tchau, tchau!', 'partir']];

/** `mania` é o que só ele faz, e `outra`, quando ele tem duas, também entra no menu */
export const FAMILIA = {
  ed: { nome: 'Ed', mania: ['Plantar uma abóbora', 'horta'], gosta: { ...DE_TODOS, horta: 4 } },
  hud: { nome: 'Hud', mania: ['Tirar uma foto', 'fotografar'], gosta: { ...DE_TODOS, fotografar: 4, correria: 4, perseguirMouse: 4, pular: 2, baguncar: 5 } },
  milton: { nome: 'Milton', mania: ['Decolar', 'aviao'], gosta: { ...DE_TODOS, aviao: 3 } },
  beto: { nome: 'Beto', mania: ['Pedir uma entrega', 'entrega'], gosta: { ...DE_TODOS, entrega: 4 } },
  jaca: { nome: 'Jaca', mania: ['Pedir um presente', 'presente'], outra: ['Ensinar o caminho', 'perdido'], gosta: { ...DE_TODOS, manha: 0, recado: 7, lama: 2, presente: 4, perdido: 3 } },
  pelucio: { nome: 'Pelúcio', mania: ['Pedir um café', 'cafe'], gosta: { ...DE_TODOS, cafe: 4 } },
  patrinho: { nome: 'Patrinho', mania: ['Procurar uma trufa', 'trufa'], gosta: { ...DE_TODOS, trufa: 4 } },
  maurinho: { nome: 'Maurinho', mania: ['Medir a tela', 'medir'], gosta: { ...DE_TODOS, medir: 4, lama: 0, alinhar: 8 } },
  picoca: { nome: 'Picoça', mania: ['Pedir um cappuccino', 'cafe'], gosta: { passear: 5, reparar: 3, pulinhos: 5, cafe: 4, cuidar: 1, bilhete: 1, recado: 4, manha: 3, nanar: 1, disco: 0.3 } },
  picolla: { nome: 'Picolla', mania: ['Pedir uma macarronada', 'macarronada'], gosta: { passear: 5, reparar: 3, cuidar: 5, macarronada: 4, bilhete: 1, recado: 4, manha: 3, nanar: 1, disco: 0.3 } },
  dani: { nome: 'Dani', mania: ['Trazer uma melancia', 'melancia'], gosta: { ...DE_TODOS, melancia: 4, lanche: 2, nanar: 2 } },
  kevin: { nome: 'Kevin', mania: ['Dar um susto', 'assustar'], gosta: { ...DE_TODOS, cumprimentar: 0.5, assustar: 6, assombrar: 1.5, lama: 2, baguncar: 4, perseguirMouse: 3 } },
  popo: { nome: 'Popo', mania: ['Passear de motinha', 'moto'], outra: ['Pedir um bombom', 'bombom'], gosta: { ...DE_TODOS, moto: 4, bombom: 3 } },
  popi: { nome: 'Popi', mania: ['Pedir um bolo', 'assar'], gosta: { ...DE_TODOS, assar: 5 } },
  lucia: { nome: 'Lúcia', mania: ['Cobrar o aluguel', 'aluguel'], outra: ['Lançar o foguete', 'foguete'], gosta: { ...DE_TODOS, manha: 0, lama: 0, aluguel: 4, anunciar: 4, foguete: 2 } },
  luma: { nome: 'Luma', mania: ['Jogar a bolinha', 'bolinha'], gosta: { passear: 5, reparar: 3, bolinha: 4, morder: 3, cavar: 2, latir: 2, perseguirMouse: 4, nanar: 2, recado: 2, manha: 3, roubar: 5 } },
};

/** casados um com o outro. São irmãos de todos os porquinhos, mas não entre si. */
export const CASAL = ['popo', 'popi'];
/** não são irmãos de ninguém: a Lúcia é a nano que aluga um terreno do Ed, e o Jaca, o melhor amigo e sócio do Beto */
export const DE_FORA = ['lucia', 'jaca'];
/** quem chama a pessoa de mamãe ou papai, se ela escolher assim: quem não é irmão também não é filho dela */
export const eFilho = quem => !DE_FORA.includes(quem);

// do mais velho ao mais novo; quem está junto tem a mesma idade. A Luma pode até ter mais anos que isso, mas é a
// cachorrinha, e todos a tratam como a neném da casa. A Lúcia está no fim por ser tão pequena, que é o que faz a Picolla
// cuidar dela também, e o Jaca tem a idade do Beto.
const IDADES = [CASAL, ['maurinho', 'patrinho'], ['kevin', 'picolla', 'picoca'], ['pelucio'], ['milton'], ['ed'], ['beto', 'jaca'], ['hud'], ['dani'], ['lucia'], ['luma']];
const geracao = quem => IDADES.findIndex(l => l.includes(quem));
export const maisNovo = (quem, outro) => geracao(quem) > geracao(outro);

const NOITE = { de: 22, ate: 6, sono: 5, disco: 4, assombrar: 4 };

// com um irmão do lado, o que se faz sozinho fica para depois; estes já são com ele
const COM_ALGUEM = ['aluguel', 'anunciar', 'assar', 'assustar', 'bombom', 'cafe', 'cuidar', 'macarronada', 'morder', 'moto', 'perdido', 'presente'], SOZINHO = 0.3;

/** os pesos de quem, na hora do relógio dada: de noite todo mundo tem mais sono, e o disco voador passa mais. `cenas`
 *  são os pesos do que dá para fazer com quem está por perto. */
export function gostosDe(quem, hora, cenas = null) {
  const g = { ...FAMILIA[quem].gosta };
  if (hora >= NOITE.de || hora < NOITE.ate) { g.nanar *= NOITE.sono; for (const k of ['disco', 'assombrar']) if (g[k]) g[k] *= NOITE[k]; }
  if (!cenas) return g;
  for (const k in g) if (!COM_ALGUEM.includes(k)) g[k] *= SOZINHO;
  return { ...g, ...cenas };
}
