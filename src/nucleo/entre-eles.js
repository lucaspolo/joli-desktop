// O que eles fazem quando há mais de um na tela: que cena serve para cada dupla e como um chama o outro. As falas das cenas
// estão em cenas/, e a encenação, nos arquivos de mesmo nome em src/tela/cenas/. O que eles conversam está em conversas/.
import { CASAL, DE_FORA, FAMILIA, maisNovo } from './familia.js';
import { emTres } from './linguas.js';

export * from './cenas/conversas.js';
export * from './cenas/brincadeiras.js';
export * from './cenas/carinhos.js';
export * from './cenas/fotos.js';
export * from './cenas/duplas.js';
export * from './cenas/grupo.js';

const temMaos = (a, b) => a !== 'luma' && b !== 'luma';
const sao = (...dupla) => (a, b) => dupla.includes(a) && dupla.includes(b);
const tem = quem => (a, b) => a === quem || b === quem;
const CHEFS = ['patrinho', 'popi', 'picolla'];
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
  gangorra: { peso: 3 },
  caboDeGuerra: { peso: 2 },
  escondeEsconde: { peso: 3 },
  bolhas: { peso: 3 },
  estatua: { peso: 2 },
  pulaSela: { peso: 2 },
  plateia: { peso: 3 },
  chuva: { peso: 2 },
  soneca: { peso: 2 },
  piquenique: { peso: 3 },
  // as de quem é
  viola: { peso: 4, serve: tem('ed') },
  pechincha: { peso: 4, serve: tem('beto') },
  duelo: { peso: 6, serve: sao(...CHEFS) },
  pouso: { peso: 8, serve: sao('milton', 'lucia') },
  cenoura: { peso: 8, serve: sao('ed', 'luma') },
  lencol: { peso: 8, serve: sao('kevin', 'picolla') },
  caminhao: { peso: 8, serve: sao('beto', 'jaca') },
  namorar: { peso: 9, serve: sao(...CASAL) },
};
/** as de três ou mais: de `min` a `max` na roda. */
export const EM_GRUPO = {
  prosa: { peso: 6, min: 3, max: 3 },
  telefone: { peso: 4, min: 3, max: 4 },
  ciranda: { peso: 4, min: 3, max: 6 },
  trenzinho: { peso: 4, min: 3, max: 6 },
  batata: { peso: 4, min: 3, max: 5 },
};

const LEVES = ['lucia', 'hud', 'luma'], FORTES = ['picoca', 'picolla', 'dani'];
/** quem vai nas costas de quem, ou null se nessa dupla ninguém aguenta ninguém */
export function carona(a, b) {
  const leve = LEVES.find(q => q === a || q === b);
  if (leve) return { leve, forte: leve === a ? b : a };
  const [forte, outro] = FORTES.filter(q => q === a || q === b);
  return forte && !outro ? { leve: forte === a ? b : a, forte } : null;
}
const PESO = { dani: 5, picoca: 4, picolla: 4, hud: 2, popo: 2, popi: 2, luma: 1.5, lucia: 1 }, FORCA = { lucia: 12, dani: 5, picoca: 4, picolla: 4, kevin: 3.5, hud: 1.5, luma: 2 };
/** para a gangorra */
export const peso = quem => PESO[quem] ?? 3;
/** para o cabo de guerra: a nano é mil vezes mais forte do que parece */
export const forca = quem => FORCA[quem] ?? 3;
/** quem cabe no sidecar da motinha do Popo */
export const cabeNoSidecar = quem => !FORTES.includes(quem);
export const serve = (cena, a, b) => A_DOIS[cena].serve?.(a, b) ?? true;

// Os pesos das cenas só dizem qual delas: somados, valem sempre isto contra as manias de cada um. Senão, a cada cena nova
// sobraria menos tempo para a horta e para o café.
const TODAS_JUNTAS = 32;
/** os pesos das cenas que servem para a dupla, e das de grupo em que cabem os `livres` que estão na tela, contando os dois */
export function cenasDe(a, b, livres = 2) {
  const cabem = [...Object.entries(A_DOIS).filter(([k]) => serve(k, a, b)), ...Object.entries(EM_GRUPO).filter(([, { min }]) => livres >= min)];
  const soma = cabem.reduce((s, [, { peso }]) => s + peso, 0);
  return Object.fromEntries(cabem.map(([k, { peso }]) => [k, peso * TODAS_JUNTAS / soma]));
}

const APELIDOS = {
  picoca: { ed: 'Edinho', luma: 'bebé' },
  picolla: { ed: 'Edinho', dani: 'bambinone', hud: 'piccolino', luma: 'bambina', lucia: 'piccolina', picoca: 'sorella', popi: 'sorella', maurinho: 'fratello', patrinho: 'fratello', popo: 'fratello' },
  beto: { jaca: 'sócio' }, jaca: { beto: 'sócio', luma: 'parceira' },
  popo: { popi: 'benzinho' }, popi: { popo: 'meu bem', luma: 'Lumazinha' },
  // desde que chegou na fazenda: o focinho dele tem dois furinhos
  lucia: { ed: 'tomada' },
};
/** como `quem` chama o outro */
export function apelido(quem, outro) {
  const { nome } = FAMILIA[outro], dele = APELIDOS[quem]?.[outro];
  if (dele) return dele;
  if (quem === 'picolla') return maisNovo(outro, quem) ? 'bambino' : nome;
  if (DE_FORA.includes(quem) || DE_FORA.includes(outro)) return nome;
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
