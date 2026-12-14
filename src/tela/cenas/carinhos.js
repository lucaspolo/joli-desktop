// As cenas em que eles se cuidam.
import * as THREE from 'three';
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, sorteia } from '../../nucleo/roteiro.js';
import { coisa, lancheDe, vBombom, vMorro, vSol } from '../objetos.js';

export const carinhos = (M, { cena, diz, dizer, andar, posar, deFrente, cara }) => {
  const { palco, papel } = M;
  return {
  abraco: cena('abraco', function* (p, q) {
    yield* dizer(p, E.ABRACO.pede, q);
    p.colado = q.colado = true;
    const lado = Math.sign(q.pos.x - p.pos.x) || 1;
    yield* andar(p, [q.pos.x - lado * (p.raio + q.raio) * 0.62, q.pos.y]);
    cara(p, q);
    p.pose = q.pose = 'abraco';
    for (let i = 0; i < 3; i++) { papel.coracao(i % 2 ? p : q); yield* esperar(0.7); }
    yield* dizer(q, E.ABRACO.recebe, p);
    p.pose = q.pose = null;
    deFrente(p, q);
  }),

  dividir: cena('dividir', function* (p, q) {
    yield* dizer(p, E.DIVIDIR.chama, q);
    const prato = quem => palco.por(lancheDe(p.quem, 40), { x: quem.pos.x, z: quem.pos.y + 0.5, raio: 0.25, alto: 0.4 });
    const pratos = [prato(p), prato(q)];
    try {
      deFrente(p, q);
      yield* esperar(0.5);
      p.pose = q.pose = 'farejando';
      for (const resto of [0.75, 0.5, 0.25]) { yield* esperar(0.9); for (const c of pratos) c.objeto.scale.setScalar(resto); }
      yield* esperar(0.6);
      p.pose = q.pose = null;
    } finally { for (const c of pratos) c.tirar(); }
    papel.coracao(p); papel.coracao(q);
    yield* dizer(q, E.DIVIDIR.come, p);
  }),

  carona: cena('carona', function* (p, q) {
    const { leve } = E.carona(p.quem, q.quem), [em, de] = leve === p.quem ? [p, q] : [q, p];
    yield* dizer(em, E.CARONA.pede, de);
    yield* dizer(de, E.CARONA.leva, em);
    em.pegarCarona(de);
    yield* diz(em, E.CARONA.anda, de);
    for (let i = 0; i < 3; i++) yield* andar(de, palco.lugar(), i === 1);
    de.olharFrente();
    yield* esperar(0.4);
    em.largarCarona();
    em.pulo = 0.45;
    yield* ate(() => em.alt <= 0, 2);
    yield* posar(de, 'tonto', 1.4);
    yield* dizer(de, E.CARONA.desce, em);
  }),

  // o Popo e a Popi: sentam juntinhos, e o sol se põe atrás do morro enquanto eles conversam
  namorar: cena('namorar', function* (um, outra) {
    const [popo, popi] = um.quem === 'popo' ? [um, outra] : [outra, um];
    yield* dizer(popo, E.POR_DO_SOL.chama, popi);
    um.colado = outra.colado = true;
    const lado = Math.sign(popi.pos.x - popo.pos.x) || 1, perto = (popo.raio + popi.raio) * 0.8;
    yield* andar(popo, [popi.pos.x - lado * perto, popi.pos.y]);
    const ceu = new THREE.Group(), meio = (popo.pos.x + popi.pos.x) / 2, sol = coisa('sol0', () => vSol(0), 34);
    sol.position.z = -0.25; ceu.add(coisa('morro', vMorro, 30), sol);
    const fundo = palco.por(ceu, { x: meio, z: popo.pos.y - 0.75, raio: 1, alto: 1.15 });
    const bombom = palco.por(coisa('bombom', vBombom, 48), { x: meio, z: popo.pos.y + 0.5, raio: 0.15, alto: 0.3 });
    bombom.objeto.visible = false;
    // o sol anda por conta própria, um cubinho de cada vez, e some com o fim da conversa
    let t = 0, desceu = 0;
    fundo.passo = dt => {
      t += dt;
      const desce = Math.min(38, Math.floor(t));
      if (desce !== desceu) { desceu = desce; sol.geometry = coisa('sol' + desce, () => vSol(desce), 34).geometry; }
    };
    try {
      popo.pose = popi.pose = 'sentado';
      popo.angAlvo = lado * 0.35; popi.angAlvo = -lado * 0.35;
      yield* esperar(1.2);
      bombom.objeto.visible = true;
      yield* dizer(popo, E.POR_DO_SOL.bombom, popi);
      for (const resto of [0.7, 0.4]) { yield* esperar(0.5); bombom.objeto.scale.setScalar(resto); }
      bombom.tirar();
      yield* dizer(popi, E.POR_DO_SOL.prova, popo);
      papel.coracao(popi);
      for (const [quem, fala] of sorteia(E.POR_DO_SOL.conversa)) { yield* esperar(papel.falar(quem === 'popo' ? popo : popi, fala) + 0.5); }
      for (let i = 0; i < 4; i++) { papel.coracao(i % 2 ? popo : popi, i === 3 ? '★' : undefined); yield* esperar(0.7); }
    } finally { bombom.tirar(); fundo.sumir(1.5); }
    popo.pose = popi.pose = null;
    deFrente(popo, popi);
  }),
  };
};
