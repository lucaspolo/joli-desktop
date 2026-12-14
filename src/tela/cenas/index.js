// As cenas: `p` chama e conduz, e os outros ficam por conta dele (M.segurar) até ela acabar. Se a pessoa pegar um deles no
// meio, a cena para ali.
//
// Para acrescentar uma cena: a regra em A_DOIS ou EM_GRUPO (src/nucleo/entre-eles.js), as falas em src/nucleo/cenas/, e o
// que acontece aqui, no arquivo de mesmo nome, com `cena` ou `grupo`. O sorteio e os testes a encontram sozinhos.
import * as E from '../../nucleo/entre-eles.js';
import { ate } from '../../nucleo/roteiro.js';
import { RITMO } from '../atores.js';
import { brincadeiras } from './brincadeiras.js';
import { carinhos } from './carinhos.js';
import { conversas } from './conversas.js';
import { duplas } from './duplas.js';
import { fotos } from './fotos.js';
import { grupos } from './grupo.js';

// quantos segundos o que sobrou da cena ainda fica no chão
const FICA = 2;
// que sinal sobe da cabeça de quem fala, e que pose ele faz, entre os colchetes de uma conversa (nucleo/conversas/ler.js)
const SINAIS = new Set(['♥', '★', '♪', '!', '?']);

/** o que as cenas usam, além dos passos */
function criarDirecao(M, passos) {
  const { palco, papel } = M, { chegarEm, bancada } = passos;
  const deFrente = (...quem) => quem.forEach(p => p.olharFrente());
  const cara = (p, q) => { p.virarPara(q); q.virarPara(p); };
  /** vão todos ao mesmo tempo, cada um para o seu ponto: `[[ator, [x, z]], ...]` */
  function* juntos(idas, ritmo = RITMO.anda) {
    for (const [a, ponto] of idas) { a.ritmo = ritmo; a.ir([ponto]); }
    yield* ate(() => idas.every(([a]) => a.estado !== 'andando'), 20);
    for (const [a] of idas) { a.parar(); a.ritmo = RITMO.anda; }
  }
  /** o ponto no meio dos dois, com `sobra` ladrilhos livres para cada lado */
  function meio(p, q, sobra = 1) {
    const [x, z] = palco.dentro((p.pos.x + q.pos.x) / 2, (p.pos.y + q.pos.y) / 2);
    return [x + Math.max(0, palco.dentro(x - sobra, z)[0] - (x - sobra)) + Math.min(0, palco.dentro(x + sobra, z)[0] - (x + sobra)), z];
  }
  /** cada um diz a sua fala da conversa, com os gestos dela; os outros olham para quem fala */
  function* prosear(roda, conversa, sentados) {
    for (const [quem, fala, gestos = []] of conversa) {
      const p = roda.find(a => a.quem === quem), pose = gestos.find(g => g !== 'pulo' && !SINAIS.has(g));
      for (const q of roda) q.conversarCom(q === p ? roda.find(a => a !== p) : p);
      if (gestos.includes('pulo')) p.pulo = 0.45;
      for (const g of gestos) if (SINAIS.has(g)) papel.coracao(p, g);
      if (!gestos.length) p.acenar(1.2);
      if (pose) p.pose = pose;
      const seg = papel.falar(p, fala) + 0.3;
      yield* passos.durante(Math.min(seg, 2.5), () => {});
      if (pose) p.pose = sentados ? 'sentado' : null;
      yield* passos.durante(Math.max(0, seg - 2.5), () => {});
    }
  }
  /** anda a cena enquanto todos estiverem nela; devolve se ela chegou ao fim */
  function* comEles(outros, cena) {
    // quem larga p no meio para este gerador, e não a cena: sem o `return` dela, o que ela pôs na tela ficava para sempre
    try {
      for (let r = cena.next(); !r.done;) {
        const dt = yield;
        if (!outros.every(M.junto)) return false;
        r = cena.next(dt);
      }
      return true;
    } finally { cena.return(); }
  }
  function soltar(p) { p.pose = null; p.ritmo = RITMO.anda; p.colado = p.colo = false; p.largarCarona(); p.endireitar(); }
  /** roda o corpo da cena com p e os outros já no lugar, e arruma tudo no fim */
  function* encenar(p, outros, corpo) {
    const posta = bancada();
    let acabou = false;
    try { acabou = yield* comEles(outros, corpo(posta)); } finally {
      // largada no meio, some na hora: senão o que estava no ar fica lá, parado
      posta.recolher(acabou ? FICA : 0);
      soltar(p);
      for (const q of outros) if (M.junto(q)) soltar(q);
    }
  }
  /** Monta uma cena de dois: acha o par, chega do lado dele e roda `corpo(p, q, posta)`; `posta` põe coisas no palco
   *  (passos.js), e elas somem sozinhas. `longe` é para quem começa de onde está. */
  const cena = (nome, corpo, { longe = false } = {}) => function* (p, com) {
    const q = com ?? M.companhia(p, q => E.serve(nome, p.quem, q.quem));
    if (!q) return;
    try {
      if (longe) { papel.calar(q); M.segurar(q); } else if (!(yield* chegarEm(p, q))) return;
      M.segurar(q);
      yield* encenar(p, [q], posta => corpo(p, q, posta));
    } finally { M.dispensar(q); }
  };
  /** Monta uma cena de três ou mais: `corpo(roda, posta)`, com p no começo da roda. `quem` são os outros; sem eles, quem
   *  estiver à toa. */
  const grupo = (nome, corpo) => function* (p, quem) {
    const { min, max } = E.EM_GRUPO[nome], outros = (quem ?? M.livres(p)).slice(0, max - 1);
    if (outros.length < min - 1) return;
    try {
      for (const q of outros) { papel.calar(q); M.segurar(q); q.virarPara(p); }
      yield* encenar(p, outros, posta => corpo([p, ...outros], posta));
    } finally { for (const q of outros) M.dispensar(q); }
  };
  return { ...passos, deFrente, cara, juntos, meio, prosear, cena, grupo };
}

/** `truque` é o de truques.js: a plateia assiste a um */
export function criarCenas(M, passos, truque) {
  const direcao = { ...criarDirecao(M, passos), truque };
  return Object.assign({}, ...[conversas, brincadeiras, carinhos, fotos, duplas, grupos].map(criar => criar(M, direcao)));
}
