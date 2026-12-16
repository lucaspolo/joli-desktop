// As cenas que só acontecem com alguém certo.
import { VI, vCaminhao } from '../../joli-farm/render/modelos.js';
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../../nucleo/roteiro.js';
import { vFrigideira, vViola } from '../aderecos.js';
import { RITMO } from '../atores.js';
import { KEVIN, vLencolFantasma } from '../modelo-kevin.js';
import { coisa, lancheDe, vCaixote } from '../objetos.js';
import { VOLTA, arco, suave } from '../passos.js';

export const duplas = (M, { cena, texto, diz, dizer, calado, andar, durante, crescer, poeira, baforada, fumegar, deFrente, cara, juntos, meio }) => {
  const { palco, papel } = M;
  /** os dois nos papéis: quem é `quem` primeiro */
  const papeis = (quem, p, q) => (p.quem === quem ? [p, q] : [q, p]);

  return {
  // o Ed canta, e o outro dança
  viola: cena('viola', function* (p, q) {
    const [ed, outro] = papeis('ed', p, q), viola = coisa('viola', vViola, 36);
    yield* dizer(ed, E.VIOLA.ed.chama, outro);
    viola.rotation.z = 1.05; viola.position.set(0.22, -0.1, 0.06);
    ed.frente.add(viola); ed.colo = true;
    try {
      ed.olharFrente(); outro.conversarCom(ed);
      outro.pose = 'sentado';
      for (const [i, verso] of sorteia(E.VIOLA.ed.modas).entries()) {
        if (i) outro.pose = 'dancando';
        const seg = papel.falar(ed, verso) + 0.3;
        for (let t = 0; t < seg; t += 0.6) { papel.coracao(t % 1.2 < 0.6 ? ed : outro, sorteia(['♪', '♫', '♩'])); ed.amassar(0.05); yield* esperar(0.6); }
      }
      outro.pose = null; outro.pulo = 0.45;
      for (let i = 0; i < 3; i++) papel.coracao(outro);
      yield* dizer(outro, E.VIOLA.aplaude, ed);
    } finally { ed.frente.remove(viola); ed.colo = false; }
    ed.pose = 'mostrando';
    yield* dizer(ed, E.VIOLA.ed.fim, outro);
  }),

  // o Beto vende um caixote, e ninguém sabe o que tem dentro
  pechincha: cena('pechincha', function* (p, q, posta) {
    const [beto, fregues] = papeis('beto', p, q), [x, z] = meio(p, q, 1.6), lado = Math.sign(fregues.pos.x - beto.pos.x) || 1;
    yield* juntos([[beto, [x - lado * 0.8, z]], [fregues, [x + lado * 0.8, z]]]);
    beto.conversarCom(fregues); fregues.conversarCom(beto);
    const caixote = posta(coisa('caixote', vCaixote, 34), x, z + 0.25, 0, 0.3, 0.5);
    yield* crescer(caixote.objeto, 0.3);
    beto.pose = 'mostrando';
    yield* dizer(beto, E.PECHINCHA.beto.oferece, fregues);
    beto.pose = null;
    yield* dizer(fregues, E.PECHINCHA.desdenha, beto);
    beto.pose = 'sacudindo'; yield* esperar(0.6); beto.pose = null;
    yield* dizer(beto, E.PECHINCHA.beto.baixa, fregues);
    yield* dizer(fregues, E.PECHINCHA.insiste, beto);
    // a moeda vai, e o caixote vem
    const moeda = posta(coisa('produtomoeda', VI.moeda, 60), fregues.pos.x, z + 0.2, 0.4);
    yield* durante(0.6, k => { moeda.objeto.position.set(fregues.pos.x + (beto.pos.x - fregues.pos.x) * k, 0.4 + arco(k, 0.7), z + 0.2); moeda.objeto.rotation.y = k * 14; });
    moeda.tirar(); beto.pulo = 0.45; papel.coracao(beto, '★');
    yield* dizer(beto, E.PECHINCHA.beto.fecha, fregues);
    const x0 = caixote.objeto.position.x, surpresa = posta(coisa(...sorteia([['produtotomate', VI.tomate, 40], ['produtomilho', VI.milho, 40], ['produtoabobora', VI.abobora, 40]])), fregues.pos.x, z + 0.4, 0.1);
    surpresa.objeto.visible = false;
    yield* durante(0.5, k => { caixote.objeto.position.x = x0 + (fregues.pos.x - x0) * suave(k); caixote.objeto.position.z = z + 0.25 + 0.15 * k; });
    caixote.sumir(); surpresa.objeto.visible = true;
    yield* durante(0.6, k => { surpresa.objeto.position.y = 0.1 * (1 - k) + arco(k, 0.6); });
    fregues.pulo = 0.45; fregues.olharFrente();
    yield* dizer(fregues, E.PECHINCHA.leva, beto);
  }),

  // o caminhão do Joli Market não pega. Os dois empurram, e aí ele vai embora sozinho
  caminhao: cena('caminhao', function* (p, q, posta) {
    const [beto, jaca] = papeis('beto', p, q), [x, z] = meio(p, q, 2.6), lado = Math.sign(jaca.pos.x - beto.pos.x) || 1, LONGE = 1.15, ANDA = 0.9;
    yield* juntos([[beto, [x - lado * (LONGE + ANDA / 2), z]], [jaca, [x + lado * (LONGE - ANDA / 2), z]]]);
    deFrente(beto, jaca);
    const caminhao = posta(coisa('caminhao', vCaminhao, 32, [20, 0, 8.5]), x - lado * ANDA / 2, z, 0, 0.75, 0.9), { position: o, rotation: giro } = caminhao.objeto;
    giro.y = lado > 0 ? 0 : Math.PI;
    const escape = (v = 0.3) => baforada(o.x - lado * 0.62, 0.14, z + 0.1, [-lado * v, 0.2, 0], 26);
    poeira(o.x, z, 10, 0.9);
    yield* crescer(caminhao.objeto, 0.4);
    yield* dizer(beto, E.CAMINHAO.beto.chama, jaca);
    yield* dizer(jaca, E.CAMINHAO.jaca.liga, beto);
    // tosse três vezes e apaga
    for (let i = 0; i < 3; i++) { const x1 = o.x; yield* durante(0.45, k => { o.x = x1 + Math.sin(k * 50) * 0.02 * (1 - k); }); o.x = x1; escape(); yield* esperar(0.25); }
    beto.conversarCom(jaca); jaca.conversarCom(beto);
    yield* dizer(beto, E.CAMINHAO.beto.chave, jaca);
    jaca.pose = 'mostrando';
    yield* dizer(jaca, E.CAMINHAO.jaca.chave, beto);
    beto.pose = 'abraco'; jaca.pose = 'puxando';
    papel.falar(beto, texto(beto, E.CAMINHAO.beto.empurra, jaca));
    for (const a of [beto, jaca]) { a.ritmo = 0.14; a.ir([[a.pos.x + lado * ANDA, z]]); }
    const sobra = o.x - beto.pos.x;
    for (let t = 0; t < 8 && (beto.estado === 'andando' || jaca.estado === 'andando'); t += yield) o.x = beto.pos.x + sobra;
    for (const a of [beto, jaca]) { a.parar(); a.pose = null; a.ritmo = RITMO.anda; }
    // pegou: o Jaca pula para o lado, e o Beto fica sem ter em que se apoiar
    papel.calar(beto); jaca.pulo = 0.45; papel.coracao(jaca, '!');
    jaca.ir([palco.dentro(jaca.pos.x, z + 0.95)]); jaca.ritmo = RITMO.corre;
    papel.falar(jaca, texto(jaca, E.CAMINHAO.jaca.pegou, beto));
    yield* durante(0.7, k => { o.y = Math.abs(Math.sin(k * 30)) * 0.02; if (Math.random() < 0.3) escape(0.8); });
    beto.amassar(0.5); poeira(beto.pos.x + lado * 0.3, z, 6, 0.6);
    const [fim] = palco.fora(lado, z);
    for (let v = 0.4, falta = 0; (fim + lado * 0.8 - o.x) * lado > 0;) {
      const dt = yield;
      v = Math.min(4.5, v + 2.6 * dt); o.x += lado * v * dt;
      if ((falta -= dt) <= 0) { falta = 0.1; escape(0.5); }
    }
    caminhao.tirar();
    jaca.ritmo = RITMO.anda; beto.conversarCom(jaca); jaca.conversarCom(beto);
    yield* calado(jaca);
    yield* dizer(beto, E.CAMINHAO.beto.quem, jaca);
    yield* dizer(jaca, E.CAMINHAO.jaca.quem, beto);
    papel.falar(beto, texto(beto, E.CAMINHAO.beto.corre, jaca));
    const [beira] = palco.dentro(fim, z);
    yield* juntos([[beto, [beira, z]], [jaca, palco.dentro(beira - lado * 1.1, z + 0.3)]], RITMO.corre);
    deFrente(beto, jaca);
    yield* calado(beto);
  }),

  duelo: cena('duelo', function* (p, q, posta) {
    const [x, z] = meio(p, q, 2), lado = Math.sign(q.pos.x - p.pos.x) || 1;
    yield* dizer(p, E.DUELO.desafia[p.quem], q);
    yield* dizer(q, E.DUELO.aceita[q.quem], p);
    yield* juntos([[p, [x - lado * 1.05, z]], [q, [x + lado * 1.05, z]]]);
    deFrente(p, q);
    const fogoes = [p, q].map(a => ({ a, panela: posta(coisa('frigideira', vFrigideira, 46), a.pos.x, a.pos.y + 0.5, 0.22), salta: posta(coisa(...sorteia([['produtotomate', VI.tomate, 56], ['produtocenoura', VI.cenoura, 56], ['produtomilho', VI.milho, 56]])), a.pos.x, a.pos.y + 0.5, 0.3) }));
    p.pose = q.pose = 'malabares';
    papel.falar(p, texto(p, E.DUELO.cozinha[p.quem], q));
    let falou = false, falta = 0;
    yield* durante(6, (k, dt) => {
      if (k > 0.4 && !falou) { falou = true; papel.falar(q, texto(q, E.DUELO.cozinha[q.quem], p)); }
      for (const [i, { salta, panela }] of fogoes.entries()) {
        const f = (k * 8 + i * 0.5) % 1;
        salta.objeto.position.y = 0.28 + arco(f, 0.6); salta.objeto.rotation.z = f * VOLTA; panela.objeto.position.y = 0.22 + (f < 0.15 ? Math.sin(f / 0.15 * Math.PI) * 0.06 : 0);
      }
      if ((falta -= dt) > 0) return;
      falta = 0.16;
      const { a } = sorteia(fogoes); baforada(a.pos.x + rnd(-0.15, 0.15), 0.35, a.pos.y + 0.5, [0, 0.6, 0], 34);
    });
    yield* calado(p); yield* calado(q);
    p.pose = q.pose = null;
    for (const { a, panela, salta } of fogoes) { panela.tirar(); salta.tirar(); poeira(a.pos.x, a.pos.y + 0.5, 6, 0.5); posta(lancheDe(a.quem, 40), a.pos.x, a.pos.y + 0.55, 0, 0.25, 0.4); }
    for (const a of [p, q]) { a.pose = 'mostrando'; yield* dizer(a, E.DUELO.mostra[a.quem], a === p ? q : p); a.pose = null; }
    yield* fumegar(p.pos.x, p.pos.y + 0.55, 1);
    // cada um prova o do outro
    yield* juntos([[p, [x + lado * 0.2, z - 0.1]], [q, [x - lado * 0.2, z + 0.35]]]);
    p.pose = q.pose = 'farejando'; yield* esperar(1.2); p.pose = q.pose = null;
    papel.coracao(p); papel.coracao(q); cara(p, q);
    yield* dizer(p, E.DUELO.empata[p.quem], q);
    yield* dizer(q, E.DUELO.empata[q.quem], p);
  }),

  // o Milton dá voltas no ar, e a Lúcia guia o pouso no megafone
  pouso: cena('pouso', function* (p, q) {
    const [milton, lucia] = papeis('milton', p, q), [x, z] = meio(p, q, 2.8);
    yield* andar(lucia, palco.dentro(x, z + 0.9));
    lucia.olharFrente();
    const raio = 1.7, R = [x - raio, z], lado = 1;
    yield* andar(milton, R, true);
    milton.suspenso = true; milton.pose = 'equilibrio'; lucia.megafone(true);
    let volta = 0, falta = 0;
    const voar = (dt, alto) => {
      volta += dt * 1.5;
      const a = volta, vx = Math.sin(a);
      milton.colocar(x - Math.cos(a) * raio, z - Math.sin(a) * 1.1); milton.alt += (alto + Math.sin(a * 3) * 0.06 - milton.alt) * Math.min(1, dt * 2);
      milton.ang = milton.angAlvo = Math.atan2(vx, -Math.cos(a) * 0.65); milton.tomba = -Math.sign(vx) * Math.min(Math.abs(vx), 0.6) * 0.35;
      if ((falta -= dt) > 0) return;
      falta = 0.12; baforada(milton.pos.x, milton.alt + 0.2, milton.pos.y - 0.1, [0, 0.05, 0], 30);
    };
    try {
      for (const [quem, fala] of sorteia(E.POUSO.conversa)) {
        const a = quem === 'milton' ? milton : lucia, seg = papel.falar(a, fala) + 0.2;
        yield* durante(seg, (_, dt) => voar(dt, 1.15));
      }
      // alinha com a pista, desce, quica duas vezes e escorrega de barriga
      papel.falar(milton, texto(milton, E.POUSO.milton.pousa, lucia), 2.5);
      while (volta % VOLTA > 0.12) { const dt = yield; voar(Math.min(dt, 0.05), 0.9); }
      const x0 = milton.pos.x, alt0 = milton.alt, [fim] = palco.dentro(x + raio * 0.9, z);
      milton.ang = milton.angAlvo = lado * Math.PI / 2;
      yield* durante(2.2, k => {
        milton.colocar(x0 + (fim - x0) * (1 - (1 - k) ** 2), z);
        milton.alt = k < 0.45 ? alt0 * (1 - (k / 0.45) ** 2) : k < 0.65 ? arco((k - 0.45) / 0.2, 0.3) : k < 0.78 ? arco((k - 0.65) / 0.13, 0.12) : 0;
        milton.tomba = k < 0.78 ? 0.25 * (1 - k) : -(Math.PI / 2 - 0.15) * suave(Math.min(1, (k - 0.78) / 0.1));
        if (k > 0.8 && Math.random() < 0.3) baforada(milton.pos.x, 0.08, z, [-0.5, 0.3, 0], 30);
      });
      yield* esperar(0.8);
      const t0 = milton.tomba;
      yield* durante(0.35, k => { milton.tomba = t0 * (1 - k); });
      milton.endireitar(); milton.alt = 0; milton.pose = null; milton.olharFrente();
      yield* dizer(lucia, E.POUSO.lucia.nota, milton);
    } finally { lucia.megafone(false); }
    milton.pose = 'tonto';
    yield* dizer(milton, E.POUSO.milton.fim, lucia);
  }),

  cenoura: cena('cenoura', function* (p, q, posta) {
    const [ed, luma] = papeis('ed', p, q), [x, z] = meio(p, q, 1.5), lado = Math.sign(luma.pos.x - ed.pos.x) || 1;
    yield* juntos([[ed, [x - lado * 0.6, z]], [luma, [x + lado * 0.8, z]]]);
    const cenoura = coisa('produtocenoura', VI.cenoura, 34), chao = posta(cenoura, ed.pos.x + lado * 0.1, z + 0.35, 0.3);
    ed.olharFrente(); ed.pose = 'mostrando'; luma.virarPara(ed);
    yield* dizer(ed, E.CENOURA.ed.mostra, luma);
    // um pulo, e já era
    luma.pulo = 0.45; chao.tirar(); ed.pose = null;
    const boca = coisa('produtocenoura', VI.cenoura, 40);
    boca.rotation.z = Math.PI / 2; boca.position.set(0.12, -0.05, 0.28);
    luma.cabeca.add(boca);
    try {
      papel.falar(luma, texto(luma, E.CENOURA.luma.rouba, ed), 2);
      luma.ritmo = RITMO.corre * 1.05; ed.ritmo = RITMO.corre * 0.95;
      const pontos = [palco.dentro(x + lado * 2.4, z - 1.2), palco.dentro(x - lado * 2, z - 0.4), palco.dentro(x - lado * 1.2, z + 1.4), palco.dentro(x + lado * 1.6, z + 0.8)];
      luma.ir(pontos);
      papel.coracao(ed, '!'); yield* esperar(0.5);
      papel.falar(ed, texto(ed, E.CENOURA.ed.percebe, luma), 2.6);
      let disse = false;
      yield* ate(() => {
        ed.ir([[luma.pos.x, luma.pos.y]]);
        if (luma.pontos.length < 3 && !disse) { disse = true; papel.falar(luma, texto(luma, E.CENOURA.luma.foge, ed), 2.6); }
        return luma.estado !== 'andando';
      }, 14);
      ed.parar(); luma.parar(); ed.ritmo = luma.ritmo = RITMO.anda;
      ed.olharFrente(); ed.pose = 'sentado'; ed.amassar(0.2);
      yield* dizer(ed, E.CENOURA.ed.cansa, luma);
      // ela fica com pena, e volta
      const perto = Math.sign(luma.pos.x - ed.pos.x) || 1;
      yield* andar(luma, palco.dentro(ed.pos.x + perto * 0.75, ed.pos.y + 0.1));
      luma.conversarCom(ed); ed.conversarCom(luma);
    } finally { luma.cabeca.remove(boca); }
    posta(cenoura, (ed.pos.x + luma.pos.x) / 2, ed.pos.y + 0.4, 0).objeto.scale.setScalar(0.7);
    yield* dizer(luma, E.CENOURA.luma.devolve, ed);
    papel.coracao(ed); papel.coracao(luma);
    yield* dizer(ed, E.CENOURA.ed.fim, luma);
    ed.pose = null;
  }),

  // a Picolla lava o fantasma
  lencol: cena('lencol', function* (p, q, posta) {
    const [kevin, picolla] = papeis('kevin', p, q), [x, z] = meio(p, q, 1.8), lado = Math.sign(picolla.pos.x - kevin.pos.x) || 1;
    try {
      yield* juntos([[kevin, [x - lado * 0.75, z]], [picolla, [x + lado * 0.75, z]]]);
      kevin.pulo = 0.45; kevin.fantasiar(true); kevin.conversarCom(picolla); picolla.conversarCom(kevin);
      yield* dizer(kevin, E.LENCOL.kevin.assusta, picolla);
      yield* dizer(picolla, E.LENCOL.picolla.percebe, kevin);
      // puxa o lençol de uma vez
      const lencol = posta(coisa('lencolSolto', vLencolFantasma, 1 / KEVIN.escala), kevin.pos.x, z, 0, 0.45, 1), { objeto } = lencol;
      kevin.fantasiar(false); kevin.pose = 'tonto';
      const x0 = kevin.pos.x, x1 = picolla.pos.x + lado * 0.2;
      yield* durante(0.55, k => { objeto.position.set(x0 + (x1 - x0) * k, arco(k, 0.8), z + 0.5 * k); objeto.rotation.y = k * 5; });
      kevin.pose = null; kevin.pulo = 0.45;
      papel.falar(picolla, texto(picolla, E.LENCOL.picolla.tira, kevin));
      // esfrega até encolher
      let falta = 0;
      yield* durante(4.2, (k, dt) => {
        const bate = Math.abs(Math.sin(k * 40));
        objeto.scale.set((1 - k * 0.55) * (1 + bate * 0.12), (1 - k * 0.55) * (1 - bate * 0.3), 1 - k * 0.55); objeto.rotation.y = 5 + Math.sin(k * 40) * 0.2;
        if ((falta -= dt) > 0) return;
        falta = 0.14; baforada(x1 + rnd(-0.3, 0.3), 0.2, z + 0.6, [rnd(-0.2, 0.2), 0.6, 0], 34); if (k > 0.5) papel.coracao(picolla, '✧');
      });
      yield* calado(picolla);
      yield* dizer(kevin, E.LENCOL.kevin.frio, picolla);
      yield* diz(picolla, E.LENCOL.picolla.devolve, kevin);
      // o que sobrou volta para a cabeça dele
      const y = kevin.altura * 0.82;
      yield* durante(0.7, k => { objeto.position.set(x1 + (kevin.pos.x - x1) * k, arco(k, 0.9) + y * k, z + 0.5 * (1 - k) + 0.12 * k); objeto.rotation.y = 5 + (VOLTA - 5) * k; });
      kevin.olharFrente(); kevin.teto = kevin.altura + 0.45;
      yield* calado(picolla);
      yield* dizer(kevin, E.LENCOL.kevin.fim, picolla);
      picolla.pose = 'cocegas';
      yield* esperar(1.2);
      lencol.tirar();
    } finally { kevin.fantasiar(false); }
  }),
  };
};
