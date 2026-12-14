// As cenas em que eles só falam.
import { conversasDe } from '../../nucleo/conversas/index.js';
import * as E from '../../nucleo/entre-eles.js';
import { esperar, sorteia } from '../../nucleo/roteiro.js';

export const conversas = (M, { cena, dizer, andar, deFrente }) => {
  const { papel } = M;
  return {
  conversar: cena('conversar', function* (p, q) {
    const deles = conversasDe(p.quem, q.quem);
    const sobre = M.boca.pais && Math.random() < 0.35;
    for (const [quem, fala] of sobre || !deles.length || Math.random() < 0.25 ? M.boca.conversa(p.quem, q.quem, sobre) : sorteia(deles)) {
      const fala1 = quem === p.quem ? p : q;
      p.conversarCom(q); q.conversarCom(p);
      fala1.acenar(1.2);
      yield* esperar(papel.falar(fala1, fala) + 0.3);
    }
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
  };
};
