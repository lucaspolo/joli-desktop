// As cenas de três ou mais. `roda` são todos, com quem puxou a cena no começo.
import { QUALQUER_TRIO, conversasDe, rodasDe } from '../../nucleo/conversas/index.js';
import * as E from '../../nucleo/entre-eles.js';
import { LINGUAS, linguaDe } from '../../nucleo/linguas.js';
import { esperar, rnd, sorteia } from '../../nucleo/roteiro.js';
import { vBatata } from '../aderecos.js';
import { RITMO } from '../atores.js';
import { coisa } from '../objetos.js';
import { VOLTA, arco } from '../passos.js';

const NOTAS = ['♪', '♫', '♩'];
const naLinguaDe = (a, falas) => falas[LINGUAS.indexOf(linguaDe(a.quem))];

export const grupos = (M, { grupo, texto, dizer, durante, poeira, deFrente, juntos, prosear }) => {
  const { palco, papel } = M;
  /** o meio da roda, longe o bastante das beiradas para caber `raio` de cada lado */
  function centro(p, raio) {
    const { x, y } = palco.paraTela(p.pos.x, p.pos.y), [x0] = palco.dentro(p.pos.x - raio, p.pos.y), [x1] = palco.dentro(p.pos.x + raio, p.pos.y);
    const meio = x < palco.tam.w / 2 ? x0 + raio : x1 - raio, [, z] = palco.paraChao(x, Math.min(palco.tam.h - 150, Math.max(330, y)));
    return [meio, z];
  }
  /** vão todos para uma fila de frente, e ficam nela na ordem da roda */
  function* emFila(roda, passo = 1.05) {
    const largura = passo * (roda.length - 1) / 2, [x, z] = centro(roda[0], largura);
    for (const a of roda) a.colado = true;
    yield* juntos(roda.map((a, i) => [a, [x - largura + i * passo, z + (i % 2) * 0.12]]));
  }
  const chamar = function* (p, lista) { yield* dizer(p, Math.random() < 0.4 ? E.RODA : lista); };
  const prosa = grupo('prosa', function* (roda) {
    yield* emFila(roda, 1);
    const deles = conversasDe(...roda.map(a => a.quem));
    // a escrita para os três ou, para ela não sair sempre, uma que serve para quaisquer três, cada um na sua língua
    yield* prosear(roda, deles.length && Math.random() < 0.75 ? sorteia(deles) : sorteia(QUALQUER_TRIO).map(([vez, falas, gestos]) => [roda[vez].quem, naLinguaDe(roda[vez], falas), gestos]));
    for (const a of roda) a.pulo = 0.45;
  });

  return {
  // prefere chamar quem tem conversa escrita com ele: ao acaso, com a casa cheia, esses três quase nunca se juntariam
  *prosa(p, quem) {
    const livres = M.livres(p), rodas = rodasDe(p.quem, livres.map(a => a.quem));
    yield* prosa(p, quem ?? (rodas.length ? sorteia(rodas).map(q => livres.find(a => a.quem === q)) : undefined));
  },

  telefone: grupo('telefone', function* (roda) {
    yield* chamar(roda[0], E.TELEFONE.chama);
    yield* emFila(roda, 0.9);
    const recado = sorteia(E.RECADOS_DO_TELEFONE.conversa), ultimo = roda.length - 1;
    for (let i = 0; i < ultimo; i++) {
      const [fala, ouve] = [roda[i], roda[i + 1]];
      fala.virarPara(ouve); ouve.olharFrente(); ouve.pose = 'abraco';
      const [dela] = E.RECADOS_DO_TELEFONE[fala.quem] ?? [recado.passa[i - 1]];
      yield* esperar(papel.falar(fala, i ? dela : naLinguaDe(fala, recado.sai)) * 0.8);
      ouve.pose = null; ouve.pulo = 0.3; papel.coracao(ouve, '?');
      yield* esperar(0.4);
    }
    const fim = roda[ultimo];
    fim.olharFrente(); fim.pose = 'mostrando'; fim.pulo = 0.45;
    yield* esperar(papel.falar(fim, naLinguaDe(fim, recado.chega)) + 0.4);
    for (const a of roda) if (a !== fim) a.pose = 'cocegas';
    yield* dizer(roda[0], E.TELEFONE.comeco);
  }),

  ciranda: grupo('ciranda', function* (roda) {
    yield* chamar(roda[0], E.CIRANDA.chama);
    const n = roda.length, raio = 0.55 + n * 0.16, [x, z] = centro(roda[0], raio + 0.4), FUNDO = 1.15;
    const ponto = (i, giro) => { const a = i / n * VOLTA + giro; return [x + Math.cos(a) * raio, z + Math.sin(a) * raio * FUNDO]; };
    for (const a of roda) a.colado = true;
    yield* juntos(roda.map((a, i) => [a, ponto(i, 0)]));
    let giro = 0, falta = 0, canta = 0;
    for (const a of roda) a.pose = 'abraco';
    // meia-volta no meio da música, e cada vez mais depressa
    yield* durante(11, (k, dt) => {
      giro += dt * (k < 0.45 ? 0.9 : -0.9 - k * 1.6);
      for (const [i, a] of roda.entries()) {
        a.colocar(...ponto(i, giro)); a.olhar(x, z);
        a.suspenso = true; a.alt = Math.abs(Math.sin(k * 45 + i)) * 0.06;
      }
      if ((falta -= dt) > 0) return;
      falta = 2.4;
      const a = roda[canta++ % n]; papel.falar(a, texto(a, E.CIRANDA.canta), 2.2); papel.coracao(roda[canta % n], sorteia(NOTAS));
    });
    // e vai todo mundo ao chão
    const lados = roda.map(a => Math.sign(a.pos.x - x) || 1);
    yield* durante(0.3, k => { for (const [i, a] of roda.entries()) { a.alt = 0; a.tomba = -lados[i] * (Math.PI / 2 - 0.1) * k * k; } });
    poeira(x, z, 12, 1.4);
    yield* esperar(1);
    yield* durante(0.35, k => { for (const [i, a] of roda.entries()) a.tomba = -lados[i] * (Math.PI / 2 - 0.1) * (1 - k); });
    for (const a of roda) { a.endireitar(); a.pose = 'cocegas'; }
    deFrente(...roda);
    yield* dizer(sorteia(roda), E.CIRANDA.caiu);
  }),

  trenzinho: grupo('trenzinho', function* (roda) {
    const [maquinista, ...vagoes] = roda, PASSO = 0.72;
    yield* chamar(maquinista, E.TRENZINHO.chama);
    const lado = palco.paraTela(maquinista.pos.x, 0).x < palco.tam.w / 2 ? 1 : -1, [x, z] = centro(maquinista, 0.6);
    for (const a of roda) a.colado = true;
    yield* juntos(roda.map((a, i) => [a, palco.dentro(x - lado * i * PASSO, z)]));
    for (const a of vagoes) a.pose = 'abraco';
    // cada vagão pisa por onde o maquinista passou
    const trilho = roda.map(a => a.pos.clone()).reverse(), destinos = [palco.lugar(), palco.lugar(), palco.lugar()];
    maquinista.ritmo = RITMO.anda * 1.15; maquinista.ir(destinos);
    let falta = 0.5, apita = 0;
    for (let t = 0; maquinista.estado === 'andando' && t < 22;) {
      const dt = yield;
      t += dt;
      if (maquinista.pos.distanceTo(trilho.at(-1)) > 0.04) trilho.push(maquinista.pos.clone());
      for (const [i, a] of vagoes.entries()) {
        let resta = (i + 1) * PASSO, j = trilho.length - 1;
        while (j > 0 && resta > 0) { resta -= trilho[j].distanceTo(trilho[j - 1]); j--; }
        a.ir([[trilho[j].x, trilho[j].y]]); a.ritmo = RITMO.anda * 1.3;
      }
      if ((falta -= dt) > 0) continue;
      falta = 2.6;
      const a = roda[apita++ % roda.length]; papel.falar(a, texto(a, E.TRENZINHO.anda), 2); papel.coracao(a, '♪');
    }
    for (const a of roda) { a.parar(); a.ritmo = RITMO.anda; }
    // a freada: um bate no outro
    for (const a of roda.toReversed()) { a.amassar(0.3); a.pulo = 0.3; yield* esperar(0.1); }
    for (const a of vagoes) a.pose = null;
    deFrente(...roda);
    yield* dizer(maquinista, E.TRENZINHO.fim);
  }),

  batata: grupo('batata', function* (roda, posta) {
    yield* chamar(roda[0], E.BATATA.chama);
    yield* emFila(roda, 1.15);
    deFrente(...roda);
    const batata = posta(coisa('batata', vBatata, 40), roda[0].pos.x, roda[0].pos.y + 0.3, 0.45), { position: o } = batata.objeto;
    let com = roda[0];
    for (let passe = Math.round(rnd(6, 10)), seg = 0.75; passe > 0; passe--, seg = Math.max(0.38, seg * 0.9)) {
      const para = sorteia(roda.filter(a => a !== com)), [x0, z0] = [com.pos.x, com.pos.y + 0.3];
      com.pose = 'erguendo';
      if (passe % 2) papel.falar(com, texto(com, E.BATATA.passa), 0.9);
      yield* durante(seg, k => { o.set(x0 + (para.pos.x - x0) * k, 0.45 + arco(k, 0.55 + Math.abs(para.pos.x - x0) * 0.15), z0 + (para.pos.y + 0.3 - z0) * k); batata.objeto.rotation.z = k * VOLTA; });
      com.pose = null; com = para; com.amassar(0.1);
      yield* esperar(0.06);
    }
    com.pose = 'sacudindo';
    const outro = roda.find(a => a !== com);
    papel.falar(outro, texto(outro, E.BATATA.queimou), 2);
    for (const a of roda) if (a !== com) a.pulo = 0.45;
    yield* esperar(1.6);
    com.pose = null; papel.coracao(com);
    yield* durante(0.4, k => { o.y = 0.45 + 0.15 * k; batata.objeto.scale.setScalar(1 - k * 0.9); });
    batata.tirar();
    yield* dizer(com, E.BATATA.ficou);
  }),
  };
};
