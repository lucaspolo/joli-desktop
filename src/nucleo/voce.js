// Como eles chamam a pessoa, e o que cada um diz por causa disso. Nas falas, {v} é o jeito de chamar ({V} no começo da
// frase). Quem escolhe é a pessoa, na bandeja; o processo principal guarda em voce.json.
import { QUALQUER_DUPLA } from './conversas/index.js';
import * as E from './entre-eles.js';
import { eFilho } from './familia.js';
import * as F from './falas.js';
import { LINGUAS, linguaDe, naLingua } from './linguas.js';
import { MAMAE, MANHA, NOME, PAPAI, SOBRE } from './mamae-papai.js';
import { FAIXAS, RECADOS } from './recados.js';
import { sorteia } from './roteiro.js';

export const NOME_MAX = 24;
const CHAMA = { mamae: { portugues: 'mamãe', portunhol: 'mami', italiano: 'mamma' }, papai: { portugues: 'papai', portunhol: 'papi', italiano: 'papà' } };
// sem nome escolhido, só estes chamam a pessoa de alguma coisa
const JEITO = { beto: 'maninho', jaca: 'parceria', pelucio: 'irmão', patrinho: 'irmãozinho', popo: 'chefia', popi: 'docinho', picoca: 'corazón', picolla: 'amore', lucia: 'gigante', luma: 'mi amor' };
const SAO_PAIS = { mamae: ['mamãe', 'mamae', 'mãe', 'mae', 'mami', 'mamá', 'mamma'], papai: ['papai', 'pai', 'papi', 'papá', 'papà'] };
const A_MAIS = { nome: NOME, mamae: MAMAE, papai: PAPAI };
// com falas só para a pessoa, com que frequência uma delas sai no lugar das de sempre
const DAS_DELA = 0.6;
// o que eles dizem quando a pessoa acaba de escolher como quer ser chamada: só existe nas falas a mais
export const BATISMO = [];
const LISTAS = { ...F, ...E, RECADOS, FAIXAS, BATISMO };

/** o que veio do arquivo ou da janelinha, já limpo: { tipo: 'nenhum' | 'nome' | 'mamae' | 'papai', nome } */
export function arrumarVoce(dados) {
  const tipo = dados?.tipo, nome = String(dados?.nome ?? '').replace(/[{}\p{C}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, NOME_MAX).trim();
  if (Object.hasOwn(CHAMA, tipo ?? '')) return { tipo, nome: '' };
  if (tipo !== 'nome' || !nome) return { tipo: 'nenhum', nome: '' };
  const pais = Object.keys(SAO_PAIS).find(k => SAO_PAIS[k].includes(nome.toLowerCase()));
  return pais ? { tipo: pais, nome: '' } : { tipo, nome };
}

/** a lista que `quem` usa nesse caminho ('OI', 'HORTA.colhe'), ou undefined se ele não tem */
export function listaEm(caminho, quem) {
  let l = LISTAS[caminho.split('.')[0]];
  for (const k of caminho.split('.').slice(1)) l = l?.[k];
  return Array.isArray(l) ? l : l?.[quem] ?? l?.todos;
}

export class Boca {
  constructor() { this.definir(); }
  definir(voce) { this.voce = arrumarVoce(voce); this.dela = new Map(); }
  /** a pessoa é a mamãe ou o papai de todos estes? Do Jaca e da Lúcia, nunca (familia.js). */
  pais(...quem) { return this.voce.tipo in CHAMA && quem.every(eFilho); }
  /** quem tem o que dizer quando a pessoa escolhe como quer ser chamada (BATISMO) */
  comenta(quem) { return this.voce.tipo === 'nome' || this.pais(quem); }
  chama(quem) {
    const { tipo, nome } = this.voce;
    return this.pais(quem) ? CHAMA[tipo][linguaDe(quem)] : nome || JEITO[quem] || '';
  }
  /** troca o {v} num texto, ou em todos os textos de um recado */
  tratar(quem, x) {
    if (typeof x === 'string') {
      const v = this.chama(quem);
      return x.replace(/\{v\}/g, () => v).replace(/\{V\}/g, () => v.charAt(0).toUpperCase() + v.slice(1));
    }
    if (Array.isArray(x)) return x.map(y => this.tratar(quem, y));
    return x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, this.tratar(quem, y)])) : x;
  }
  /** as falas que `quem` só tem porque a pessoa é chamada assim: lista de sempre → as dela */
  aMais(quem) {
    if (!this.dela.has(quem)) {
      const grupos = (this.comenta(quem) && A_MAIS[this.voce.tipo]) || {}, m = new Map();
      for (const g of [grupos[linguaDe(quem)], grupos[quem]]) {
        for (const [caminho, falas] of Object.entries(g ?? {})) { const l = listaEm(caminho, quem); if (l) m.set(l, [...(m.get(l) ?? []), ...falas]); }
      }
      this.dela.set(quem, m);
    }
    return this.dela.get(quem);
  }
  /** uma fala (ou recado) da lista, na língua de quem fala e para quem está ouvindo */
  escolher(quem, lista) {
    const dela = this.aMais(quem).get(lista), dele = naLingua(quem, lista);
    return this.tratar(quem, sorteia(dela && (!dele.length || Math.random() < DAS_DELA) ? dela : dele));
  }
  /** um monólogo para a mamãe ou o papai: [[fala, gesto], ...] */
  manha(quem) { return sorteia(MANHA[this.voce.tipo][linguaDe(quem)]); }
  /** uma conversa de dois, com as falas alternadas entre eles; `sobre` é para ser sobre a mamãe ou o papai */
  conversa(a, b, sobre) {
    return sorteia(sobre && this.pais(a, b) ? SOBRE[this.voce.tipo] : QUALQUER_DUPLA).map((fala, i) => { const quem = i % 2 ? b : a; return [quem, fala[LINGUAS.indexOf(linguaDe(quem))]]; });
  }
}
