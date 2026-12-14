// O que eles fazem quando há mais de um na tela: que cena serve para cada dupla e como um chama o outro. As falas das cenas
// estão em cenas/, e a encenação, nos arquivos de mesmo nome em src/tela/cenas/. O que eles conversam está em conversas/.
import { CASAL, FAMILIA, maisNovo } from './familia.js';
import { emTres } from './linguas.js';

export * from './cenas/conversas.js';
export * from './cenas/brincadeiras.js';
export * from './cenas/carinhos.js';
export * from './cenas/fotos.js';

const temMaos = (a, b) => a !== 'luma' && b !== 'luma';
/** `peso` é como em FAMILIA, e `serve`, quem pode fazer, na ordem que for; sem ele, qualquer dupla */
export const A_DOIS = {
  conversar: { peso: 5 },
  cochicho: { peso: 2 },
  jokenpo: { peso: 2, serve: temMaos },
  bola: { peso: 2, serve: temMaos },
  abraco: { peso: 3 },
  pegaPega: { peso: 3 },
  corrida: { peso: 2 },
  danca: { peso: 3 },
  susto: { peso: 2 },
  dividir: { peso: 2 },
  // quem tira é o Hud: se ele não é da dupla, vem de fora só para isso
  foto: { peso: 3 },
  carona: { peso: 4, serve: (a, b) => !!carona(a, b) },
  namorar: { peso: 9, serve: (a, b) => CASAL.includes(a) && CASAL.includes(b) },
};

const LEVES = ['lucia', 'hud', 'luma'], FORTES = ['picoca', 'picolla', 'dani'];
/** quem vai nas costas de quem, ou null se nessa dupla ninguém aguenta ninguém */
export function carona(a, b) {
  const leve = LEVES.find(q => q === a || q === b);
  if (leve) return { leve, forte: leve === a ? b : a };
  const [forte, outro] = FORTES.filter(q => q === a || q === b);
  return forte && !outro ? { leve: forte === a ? b : a, forte } : null;
}
/** quem cabe no sidecar da motinha do Popo */
export const cabeNoSidecar = quem => !FORTES.includes(quem);
export const serve = (cena, a, b) => A_DOIS[cena].serve?.(a, b) ?? true;

/** os pesos das cenas que servem para a dupla */
export const cenasDe = (a, b) => Object.fromEntries(Object.entries(A_DOIS).filter(([k]) => serve(k, a, b)).map(([k, { peso }]) => [k, peso]));

const APELIDOS = {
  picoca: { ed: 'Edinho', luma: 'bebé' },
  picolla: { ed: 'Edinho', dani: 'bambinone', hud: 'piccolino', luma: 'bambina', lucia: 'piccolina', picoca: 'sorella', popi: 'sorella', maurinho: 'fratello', patrinho: 'fratello', popo: 'fratello' },
  popo: { popi: 'benzinho' }, popi: { popo: 'meu bem', luma: 'Lumazinha' },
  // desde que chegou na fazenda: o focinho dele tem dois furinhos
  lucia: { ed: 'tomada' },
};
/** como `quem` chama o outro */
export function apelido(quem, outro) {
  const { nome } = FAMILIA[outro], dele = APELIDOS[quem]?.[outro];
  if (dele) return dele;
  if (quem === 'picolla') return maisNovo(outro, quem) ? 'bambino' : nome;
  if (quem === 'lucia' || outro === 'lucia') return nome;
  if (outro === 'picoca' || outro === 'picolla') return quem === 'luma' || quem === 'picoca' ? 'hermana' : 'mana';
  if (outro === 'luma') return 'neném';
  if (quem === 'beto') return outro === 'popi' ? 'maninha' : 'maninho';
  if (CASAL.includes(quem)) return 'maninho';
  if (quem === 'patrinho' && !CASAL.includes(outro)) return 'irmãozinho';
  return nome;
}
export const comNome = (fala, quem, outro) => {
  const n = apelido(quem, outro);
  return fala.replaceAll('{n}', n).replaceAll('{N}', n[0].toUpperCase() + n.slice(1));
};

export const ENCONTRO = emTres(['{N}! Você por aqui!', 'Olha quem tá na tela: {n}!', '{N}! Que saudade!', 'Oi, {n}! Cheguei na hora certa?'],
  { luma: ['¡Guau! ¡{N}! ¡Cuánto tiempo! (faz cinco minutos)', '¡{N}, {n}, {n}! ¡Qué saudade!'], picoca: ['¡{N}! ¡Usted por aquí!', '¡{N}! ¿Bailamos?', '¡Mira quién está en la pantalla: {n}!'] },
  ['{N}! Ma che saudade! Deixa io te ver!', '{N}! Comeu hoje?', 'Vem cá, {n}! Un abraço!']);
export const ATE_LOGO = emTres(['Tchau, {n}!', 'Até mais, {n}! Volta logo!', 'Vai com cuidado, {n}!'],
  ['¡Chau, {n}! ¡Besitos!', '¡Hasta lueguito, {n}!', '¡Con cuidado, {n}!'],
  ['Ciao, {n}! Leva o casaco!', 'Vai con Dio, {n}! E come direito!']);
export const CHAMA_IRMAO = emTres(['Ô {n}! Vem cá!', '{N}! Corre aqui!', 'Cadê você, {n}?'],
  ['¡{N}! ¡Ven acá!', '¡{N}! ¡Corre aquí, rapidito!', '¿Dónde está usted, {n}?'],
  ['{N}! A comida tá na mesa!', '{N}! Vieni qua!']);
