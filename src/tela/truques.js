// O truque de cada um. É um gerador, como os comportamentos: recebe quem faz, parado e de frente, e `posta`, que põe coisas
// no palco (passos.js), e devolve `false` se deu errado. Para dar outro truque a alguém, acrescente um gerador na lista
// dele: o sorteio escolhe um. Quem diz as falas (F.TRUQUE), recolhe as coisas e põe o artista de pé no fim é `truque`.
import { VI, vAboboraEd } from '../joli-farm/render/modelos.js';
import { vBiscoito, vCaneca } from '../joli-farm/render/bonecos.js';
import * as F from '../nucleo/falas.js';
import { ate, esperar, rnd, sorteia } from '../nucleo/roteiro.js';
import { vAndar, vBambole, vBandeja, vFrigideira, vMassaDePizza, vPanqueca, vPizza, vTijolo, vVagao } from './aderecos.js';
import { RITMO } from './atores.js';
import { Moto } from './modelo-moto.js';
import { KEVIN, vLencolFantasma } from './modelo-kevin.js';
import { coisa, vCaixote } from './objetos.js';
import { VOLTA, arco, suave } from './passos.js';

// quantos segundos o que ele usou ainda fica no chão, enquanto ele fala
const FICA = 5;

export function criarTruques(M, { diz, dizer, andar, durante, posar, crescer, beirada, baforada, poeira, fumegar, pularPara, bancada }) {
  const { palco, papel, folhas } = M;

  const TRUQUES = {
    ed: [function* malabarismo(p, posta) {
      p.teto = 1.7;
      const legumes = ['tomate', 'cenoura', 'milho'].map((n, i) => posta(coisa('produto' + n, VI[n], 46), p.pos.x + (i - 1) * 0.3, p.pos.y + 0.3));
      const mao = 0.3, cruza = 0.62, y0 = p.altura * 0.62, certo = Math.random() < 0.6;
      yield* esperar(0.5);
      p.pose = 'malabares';
      // cada um sai de uma mão e cai na outra; a cada volta, mais alto
      for (let t = 0; t < 5.2; t += yield) legumes.forEach(({ objeto }, i) => {
        const f = t / cruza + i * 2 / 3, n = Math.floor(f), k = f - n, lado = (n + i) % 2 ? 1 : -1, entra = Math.min(1, t * 2.5);
        objeto.position.set(p.pos.x + lado * mao * (1 - 2 * k), y0 * entra + arco(k, 0.4 + Math.min(0.5, t * 0.12)), p.pos.y + 0.3);
        objeto.rotation.z = t * 5 + i;
      });
      p.pose = 'erguendo';
      const de = legumes.map(({ objeto: { position: o } }) => [o.x, o.y]);
      yield* durante(0.5, k => legumes.forEach(({ objeto: { position: o } }, i) => { o.x = de[i][0] + (p.pos.x - de[i][0]) * k; o.y = de[i][1] + (1.5 + i * 0.35 - de[i][1]) * Math.sqrt(k); }));
      // e caem um por um: na boca, ou na cabeça
      for (const [i, c] of legumes.entries()) {
        const { position: o } = c.objeto, alto = o.y, fim = certo ? p.altura * 0.6 : p.altura;
        yield* durante(0.34, k => { o.y = alto + (fim - alto) * k * k; });
        if (certo) { c.tirar(); papel.coracao(p, '♪'); p.amassar(0.12); continue; }
        p.amassar(0.3);
        yield* durante(0.42, k => { o.x = p.pos.x + (i - 1 || 0.6) * 0.55 * k; o.y = p.altura * (1 - k) + arco(k, 0.25); });
        o.y = 0;
      }
      if (!certo) yield* posar(p, 'tonto', 1.2);
      return certo;
    }],

    hud: [function* estrelinhas(p) {
      const lado = -beirada(p), caiu = Math.random() < 0.4;
      p.suspenso = true; p.pose = 'bananeira';
      for (let i = 0; i < 3; i++) {
        const x = p.pos.x;
        yield* durante(0.55, k => { p.tomba = -lado * VOLTA * k; p.alt = Math.abs(Math.sin(k * VOLTA)) * 0.06; p.colocar(x + lado * 0.62 * k, p.pos.y); });
        p.tomba = 0; p.alt = 0;
        yield* esperar(0.08);
      }
      // a última para no meio: de ponta-cabeça, esperneando
      yield* durante(0.35, k => { p.tomba = -lado * Math.PI * suave(k); });
      yield* durante(2.6, k => { p.tomba = -lado * Math.PI + Math.sin(k * 16) * 0.13; p.colocar(p.pos.x + Math.sin(k * 16) * 0.004, p.pos.y); });
      yield* durante(caiu ? 0.3 : 0.45, k => { p.tomba = -lado * Math.PI * (1 + (caiu ? k * k : suave(k))); });
      p.endireitar();
      if (caiu) { p.amassar(0.5); poeira(p.pos.x, p.pos.y, 6, 0.6); yield* posar(p, 'tonto', 1.3); }
      return !caiu;
    }],

    milton: [function* looping(p) {
      const lado = -beirada(p), raio = 0.62;
      p.pose = 'equilibrio'; p.ritmo = RITMO.corre;
      p.ir([palco.dentro(p.pos.x + lado * 0.9, p.pos.y)]);
      yield* ate(() => p.estado !== 'andando', 4);
      p.parar(); p.suspenso = true; p.ang = p.angAlvo = lado * Math.PI / 2;
      const x = p.pos.x;
      let falta = 0;
      // duas voltas no ar, com o nariz acompanhando a curva e a fumacinha atrás
      yield* durante(2.9, (k, dt) => {
        const a = suave(k) * 2 * VOLTA;
        p.tomba = lado * a; p.alt = raio * (1 - Math.cos(a)); p.colocar(x + lado * (Math.sin(a) * raio + k * 0.8), p.pos.y);
        if ((falta -= dt) > 0) return;
        falta = 0.06; baforada(p.pos.x, p.alt + p.altura / 2, p.pos.y - 0.2, [0, 0.05, 0], 30);
      });
      p.endireitar(); p.alt = 0; p.amassar(0.25); poeira(p.pos.x, p.pos.y, 6, 0.7);
      p.olharFrente();
      yield* esperar(0.7);
    }],

    // o jogo dos três caixotes: o tomate não está em nenhum
    beto: [function* caixotes(p, posta) {
      const z = p.pos.y + 0.55, vaga = i => p.pos.x + (i - 1) * 0.6, caixas = [0, 1, 2].map(i => posta(coisa('caixote', vCaixote, 34), vaga(i), z, 0.62, 0.24));
      const tomate = posta(coisa('produtotomate', VI.tomate, 50), vaga(1), z);
      for (const { objeto } of caixas) objeto.rotation.x = Math.PI;
      const altura = (c, y) => { c.objeto.position.y = y; };
      yield* esperar(0.9);
      yield* durante(0.45, k => caixas.forEach(c => altura(c, 0.62 - 0.37 * suave(k))));
      tomate.objeto.visible = false;
      p.pose = 'malabares';
      for (let vez = 0; vez < 8; vez++) {
        const [a, b] = sorteia([[0, 1], [1, 2], [0, 2]]), A = caixas[a], B = caixas[b], meio = (vaga(a) + vaga(b)) / 2, r = (vaga(b) - vaga(a)) / 2;
        yield* durante(0.36 - vez * 0.018, k => { const g = Math.PI * suave(k); A.objeto.position.x = meio - Math.cos(g) * r; A.objeto.position.z = z + Math.sin(g) * 0.28; B.objeto.position.x = meio + Math.cos(g) * r; B.objeto.position.z = z - Math.sin(g) * 0.28; });
        [caixas[a], caixas[b]] = [B, A];
      }
      p.pose = 'mostrando';
      yield* esperar(1.6);
      tomate.objeto.position.set(p.pos.x, p.altura - 0.02, p.pos.y + 0.05); tomate.objeto.visible = true;
      for (const c of caixas) { yield* durante(0.3, k => altura(c, 0.25 + 0.4 * suave(k))); c.sumir(0.1); yield* esperar(0.35); }
      p.amassar(0.1);
    }],

    // ele é a locomotiva, e os vagões passam por onde ele passou
    jaca: [function* trem(p, posta) {
      const VAO = 0.56, ENGATE = 0.25, lado = -beirada(p), x0 = p.pos.x, z0 = p.pos.y, perde = Math.random() < 0.35;
      const vagoes = [0xe0463e, 0xf2b63a, 0x6aa7da].map((cor, i) => posta(coisa('vagao' + i, () => vVagao(cor), 38), x0 - lado * (ENGATE + (i + 1) * VAO), z0, 0, 0.35, 0.4));
      const rastro = Array.from({ length: 60 }, (_, i) => [x0 - lado * (59 - i) * 0.04, z0]);
      /** o ponto do rastro que ficou a `dist` ladrilhos dele, e o rumo ali */
      const atras = dist => {
        for (let i = rastro.length - 1; i > 0; i--) {
          const [x, z] = rastro[i], [ax, az] = rastro[i - 1], d = Math.hypot(x - ax, z - az);
          if (dist <= d) { const k = dist / d; return [x + (ax - x) * k, z + (az - z) * k, Math.atan2(az - z, x - ax)]; }
          dist -= d;
        }
        return [...rastro[0], 0];
      };
      const engatados = [...vagoes];
      const puxar = () => engatados.forEach(({ objeto }, i) => { const [x, z, rumo] = atras(ENGATE + (i + 1) * VAO); objeto.position.x = x; objeto.position.z = z; objeto.rotation.y = rumo; });
      puxar();
      yield* esperar(0.8);
      // duas voltas; na segunda, o último vagão às vezes se solta
      const volta = Array.from({ length: 48 }, (_, i) => { const a = (i + 1) / 24 * VOLTA; return palco.dentro(x0 + lado * 1.35 * (1 - Math.cos(a)), z0 + Math.sin(a) * 1.3); });
      p.ritmo = 0.72; p.pose = 'puxando'; p.ir(volta);
      for (let t = 0, falta = 0; p.estado === 'andando' && t < 14;) {
        const dt = yield, [ux, uz] = rastro.at(-1);
        t += dt;
        if (Math.hypot(p.pos.x - ux, p.pos.y - uz) > 0.015) rastro.push([p.pos.x, p.pos.y]);
        puxar();
        if ((falta -= dt) <= 0) { falta = 0.22; baforada(p.pos.x, p.altura + 0.04, p.pos.y, [-Math.sin(p.ang) * 0.3, 0.45, -Math.cos(p.ang) * 0.3], 24); }
        if (perde && engatados.length === 3 && p.pontos.length < 16) { const { objeto } = engatados.pop(); objeto.rotation.z = 0.35; objeto.position.y = 0.06; poeira(objeto.position.x, objeto.position.z, 6, 0.6); papel.coracao(p, '!'); }
      }
      p.parar(); p.pose = null; p.olharFrente();
      yield* esperar(0.7);
      return !perde;
    }],

    pelucio: [function* torreDeCanecas(p, posta) {
      p.teto = p.altura + 1;
      const canecas = [], h = 0.185, lado = -beirada(p), x0 = p.pos.x;
      let atraso = x0;
      const empilhar = () => canecas.forEach(({ objeto }, i) => { objeto.position.set(p.pos.x + (atraso - p.pos.x) * i * 0.45, p.altura - 0.03 + i * h, p.pos.y); objeto.rotation.z = (p.pos.x - atraso) * 0.8; });
      // ele anda de um lado para o outro embaixo da torre, e o alto dela chega atrasado
      const gingado = (t, dt) => { p.colocar(x0 + Math.sin(t * 2.6) * 0.16, p.pos.y); atraso += (p.pos.x - atraso) * Math.min(1, dt * 5); empilhar(); };
      p.pose = 'equilibrio';
      let t = 0;
      for (let i = 0; i < 5; i++) {
        const nova = posta(coisa('caneca', vCaneca, 30), x0 + lado * 1.5, p.pos.y), { position: o } = nova.objeto;
        yield* durante(0.5, (k, dt) => { t += dt; gingado(t, dt); const alvo = p.altura + i * h; o.x = x0 + lado * 1.5 * (1 - k) + (p.pos.x - x0) * k; o.y = alvo * k + arco(k, 0.6); });
        canecas.push(nova); p.amassar(0.1);
      }
      yield* durante(2.4, (_, dt) => { t += dt; gingado(t, dt); });
      // e desce inteira para o chão
      const de = canecas.map(({ objeto: { position: o } }) => [o.x, o.y]);
      p.pose = null; p.olharFrente();
      yield* durante(0.6, k => canecas.forEach(({ objeto }, i) => { objeto.position.set(de[i][0] + (p.pos.x + lado * 0.6 - de[i][0]) * k, de[i][1] + (i * h - de[i][1]) * k + arco(k, 0.25), p.pos.y + 0.15 * k); objeto.rotation.z *= 0.9; }));
    }],

    patrinho: [function* panqueca(p, posta) {
      p.teto = 2;
      const z = p.pos.y + 0.42, y0 = p.altura * 0.5, naCabeca = Math.random() < 0.4;
      const frigideira = posta(coisa('frigideira', vFrigideira, 42), p.pos.x, z, y0), massa = posta(coisa('panqueca', vPanqueca, 42), p.pos.x, z, y0 + 0.04), { position: o } = massa.objeto;
      frigideira.objeto.rotation.y = 0.5;
      p.colo = true;
      yield* esperar(0.7);
      for (const [i, alto] of [0.5, 0.75, 1.05, 1.4].entries()) {
        yield* durante(0.14, k => { frigideira.objeto.position.y = y0 - 0.08 * k; o.y = y0 + 0.04 - 0.08 * k; });
        p.amassar(0.12);
        const ultima = i === 3 && naCabeca, seg = 0.5 + alto * 0.35, fim = ultima ? p.altura - 0.01 : y0 + 0.04;
        yield* durante(seg, k => {
          o.y = (y0 + 0.04) * (1 - k) + fim * k + arco(k, alto); massa.objeto.rotation.x = Math.PI * (2 * i + 1) * k;
          if (ultima) o.z = z + (p.pos.y + 0.06 - z) * k;
          frigideira.objeto.position.y = y0 + Math.sin(Math.min(1, k * 4) * Math.PI) * 0.08;
        });
        massa.objeto.rotation.x = 0; p.amassar(ultima ? 0.3 : 0.08);
        yield* esperar(0.16);
      }
      if (naCabeca) { frigideira.sumir(); p.colo = false; yield* posar(p, 'tonto', 1.2); }
      if (!naCabeca) {
        p.colo = false;
        yield* durante(0.45, k => { const y = y0 * (1 - suave(k)); frigideira.objeto.position.set(p.pos.x, y, z + 0.15 * k); o.set(p.pos.x, y + 0.04, z + 0.15 * k); });
      }
      return !naCabeca;
    }],

    // sobe num tijolo de cada vez, que ele mesmo põe embaixo dos pés
    maurinho: [function* torreDeTijolos(p, posta) {
      const tijolos = [], h = 8 / 34;
      p.suspenso = true;
      for (let i = 0; i < 5; i++) {
        p.pose = 'agachado';
        yield* esperar(0.16);
        p.pose = 'equilibrio';
        yield* durante(0.2, k => { p.alt = i * h + suave(k) * (h + 0.14); });
        tijolos.push(posta(coisa('tijolo' + i % 2, () => vTijolo(i % 2), 34), p.pos.x, p.pos.y, i * h, 0.4, h));
        poeira(p.pos.x, p.pos.y, 4, 0.5);
        yield* durante(0.12, k => { p.alt = (i + 1) * h + 0.14 * (1 - k * k); });
        p.amassar(0.2);
      }
      // a torre balança, e ele também, para o outro lado
      yield* durante(2.8, k => { const b = Math.sin(k * 15) * 0.05 * (1 - k); tijolos.forEach((c, i) => { c.objeto.position.x = p.pos.x + b * i * 0.5; }); p.tomba = -b * 2.4; });
      p.tomba = 0;
      yield* esperar(0.5);
      // os de baixo saem um por um, e o resto desce
      while (tijolos.length) {
        tijolos.shift().tirar(); baforada(p.pos.x + 0.35, 0.1, p.pos.y, [0.8, 0.2, 0], 30); baforada(p.pos.x - 0.35, 0.1, p.pos.y, [-0.8, 0.2, 0], 30);
        yield* durante(0.13, k => { tijolos.forEach((c, i) => { c.objeto.position.y = (i + 1 - k * k) * h; }); p.alt = (tijolos.length + 1 - k * k) * h; });
        p.amassar(0.16);
        yield* esperar(0.1);
      }
    }],

    // o chão treme: quem estiver por perto sai do chão, e as janelinhas balançam
    dani: [function* terremoto(p) {
      p.suspenso = true;
      for (const [i, alto] of [0.35, 0.6, 1.15].entries()) {
        p.pose = 'agachado';
        yield* esperar(0.4);
        p.pose = i === 2 ? 'bomba' : 'erguendo';
        yield* durante(0.45 + alto * 0.35, k => { p.alt = arco(k, alto); });
        p.alt = 0; p.pose = null; p.amassar(0.25 + i * 0.16);
        poeira(p.pos.x, p.pos.y, 8 + i * 4, 0.9 + i * 0.6); folhas.tremer(0.5 + i * 0.35);
        for (const q of M.todos()) if (q !== p && q.alt <= 0 && !q.puxado && !q.suspenso && !q.montado) { q.alt = 0.01; q.queda = -(1.5 + i * 0.8) * rnd(0.8, 1.2); }
        yield* esperar(0.45);
      }
      p.endireitar();
    }],

    kevin: [function* some(p, posta) {
      let lencol;
      p.pulo = 0.45; p.fantasiar(true);
      yield* esperar(1);
      yield* posar(p, 'girando', 0.9);
      p.olharFrente();
      yield* esperar(0.4);
      // o lençol murcha vazio, e ele aparece em outro canto
      const { x, y: z } = p.pos, lado = -beirada(p);
      lencol = posta(coisa('lencolSolto', vLencolFantasma, 1 / KEVIN.escala), x, z, 0, 0.45, p.altura);
      lencol.objeto.rotation.y = p.ang;
      papel.calar(p); p.fantasiar(false); p.mostrar(false); poeira(x, z, 10, 0.8);
      yield* durante(0.5, k => { lencol.objeto.scale.set(1 + k * 0.25, 1 - 0.93 * k * k, 1 + k * 0.25); });
      yield* esperar(1.6);
      p.colocar(...palco.dentro(x + lado * rnd(1.6, 2.4), z + rnd(-0.3, 0.3)));
      poeira(p.pos.x, p.pos.y, 10, 0.8); p.mostrar(true); p.pulo = 0.45;
      yield* posar(p, 'buu', 1);
    }],

    picoca: [function* bamboles(p, posta) {
      p.teto = p.altura + 0.5;
      const CORES = [[0xe0408a, 0xfdfaf2], [0x2fa7c9, 0xffd23f], [0x5ea341, 0xfdfaf2]], aros = [], lado = -beirada(p), base = p.altura * 0.49;
      const rodar = t => aros.forEach(({ objeto }, i) => { const a = t * 9 + i * 0.9; objeto.position.set(p.pos.x + Math.cos(a) * 0.07, base + i * 0.065, p.pos.y + 0.13 + Math.sin(a) * 0.07); objeto.rotation.set(Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16); });
      p.pose = 'rebolando';
      let t = 0;
      for (const [i, cores] of CORES.entries()) {
        const aro = posta(coisa('bambole' + i, () => vBambole(...cores), 46), p.pos.x + lado * 1.6, p.pos.y, 0, 0.3), { position: o } = aro.objeto;
        yield* durante(0.65, (k, dt) => { t += dt; rodar(t); o.set(p.pos.x + lado * 1.6 * (1 - k), (p.altura + 0.1) * k + arco(k, 0.5), p.pos.y + 0.13 * k); aro.objeto.rotation.z = (1 - k) * 5; });
        aros.push(aro);
        yield* durante(0.7, (_, dt) => { t += dt; rodar(t); });
      }
      yield* durante(2.6, (_, dt) => { t += dt; rodar(t); });
      p.pose = null;
      yield* durante(0.5, k => aros.forEach(({ objeto }, i) => { objeto.position.y = (base + i * 0.065) * (1 - k * k) + i * 0.05 * k; objeto.rotation.set(0, 0, 0); }));
    }],

    picolla: [function* pizza(p, posta) {
      p.teto = p.altura + 1.1;
      const y0 = p.altura + 0.04, z = p.pos.y + 0.16, massa = posta(coisa('massaDePizza', vMassaDePizza, 40), p.pos.x, z, y0, 0.35), { objeto } = massa;
      objeto.scale.setScalar(0.4);
      yield* esperar(0.6);
      for (const [i, alto] of [0.35, 0.55, 0.75, 0.95].entries()) {
        const de = 0.4 + i * 0.2;
        p.pulo = 0.45;
        yield* durante(0.5 + alto * 0.4, (k, dt) => { objeto.position.y = y0 + arco(k, alto); objeto.rotation.y += dt * 14; objeto.rotation.x = Math.sin(k * VOLTA) * 0.35; objeto.scale.set(de + 0.2 * k, 1, de + 0.2 * k); });
        yield* durante(0.3, (_, dt) => { objeto.rotation.y += dt * 14; });
      }
      // cai na mesa já pronta, que ela é mágica
      yield* durante(0.55, k => { objeto.position.set(p.pos.x, y0 * (1 - k) + arco(k, 0.5), z + (p.pos.y + 0.55 - z) * k); objeto.rotation.y += 0.2; });
      massa.tirar(); poeira(p.pos.x, p.pos.y + 0.55, 8, 0.5);
      posta(coisa('pizza', vPizza, 34), p.pos.x, p.pos.y + 0.55, 0, 0.35);
      yield* fumegar(p.pos.x, p.pos.y + 0.55, 1.6);
    }],

    popo: [function* cavaloDePau(p, posta) {
      const moto = new Moto(palco, p.pos.x, p.pos.y + 0.1, 0.45);
      posta.guardar(moto.posta);
      poeira(p.pos.x, p.pos.y, 8);
      p.pegarCarona(moto); p.pose = 'pilotando';
      yield* crescer(moto.posta.objeto, 0.35, 0.3);
      yield* esperar(0.7);
      // três voltas no lugar, levantando fumaça
      let falta = 0;
      yield* durante(3, (k, dt) => {
        moto.ang = 0.45 + suave(k) * 3 * VOLTA; moto.alt = Math.abs(Math.sin(k * 90)) * 0.02; moto.por();
        if ((falta -= dt) > 0) return;
        falta = 0.05;
        const [x, z] = moto.escape; baforada(x, 0.08, z, [rnd(-0.3, 0.3), 0.3, rnd(-0.3, 0.3)], 26);
      });
      moto.alt = 0; moto.por();
      yield* esperar(0.5);
      p.largarCarona(); p.alt = 0.2;
      yield* pularPara(p, ...palco.dentro(p.pos.x + 0.75, p.pos.y + 0.15), 0);
      p.olharFrente();
    }],

    // corre para baixo de cada andar que cai, com a bandeja na cabeça
    popi: [function* boloDeAndares(p, posta) {
      p.teto = 2.2;
      const ANDARES = [[10, 0xeab54e, 0xfdf3ea], [8, 0xd98a5a, 0xf7b6cf], [6.4, 0xeab54e, 0xfdf3ea], [4.8, 0x8a5236, 0xf7b6cf]], h = 7 / 46;
      const x0 = p.pos.x, pilha = [posta(coisa('bandeja', vBandeja, 40), p.pos.x, p.pos.y, p.altura, 0.35)], perde = Math.random() < 0.3 ? 2 : -1;
      let atraso = p.pos.x, altos = [0.0];
      const equilibrar = dt => { atraso += (p.pos.x - atraso) * Math.min(1, dt * 7); pilha.forEach(({ objeto }, i) => objeto.position.set(p.pos.x + (atraso - p.pos.x) * i * 0.12, p.altura + altos[i], p.pos.y)); };
      const perdido = [];
      p.pose = 'erguendo'; p.ritmo = RITMO.corre;
      for (const [i, [r, massa, glace]] of ANDARES.entries()) {
        const lado = i % 2 ? 1 : -1, alvo = palco.dentro(x0 + lado * rnd(0.3, 0.55), p.pos.y)[0], andar = posta(coisa('andar' + i, () => vAndar(r, massa, glace), 46), alvo, p.pos.y, 2.1, 0.25), { position: o } = andar.objeto;
        yield* esperar(0.15);
        p.ir([[i === perde ? alvo - lado * 0.4 : alvo, p.pos.y]]);
        const topo = () => (i === perde ? 0 : p.altura + altos.at(-1) + (altos.length > 1 ? h : 0.04));
        yield* durante(i === perde ? 1.05 : 0.85, (k, dt) => { equilibrar(dt); o.y = 2.1 + (topo() - 2.1) * k * k; });
        if (i === perde) { perdido.push(andar); poeira(alvo, p.pos.y, 6, 0.7); papel.coracao(p, '!'); continue; }
        altos.push(altos.length > 1 ? altos.at(-1) + h : 0.04); pilha.push(andar); p.amassar(0.14);
        for (let t = 0; t < 0.3;) { const dt = yield; t += dt; equilibrar(dt); }
      }
      p.parar(); p.olharFrente();
      const morango = posta(coisa('produtomorango', VI.morango, 60), p.pos.x, p.pos.y, 2.2);
      const cume = p.altura + altos.at(-1) + h;
      yield* durante(0.7, (k, dt) => { equilibrar(dt); morango.objeto.position.y = 2.2 + (cume - 2.2) * k * k; });
      pilha.push(morango); altos.push(altos.at(-1) + h);
      yield* durante(1.4, (_, dt) => equilibrar(dt));
      p.pose = null;
      yield* durante(0.6, k => pilha.forEach(({ objeto }, i) => { objeto.position.set(p.pos.x - beirada(p) * 0.68 * k, altos[i] + p.altura * (1 - k) + arco(k, 0.2), p.pos.y + 0.1 * k); }));
      return perde < 0;
    }],

    // levanta um irmão que estiver à toa ali perto, ou uma abóbora cinco vezes maior que ela
    lucia: [function* superForca(p, posta) {
      const q = M.companhia(p);
      if (q && Math.hypot(q.pos.x - p.pos.x, q.pos.y - p.pos.y) < 4) { yield* erguer(p, q); return; }
      p.teto = p.altura + 1.25;
      const abobora = posta(coisa('aboborona', vAboboraEd, 40), p.pos.x, p.pos.y + 0.5, 0, 0.4, 0.5), { position: o } = abobora.objeto;
      yield* andar(p, [p.pos.x, p.pos.y + 0.5]);
      p.olharFrente(); p.pose = 'agachado'; o.y = 0.05;
      // treme, treme e sobe
      yield* durante(1.3, k => { o.x = p.pos.x + Math.sin(k * 90) * 0.012; o.y = 0.05 + k * 0.05; o.z = p.pos.y - 0.02; });
      p.pose = 'mostrando';
      const topo = p.altura + 0.06;
      yield* durante(0.4, k => { o.y = 0.1 + (topo - 0.1) * suave(k); });
      const x = p.pos.x;
      yield* durante(2.6, k => { p.colocar(x + Math.sin(k * VOLTA) * 0.35, p.pos.y); o.x = p.pos.x + Math.sin(k * 70) * 0.008; o.y = topo + Math.abs(Math.sin(k * 24)) * 0.02; });
      yield* durante(0.8, k => { o.y = topo + arco(k, 0.7); abobora.objeto.rotation.y = k * VOLTA; });
      p.pulo = 0.2;
      yield* esperar(0.5);
      yield* durante(0.5, k => { o.set(p.pos.x - beirada(p) * 0.6 * k, topo * (1 - k) + arco(k, 0.3), p.pos.y - 0.1 * k); });
    }],

    luma: [
      function* deMorta(p) {
        const lado = -beirada(p);
        yield* posar(p, 'mostrando', 2.2);
        p.suspenso = true; p.pose = 'fingindo';
        const deita = k => { p.alt = -0.14 * (1 - Math.cos(k * VOLTA)) / 2; };
        for (let i = 0; i < 2; i++) { const x = p.pos.x; yield* durante(0.75, k => { p.tomba = -lado * VOLTA * k; deita(k); p.colocar(x + lado * 0.5 * k, p.pos.y); }); }
        yield* durante(0.4, k => { p.tomba = -lado * Math.PI * k; deita(k / 2); });
        papel.coracao(p, '☆');
        yield* esperar(2.4);
        yield* durante(0.35, k => { p.tomba = -lado * Math.PI * (1 + k); deita(0.5 + k / 2); });
        p.endireitar(); p.alt = 0; p.pose = null; p.pulo = 0.45;
        yield* esperar(0.4);
      },
      // o mortal para trás, para pegar o biscoito no ar
      function* mortal(p, posta) {
        p.teto = 1.9;
        const lado = -beirada(p), biscoito = posta(coisa('biscoito', vBiscoito, 34), p.pos.x + lado * 1.8, p.pos.y), { position: o } = biscoito.objeto;
        p.ang = p.angAlvo = lado * Math.PI / 2;
        yield* posar(p, 'sentado', 0.8);
        const x = p.pos.x, alto = 0.95;
        p.suspenso = true;
        let pegou = false;
        yield* durante(1.1, k => {
          const salto = Math.max(0, (k - 0.25) / 0.75);
          p.alt = arco(salto, alto); p.tomba = lado * VOLTA * suave(salto);
          if (!pegou && k > 0.62) { pegou = true; biscoito.tirar(); papel.coracao(p); }
          o.set(x + lado * 1.8 * (1 - k / 0.62), arco(k / 1.1, 1.9), p.pos.y + 0.05); biscoito.objeto.rotation.z = k * 12;
        });
        p.endireitar(); p.alt = 0; p.olharFrente();
        yield* posar(p, 'farejando', 0.9);
      },
    ],
  };

  /** a Lúcia com q nas mãos, passeando */
  function* erguer(p, q) {
    const maos = { pos: p.pos, ang: 0, alt: 0, fase: 0, assento: [0, 0] };
    papel.calar(q); M.segurar(q);
    try {
      yield* andar(p, [q.pos.x, q.pos.y + 0.12]);
      if (!M.junto(q)) return;
      p.olharFrente(); p.pose = 'agachado';
      papel.calar(p); q.pegarCarona(maos); q.pose = null;
      yield* durante(1.2, k => { maos.assento[1] = Math.abs(Math.sin(k * 40)) * 0.03; });
      p.pose = 'mostrando';
      yield* durante(0.45, k => { maos.assento[1] = p.altura * suave(k); });
      if (M.junto(q)) yield* diz(q, F.TRUQUE.erguido, p);
      const x = p.pos.x;
      yield* durante(4.2, k => { p.colocar(palco.dentro(x + Math.sin(k * VOLTA) * 0.6, p.pos.y)[0], p.pos.y); maos.assento[1] = p.altura + Math.abs(Math.sin(k * 40)) * 0.02; });
      yield* durante(0.4, k => { maos.assento[1] = p.altura * (1 - suave(k)); });
      if (M.junto(q)) { q.largarCarona(); q.alt = 0; }
      yield* andar(p, palco.dentro(p.pos.x + p.raio + q.raio, p.pos.y + 0.2));
    } finally { p.pose = null; if (q.montado === maos) q.largarCarona(); M.dispensar(q); }
  }

  return {
    /** o truque de p; devolve se deu certo */
    *truque(p) {
      p.olharFrente();
      yield* diz(p, F.TRUQUE.chama[p.quem]);
      const posta = bancada();
      let certo;
      try { certo = (yield* sorteia(TRUQUES[p.quem])(p, posta)) !== false; } finally {
        // largado no meio, some na hora: senão o que estava no ar fica lá, parado
        posta.recolher(certo === undefined ? 0 : FICA);
        p.endireitar(); p.alt = 0; p.pose = null; p.ritmo = RITMO.anda; p.colo = false; p.largarCarona(); p.fantasiar?.(false); p.mostrar(true);
      }
      p.olharFrente(); p.pulo = 0.45;
      if (certo) papel.coracao(p, '★');
      yield* dizer(p, F.TRUQUE[certo ? 'fim' : 'erra'][p.quem]);
      return certo;
    },
  };
}
