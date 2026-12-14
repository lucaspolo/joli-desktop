// As cenas de dois: `p` chama e conduz, e `q` fica por conta dele (M.segurar) até a cena acabar. Se a pessoa pegar `q` no
// meio, a cena para ali. Que cena serve para cada dupla, e as falas, estão em src/nucleo/entre-eles.js.
import * as E from '../../nucleo/entre-eles.js';
import { RITMO } from '../atores.js';
import { brincadeiras } from './brincadeiras.js';
import { carinhos } from './carinhos.js';
import { conversas } from './conversas.js';
import { fotos } from './fotos.js';

/** o que as cenas usam, além dos passos */
function criarDirecao(M, passos) {
  const { papel } = M, { chegarEm } = passos;
  const deFrente = (...quem) => quem.forEach(p => p.olharFrente());
  const cara = (p, q) => { p.virarPara(q); q.virarPara(p); };
  /** anda a cena enquanto q estiver nela */
  function* comEle(q, cena) {
    // quem larga p no meio para este gerador, e não a cena: sem o `return` dela, o que ela pôs na tela ficava para sempre
    try {
      for (let r = cena.next(); !r.done;) {
        const dt = yield;
        if (!M.junto(q)) return;
        r = cena.next(dt);
      }
    } finally { cena.return(); }
  }
  /** monta o comportamento: acha o par, chega do lado dele e roda a cena. `longe` é para quem começa de onde está. */
  const cena = (nome, corpo, { longe = false } = {}) => function* (p, com) {
    const q = com ?? M.companhia(p, q => E.serve(nome, p.quem, q.quem));
    if (!q) return;
    try {
      if (longe) { papel.calar(q); M.segurar(q); } else if (!(yield* chegarEm(p, q))) return;
      M.segurar(q);
      yield* comEle(q, corpo(p, q));
    } finally {
      p.pose = null; p.ritmo = RITMO.anda; p.colado = false; p.largarCarona();
      if (M.junto(q)) { q.colado = false; q.largarCarona(); q.ritmo = RITMO.anda; }
      M.dispensar(q);
    }
  };
  return { ...passos, deFrente, cara, cena };
}

export function criarCenas(M, passos) {
  const direcao = criarDirecao(M, passos);
  return Object.assign({}, ...[conversas, brincadeiras, carinhos, fotos].map(criar => criar(M, direcao)));
}
