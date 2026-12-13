import * as THREE from 'three';
import { geo, malha, AO_SUAVE } from '../render/voxels.js';
import {
  COR, SUETER_MARROM, vPorco, vBraco, vPe, vBracoMoletom, vBracoSueter, vJaca, vBracoJaca, vPeJaca, vEnxada, vRegador, vCesta, vSaco, vPa, vRastelo, VI,
} from '../render/modelos.js';

// Os bonecos de porquinho (e do Jaca): a classe Porco do jogo de hoje (122-personagens.js), com o corpo, os dois braços
// e os dois pés em grupos separados para andar, acenar e trabalhar. Um cubinho é 1/57; quem tem altura 1,32 (o Ed, o
// Beto) fica com 3/4 do desenho (ESCALA_ED, o Lucas pediu), e o Milton com metade.
const S = 1 / 57, OP = { origin: [0.5, 0, 0.5], jitter: 0.015, ao: AO_SUAVE };
const BASE = { braco: vBraco, pe: vPe, ombro: [15.5, 28.5, 1], quadril: [7, 9], mao: [-16, 1.5], altura: 1.32 };
/** um porquinho de macacão de outra cor (os que passam na estrada) */
export const modeloDeMacacao = (cor, bolso) => ({ ...BASE, corpo: () => vPorco(cor, bolso) });
export const MODELOS = {
  ed: { ...BASE, corpo: () => vPorco(COR.ed, COR.edBolso) },
  beto: { ...BASE, corpo: () => vPorco(COR.beto, COR.betoBolso) },
  milton: { ...BASE, corpo: () => vPorco(0, 0, 'moletom'), braco: vBracoMoletom, altura: 0.7, escala: 0.5 },
  // o Maurinho (MODELO_MAURINHO_OCULOS do jogo de hoje): o suéter branco do ursinho e os óculos redondos de obra
  // o Hud, o irmão pequenino (MODELO_HUD do jogo de hoje): o macacão do Ed, com 0,7 de altura em vez de 1,32
  hud: { ...BASE, corpo: () => vPorco(COR.ed, COR.edBolso), altura: 0.7, escala: 0.4 },
  maurinho: { ...BASE, corpo: () => vPorco(0, 0, 'sueterBranco', true), braco: () => vBracoSueter() },
  // o Patrinho, o irmão cozinheiro (MODELO_PATRINHO do jogo de hoje): o suéter marrom com o ursinho branco
  patrinho: { ...BASE, corpo: () => vPorco(0, 0, 'sueter'), braco: () => vBracoSueter(SUETER_MARROM) },
  // o Pelúcio, o irmão da Joli Coffee: o moletom rosa de estrelinhas (o Milton usa um igual, emprestado)
  pelucio: { ...BASE, corpo: () => vPorco(0, 0, 'moletom'), braco: vBracoMoletom },
  jaca: { corpo: () => vJaca(false), braco: vBracoJaca, pe: vPeJaca, ombro: [11.5, 22, 2], quadril: [5.5, 7], mao: [-12, 1], altura: 1.1 },
};
const FERRAMENTA = { enxada: vEnxada, regador: vRegador, cesta: vCesta, saco: vSaco, semente: VI.semente, pa: vPa, rastelo: vRastelo };

export class Porco {
  constructor(nome, M = MODELOS[nome]) {
    this.nome = nome;
    this.g = new THREE.Group(); this.corpo = new THREE.Group(); this.g.add(this.corpo);
    this.corpo.add(malha(geo('corpo' + nome, () => M.corpo().build(S, OP))));
    this.modelo = M;
    const gb = geo('braco' + nome, () => M.braco().build(S, OP)), gp = geo('pe' + nome, () => M.pe().build(S, OP));
    const membro = (pai, g, x, y, z) => { const o = new THREE.Group(); o.position.set(x * S, y * S, z * S); o.add(malha(g)); pai.add(o); return o; };
    const [ox, oy, oz] = M.ombro, [qx, qy] = M.quadril;
    this.bE = membro(this.corpo, gb, -ox, oy, oz); this.bD = membro(this.corpo, gb, ox, oy, oz);
    this.pE = membro(this.g, gp, -qx, qy, 0); this.pD = membro(this.g, gp, qx, qy, 0);
    this.mao = new THREE.Group(); this.mao.position.set(0, M.mao[0] * S, M.mao[1] * S); this.bD.add(this.mao);
    this.g.scale.setScalar(M.escala || (M.altura === 1.32 ? 0.75 : 1));
    this.altura = M.altura * (M.escala ? 1 : this.g.scale.y) * (M.escala ? M.escala / 0.5 : 1);
    this.ferramentas = {};
    this.pos = new THREE.Vector2(); this.pontos = []; this.vel = 2.7; this.ang = 0; this.angAlvo = 0; this.fase = 0;
    this.estado = 'parado'; this.trab = null; this.aoChegar = null; this.pulo = 0; this.aceno = 0;
  }
  colocar(x, z) { this.pos.set(x, z); this.g.position.set(x, 0, z); }
  /** Anda pelos pontos ([x, z]) e chama aoChegar no fim. */
  ir(pontos, aoChegar) {
    this.pontos = pontos.slice(); this.aoChegar = aoChegar;
    this.estado = this.pontos.length ? 'andando' : 'parado';
    if (!this.pontos.length && aoChegar) aoChegar();
  }
  /** O mesmo que ir, como promessa (para as cenas). */
  irAte(pontos) { return new Promise(r => this.ir(pontos, r)); }
  parar() { this.pontos = []; this.aoChegar = null; this.trab = null; this.estado = 'parado'; this.ferramenta(null); }
  olhar(x, z) { if (Math.hypot(x - this.pos.x, z - this.pos.y) > 0.01) this.angAlvo = Math.atan2(x - this.pos.x, z - this.pos.y); }
  acenar(seg = 2) { this.aceno = seg; }
  ferramenta(n) {
    for (const k in this.ferramentas) this.ferramentas[k].visible = false;
    if (!n || !FERRAMENTA[n]) return;
    if (!this.ferramentas[n]) {
      const m = malha(geo('ferr' + n, () => FERRAMENTA[n]().build(1 / 19, { origin: [0.5, 0, 0.5] })));
      this.mao.add(m); this.ferramentas[n] = m;
    }
    this.ferramentas[n].visible = true;
  }
  trabalhar(dur, ferr, aoFim) { this.estado = 'trabalhando'; this.trab = { t: 0, dur, aoFim }; this.ferramenta(ferr); }
  update(dt, fator = 1) {
    if (this.estado === 'andando') {
      const p = this.pontos[0], dx = p[0] - this.pos.x, dz = p[1] - this.pos.y, d = Math.hypot(dx, dz), passo = this.vel * fator * (this.turbo || 1) * (this.chao ? this.chao(this.pos.x, this.pos.y) : 1) * dt;
      if (d <= passo) {
        this.pos.set(p[0], p[1]); this.pontos.shift();
        if (!this.pontos.length) { this.estado = 'parado'; const cb = this.aoChegar; this.aoChegar = null; if (cb) cb(); }
      } else { this.pos.x += dx / d * passo; this.pos.y += dz / d * passo; this.angAlvo = Math.atan2(dx, dz); }
      this.fase += dt * 11 * fator;
    }
    if (this.estado === 'trabalhando') {
      const T = this.trab; T.t += dt * fator;
      if (T.t >= T.dur) { this.trab = null; this.estado = 'parado'; this.ferramenta(null); if (T.aoFim) T.aoFim(); }
    }
    let da = this.angAlvo - this.ang;
    da = Math.atan2(Math.sin(da), Math.cos(da));
    this.ang += da * Math.min(1, dt * 12);
    if (this.pulo > 0) this.pulo = Math.max(0, this.pulo - dt);
    if (this.aceno > 0) this.aceno = Math.max(0, this.aceno - dt);
    this.g.position.set(this.pos.x, Math.sin(Math.min(1, this.pulo / 0.45) * Math.PI) * 0.25 * this.g.scale.y / 0.75 + (this.alt || 0), this.pos.y);
    this.g.rotation.y = this.ang;
    const sw = this.estado === 'andando' ? Math.sin(this.fase) : 0;
    this.pE.rotation.x = sw * 0.7; this.pD.rotation.x = -sw * 0.7;
    this.bE.rotation.set(-sw * 0.6, 0, -0.65); this.bD.rotation.set(sw * 0.6, 0, 0.65);
    if (this.estado === 'trabalhando') {
      // o braço da ferramenta sobe e desce, e o corpo se inclina um pouco junto
      const k = Math.sin(this.trab.t * 12);
      this.bD.rotation.set(-1.1 + k * 0.6, 0, 0.3);
      this.corpo.rotation.x = 0.08 + k * 0.04;
    } else this.corpo.rotation.x = 0;
    if (this.aceno > 0) this.bD.rotation.set(0, 0, 2.6 + Math.sin(this.aceno * 14) * 0.35);
    // com alguma coisa no colo (o galo fujão): os dois braços dobrados na frente do peito, também andando
    if (this.colo) { this.bE.rotation.set(-1.15, 0, -0.32); this.bD.rotation.set(-1.15, 0, 0.32); }
    // puxado pelo raio: os dois braços para cima, esperneando
    if (this.puxado) { this.bE.rotation.set(0, 0, -2.7); this.bD.rotation.set(0, 0, 2.7); this.pE.rotation.x = Math.sin(this.fase += dt * 18) * 0.6; this.pD.rotation.x = -this.pE.rotation.x; }
  }
  /** O ponto acima da cabeça, no mundo (para o balão de fala). */
  topo(v = new THREE.Vector3()) { return v.set(this.pos.x, this.altura + 0.15 + this.g.position.y, this.pos.y); }
}

// Os balões de fala: um div por fala, por cima do canvas, que segue a cabeça de quem fala a cada quadro (falar do jogo
// de hoje, com o tempo de leitura dele: 1,8 s mais 0,065 s por letra, entre 3 e 5,5 s)
export const tempoDeLeitura = t => Math.min(5.5, Math.max(3, 1.8 + t.length * 0.065));
export function criarBaloes(camera) {
  const caixa = document.getElementById('baloes'), ativos = [], v = new THREE.Vector3();
  return {
    falar(quem, texto, seg = tempoDeLeitura(texto)) {
      for (const b of ativos.filter(b => b.quem === quem)) b.fim = 0;
      const d = document.createElement('div');
      d.className = 'balao'; d.textContent = texto;
      caixa.append(d);
      ativos.push({ quem, d, fim: performance.now() + seg * 1000 });
    },
    calar(quem) { for (const b of ativos) if (!quem || b.quem === quem) b.fim = 0; },
    atualizar() {
      const agora = performance.now();
      for (let i = ativos.length - 1; i >= 0; i--) {
        const b = ativos[i];
        if (agora >= b.fim || !b.quem.g.visible) { b.d.remove(); ativos.splice(i, 1); continue; }
        b.quem.topo(v).project(camera);
        b.d.style.transform = `translate(${(v.x + 1) / 2 * innerWidth}px, ${(1 - v.y) / 2 * innerHeight}px) translate(-50%, -100%)`;
      }
    },
  };
}
