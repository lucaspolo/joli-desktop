// As cenas em que eles só falam.
import { conversasDe } from '../../nucleo/conversas/index.js';
import * as E from '../../nucleo/entre-eles.js';
import { esperar, sorteia } from '../../nucleo/roteiro.js';

/** o que p e q têm para conversar: quase sempre o que foi escrito para eles */
export function assuntoDe(M, p, q) {
  const sobre = M.boca.pais(p.quem, q.quem) && Math.random() < 0.35;
  return sobre || Math.random() < 0.2 ? M.boca.conversa(p.quem, q.quem, sobre) : sorteia(conversasDe(p.quem, q.quem));
}

export const conversas = (M, { cena, dizer, andar, deFrente, prosear }) => ({
  conversar: cena('conversar', function* (p, q) {
    yield* prosear([p, q], assuntoDe(M, p, q));
    q.pulo = 0.45;
  }),

  cochicho: cena('cochicho', function* (p, q) {
    p.colado = q.colado = true;
    const lado = Math.sign(q.pos.x - p.pos.x) || 1;
    yield* andar(p, [q.pos.x - lado * 0.55, q.pos.y]);
    p.virarPara(q); q.olharFrente();
    yield* dizer(p, E.COCHICHO.fala, q);
    q.virarPara(p); q.pulo = 0.45;
    yield* dizer(q, E.COCHICHO.ouve, p);
    // os dois olham para a pessoa, riem e disfarçam
    deFrente(p, q);
    yield* esperar(0.9);
    p.pose = q.pose = 'cocegas';
    yield* esperar(1.8);
    p.pose = q.pose = null;
    yield* dizer(p, E.COCHICHO.fim, q);
  }),
});
