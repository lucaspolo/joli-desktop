// As cenas de dois: `p` chama e conduz, e `q` fica por conta dele (M.segurar) até a cena acabar. Se a pessoa pegar `q` no
// meio, a cena para ali. Que cena serve para cada dupla, e as falas, estão em src/nucleo/entre-eles.js.
import * as THREE from 'three';
import { vBolinha } from '../joli-farm/render/bonecos.js';
import * as E from '../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../nucleo/roteiro.js';
import { RITMO } from './atores.js';
import { coisa, lancheDe, vBombom, vMorro, vSol } from './objetos.js';

const MAOS = ['✊', '✋', '✌️'];

/** a setinha do mouse de olhinhos, que é o que o Hud vê do outro lado da câmera */
function desenharSetinha() {
  const c = document.createElement('canvas'), k = 2;
  c.width = 186 * k; c.height = 150 * k; c.style.aspectRatio = '186 / 150';
  const g = c.getContext('2d');
  g.scale(k, k); g.translate(62, 22); g.scale(5.4, 5.4);
  g.lineWidth = 0.9; g.lineJoin = 'round'; g.strokeStyle = '#3b2a20'; g.fillStyle = '#fff';
  g.stroke(new Path2D('M0 0 L0 16 L4 12.4 L6.6 18.4 L9 17.4 L6.5 11.5 L11.6 11.5 Z')); g.fill(new Path2D('M0 0 L0 16 L4 12.4 L6.6 18.4 L9 17.4 L6.5 11.5 L11.6 11.5 Z'));
  g.fillStyle = '#3b2a20';
  for (const x of [2.2, 5]) { g.beginPath(); g.arc(x, 7.6, 0.75, 0, 7); g.fill(); }
  g.lineWidth = 0.5; g.beginPath(); g.arc(3.6, 8.8, 1.1, 0.3, 2.8); g.stroke();
  return c;
}

export function criarADois(M, { calado, texto: falaDe, andar, posar, arremessar, chegarEm }) {
  const { palco, papel, folhas } = M;
  const sinal = v => (Math.random() < 0.5 ? -v : v);
  /** a fala de p para q, com o apelido */
  const texto = (p, q, lista) => falaDe(p, lista, q);
  function* diz(p, q, lista) { yield* calado(p); return papel.falar(p, texto(p, q, lista)); }
  function* dizer(p, q, lista) { yield* esperar((yield* diz(p, q, lista)) + 0.3); }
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

  /** os dois correm ao mesmo tempo; volta quando o primeiro chega (ou os dois, com `todos`) */
  function* correr(p, pontoP, q, pontoQ, todos) {
    p.ir([pontoP]); q.ir([pontoQ]);
    yield* ate(() => (todos ? p.estado !== 'andando' && q.estado !== 'andando' : p.estado !== 'andando' || q.estado !== 'andando'), 20);
  }

  /** o Hud troca de roupa num giro, vai para a frente deles, conta até três e a foto fica na tela */
  function* fotografar(hud, modelos) {
    try {
      hud.pulo = 0.45; hud.vestir(true);
      yield* posar(hud, 'girando', 0.6);
      hud.olharFrente();
      yield* dizer(hud, modelos[0], E.FOTO.chega);
      const meio = modelos.reduce((s, m) => s + m.pos.x, 0) / modelos.length, z = modelos[0].pos.y, lado = palco.paraTela(meio, 0).x < palco.tam.w / 2 ? 1 : -1;
      yield* andar(hud, palco.dentro(meio + lado * 1.5, z + 0.9), true);
      hud.olhar(meio, z);
      deFrente(...modelos);
      yield* dizer(hud, modelos[0], modelos.length > 1 ? E.FOTO.pedeDois : E.FOTO.pede);
      modelos.forEach((m, i) => { m.pose = sorteia(i ? ['mostrando', 'dancando'] : ['mostrando', 'sentado', 'dancando']); });
      hud.pose = 'fotografando';
      papel.falar(modelos[0], texto(modelos[0], hud, E.FOTO.xis));
      papel.falar(hud, E.FOTO.conta, 2.4);
      yield* esperar(2.5);
      let retrato = null;
      palco.retratar(modelos.map(m => m.caixa()), r => { retrato = r; });
      yield* ate(() => retrato, 1);
      papel.clarao(...modelos);
      yield* esperar(0.4);
      hud.pose = null;
      if (retrato) {
        const nomes = modelos.map(M.nome).join(' e '), f = folhas.criarFoto(retrato, `${nomes}, por Hud`), { x, y } = palco.paraTela(meio, z);
        // do lado dos modelos que o Hud deixou livre, ou acima deles se ali não couber
        f.por(x - lado * (30 + 75 * modelos.length) - (lado > 0 ? f.w : 0), y - f.h * 0.9);
        f.girar(sinal(rnd(2, 5))); f.caber();
      }
      for (const m of modelos) m.pose = null;
      hud.olharFrente(); hud.pulo = 0.45;
      yield* dizer(hud, modelos[0], E.FOTO.gostou);
    } finally { hud.pose = null; hud.vestir(false); }
  }

  return {
  /** sozinho, o Hud fotografa a setinha do mouse */
  *fotografar(p) {
    const q = M.companhia(p);
    if (q) { yield* this.foto(p, q); return; }
    try {
      p.pulo = 0.45; p.vestir(true);
      yield* posar(p, 'girando', 0.6);
      p.olharFrente();
      yield* dizer(p, p, E.FOTO.chega);
      p.pose = 'fotografando';
      yield* dizer(p, p, E.FOTO.vocePede);
      papel.falar(p, E.FOTO.conta, 2.4);
      yield* esperar(2.5);
      papel.clarao(p);
      const f = folhas.criarFoto(desenharSetinha(), 'A setinha, por Hud'), { x, y } = palco.paraTela(p.pos.x, p.pos.y);
      f.por(x + (x < palco.tam.w / 2 ? 80 : -80 - f.w), y - f.h); f.girar(sinal(rnd(2, 5))); f.caber();
      p.pose = null;
      yield* dizer(p, p, E.FOTO.setinha);
    } finally { p.pose = null; p.vestir(false); }
  },
  conversar: cena('conversar', function* (p, q) {
    const deles = E.ENTRE[E.parDe(p.quem, q.quem)];
    const sobre = M.boca.pais && Math.random() < 0.35;
    for (const [quem, fala] of sobre || !deles || Math.random() < 0.25 ? M.boca.conversa(p.quem, q.quem, sobre) : sorteia(deles)) {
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
    yield* dizer(p, q, E.COCHICHO.fala);
    q.virarPara(p); q.pulo = 0.45;
    yield* dizer(q, p, E.COCHICHO.ouve);
    // os dois olham para a pessoa, riem e disfarçam
    deFrente(p, q);
    yield* esperar(0.9);
    p.pose = q.pose = 'cocegas';
    yield* esperar(1.8);
    p.pose = q.pose = null;
    yield* dizer(p, q, E.COCHICHO.fim);
  }),

  jokenpo: cena('jokenpo', function* (p, q) {
    yield* dizer(p, q, E.JOKENPO.chama);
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
      if (a === b) { yield* dizer(p, q, E.JOKENPO.empata); continue; }
      const [ganhou, perdeu] = (a - b + 3) % 3 === 1 ? [p, q] : [q, p];
      ganhou.pulo = 0.45; papel.coracao(ganhou, '★');
      yield* dizer(ganhou, perdeu, E.JOKENPO.ganha);
      yield* dizer(perdeu, ganhou, E.JOKENPO.perde);
      return;
    }
  }),

  bola: cena('bola', function* (p, q) {
    yield* dizer(p, q, E.BOLA.chama);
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
        papel.falar(para, texto(para, de, E.BOLA.erra));
        yield* arremessar(bola, para.pos.x + dentro * 3, para.pos.y + 0.7, 0.6, 0.5);
        de.pose = 'cocegas';
        yield* dizer(de, para, E.BOLA.ri);
      }
    } finally { posta.sumir(4); }
  }),

  abraco: cena('abraco', function* (p, q) {
    yield* dizer(p, q, E.ABRACO.pede);
    p.colado = q.colado = true;
    const lado = Math.sign(q.pos.x - p.pos.x) || 1;
    yield* andar(p, [q.pos.x - lado * (p.raio + q.raio) * 0.62, q.pos.y]);
    cara(p, q);
    p.pose = q.pose = 'abraco';
    for (let i = 0; i < 3; i++) { papel.coracao(i % 2 ? p : q); yield* esperar(0.7); }
    yield* dizer(q, p, E.ABRACO.recebe);
    p.pose = q.pose = null;
    deFrente(p, q);
  }),

  pegaPega: cena('pegaPega', function* (p, q) {
    yield* dizer(p, q, E.PEGA.comeca);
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
      yield* dizer(pega, foge, E.PEGA.pegou);
    }
    deFrente(p, q);
    yield* dizer(p, q, E.PEGA.fim);
  }),

  corrida: cena('corrida', function* (p, q) {
    const lado = palco.paraTela(p.pos.x, 0).x < palco.tam.w / 2 ? -1 : 1, z = p.pos.y;
    const linha = (l, dz) => palco.dentro(...palco.fora(l, z + dz));
    yield* dizer(p, q, E.CORRIDA.chama);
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
    yield* dizer(ganhou, perdeu, E.CORRIDA.ganha);
    yield* dizer(perdeu, ganhou, E.CORRIDA.perde);
  }),

  danca: cena('danca', function* (p, q) {
    yield* dizer(p, q, E.DANCA.chama);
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
    yield* dizer(q, p, E.DANCA.fim);
  }),

  susto: cena('susto', function* (p, q) {
    // o Kevin é profissional: espreita abaixado, empina para assustar e rola de rir
    const K = p.quem === 'kevin' ? E.SUSTO_DO_KEVIN : E.SUSTO;
    q.olharFrente();
    if (p.quem === 'kevin') p.pose = 'espreita';
    papel.falar(p, texto(p, q, E.SUSTO.vai), 4);
    const lado = Math.sign(p.pos.x - q.pos.x) || 1;
    p.ritmo = 0.32;
    p.ir([palco.dentro(q.pos.x + lado * (p.quem === 'kevin' ? 1.05 : 0.75), q.pos.y - 0.3)]);
    yield* ate(() => p.estado !== 'andando', 25);
    papel.calar(p); p.virarPara(q);
    yield* esperar(0.7);
    p.pulo = 0.45; p.pose = p.quem === 'kevin' ? 'buu' : 'girando';
    papel.falar(p, texto(p, q, K.grita), 1.6);
    yield* esperar(0.15);
    // pula de verdade: sai do chão e cai
    q.alt = 0.01; q.queda = -3.4;
    papel.falar(q, texto(q, p, K.leva));
    yield* esperar(0.5);
    p.pose = 'cocegas';
    yield* esperar(1.2);
    q.virarPara(p);
    yield* calado(q);
    yield* dizer(p, q, K.ri);
    p.pose = null;
    yield* dizer(q, p, E.SUSTO.reclama);
  }, { longe: true }),

  dividir: cena('dividir', function* (p, q) {
    yield* dizer(p, q, E.DIVIDIR.chama);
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
    yield* dizer(q, p, E.DIVIDIR.come);
  }),

  foto: cena('foto', function* (p, q) {
    const hud = [p, q].find(a => a.quem === 'hud');
    if (hud) { yield* fotografar(hud, [hud === p ? q : p]); return; }
    yield* dizer(p, q, E.FOTO.chama);
    const vem = M.visita('hud');
    if (!vem) return;
    try {
      M.segurar(vem);
      p.colado = q.colado = true;
      const lado = Math.sign(p.pos.x - q.pos.x) || 1;
      yield* andar(p, [q.pos.x + lado * (p.raio + q.raio) * 0.9, q.pos.y]);
      deFrente(p, q);
      yield* fotografar(vem, [p, q]);
    } finally { M.dispensar(vem); }
  }),

  carona: cena('carona', function* (p, q) {
    const { leve } = E.carona(p.quem, q.quem), [em, de] = leve === p.quem ? [p, q] : [q, p];
    yield* dizer(em, de, E.CARONA.pede);
    yield* dizer(de, em, E.CARONA.leva);
    em.pegarCarona(de);
    yield* diz(em, de, E.CARONA.anda);
    for (let i = 0; i < 3; i++) yield* andar(de, palco.lugar(), i === 1);
    de.olharFrente();
    yield* esperar(0.4);
    em.largarCarona();
    em.pulo = 0.45;
    yield* ate(() => em.alt <= 0, 2);
    yield* posar(de, 'tonto', 1.4);
    yield* dizer(de, em, E.CARONA.desce);
  }),

  // o Popo e a Popi: sentam juntinhos, e o sol se põe atrás do morro enquanto eles conversam
  namorar: cena('namorar', function* (um, outra) {
    const [popo, popi] = um.quem === 'popo' ? [um, outra] : [outra, um];
    yield* dizer(popo, popi, E.POR_DO_SOL.chama);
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
      yield* dizer(popo, popi, E.POR_DO_SOL.bombom);
      for (const resto of [0.7, 0.4]) { yield* esperar(0.5); bombom.objeto.scale.setScalar(resto); }
      bombom.tirar();
      yield* dizer(popi, popo, E.POR_DO_SOL.prova);
      papel.coracao(popi);
      for (const [quem, fala] of sorteia(E.POR_DO_SOL.conversa)) { yield* esperar(papel.falar(quem === 'popo' ? popo : popi, fala) + 0.5); }
      for (let i = 0; i < 4; i++) { papel.coracao(i % 2 ? popo : popi, i === 3 ? '★' : undefined); yield* esperar(0.7); }
    } finally { bombom.tirar(); fundo.sumir(1.5); }
    popo.pose = popi.pose = null;
    deFrente(popo, popi);
  }),
  };
}
