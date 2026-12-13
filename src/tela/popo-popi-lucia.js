// As manias dos três que vieram da fazenda depois: a motinha e o bombom do Popo, o bolo da Popi, e o aluguel, o megafone e
// a Missão NANO da Lúcia. Os dois à toa no fim da tarde estão em a-dois.js (namorar).
import * as THREE from 'three';
import { VI } from '../joli-farm/render/modelos.js';
import { vBiscoito, vEnvelope } from '../joli-farm/render/bonecos.js';
import { cabeNoSidecar } from '../nucleo/entre-eles.js';
import * as F from '../nucleo/falas.js';
import { ate, esperar, rnd, sorteia } from '../nucleo/roteiro.js';
import { noAssento } from './atores.js';
import { Moto } from './modelo-moto.js';
import { coisa, vBolo, vBombom, vChama, vColherDePau, vFoguete, vForninho, vFumaca, vParaquedas, vPlataforma, vTigela, vTripulante } from './objetos.js';

// quantos segundos a Popi fica quando vem de carona na motinha
const VISITA_DA_POPI = 75;
const TRIPULACAO = [['Ana', 0xf2d14a, 0x5a3424, 0xe0463e], ['Bia', 0x8fd0b0, 0xc98a3a, 0x2f6fd6], ['Cris', 0xc9b2ea, 0x2f2522, 0x5ea341]];
const LONA = [[0xfafafa, 0xf28fac], [0xfafafa, 0x8fb6e8], [0xfafafa, 0x9bd18b]];
const ACHADOS = ['moeda', 'semente', 'cereja'];

export function criarPopoPopiLucia(M, { diz, dizer, andar, posar, crescer, arremessar, beirada, irLaFora, carregar, chegarEm, fumegar }) {
  const { palco, papel } = M;
  /** uma baforada que anda com a velocidade `v`, em ladrilhos por segundo, e some */
  function baforada(x, y, z, v = [0, 0.25, 0], lado = 60) {
    const nuvem = palco.por(coisa('fumaca', vFumaca, lado), { x, z, raio: 0.1, alto: 0.15 });
    nuvem.objeto.position.y = y;
    nuvem.passo = dt => { const { position: o } = nuvem.objeto; o.x += v[0] * dt; o.y += v[1] * dt; o.z += v[2] * dt; };
    nuvem.sumir(0.25);
  }
  /** o pulo de onde está até (x, z), na altura `alto` */
  function* pularPara(p, x, z, alto) {
    const { x: x0, y: z0 } = p.pos, alto0 = p.alt, seg = 0.5;
    p.puxado = true;
    try {
      for (let t = 0; t < seg; t += yield) {
        const k = t / seg;
        p.colocar(x0 + (x - x0) * k, z0 + (z - z0) * k); p.alt = alto0 + (alto - alto0) * k + Math.sin(k * Math.PI) * 0.35;
      }
      p.colocar(x, z);
    } finally { p.puxado = false; p.alt = 0; }
  }
  function* subir(p, banco) { yield* pularPara(p, ...noAssento(banco)); p.pegarCarona(banco); }
  function* descer(p, dx) {
    const { alt } = p;
    p.largarCarona(); p.alt = alt;
    yield* pularPara(p, ...palco.dentro(p.pos.x + dx, p.pos.y + 0.15), 0);
    p.olharFrente();
  }
  /** leva a moto até o ponto, soltando fumacinha */
  function* dirigir(moto, ponto) {
    for (let t = 0, falta = 0; t < 14; ) {
      const dt = yield;
      t += dt;
      if (moto.rodar(dt, ponto)) return;
      if ((falta -= dt) > 0) continue;
      falta = 0.2;
      const [x, z] = moto.escape;
      baforada(x, 0.16, z, [0, 0.22, 0], 34);
    }
  }
  const aqui = q => !!q && M.junto(q);

  return {
  /** a Popi tem lugar cativo no sidecar: se não estiver na tela, pode já chegar nele */
  *moto(p) {
    const lado = beirada(p);
    let moto, q = null, acabou = false;
    try {
      p.olharFrente();
      yield* dizer(p, F.MOTO.busca);
      yield* irLaFora(p, lado, 1.6);
      q = M.companhia(p, o => o.quem === 'popi');
      const vem = !q && Math.random() < 0.5 ? M.visita('popi', VISITA_DA_POPI) : null;
      q ??= vem ?? M.companhia(p, o => cabeNoSidecar(o.quem));
      if (q) M.segurar(q);
      moto = new Moto(palco, p.pos.x, p.pos.y, -lado * Math.PI / 2);
      p.pegarCarona(moto); p.pose = 'pilotando';
      if (vem) vem.pegarCarona(moto.sidecar);
      q?.olharFrente();
      yield* dirigir(moto, q && !vem ? palco.dentro(q.pos.x + lado * 1.3, q.pos.y) : palco.lugar());
      yield* dizer(p, F.MOTO.chega);
      if (!vem && aqui(q)) {
        yield* dizer(p, F.MOTO.convida, q);
        const [x, z] = noAssento(moto.sidecar), s = Math.sin(moto.ang), c = Math.cos(moto.ang);
        // para do lado de fora do sidecar, e pula para dentro
        if (aqui(q)) yield* andar(q, [x - c * 0.55, z + s * 0.55]);
        if (aqui(q)) yield* subir(q, moto.sidecar);
      }
      if (aqui(q)) yield* diz(q, (q.quem === 'popi' ? F.MOTO.popi : F.MOTO).aceita, p); else yield* diz(p, F.MOTO.sozinho);
      for (let i = 0; i < 4; i++) {
        yield* dirigir(moto, palco.lugar());
        if (i === 2) yield* diz(p, F.MOTO.passeia);
        if (aqui(q) && q.quem === 'popi') papel.coracao(i % 2 ? p : q);
      }
      // parada quase de frente: o sidecar fica do lado esquerdo da tela, e cada um desce para o seu lado
      yield* dirigir(moto, palco.dentro(rnd(-1.5, 1.5), p.pos.y));
      while (!moto.virar(yield, 0.45));
      acabou = true;
      if (aqui(q)) yield* descer(q, -0.65);
      yield* descer(p, 0.75);
      if (!aqui(q)) return;
      yield* dizer(p, F.MOTO.desce, q);
      if (!aqui(q)) return;
      q.pulo = 0.45;
      yield* dizer(q, (q.quem === 'popi' ? F.MOTO.popi : F.MOTO).agradece, p);
    } finally {
      p.largarCarona(); p.pose = null;
      if (q) M.dispensar(q);
      moto?.posta.sumir(acabou ? 8 : 0);
    }
  },
  /** para um irmão, ou para a pessoa; para a Luma não, que chocolate faz mal para cachorro */
  *bombom(p) {
    const doce = coisa('bombom', vBombom, 48), q = M.companhia(p, o => o.quem !== 'luma');
    let posto;
    p.mao.add(doce);
    try {
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      yield* dizer(p, q ? F.BOMBOM.oferece : F.BOMBOM.sozinho, q);
      const x = q ? (p.pos.x + q.pos.x) / 2 : p.pos.x, z = p.pos.y + 0.4;
      posto = palco.por(doce, { x, z, raio: 0.15, alto: 0.3 });
      if (!q) return;
      if (!aqui(q)) return;
      M.segurar(q);
      q.olhar(x, z); q.pose = 'farejando';
      for (const resto of [0.7, 0.4, 0]) { yield* esperar(0.6); if (!aqui(q)) return; if (resto) doce.scale.setScalar(resto); else posto.tirar(); }
      q.pose = null; q.conversarCom(p); q.pulo = 0.45;
      yield* dizer(q, F.BOMBOM.agradece, p);
      papel.coracao(p);
    } finally { p.mao.remove(doce); posto?.sumir(q ? 1 : 25); if (q) { if (aqui(q)) q.pose = null; M.dispensar(q); } }
  },
  *assar(p) {
    yield* andar(p, palco.lugar());
    const lado = -beirada(p), bolo = new THREE.Group();
    let tigela, forno, mesa, q, colher;
    try {
      p.pulo = 0.45; p.vestir(true);
      yield* posar(p, 'girando', 0.6);
      p.olharFrente();
      tigela = palco.por(coisa('tigela', vTigela, 54), { x: p.pos.x, z: p.pos.y + 0.5, raio: 0.25, alto: 0.5 });
      colher = coisa('colherDePau', vColherDePau, 54); tigela.objeto.add(colher);
      yield* crescer(tigela.objeto, 0.4);
      yield* diz(p, F.ASSAR.comeca);
      p.pose = 'farejando';
      for (let t = 0; t < 4.5; t += yield) { colher.position.set(Math.cos(t * 6) * 0.06, 0.26, Math.sin(t * 6) * 0.06); colher.rotation.set(Math.sin(t * 6) * 0.3, 0, -Math.cos(t * 6) * 0.3); }
      p.pose = null;
      const x = p.pos.x + lado * 1.35, z = p.pos.y;
      forno = palco.por(coisa('forninho', vForninho, 32), { x, z: z - 0.15, raio: 0.45, alto: 0.75 });
      yield* crescer(forno.objeto, 0.4);
      const massa = tigela.objeto;
      tigela.tirar(); massa.remove(colher);
      massa.position.set(0, -0.05, 0.08);
      yield* carregar(p, massa, [x - lado * 0.75, z + 0.1]);
      p.angAlvo = lado * 0.9;
      yield* diz(p, F.ASSAR.forno);
      // a chaminé, enquanto assa
      for (let i = 0; i < 12; i++) { baforada(x + rnd(-0.02, 0.02), 0.72, z - 0.25, [rnd(0, 0.12), 0.4, 0], 26); yield* esperar(0.42); }
      forno.objeto.scale.setScalar(1.08); p.pulo = 0.45; p.olharFrente();
      yield* esperar(0.12);
      forno.objeto.scale.setScalar(1);
      q = M.companhia(p);
      const luma = q?.quem === 'luma', comida = luma ? coisa('biscoito', vBiscoito, 30) : coisa('bolo', vBolo, 42), falas = luma ? F.ASSAR.biscoito : F.ASSAR;
      bolo.add(comida);
      bolo.position.set(0, -0.06, 0.1); p.frente.add(bolo); p.colo = true;
      yield* dizer(p, F.ASSAR.pronto);
      forno.sumir(2);
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      p.colo = false;
      const mx = q ? (p.pos.x + q.pos.x) / 2 : p.pos.x, mz = p.pos.y + 0.45;
      mesa = palco.por(bolo, { x: mx, z: mz, raio: 0.28, alto: 0.6 });
      bolo.position.y = 0;
      yield* dizer(p, q ? falas.traz : F.ASSAR.sozinha, q);
      if (!q) { yield* fumegar(mx, mz, 6); return; }
      if (!aqui(q)) return;
      M.segurar(q);
      q.olhar(mx, mz); q.pose = 'farejando';
      for (const resto of [0.8, 0.6, 0.35, 0]) { yield* esperar(0.8); if (!aqui(q)) return; if (resto) comida.scale.setScalar(resto); else bolo.remove(comida); }
      q.pose = null; q.conversarCom(p); q.pulo = 0.45;
      yield* dizer(q, falas.come, p);
      papel.coracao(p);
      yield* dizer(p, falas.fim, q);
    } finally {
      p.pose = null; p.colo = false; p.vestir(false); p.frente.remove(bolo);
      tigela?.tirar(); forno?.sumir(); mesa?.sumir(q ? 1 : 25);
      if (q) { if (aqui(q)) q.pose = null; M.dispensar(q); }
    }
  },
  /** para o Ed, que é o dono do terreno do hostel; sem ele, para a pessoa */
  *aluguel(p) {
    const envelope = coisa('envelope', vEnvelope, 40);
    let posto, q;
    const atirar = (objeto, dx, dz) => {
      const c = palco.por(objeto, { x: p.pos.x, z: p.pos.y, raio: 0.16, alto: 0.25 });
      objeto.position.y = p.altura;
      return [c, arremessar(objeto, p.pos.x + dx, p.pos.y + dz, 0.5, 0.3)];
    };
    try {
      p.olharFrente();
      yield* dizer(p, F.ALUGUEL.sai);
      yield* irLaFora(p, beirada(p), 1.6, () => p.mao.add(envelope));
      yield* diz(p, F.ALUGUEL.traz);
      q = M.companhia(p, o => o.quem === 'ed');
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      p.mao.remove(envelope); p.pulo = 0.45;
      const [c, voo] = atirar(envelope, q ? (q.pos.x - p.pos.x) * 0.5 : 0, 0.4);
      posto = c;
      yield* voo;
      yield* dizer(p, q ? F.ALUGUEL.tomada : F.ALUGUEL.entrega, q);
      if (aqui(q)) { q.pulo = 0.45; yield* dizer(q, F.ALUGUEL.ed, p); return; }
      if (q || Math.random() < 0.5) return;
      const nome = sorteia(ACHADOS), [achado, cai] = atirar(coisa('produto' + nome, VI[nome], 44, [0.5, -5, 0.5]), 0.35, 0.35);
      achado.sumir(22);
      yield* cai;
      yield* dizer(p, F.ALUGUEL.achado[nome]);
    } finally { p.mao.remove(envelope); posto?.sumir(q ? 2 : 20); if (q) M.dispensar(q); }
  },
  /** quem estiver à toa leva um susto e vira para ela */
  *anunciar(p) {
    let ouvem = [];
    p.olharFrente(); p.megafone(true);
    try {
      yield* dizer(p, F.MEGAFONE.alo);
      ouvem = M.todos().filter(q => q !== p && M.livre(q));
      for (const q of ouvem) { M.segurar(q); q.pulo = 0.45; q.conversarCom(p); }
      yield* dizer(p, F.MEGAFONE.anuncio);
      const responde = ouvem.filter(aqui);
      if (responde.length) yield* dizer(sorteia(responde), F.MEGAFONE.ouve, p);
    } finally { p.megafone(false); ouvem.forEach(M.dispensar); }
    yield* dizer(p, F.MEGAFONE.fim);
  },
  /** o foguete sobe até sair da tela, ou estoura no caminho; a tripulação sempre volta de paraquedas */
  *foguete(p) {
    yield* andar(p, palco.lugar());
    const lado = -beirada(p), x = p.pos.x + lado * 0.9, z = p.pos.y, naTela = y => palco.paraTela(x, z, y).y;
    const nave = new THREE.Group(), chama = coisa('chama', vChama, 40), base = palco.por(coisa('plataforma', vPlataforma, 40), { x, z, raio: 0.3, alto: 0.65 });
    nave.add(coisa('foguete', vFoguete, 34), chama);
    chama.visible = false;
    const foguete = palco.por(nave, { x, z, raio: 0.25, alto: 0.85 }), paraquedas = [];
    nave.position.y = 0.03;
    try {
      p.angAlvo = lado * 0.7;
      yield* diz(p, F.FOGUETE.monta);
      yield* crescer(base.objeto, 0.5);
      yield* crescer(nave, 0.6);
      yield* esperar(2);
      yield* andar(p, palco.dentro(x - lado * 1.5, z + 0.2));
      p.angAlvo = lado * 0.7;
      papel.falar(p, '3... 2... 1...', 1.8);
      for (let t = 0; t < 1.9; t += yield) nave.position.x = x + (t > 1 ? Math.sin(t * 60) * 0.012 : 0);
      nave.position.x = x; chama.visible = true;
      for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; baforada(x + Math.cos(a) * 0.15, 0.08, z + Math.sin(a) * 0.15, [Math.cos(a) * 0.9, 0.12, Math.sin(a) * 0.9], 26); }
      yield* diz(p, F.FOGUETE.sobe);
      const estoura = Math.random() < 0.4, teto = estoura ? palco.tam.h * 0.28 : -90;
      for (let v = 0.2, falta = 0; naTela(nave.position.y) > teto;) {
        const dt = yield;
        v = Math.min(5.5, v + 3.2 * dt); nave.position.y += v * dt;
        chama.scale.y = 1 + Math.random() * 0.5;
        if ((falta -= dt) <= 0) { falta = 0.09; baforada(x + rnd(-0.04, 0.04), nave.position.y - 0.2, z, [0, -0.5, 0], 28); }
      }
      const alto = nave.position.y;
      foguete.tirar();
      if (estoura) for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, v = i % 2 ? 1.3 : 0.6; baforada(x, alto + 0.3, z, [Math.cos(a) * v, Math.sin(a) * v, 0], 18); }
      TRIPULACAO.forEach(([nome, ...cores], i) => {
        const nano = new THREE.Group(), lona = coisa('paraquedas' + i, () => vParaquedas(...LONA[i]), 34), corpo = coisa('nano' + nome, () => vTripulante(...cores), 66);
        lona.position.y = 0.2; nano.add(lona, corpo);
        const c = palco.por(nano, { x: x + (i - 1) * 0.75, z: z + 0.35 + (i % 2) * 0.3, raio: 0.3, alto: 0.8 });
        paraquedas.push({ c, nano, lona, x: nano.position.x, y: alto + i * 0.5, v: 0.95 + i * 0.12, fase: i * 2 });
        nano.position.y = alto + i * 0.5;
      });
      if (estoura) { papel.calar(p); yield* diz(p, F.FOGUETE.estoura); }
      for (let t = 0; paraquedas.some(q => q.nano.position.y > 0);) {
        const dt = yield;
        t += dt;
        for (const q of paraquedas) {
          if (q.nano.position.y <= 0) continue;
          q.y -= q.v * dt;
          q.nano.position.set(q.x + Math.sin(t * 1.8 + q.fase) * 0.12, Math.max(0, q.y), q.nano.position.z);
          q.nano.rotation.z = Math.cos(t * 1.8 + q.fase) * 0.14;
          if (q.nano.position.y <= 0) { q.nano.rotation.z = 0; q.nano.remove(q.lona); }
        }
      }
      p.olharFrente(); p.pulo = 0.45;
      yield* dizer(p, F.FOGUETE.pousa);
      yield* ate(() => !papel.falando(p), 4);
    } finally { foguete.tirar(); base.sumir(); for (const { c } of paraquedas) c.sumir(3); }
  },
  };
}
