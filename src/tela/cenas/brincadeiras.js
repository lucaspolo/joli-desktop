// As cenas em que eles brincam.
import * as THREE from 'three';
import { vBolinha } from '../../joli-farm/render/bonecos.js';
import { GANGORRA, vGangorraBase, vGangorraTabua } from '../../joli-farm/render/modelos.js';
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../../nucleo/roteiro.js';
import { vBolha, vCorda, vMoita } from '../aderecos.js';
import { RITMO } from '../atores.js';
import { coisa } from '../objetos.js';
import { VOLTA, arco, suave } from '../passos.js';

const MAOS = ['✊', '✋', '✌️'];

export const brincadeiras = (M, { cena, calado, texto, diz, dizer, andar, posar, durante, arremessar, poeira, pularPara, deFrente, cara, juntos, meio, truque }) => {
  const { palco, papel } = M;
  /** os dois correm ao mesmo tempo; volta quando o primeiro chega (ou os dois, com `todos`) */
  function* correr(p, pontoP, q, pontoQ, todos) {
    p.ir([pontoP]); q.ir([pontoQ]);
    yield* ate(() => (todos ? p.estado !== 'andando' && q.estado !== 'andando' : p.estado !== 'andando' || q.estado !== 'andando'), 20);
  }

  /** a moita balança */
  function* mexer({ objeto }) { yield* durante(0.9, k => { objeto.rotation.z = Math.sin(k * 30) * 0.09 * (1 - k); }); }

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

  gangorra: cena('gangorra', function* (p, q, posta) {
    yield* dizer(p, E.GANGORRA.chama, q);
    const CUBO = 1 / 10, [x, z] = meio(p, q, 1.6), alto = GANGORRA.pivo[1] * CUBO, braco = GANGORRA.assentos[1][0] * CUBO, banco = 2 * CUBO;
    const [um, outro] = p.pos.x < q.pos.x ? [p, q] : [q, p];
    yield* juntos([[um, [x - 1.1, z]], [outro, [x + 1.1, z]]]);
    posta(coisa('gangorra', vGangorraBase, 10, GANGORRA.pivo.with(1, 0)), x, z - 0.05, 0, 0.9, 0.9);
    const tabua = posta(coisa('gangorraTabua', vGangorraTabua, 10), x, z - 0.05, alto, 0.9, 0.6).objeto;
    const bancos = [-1, 1].map(lado => ({ lado, pos: new THREE.Vector2(x + lado * braco, z), ang: -lado * 0.95, alt: 0, fase: 0, assento: [0, alto + banco] }));
    const inclinar = a => {
      tabua.rotation.z = a;
      for (const b of bancos) { b.pos.x = x + Math.cos(a) * braco * b.lado - Math.sin(a) * banco; b.assento[1] = alto + Math.sin(a) * braco * b.lado + Math.cos(a) * banco; }
    };
    for (const [i, a] of [um, outro].entries()) { yield* pularPara(a, bancos[i].pos.x, z, alto + banco); a.pegarCarona(bancos[i]); }
    yield* durante(6.2, k => { inclinar(Math.sin(k * 16) * 0.4 * Math.min(1, k * 6)); });
    const a = peso => Math.sign(peso) * 0.46, dif = E.peso(um.quem) / E.peso(outro.quem), parou = tabua.rotation.z;
    if (dif < 1.5 && dif > 1 / 1.5) {
      yield* durante(0.5, k => inclinar(parou * (1 - k)));
    } else {
      // o mais pesado senta de vez, e o outro fica lá em cima, até a catapulta
      const desce = dif > 1 ? a(1) : a(-1), [leve, pesado] = dif > 1 ? [outro, um] : [um, outro];
      yield* durante(0.4, k => inclinar(parou + (desce - parou) * k * k));
      pesado.amassar(0.3);
      yield* dizer(leve, E.GANGORRA.presoNoAlto, pesado);
      yield* dizer(pesado, E.GANGORRA.pesado, leve);
      yield* durante(0.35, k => inclinar(desce * (1 - 2 * suave(k))));
      yield* durante(0.14, k => inclinar(-desce * (1 - 2 * k)));
      pesado.amassar(0.45);
      const x0 = leve.pos.x, alt0 = leve.alt, lado = Math.sign(x0 - x), [fim] = palco.dentro(x0 + lado * 1.1, z);
      leve.largarCarona(); leve.suspenso = true; leve.pose = 'cocegas';
      yield* durante(1.25, k => { leve.colocar(x0 + (fim - x0) * k, z); leve.alt = alt0 * (1 - k) + arco(k, 1.5); leve.tomba = -lado * VOLTA * 2 * k; });
      leve.endireitar(); leve.alt = 0; leve.pose = null; leve.amassar(0.5); poeira(leve.pos.x, z);
      yield* dizer(leve, E.GANGORRA.voou, pesado);
    }
    for (const quem of [um, outro]) if (quem.montado) { quem.largarCarona(); yield* pularPara(quem, ...palco.dentro(quem.pos.x + Math.sign(quem.pos.x - x) * 0.5, z + 0.15), 0); }
    deFrente(p, q);
    yield* dizer(q, E.GANGORRA.fim, p);
  }),

  caboDeGuerra: cena('caboDeGuerra', function* (p, q, posta) {
    yield* dizer(p, E.CABO_DE_GUERRA.chama, q);
    const [x, z] = meio(p, q, 2.2), [um, outro] = p.pos.x < q.pos.x ? [p, q] : [q, p], longe = 0.98;
    yield* juntos([[um, [x - longe, z]], [outro, [x + longe, z]]]);
    cara(um, outro);
    const corda = posta(coisa('corda', vCorda, 38), x, z + 0.06, Math.min(um.altura, outro.altura) * 0.42, 1);
    const ganhou = Math.random() < E.forca(um.quem) ** 2 / (E.forca(um.quem) ** 2 + E.forca(outro.quem) ** 2) ? um : outro, perdeu = ganhou === um ? outro : um, puxa = ganhou === um ? -1 : 1;
    um.colado = outro.colado = true; um.eixo = outro.eixo = 0;
    um.pose = outro.pose = 'abraco';
    papel.falar(um, texto(um, E.CABO_DE_GUERRA.forca, outro), 3); papel.falar(outro, texto(outro, E.CABO_DE_GUERRA.forca, um), 3);
    const puxar = (vai, treme) => {
      um.colocar(x - longe + vai, z); outro.colocar(x + longe + vai, z); corda.objeto.position.x = x + vai;
      um.tomba = 0.4 + treme; outro.tomba = -0.4 + treme;
    };
    // fica no empate um tempo, quase vira para o lado de quem vai perder, e acaba de uma vez
    yield* durante(4.6, k => puxar(Math.sin(k * 11) * 0.16 * (1 - k * 0.3) - puxa * 0.28 * suave(Math.min(1, k * 1.4)), Math.sin(k * 150) * 0.03));
    const de = corda.objeto.position.x - x;
    yield* durante(0.5, k => puxar(de + (puxa * 0.75 - de) * k * k, 0));
    // quem perde cai de cara, e quem ganha, sentado
    yield* durante(0.22, k => { perdeu.tomba = -puxa * (Math.PI / 2 - 0.1) * k; ganhou.tomba = puxa * -0.4 * (1 - k); });
    corda.objeto.position.y = 0.02; poeira(perdeu.pos.x + puxa * 0.5, z, 7, 0.6); ganhou.tomba = 0; ganhou.pose = 'sentado'; ganhou.amassar(0.3);
    corda.sumir(0.8);
    yield* esperar(1.1);
    yield* durante(0.35, k => { perdeu.tomba = -puxa * (Math.PI / 2 - 0.1) * (1 - k); });
    perdeu.endireitar(); ganhou.endireitar(); perdeu.pose = ganhou.pose = null; ganhou.pulo = 0.45; papel.coracao(ganhou, '★');
    deFrente(um, outro);
    yield* dizer(ganhou, E.CABO_DE_GUERRA.ganha, perdeu);
    yield* dizer(perdeu, E.CABO_DE_GUERRA.perde, ganhou);
  }),

  escondeEsconde: cena('escondeEsconde', function* (p, q, posta) {
    yield* dizer(p, E.ESCONDE.chama, q);
    const [x, z] = meio(p, q, 2.4), certa = Math.random() < 0.5 ? -1 : 1;
    const moitas = [-1, 1].map(lado => posta(coisa('moita', vMoita, 22), x + lado * 1.7, z + 0.3, 0, 0.75, 0.9)), moita = moitas[certa < 0 ? 0 : 1];
    for (const m of moitas) { m.objeto.scale.setScalar(0.1); }
    yield* durante(0.35, k => { for (const m of moitas) m.objeto.scale.setScalar(0.1 + 0.9 * suave(k)); });
    // p conta de costas, e q escolhe uma das duas
    p.colado = q.colado = true;
    p.ir([[x, z + 0.9]]); yield* ate(() => p.estado !== 'andando', 6);
    p.angAlvo = Math.PI; p.pose = 'fotografando';
    yield* diz(p, E.ESCONDE.conta, q);
    yield* andar(q, [x + certa * 1.7, z - 0.2], true);
    q.olharFrente(); q.pose = 'agachado';
    yield* calado(p);
    p.pose = null;
    yield* andar(p, [x - certa * 1.15, z + 0.75]);
    yield* dizer(p, E.ESCONDE.procura, q);
    yield* mexer(moitas[certa < 0 ? 1 : 0]);
    yield* dizer(p, E.ESCONDE.errou, q);
    // a certa treme sozinha, de tanto ele segurar a risada
    yield* mexer(moita);
    papel.coracao(p, '!');
    yield* andar(p, [x + certa * 1.15, z + 0.75]);
    yield* mexer(moita);
    q.pose = null; q.alt = 0.01; q.queda = -3.6; poeira(q.pos.x, q.pos.y + 0.3, 6, 0.7);
    yield* dizer(p, E.ESCONDE.achou, q);
    p.pose = q.pose = 'cocegas';
    yield* esperar(0.8);
    p.pose = q.pose = null;
    yield* dizer(q, E.ESCONDE.achado, p);
    yield* andar(q, palco.dentro(x + certa * 0.6, z + 0.75));
  }),

  bolhas: cena('bolhas', function* (p, q, posta) {
    yield* dizer(p, E.BOLHAS.chama, q);
    // quem tem mãos sopra
    const [sopra, pula] = p.quem === 'luma' ? [q, p] : [p, q], lado = Math.sign(pula.pos.x - sopra.pos.x) || 1, bolhas = new Set();
    yield* andar(pula, palco.dentro(sopra.pos.x + lado * 1.9, sopra.pos.y));
    const boca = () => [sopra.pos.x + lado * 0.3, sopra.pos.y + 0.2, sopra.altura * 0.6];
    sopra.conversarCom(pula); sopra.pose = 'mostrando'; pula.ritmo = RITMO.corre;
    for (let t = 0, falta = 0, poc = 0; t < 8.5;) {
      const dt = yield;
      t += dt;
      if ((falta -= dt) <= 0 && t < 6.5) {
        falta = rnd(0.35, 0.6);
        const [x, z, y] = boca(), r = sorteia([4, 5, 6]), b = posta(coisa('bolha' + r, () => vBolha(r), 44), x, z, y, 0.2, 0.2);
        bolhas.add(Object.assign(b, { vai: lado * rnd(0.5, 1.1), sobe: rnd(0.08, 0.3), fase: rnd(0, 6), idade: 0 }));
      }
      for (const b of bolhas) {
        const { position: o } = b.objeto;
        b.fase += dt; b.idade += dt; o.x += (b.vai + Math.sin(b.fase * 3) * 0.2) * dt; o.y += (b.sobe + Math.cos(b.fase * 2.3) * 0.12) * dt;
        const pegou = b.idade > 0.7 && Math.hypot(o.x - pula.pos.x, (o.z - pula.pos.y) * 0.5) < 0.35 && o.y < pula.altura + 0.35;
        if (!pegou && b.idade < 5) continue;
        b.tirar(); bolhas.delete(b); papel.coracao(pula, '✧');
        if (pegou) { pula.pulo = 0.45; if (poc++ % 3 === 0 && !papel.falando(pula)) papel.falar(pula, texto(pula, E.BOLHAS.estoura, sopra), 1.2); }
      }
      // corre atrás da mais próxima
      const alvo = [...bolhas].filter(b => Math.abs(b.objeto.position.x - sopra.pos.x) > 0.6).sort((a, b) => Math.abs(a.objeto.position.x - pula.pos.x) - Math.abs(b.objeto.position.x - pula.pos.x))[0];
      if (alvo) pula.ir([palco.dentro(alvo.objeto.position.x, pula.pos.y)]);
    }
    for (const b of bolhas) b.tirar();
    pula.parar(); pula.ritmo = RITMO.anda; pula.olharFrente();
    // e a gigante, que leva quem estava pulando
    yield* dizer(sopra, E.BOLHAS.grande, pula);
    const grande = posta(coisa('bolhona', () => vBolha(26), 26), ...boca().slice(0, 2), boca()[2], 0.9, 1.9), { position: o, scale } = grande.objeto, [x0, z0, y0] = boca(), cabe = pula.altura * 0.78;
    yield* durante(1.4, k => { scale.setScalar(0.1 + (cabe - 0.1) * suave(k)); o.set(x0 + lado * cabe * k, y0 + 0.25 * k, z0 + 0.2); });
    const x1 = o.x;
    yield* durante(0.8, k => { o.x = x1 + (pula.pos.x - x1) * suave(k); o.y = (y0 + 0.25) * (1 - k) + pula.altura * 0.55 * k; o.z = z0 + 0.2 + (pula.pos.y + 0.3 - z0 - 0.2) * k; });
    pula.suspenso = true; pula.pose = 'sentado';
    papel.falar(pula, texto(pula, E.BOLHAS.dentro, sopra));
    const x = pula.pos.x;
    yield* durante(5, k => {
      pula.alt = suave(Math.min(1, k * 1.5)) * 0.85 + Math.sin(k * 14) * 0.04; pula.colocar(palco.dentro(x + Math.sin(k * 5) * 0.4, pula.pos.y)[0], pula.pos.y); pula.tomba = Math.sin(k * 12) * 0.2;
      o.x = pula.pos.x; o.y = pula.alt + pula.altura * 0.52;
    });
    grande.tirar(); pula.endireitar(); pula.pose = null; pula.queda = 0;
    for (let i = 0; i < 4; i++) papel.coracao(pula, '✧');
    yield* ate(() => pula.alt <= 0, 2);
    pula.amassar(0.45); sopra.pose = null; deFrente(p, q);
    yield* dizer(pula, E.BOLHAS.fim, sopra);
  }),

  estatua: cena('estatua', function* (p, q) {
    yield* dizer(p, E.ESTATUA.chama, q);
    deFrente(p, q);
    const congelar = (a, lado) => { a.pose = sorteia(['mostrando', 'equilibrio', 'erguendo', 'abraco']); a.eixo = 0; a.tomba = lado * rnd(0.12, 0.24); };
    for (let vez = 0; vez < 2; vez++) {
      p.pose = q.pose = 'dancando'; q.relogio = p.relogio;
      for (let i = 0; i < 5; i++) { papel.coracao(i % 2 ? p : q, sorteia(['♪', '♫', '♩'])); yield* esperar(0.7); }
      papel.falar(p, texto(p, E.ESTATUA.para, q), 1.4);
      congelar(p, 1); congelar(q, -1);
      yield* esperar(1.6);
      for (const a of vez ? [q, p] : [p, q]) { papel.falar(a, texto(a, E.ESTATUA.disfarca, a), 2); yield* esperar(1.3); }
      p.endireitar(); q.endireitar();
      if (vez === 0) { p.pulo = q.pulo = 0.45; continue; }
      const [mexeu, ganhou] = Math.random() < 0.5 ? [p, q] : [q, p];
      yield* posar(mexeu, 'sacudindo', 0.7);
      mexeu.amassar(0.4);
      yield* dizer(mexeu, E.ESTATUA.mexeu, ganhou);
      ganhou.pose = null; ganhou.pulo = 0.45; papel.coracao(ganhou, '★');
      yield* dizer(ganhou, E.ESTATUA.ganha, mexeu);
    }
  }),

  pulaSela: cena('pulaSela', function* (p, q) {
    yield* dizer(p, E.PULA_SELA.chama, q);
    const PASSO = 1.15, [x, z] = meio(p, q, 2.6), lado = Math.sign(q.pos.x - p.pos.x) || 1;
    p.colado = q.colado = true;
    yield* juntos([[p, [x - lado * PASSO * 1.6, z]], [q, [x - lado * PASSO * 0.6, z]]]);
    for (let vez = 0, pula = p, base = q; vez < 4; vez++, [pula, base] = [base, pula]) {
      const x0 = pula.pos.x, fim = base.pos.x + lado * PASSO, alto = base.altura * 0.75 + 0.3, tropeca = vez === 3;
      base.ang = base.angAlvo = pula.angAlvo = lado * Math.PI / 2; base.pose = 'farejando'; base.eixo = 0;
      yield* posar(pula, 'agachado', 0.35);
      papel.falar(pula, texto(pula, E.PULA_SELA.pula, base), 0.9);
      pula.suspenso = true; pula.pose = 'erguendo';
      yield* durante(tropeca ? 0.36 : 0.7, k => { const ate = tropeca ? k / 2 : k; pula.colocar(x0 + (fim - x0) * ate, z); pula.alt = arco(ate, alto); pula.tomba = -lado * 0.35 * Math.sin(k * Math.PI); });
      if (!tropeca) { pula.endireitar(); pula.alt = 0; pula.pose = base.pose = null; pula.amassar(0.2); yield* esperar(0.2); continue; }
      // o de baixo levanta antes da hora, e os dois se esborracham
      base.pose = null; papel.coracao(base, '!');
      const meioDoPulo = pula.pos.x, alt = pula.alt;
      yield* durante(0.45, k => { pula.colocar(meioDoPulo + lado * 0.75 * k, z); pula.alt = alt * (1 - k * k); pula.tomba = -lado * Math.PI / 2 * k; base.tomba = -lado * Math.PI / 2 * k; });
      poeira(pula.pos.x, z, 10, 1); pula.alt = 0;
      yield* esperar(0.8);
      yield* durante(0.35, k => { pula.tomba = base.tomba = -lado * Math.PI / 2 * (1 - k); });
      pula.endireitar(); base.endireitar();
      yield* dizer(pula, E.PULA_SELA.trombou, base);
      p.pose = q.pose = 'cocegas';
      yield* dizer(base, E.PULA_SELA.ri, pula);
    }
  }),

  plateia: cena('plateia', function* (p, q) {
    yield* dizer(p, E.PLATEIA.chama, q);
    const [x, z] = meio(p, q, 1.8), lado = Math.sign(q.pos.x - p.pos.x) || 1;
    yield* juntos([[p, [x - lado * 0.7, z]], [q, palco.dentro(x + lado * 1.25, z + 0.5)]]);
    for (let vez = 0, artista = p, jurado = q; vez < 2; vez++, [artista, jurado] = [jurado, artista]) {
      jurado.conversarCom(artista); jurado.pose = 'sentado';
      papel.falar(jurado, texto(jurado, E.PLATEIA.assiste, artista), 2.5);
      const certo = yield* truque(artista);
      jurado.pose = 'mostrando'; jurado.conversarCom(artista);
      for (const s of certo ? ['★', '♥', '★'] : ['♥']) papel.coracao(jurado, s);
      yield* dizer(jurado, certo ? E.PLATEIA.aplaude : E.PLATEIA.consola, artista);
      jurado.pose = null;
      // às vezes o outro se anima
      if (vez || Math.random() < 0.5) break;
      yield* dizer(jurado, E.PLATEIA.minhaVez, artista);
    }
  }),
  };
};
