// As cenas em que eles se cuidam.
import * as THREE from 'three';
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../../nucleo/roteiro.js';
import { vArcoIris, vGuardaChuva, vNuvem, vPingo, vToalha } from '../aderecos.js';
import { coisa, lancheDe, vBombom, vMorro, vSol } from '../objetos.js';
import { suave } from '../passos.js';
import { assuntoDe } from './conversas.js';

export const carinhos = (M, { cena, texto, diz, dizer, andar, posar, durante, crescer, deFrente, cara, juntos, meio, prosear }) => {
  const { palco, papel, folhas } = M;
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

  // a nuvem escolhe um, e o outro chega com o guarda-chuva
  chuva: cena('chuva', function* (p, q, posta) {
    const [traz, molha] = p.quem === 'luma' ? [q, p] : [p, q], [x, z] = meio(p, q, 1.4), ALTURA = 2.15, lado = Math.sign(traz.pos.x - molha.pos.x) || 1;
    deFrente(p, q);
    yield* juntos([[molha, [x, z]], [traz, palco.dentro(x + lado * 1.9, z + 0.1)]]);
    deFrente(p, q);
    const nuvem = posta(coisa('nuvem', vNuvem, 24), x + lado * 2.4, z, ALTURA, 0.8, 0.5), { position: ceu } = nuvem.objeto;
    nuvem.objeto.scale.setScalar(0.3);
    yield* durante(1.6, k => { ceu.x = x + lado * 2.4 * (1 - suave(k)); nuvem.objeto.scale.setScalar(0.3 + 0.7 * k); });
    // cada pingo cai até o chão, ou até o guarda-chuva
    const pingos = Array.from({ length: 16 }, () => Object.assign(posta(coisa('pingo', vPingo, 46), x, z + 0.05, ALTURA, 0.05, 0.1), { dx: rnd(-0.55, 0.55), dz: rnd(-0.1, 0.35), y: rnd(0, ALTURA), vel: rnd(3.2, 4.6) }));
    let telhado = 0, seca = false;
    nuvem.passo = dt => {
      for (const g of pingos) {
        g.y -= g.vel * dt;
        const chao = telhado && Math.abs(g.dx) < 0.5 ? telhado : 0;
        if (g.y <= chao) { g.y = ALTURA - 0.05; g.dx = rnd(-0.55, 0.55); g.objeto.visible = !seca; }
        g.objeto.position.set(ceu.x + g.dx, g.y, z + g.dz);
      }
    };
    papel.falar(molha, texto(molha, E.CHUVA.molhou, traz));
    yield* durante(1.2, () => {});
    // foge para um lado e para o outro, e a nuvem vai atrás
    for (const d of [-0.7, 0.6, 0]) {
      molha.ir([[x + d, z]]);
      yield* durante(0.95, (_, dt) => { ceu.x += (molha.pos.x - ceu.x) * Math.min(1, dt * 5); });
    }
    molha.olharFrente(); molha.pose = 'sacudindo';
    const sombrinha = posta(coisa('guardaChuva', vGuardaChuva, 34), traz.pos.x, z + 0.1, 0, 0.55, 1.6), { position: cabo } = sombrinha.objeto;
    p.colado = q.colado = true;
    // as alpacas são altas: o guarda-chuva sobe para caber todo mundo
    const segura = Math.max(0.35, Math.max(p.altura, q.altura) - 0.62);
    const seguir = () => { cabo.set(traz.pos.x - lado * 0.36, segura, z + 0.12); };
    traz.pose = null; seguir(); yield* crescer(sombrinha.objeto, 0.3);
    traz.ir([[x + lado * 0.62, z]]);
    yield* ate(() => { seguir(); return traz.estado !== 'andando'; }, 6);
    const xs = cabo.x;
    molha.pose = null; molha.conversarCom(traz); traz.conversarCom(molha); traz.pose = 'mostrando';
    yield* durante(0.3, k => { cabo.x = xs + (x + lado * 0.3 - xs) * k; ceu.x += (x + lado * 0.3 - ceu.x) * k; });
    telhado = segura + 0.8;
    p.teto = q.teto = telhado + 0.15;
    yield* dizer(traz, E.CHUVA.traz, molha);
    papel.coracao(molha);
    yield* dizer(molha, E.CHUVA.agradece, traz);
    seca = true;
    yield* esperar(0.7);
    const arco = posta(coisa('arcoIris', vArcoIris, 34), x + lado * 0.3, z - 0.5, 0, 1.2, 1.3);
    arco.objeto.scale.set(1, 0.05, 1);
    yield* durante(1, k => { arco.objeto.scale.y = 0.05 + 0.95 * suave(k); ceu.y = ALTURA + k * 0.5; nuvem.objeto.scale.setScalar(Math.max(0.05, 1 - k)); });
    nuvem.tirar(); sombrinha.sumir(); traz.pose = null; p.teto = q.teto = 1.2;
    deFrente(p, q);
    yield* dizer(molha, E.CHUVA.arcoIris, traz);
    papel.coracao(p); papel.coracao(q);
    yield* esperar(0.8);
  }),

  soneca: cena('soneca', function* (p, q) {
    yield* dizer(p, E.SONECA.boceja, q);
    yield* dizer(q, E.SONECA.topa, p);
    const [x, z] = meio(p, q, 1.8), lado = Math.sign(q.pos.x - p.pos.x) || 1;
    p.colado = q.colado = true;
    yield* juntos([[p, [x - lado * 0.75, z]], [q, [x + lado * 0.75, z + 0.35]]]);
    deFrente(p, q);
    p.pose = 'dormindo'; yield* esperar(0.7); q.pose = 'dormindo';
    for (let i = 0; i < 2; i++) { papel.falar(p, 'Zzz...', 2.2); yield* esperar(1.2); papel.falar(q, 'Zzz...', 2.2); yield* esperar(2); }
    // conversam dormindo
    yield* dizer(p, E.SONECA.sonha, q);
    yield* dizer(q, E.SONECA.responde, p);
    papel.falar(p, 'Zzz...', 2); papel.falar(q, 'Zzz...', 2);
    yield* esperar(2.4);
    // um ronca tão alto que acorda os dois
    const [roncou, outro] = Math.random() < 0.5 ? [p, q] : [q, p];
    papel.falar(roncou, 'RÓÓÓÓNC!', 1.4); folhas.tremer(0.5);
    yield* esperar(0.5);
    p.pose = q.pose = null;
    for (const a of [p, q]) { a.alt = 0.01; a.queda = -2.6; }
    yield* esperar(1);
    cara(p, q);
    yield* dizer(roncou, E.SONECA.acorda, outro);
    yield* dizer(outro, E.SONECA.culpa, roncou);
  }),

  piquenique: cena('piquenique', function* (p, q, posta) {
    yield* dizer(p, E.PIQUENIQUE.chama, q);
    const [x, z] = meio(p, q, 1.8), lado = Math.sign(q.pos.x - p.pos.x) || 1;
    p.colado = q.colado = true;
    const toalha = posta(coisa('toalha', vToalha, 36), x, z + 0.4, 0, 0.8, 0.1);
    yield* crescer(toalha.objeto, 0.4);
    yield* juntos([[p, [x - lado * 1.05, z + 0.2]], [q, [x + lado * 1.05, z + 0.2]]]);
    const comidas = [[p.quem, -0.36, 0.3], [q.quem, 0.36, 0.3], [sorteia(['ed', 'popi', 'picolla'].filter(k => k !== p.quem && k !== q.quem)), 0, 0.65]].map(([quem, dx, dz]) => posta(lancheDe(quem, 50), x + lado * dx, z + dz, 0.03, 0.25, 0.4));
    for (const c of comidas) { yield* crescer(c.objeto, 0.18); }
    p.pose = q.pose = 'sentado'; p.conversarCom(q); q.conversarCom(p);
    yield* esperar(0.5);
    yield* prosear([p, q], assuntoDe(M, p, q), true);
    for (const resto of [0.7, 0.4, 0]) {
      p.amassar(0.1); q.amassar(0.1); papel.coracao(resto > 0.5 ? p : q);
      yield* esperar(0.7);
      for (const c of comidas) if (resto) c.objeto.scale.setScalar(resto); else c.tirar();
    }
    yield* dizer(q, E.PIQUENIQUE.fim, p);
    p.pose = q.pose = null;
  }),
  };
};
