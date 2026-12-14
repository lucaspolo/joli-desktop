// As cenas em que eles brincam.
import { vBolinha } from '../../joli-farm/render/bonecos.js';
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../../nucleo/roteiro.js';
import { RITMO } from '../atores.js';
import { coisa } from '../objetos.js';

const MAOS = ['✊', '✋', '✌️'];

export const brincadeiras = (M, { cena, calado, texto, dizer, andar, arremessar, deFrente, cara }) => {
  const { palco, papel } = M;
  /** os dois correm ao mesmo tempo; volta quando o primeiro chega (ou os dois, com `todos`) */
  function* correr(p, pontoP, q, pontoQ, todos) {
    p.ir([pontoP]); q.ir([pontoQ]);
    yield* ate(() => (todos ? p.estado !== 'andando' && q.estado !== 'andando' : p.estado !== 'andando' || q.estado !== 'andando'), 20);
  }

  return {
  jokenpo: cena('jokenpo', function* (p, q) {
    yield* dizer(p, E.JOKENPO.chama, q);
    for (let vez = 0; vez < 3; vez++) {
      for (const parte of ['Jo...', 'ken...', 'pô!']) {
        p.pulo = q.pulo = 0.45;
        papel.falar(p, parte, 0.7); papel.falar(q, parte, 0.7);
        yield* esperar(0.75);
      }
      const a = Math.floor(rnd(0, 3)), b = Math.floor(rnd(0, 3));
      p.pose = q.pose = 'mostrando';
      papel.falar(p, MAOS[a], 2.4); papel.falar(q, MAOS[b], 2.4);
      yield* esperar(2.5);
      p.pose = q.pose = null;
      if (a === b) { yield* dizer(p, E.JOKENPO.empata, q); continue; }
      const [ganhou, perdeu] = (a - b + 3) % 3 === 1 ? [p, q] : [q, p];
      ganhou.pulo = 0.45; papel.coracao(ganhou, '★');
      yield* dizer(ganhou, E.JOKENPO.ganha, perdeu);
      yield* dizer(perdeu, E.JOKENPO.perde, ganhou);
      return;
    }
  }),

  bola: cena('bola', function* (p, q) {
    yield* dizer(p, E.BOLA.chama, q);
    const lado = Math.sign(p.pos.x - q.pos.x) || 1, [x, z] = palco.dentro(q.pos.x + lado * 2.1, q.pos.y);
    yield* andar(p, [x, z]);
    const bola = coisa('bola', vBolinha, 46), posta = palco.por(bola, { x: p.pos.x, z: p.pos.y, raio: 0.2, alto: 1.4 });
    try {
      bola.position.y = 0.4;
      for (let passe = Math.round(rnd(4, 7)), de = p, para = q; passe > 0; passe--, [de, para] = [para, de]) {
        cara(p, q);
        de.pulo = 0.3;
        const dentro = Math.sign(de.pos.x - para.pos.x) * 0.35, ultimo = passe === 1;
        bola.position.set(de.pos.x - dentro, 0.4, de.pos.y + 0.1);
        yield* arremessar(bola, para.pos.x + (ultimo ? 0 : dentro), para.pos.y + 0.1, 0.85, 0.75, ultimo ? para.altura : 0.4);
        if (!ultimo) { yield* esperar(0.12); continue; }
        // a última acerta a cabeça de quem devia pegar
        para.pose = 'tonto';
        papel.falar(para, texto(para, E.BOLA.erra, de));
        yield* arremessar(bola, para.pos.x + dentro * 3, para.pos.y + 0.7, 0.6, 0.5);
        de.pose = 'cocegas';
        yield* dizer(de, E.BOLA.ri, para);
      }
    } finally { posta.sumir(4); }
  }),

  pegaPega: cena('pegaPega', function* (p, q) {
    yield* dizer(p, E.PEGA.comeca, q);
    let pega = q, foge = p;
    for (let rodada = 0; rodada < 3; rodada++, [pega, foge] = [foge, pega]) {
      foge.ritmo = RITMO.corre; pega.ritmo = 0;
      const longe = () => [0, 1, 2, 3].map(palco.lugar).sort((a, b) => Math.hypot(b[0] - pega.pos.x, b[1] - pega.pos.y) - Math.hypot(a[0] - pega.pos.x, a[1] - pega.pos.y))[0];
      foge.ir([longe()]);
      yield* esperar(0.6);
      pega.ritmo = RITMO.corre * 1.12;
      // quem foge cansa, senão ninguém pega ninguém
      for (let t = 0; pega.perto(foge) > 0.75 && t < 12; t += yield) {
        pega.ir([[foge.pos.x, foge.pos.y]]);
        if (foge.estado !== 'andando') foge.ir([longe()]);
        foge.ritmo = RITMO.corre * Math.max(0.45, 1 - t * 0.07);
      }
      pega.parar(); foge.parar(); cara(pega, foge);
      foge.pulo = 0.45;
      yield* dizer(pega, E.PEGA.pegou, foge);
    }
    deFrente(p, q);
    yield* dizer(p, E.PEGA.fim, q);
  }),

  corrida: cena('corrida', function* (p, q) {
    const lado = palco.paraTela(p.pos.x, 0).x < palco.tam.w / 2 ? -1 : 1, z = p.pos.y;
    const linha = (l, dz) => palco.dentro(...palco.fora(l, z + dz));
    yield* dizer(p, E.CORRIDA.chama, q);
    yield* correr(p, linha(lado, 0), q, linha(lado, 0.9), true);
    p.angAlvo = q.angAlvo = -lado * Math.PI / 2;
    papel.falar(p, '3... 2... 1...', 1.8);
    yield* esperar(1.9);
    const [favorito, outro] = Math.random() < 0.5 ? [p, q] : [q, p];
    favorito.ritmo = RITMO.corre * 1.2 / (favorito.vel / 2.4); outro.ritmo = RITMO.corre * 1.12 / (outro.vel / 2.4);
    yield* correr(p, linha(-lado, 0), q, linha(-lado, 0.9));
    const ganhou = p.estado !== 'andando' ? p : q, perdeu = ganhou === p ? q : p;
    papel.coracao(ganhou, '★'); ganhou.pulo = 0.45;
    yield* ate(() => perdeu.estado !== 'andando', 8);
    deFrente(p, q);
    yield* dizer(ganhou, E.CORRIDA.ganha, perdeu);
    yield* dizer(perdeu, E.CORRIDA.perde, ganhou);
  }),

  danca: cena('danca', function* (p, q) {
    yield* dizer(p, E.DANCA.chama, q);
    deFrente(p, q);
    p.pose = q.pose = 'dancando';
    // no mesmo passo: é a hora do relógio de cada um que move a pose
    q.relogio = p.relogio;
    for (let i = 0; i < 12; i++) {
      papel.coracao(i % 2 ? p : q, sorteia(['♪', '♫', '♩']));
      if (i === 5) { p.pulo = q.pulo = 0.45; p.pose = q.pose = 'girando'; }
      if (i === 6) { q.relogio = p.relogio; p.pose = q.pose = 'dancando'; }
      yield* esperar(0.8);
    }
    p.pose = q.pose = 'mostrando'; p.pulo = q.pulo = 0.45;
    yield* dizer(q, E.DANCA.fim, p);
  }),

  susto: cena('susto', function* (p, q) {
    // o Kevin é profissional: espreita abaixado, empina para assustar e rola de rir
    const K = p.quem === 'kevin' ? E.SUSTO_DO_KEVIN : E.SUSTO;
    q.olharFrente();
    if (p.quem === 'kevin') p.pose = 'espreita';
    papel.falar(p, texto(p, E.SUSTO.vai, q), 4);
    const lado = Math.sign(p.pos.x - q.pos.x) || 1;
    p.ritmo = 0.32;
    p.ir([palco.dentro(q.pos.x + lado * (p.quem === 'kevin' ? 1.05 : 0.75), q.pos.y - 0.3)]);
    yield* ate(() => p.estado !== 'andando', 25);
    papel.calar(p); p.virarPara(q);
    yield* esperar(0.7);
    p.pulo = 0.45; p.pose = p.quem === 'kevin' ? 'buu' : 'girando';
    papel.falar(p, texto(p, K.grita, q), 1.6);
    yield* esperar(0.15);
    // pula de verdade: sai do chão e cai
    q.alt = 0.01; q.queda = -3.4;
    papel.falar(q, texto(q, K.leva, p));
    yield* esperar(0.5);
    p.pose = 'cocegas';
    yield* esperar(1.2);
    q.virarPara(p);
    yield* calado(q);
    yield* dizer(p, K.ri, q);
    p.pose = null;
    yield* dizer(q, E.SUSTO.reclama, p);
  }, { longe: true }),
  };
};
