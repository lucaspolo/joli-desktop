// Quem anda pela tela: os porquinhos (o Porco da Joli Farm, com as poses que a fazenda não tem), o Jaca, a Luma, o Kevin,
// a Picoça, a Picolla e a Lúcia.
// Todos têm o mesmo jeito de usar: `pos`, `ir`, `olhar`, `pulo`, `pose`, `naMao`, `caixa`.
import * as THREE from 'three';
import { MAT, geo, malha, AO_SUAVE } from '../joli-farm/render/voxels.js';
import { COR } from '../joli-farm/render/modelos.js';
import { LUMA, vLumaTronco, vLumaPerna, vLumaCabeca, vLumaRabo } from '../joli-farm/render/bonecos.js';
import { Porco, MODELOS, modeloDeMacacao } from '../joli-farm/jogo/personagens.js';
import { materialDeLama } from './lama.js';
import { JACA, RABO, vRaboJaca } from './modelo-jaca.js';
import { KEVIN, POSES_KEVIN, vKevin, vLencolFantasma } from './modelo-kevin.js';
import { PICOCA, pecasDaAlpaca } from './modelo-picoca.js';
import { LUCIA, vLuciaCabeca, vLuciaCorpo, vLuciaPerna, vLuciaSono, vMegafone } from './modelo-lucia.js';
import { TRAJES } from './trajes.js';

const S = 1 / 57, OP = { origin: [0.5, 0, 0.5], jitter: 0.015, ao: AO_SUAVE };
const GRAVIDADE = 9;
export const RITMO = { anda: 0.5, corre: 1.15 };
// a lama em quem se sujou, em segundos: quanto dura, quanto leva secando e quanto leva para esfarelar, no fim
const LAMA = { dura: 30, secando: 9, esfarela: 5 };
const ATOLA = 0.075, DEITAR = 0.38;
const limitar = v => Math.max(0, Math.min(1, v));
// passadas por segundo, no máximo: acima disso as pernas viram um borrão, e correndo um pouco de deslize não aparece
const CADENCIA_MAX = 4.5;
/** quanto a fase das pernas anda por segundo para o pé não deslizar no chão; `perna` em ladrilhos, `giro` em radianos */
const cadencia = (vel, perna, giro) => 2 * Math.PI * Math.min(CADENCIA_MAX, vel / (4 * perna * Math.sin(giro)));

const MAT_SOMBRA = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false });
const DISCO = new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2);
const MAT_PE = new THREE.MeshBasicMaterial({ color: 0x5a3a22, transparent: true, opacity: 0.65, depthWrite: false });
export const PEGADA = { geometria: new THREE.CircleGeometry(0.045, 10).rotateX(-Math.PI / 2), material: MAT_PE };

// onde ficam os olhos do porquinho, em cubinhos: de que altura a que altura, a que distância do meio e de que z para a frente
const OLHOS = { alto: [44, 52], lado: [5, 11], frente: 10, risco: 47, palpebra: COR.pele };
/** o corpo de olhos fechados: cada olho vira um risquinho */
function corpoDormindo({ corpo, olhos: { alto, lado, frente, risco, palpebra } = OLHOS }) {
  const v = corpo();
  for (const e of [...v.m.values()]) {
    if (e.y < alto[0] || e.y > alto[1] || Math.abs(e.x) < lado[0] || Math.abs(e.x) > lado[1] || e.z < frente) continue;
    if (e.c === COR.olho || e.c === 0xffffff) e.c = e.y === risco ? COR.olho : palpebra;
  }
  return v;
}

/** onde fica quem vai montado em alguém, ou na moto: x, z e a altura. O `assento` é quanto para trás, a que altura e
 *  quanto para o lado. */
export function noAssento({ pos, ang, assento: [tras, alto, lado = 0] }) {
  const s = Math.sin(ang), c = Math.cos(ang);
  return [pos.x - s * tras + c * lado, pos.y - c * tras - s * lado, alto];
}

// O que o Porco, a Luma e as alpacas têm em comum. `raiz` é quem vai para a cena: leva o boneco e a sombra, e é ela que deita.
const Ator = Base => class extends Base {
  preparar(palco, quem, raio) {
    this.palco = palco; this.quem = quem; this.raio = raio;
    this.raiz = new THREE.Group(); this.raiz.add(this.g);
    this.sombra = new THREE.Mesh(DISCO, MAT_SOMBRA);
    this.sombra.scale.setScalar(raio * 0.8);
    palco.cena.add(this.raiz, this.sombra);
    this.ritmo = RITMO.anda; this.pose = null; this.alt = 0; this.queda = 0; this.impulso = 0; this.relogio = Math.random() * 9;
    this.lama = 0; this.sujeira = 0; this.sujo = 0; this.naPoca = false; this.atola = 0;
    this.deita = 0; this.rola = { meio: 0, amp: 0, fase: 0 }; this.mole = 0; this.molejo = 0;
    this.endireitar();
  }
  /** volta a ficar de pé no chão. `tomba` é quanto ele está virado no plano da tela, em radianos (Math.PI é de ponta-cabeça),
   *  em volta de `eixo`, a altura no corpo, dos pés (0) à cabeça (1); `suspenso`, que a altura dele (`alt`) é de quem conduz;
   *  e `teto`, até onde vai o que ele tem em cima da cabeça: o balão fica acima disso. */
  endireitar() { this.tomba = 0; this.eixo = 0.5; this.suspenso = false; this.teto = 0; }
  virar() {
    const { raiz, tomba, alt, pos: { x } } = this, y = alt + this.altura * this.eixo, s = Math.sin(tomba), c = Math.cos(tomba);
    raiz.rotation.z = tomba; raiz.position.set(x - x * c + y * s, y - x * s - y * c, 0);
  }
  sair() { this.palco.cena.remove(this.raiz, this.sombra); this.matLama?.dispose(); }
  mostrar(sim) { this.raiz.visible = this.sombra.visible = sim; }
  olharFrente() { this.angAlvo = 0; }
  /** a posição em que a rolada aparece melhor */
  deLado() { this.olharFrente(); }
  virarPara(outro) { this.olhar(outro.pos.x, outro.pos.y); }
  /** vira para o outro só até o rosto ainda aparecer para quem olha a tela */
  conversarCom(outro) { this.virarPara(outro); this.angAlvo = Math.max(-0.8, Math.min(0.8, this.angAlvo)); }
  perto(outro) { return Math.hypot(outro.pos.x - this.pos.x, outro.pos.y - this.pos.y); }
  /** sai voando de onde foi solto, com a velocidade do mouse em pixels por segundo */
  lancar(vx, vy) {
    const [lado, cima] = this.palco.impulso(vx, vy);
    this.impulso = Math.abs(lado) < 1 ? 0 : Math.max(-9, Math.min(9, lado));
    this.queda = -Math.max(-3, Math.min(6.5, cima));
  }
  /** cai do alto em que estava até o chão, quicando, e bate nas beiradas da tela */
  cair(dt) {
    if (this.montado) { this.montar(); return; }
    if (this.puxado || this.suspenso || this.alt <= 0) return;
    this.pos.x += this.impulso * dt;
    const [x] = this.palco.dentro(this.pos.x, this.pos.y);
    if (this.impulso && x !== this.pos.x) { this.pos.x = x; this.impulso *= -0.6; }
    this.queda += GRAVIDADE * dt; this.alt -= this.queda * dt;
    if (this.alt > 0) return;
    this.alt = this.queda > 2 ? 0.001 : 0;
    this.queda = this.queda > 2 ? -this.queda * (this.impulso ? 0.5 : 0.35) : 0;
    this.impulso = this.alt > 0 ? this.impulso * 0.6 : 0;
  }
  /** vai nas costas do outro até largar; quem carrega segue andando por conta dele */
  pegarCarona(outro) { this.parar(); this.montado = outro; this.colado = outro.colado = true; this.pose = 'sentado'; this.sombra.visible = false; }
  largarCarona() {
    if (!this.montado) return;
    this.montado.colado = this.colado = false; this.montado = null;
    this.pose = null; this.queda = 0; this.sombra.visible = this.raiz.visible;
  }
  montar() {
    const { ang, alt, fase } = this.montado, [x, z, alto] = noAssento(this.montado);
    this.pos.set(x, z);
    this.alt = alto + alt + Math.abs(Math.sin(fase)) * 0.03; this.ang = this.angAlvo = ang;
  }
  get deitado() { return this.pose === 'dormindo' || this.pose === 'rolando' || this.pose === 'barriga'; }
  /** tremendo ou rolando no lugar: a 30 quadros por segundo aparece */
  get ligeiro() { return !!this.tomba || this.pose === 'rolando' || this.pose === 'sacudindo' || Math.abs(this.molejo) > 0.05 || (this.deita > 0 && this.deita < 1); }
  /** a que altura do chão a cabeça está agora (o balão fica em cima dela) */
  get alto() { return this.altura + (this.raio * 1.5 - this.altura) * this.deita + this.alt; }
  caixa() {
    return this.palco.caixa(this.pos.x, this.pos.y, this.deitado || this.tomba ? Math.max(this.raio, this.altura * 0.6) : this.raio, this.alto + 0.1);
  }
  /** fica enlameado: `quanto` do corpo a lama cobre (0 a 1). Molhado, ele pinga e deixa pegadas; depois seca e esfarela. */
  sujar(quanto) {
    if (this.lama <= 0) {
      this.matLama ??= materialDeLama(this.cubo ?? S, this.altura / this.g.scale.y / (this.cubo ?? S));
      this.g.traverse(o => { if (o.material === MAT) o.material = this.matLama; });
    }
    this.sujeira = Math.max(this.sujeira, quanto); this.lama = LAMA.dura;
  }
  /** tira a lama até sobrar `quanto` */
  limpar(quanto) { this.sujeira = Math.min(this.sujeira, quanto); }
  get molhado() { return this.lama > LAMA.secando + LAMA.esfarela; }
  get esfarelando() { return this.lama > 0 && this.lama < LAMA.esfarela; }
  secar(dt) {
    if (this.lama <= 0) return;
    this.lama -= dt;
    this.sujo += (this.sujeira * limitar(this.lama / LAMA.esfarela) - this.sujo) * Math.min(1, dt * 5);
    const { sujo, seco } = this.matLama.lama;
    sujo.value = this.sujo; seco.value = limitar(1 - (this.lama - LAMA.esfarela) / LAMA.secando);
    if (this.lama > 0) return;
    this.sujeira = this.sujo = 0;
    this.g.traverse(o => { if (o.material === this.matLama) o.material = MAT; });
  }
  /** amassa o corpo, que volta balançando; `forca` de 0 a 1 */
  amassar(forca) { this.mole = forca; this.molejo = 0; }
  /** na poça, os pés afundam */
  afundar(dt) { this.atola += ((this.naPoca && this.alt <= 0 ? ATOLA : 0) - this.atola) * Math.min(1, dt * 9); this.g.position.y -= this.atola; }
  /** o corpo inteiro se mexendo: rodando num truque, rindo das cócegas ou tonto depois de voar */
  gingar() {
    const { pose, relogio: t, g } = this;
    if (pose === 'girando') g.rotation.y = t * 13;
    if (pose === 'sacudindo') g.rotation.y = this.ang + Math.sin(t * 36) * 0.42;
    if (pose === 'dancando') { g.rotation.y = this.ang + Math.sin(t * 4) * 0.45; g.position.y += Math.abs(Math.sin(t * 8)) * 0.05; }
    g.rotation.z = pose === 'dancando' ? Math.sin(t * 4) * 0.13 : pose === 'cocegas' ? Math.sin(t * 28) * 0.13 : pose === 'tonto' ? Math.sin(t * 5) * 0.16 : 0;
  }
  porSombra() { this.sombra.position.set(this.pos.x, 0.004, this.pos.y); }
};

// o Dani, o Popo e a Popi ainda não chegaram na Joli Farm: as cores e o tamanho (o Dani com 1,25 vez o Ed, o casal com a
// metade do desenho) são os da v1 (COR, ESCALA_DANI e ESCALA_POPO, fazenda-joli-pig, src/jogo/004-paleta.js e
// 124-ed-visitantes-joli-market-caminhao.js). O azul e o rosa vão mais claros, por causa da curva de cor.
const ESCALA_DANI = 0.75 * 1.25, DO_CASAL = { altura: 0.7, escala: 0.5 };
const PORCOS = {
  ...MODELOS,
  dani: { ...modeloDeMacacao(0xc9b2ea, 0xddd0f4), altura: 1.32 / 2, escala: ESCALA_DANI },
  popo: { ...modeloDeMacacao(0x6aa2ea, 0xb4d4f8), ...DO_CASAL },
  popi: { ...modeloDeMacacao(0xfab4d4, 0xfde6f0), ...DO_CASAL },
  jaca: JACA,
};

export class Porquinho extends Ator(Porco) {
  constructor(palco, quem) {
    super(quem, PORCOS[quem]);
    // perna curta, passo curto
    this.vel = 2.4 * Math.sqrt(this.g.scale.x / 0.75);
    this.preparar(palco, quem, this.modelo.raio ?? 0.42 * this.g.scale.x / 0.75);
    this.acordado = this.corpo.children[0];
    this.dormindo = malha(geo('dorme' + quem, () => corpoDormindo(this.modelo).build(S, OP)));
    this.dormindo.visible = false; this.corpo.add(this.dormindo);
    // onde senta quem vai nas costas: quanto para trás do meio e a que altura
    this.assento = [0.3 * this.g.scale.x, 26 * S * this.g.scale.x];
    // o que ele leva no colo, na frente da barriga
    this.frente = new THREE.Group(); this.frente.position.set(0, 14 * S, 22 * S); this.corpo.add(this.frente);
  }
  /** veste (ou tira) o traje da mania dele (trajes.js) */
  vestir(sim) { if (sim) this.traje ??= TRAJES[this.quem](this.corpo, this.modelo.corpo); this.traje?.vestir(sim); }
  atualizar(dt) {
    this.relogio += dt;
    this.cair(dt);
    this.traje?.noOlho?.(this.pose === 'fotografando');
    // o Porco anda com a fase a 11 por segundo, seja qual for o tamanho: na fazenda, vista de longe, não se nota
    if (this.estado === 'andando') this.fase += dt * (cadencia(this.vel * this.ritmo, 18 * S * this.g.scale.x, 0.7) - 11 * this.ritmo);
    this.update(dt, this.estado === 'trabalhando' ? 1 : this.ritmo);
    const t = this.relogio, { raiz, g } = this, esc = g.scale.x;
    raiz.position.set(0, 0, 0); raiz.rotation.set(0, 0, 0); this.corpo.rotation.z = 0;
    this.pE.rotation.z = this.pD.rotation.z = 0;
    const fechado = this.pose === 'dormindo' || this.pose === 'barriga';
    this.dormindo.visible = fechado; this.acordado.visible = !fechado;
    this.afundar(dt);
    // o corpo é mole: abaixa para pegar impulso e amassa quando cai
    this.molejo += (-190 * (this.mole - (this.pose === 'agachado' ? 0.26 : 0)) - 13 * this.molejo) * dt; this.mole += this.molejo * dt;
    if (this.pose === 'sentado') {
      g.position.y -= 6 * S * esc;
      this.pE.rotation.x = this.pD.rotation.x = -1.35;
      this.bE.rotation.set(-0.3, 0, -0.5);
      if (this.aceno <= 0) this.bD.rotation.set(-0.3, 0, 0.5);
    } else if (this.pose === 'pilotando') {
      // montado na moto: uma perna de cada lado e as mãos no guidão
      g.position.y -= 6 * S * esc;
      this.pE.rotation.set(-0.9, 0, -0.55); this.pD.rotation.set(-0.9, 0, 0.55);
      this.bE.rotation.set(-1.45, 0, -0.12); this.bD.rotation.set(-1.45, 0, 0.12); this.corpo.rotation.x = 0.1;
    } else if (this.pose === 'farejando') {
      this.corpo.rotation.x = 0.5 + Math.sin(t * 14) * 0.05;
      this.bE.rotation.set(0.6, 0, -0.5); this.bD.rotation.set(0.6, 0, 0.5);
    } else if (this.pose === 'puxando') {
      this.bD.rotation.set(1.1, 0, 0.35); this.corpo.rotation.x = 0.14;
    } else if (this.pose === 'girando' || this.pose === 'cocegas' || (this.alt > 0.03 && this.impulso)) {
      const treme = this.pose === 'girando' ? 0 : Math.sin(t * 24) * 0.3;
      this.bE.rotation.set(0, 0, -1.9 + treme); this.bD.rotation.set(0, 0, 1.9 + treme);
    } else if (this.pose === 'fotografando') {
      this.bE.rotation.set(-2, 0, 0.45); this.bD.rotation.set(-2, 0, -0.45);
    } else if (this.pose === 'abraco') {
      this.bE.rotation.set(-1.35, 0, 0.35); this.bD.rotation.set(-1.35, 0, -0.35);
      this.corpo.rotation.x = 0.1 + Math.sin(t * 3) * 0.04;
    } else if (this.pose === 'dancando') {
      const sobe = Math.sin(t * 4);
      this.bE.rotation.set(0, 0, -1.2 - sobe * 0.9); this.bD.rotation.set(0, 0, 1.2 - sobe * 0.9);
      this.pE.rotation.x = Math.max(0, sobe) * -0.6; this.pD.rotation.x = Math.max(0, -sobe) * -0.6;
    } else if (this.pose === 'mostrando') {
      this.bD.rotation.set(-2.5, 0, 0.1);
    } else if (this.pose === 'agachado') {
      this.bE.rotation.set(1, 0, -0.4); this.bD.rotation.set(1, 0, 0.4);
    } else if (this.pose === 'bomba') {
      this.pE.rotation.x = this.pD.rotation.x = -1.25; this.corpo.rotation.x = -0.18;
      this.bE.rotation.set(0, 0, -2.2 + Math.sin(t * 30) * 0.25); this.bD.rotation.set(0, 0, 2.2 - Math.sin(t * 30) * 0.25);
    } else if (this.pose === 'malabares') {
      const sobe = Math.sin(t * 11) * 0.4;
      this.bE.rotation.set(-1.2 - sobe, 0, -0.15); this.bD.rotation.set(-1.2 + sobe, 0, 0.15);
    } else if (this.pose === 'equilibrio') {
      const treme = Math.sin(t * 7) * 0.22;
      this.bE.rotation.set(0, 0, -1.5 + treme); this.bD.rotation.set(0, 0, 1.5 + treme);
    } else if (this.pose === 'erguendo') {
      this.bE.rotation.set(0, 0, -2.6); this.bD.rotation.set(0, 0, 2.6);
    } else if (this.pose === 'bananeira') {
      const chuta = Math.sin(t * 6) * 0.55;
      this.bE.rotation.set(0, 0, -2.75); this.bD.rotation.set(0, 0, 2.75); this.pE.rotation.x = chuta; this.pD.rotation.x = -chuta;
    } else if (this.pose === 'sacudindo') {
      const treme = Math.sin(t * 36 + 0.9);
      this.corpo.rotation.x = 0.14; this.corpo.rotation.z = treme * 0.1;
      this.bE.rotation.set(0, 0, -1.2 + treme * 0.4); this.bD.rotation.set(0, 0, 1.2 + treme * 0.4);
    }
    if (!this.deitado) this.gingar();
    const m = this.mole;
    this.corpo.scale.set(1 + m * 0.45, 1 - m, 1 + m * 0.45);
    this.deita = limitar(this.deita + (this.deitado ? dt : -dt) / DEITAR);
    if (this.deita > 0) this.deitar(dt); else this.virar();
    this.porSombra();
  }
  /** Deitado de lado, com o meio do corpo em cima de `pos`, e de pé aos poucos. Na lama ele rola de um lado para o outro
   *  em volta da barriga para cima, e anda o tanto que rola: girando sem sair do lugar, parecia um espeto. */
  deitar(dt) {
    const { raiz, g, rola, pose, relogio: t } = this, esc = g.scale.x, grosso = 17 * S * esc, k = this.deita * this.deita * (3 - 2 * this.deita);
    const naLama = pose === 'rolando' || pose === 'barriga', passa = Math.min(1, dt * 3.5);
    rola.fase += dt * (pose === 'barriga' ? 6 : 3.3);
    rola.amp += ((pose === 'rolando' ? 2.2 : pose === 'barriga' ? 0.22 : 0) - rola.amp) * passa;
    rola.meio += ((naLama ? Math.PI / 2 : pose === 'dormindo' ? -0.25 : 0) - rola.meio) * passa;
    const balanco = rola.amp * Math.sin(rola.fase), giro = rola.meio + balanco;
    raiz.position.set(this.pos.x + k * this.altura / 2, k * (grosso - this.atola) + g.position.y, this.pos.y - k * balanco * grosso * 0.55);
    raiz.rotation.z = k * Math.PI / 2;
    g.position.set(0, 0, 0); g.rotation.y = this.ang * (1 - k) + giro * k;
    if (pose === 'dormindo') this.corpo.scale.setScalar(1 + Math.sin(t * 2) * 0.012);
    if (pose === 'barriga') {
      const chuta = Math.sin(t * 10) * 0.75;
      this.pE.rotation.x = -0.5 + chuta; this.pD.rotation.x = -0.5 - chuta;
      this.bE.rotation.set(-1.3 + Math.sin(t * 7) * 0.4, 0, -0.7); this.bD.rotation.set(-1.3 - Math.sin(t * 7) * 0.4, 0, 0.7);
    } else {
      const encolhe = Math.sin(giro * 2) * 0.4 * (naLama ? 1 : 0);
      this.pE.rotation.x = -0.5 * k + encolhe; this.pD.rotation.x = -0.35 * k - encolhe;
      if (naLama) { this.bE.rotation.set(-1, 0, -0.35); this.bD.rotation.set(-1, 0, 0.35); }
    }
  }
}

/** o Jaca: um Porquinho no jeito de andar e nas poses, com rabo */
export class Jacare extends Porquinho {
  constructor(palco) {
    super(palco, 'jaca');
    const [x, y, z] = RABO;
    this.rabo = new THREE.Group(); this.rabo.position.set(x * S, y * S, z * S);
    this.rabo.add(malha(geo('jacaRabo', () => vRaboJaca().build(S, { ...OP, origin: [x + 0.5, y, z + 0.5] }))));
    this.corpo.add(this.rabo);
  }
  atualizar(dt) {
    super.atualizar(dt);
    const { pose, relogio: t } = this, anda = this.estado === 'andando', contente = pose === 'cocegas' || pose === 'dancando' || pose === 'mostrando' || pose === 'abraco';
    // de barriga para cima, o rabo fica entre as pernas; sentado, deitado no chão atrás dele
    const sobe = this.deita > 0 && pose !== 'dormindo' ? -1.45 * this.deita : pose === 'sentado' ? 0.28 : anda ? 0.08 : 0;
    this.rabo.rotation.x += (sobe - this.rabo.rotation.x) * Math.min(1, dt * 12);
    this.rabo.rotation.y = Math.sin(anda ? this.fase : t * (contente ? 9 : 2.2)) * (anda ? 0.3 : contente ? 0.35 : pose === 'dormindo' ? 0.04 : 0.14);
  }
}

// Quem não é o Porco da fazenda: os de quatro patas e a Lúcia. Montar e animar a Luma e as alpacas são os de
// src/jogo/luma.js e src/jogo/picoca.js da Joli Farm, que lá não são exportados. Cada um diz o tamanho da `perna` (em
// ladrilhos), quanto ela balança (`giro`) e o seu `animar(modo, t)`.
class Boneco {
  constructor(perna, giro) {
    this.g = new THREE.Group(); this.corpo = new THREE.Group(); this.g.add(this.corpo);
    this.perna = perna; this.giro = giro;
    this.pos = new THREE.Vector2(); this.pontos = []; this.ang = this.angAlvo = 0;
    this.estado = 'parado'; this.pulo = 0; this.aceno = 0; this.fase = 0;
  }
  colocar(x, z) { this.pos.set(x, z); }
  ir(pontos) { this.pontos = pontos.slice(); this.estado = this.pontos.length ? 'andando' : 'parado'; }
  parar() { this.pontos = []; this.estado = 'parado'; }
  olhar(x, z) { if (Math.hypot(x - this.pos.x, z - this.pos.y) > 0.01) this.angAlvo = Math.atan2(x - this.pos.x, z - this.pos.y); }
  atualizar(dt) {
    this.relogio += dt;
    this.cair(dt);
    if (this.estado === 'andando') {
      const [x, z] = this.pontos[0], dx = x - this.pos.x, dz = z - this.pos.y, d = Math.hypot(dx, dz), passo = this.vel * this.ritmo * dt;
      if (d <= passo) { this.pos.set(x, z); this.pontos.shift(); if (!this.pontos.length) this.estado = 'parado'; }
      else { this.pos.x += dx / d * passo; this.pos.y += dz / d * passo; this.angAlvo = Math.atan2(dx, dz); }
      this.fase += dt * cadencia(this.vel * this.ritmo, this.perna, this.giro);
    }
    const da = this.angAlvo - this.ang;
    this.ang += Math.atan2(Math.sin(da), Math.cos(da)) * Math.min(1, dt * 12);
    this.pulo = Math.max(0, this.pulo - dt); this.aceno = Math.max(0, this.aceno - dt);
    this.g.position.y = 0;
    this.animar(this.puxado || (this.alt > 0.03 && this.impulso) ? 'puxado' : this.estado === 'andando' ? 'andando' : this.pose, this.relogio);
    this.g.position.x = this.pos.x; this.g.position.z = this.pos.y; this.g.rotation.y = this.ang;
    this.g.position.y += this.alt + Math.sin(Math.min(1, this.pulo / 0.45) * Math.PI) * 0.2;
    this.afundar(dt);
    this.gingar();
    this.virar();
    this.porSombra();
  }
}

const Q = LUMA.quadril, BOCA = [0, 3.4 / 57, 17.5 / 57];

class Chihuahua extends Boneco {
  constructor() {
    super(Q[1] * S, 0.55);
    this.g.scale.setScalar(LUMA.escala); this.altura = 0.72; this.vel = 2.6;
    const parte = (k, vox, [x, y, z]) => {
      const p = new THREE.Group(); p.add(malha(geo('luma' + k, () => vox().build(S, OP))));
      p.position.set((x - Q[0]) * S, (y - Q[1]) * S, (z - Q[2]) * S); this.corpo.add(p); return p;
    };
    parte('Tronco', vLumaTronco, [0, 0, 0]);
    this.cabeca = parte('Cabeca', vLumaCabeca, LUMA.pescoco); this.rabo = parte('Rabo', vLumaRabo, LUMA.rabo);
    this.olhos = this.cabeca.children[0];
    this.sono = malha(geo('lumaSono', () => vLumaCabeca(true).build(S, OP))); this.cabeca.add(this.sono);
    this.pernas = LUMA.pernas.map(([x, z], i) => parte('Perna' + (i < 2), () => vLumaPerna(i < 2), [x, Q[1], z]));
    this.mao = new THREE.Group(); this.mao.position.set(...BOCA); this.cabeca.add(this.mao);
  }
  acenar() { this.pulo = 0.45; }
  animar(modo, t) {
    const { corpo, cabeca, rabo, pernas, g } = this;
    const sentada = modo === 'sentado' || modo === 'mostrando' || modo === 'abraco';
    corpo.position.set(Q[0] * S, (Q[1] - (sentada ? 7 : 0)) * S, Q[2] * S);
    corpo.rotation.set(sentada ? -0.52 : 0, 0, 0);
    for (const p of pernas) p.rotation.set(0, 0, 0);
    cabeca.rotation.set(sentada ? 0.42 : 0, 0, 0); rabo.rotation.set(0, 0, 0);
    this.sono.visible = modo === 'dormindo'; this.olhos.visible = !this.sono.visible;
    if (modo === 'andando') {
      const f = this.fase;
      pernas.forEach((p, i) => { p.rotation.x = Math.sin(f + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.55; });
      corpo.position.y += Math.abs(Math.sin(f)) * 0.012; cabeca.rotation.x = Math.sin(f * 2) * 0.04; rabo.rotation.z = Math.sin(t * 12) * 0.3;
    } else if (modo === 'puxado') {
      pernas.forEach((p, i) => { p.rotation.x = Math.sin(t * 18 + i * 1.7) * 0.7; }); cabeca.rotation.x = -0.2; rabo.rotation.z = Math.sin(t * 20) * 0.5;
    } else if (modo === 'fingindo') {
      // de morta, com as patas duras; uma delas não aguenta e treme
      pernas.forEach((p, i) => { p.rotation.x = i < 2 ? -0.5 : 0.5; }); pernas[0].rotation.x += Math.max(0, Math.sin(t * 3)) * Math.sin(t * 30) * 0.2;
      cabeca.rotation.z = 0.25;
    } else if (sentada) {
      pernas[0].rotation.x = pernas[1].rotation.x = 0.52; pernas[2].rotation.x = pernas[3].rotation.x = -0.78;
      if (modo === 'mostrando') pernas[1].rotation.x = -0.75 + Math.sin(t * 7) * 0.22;
      cabeca.rotation.z = Math.sin(t * 0.9) * 0.22; rabo.rotation.z = Math.sin(t * 4) * 0.2;
    } else if (modo === 'dormindo') {
      corpo.position.y -= 8 * S - Math.sin(t * 1.6) * 0.002;
      pernas[0].rotation.x = pernas[1].rotation.x = -1.45; pernas[2].rotation.x = pernas[3].rotation.x = 1.45;
      cabeca.rotation.set(0.32, 0, 0.12); rabo.rotation.z = 0.7;
    } else if (modo === 'farejando') {
      corpo.rotation.x = 0.22; cabeca.rotation.x = 0.5;
      pernas[0].rotation.x = Math.sin(t * 24) * 0.9 - 0.4; pernas[1].rotation.x = Math.sin(t * 24 + Math.PI) * 0.9 - 0.4; rabo.rotation.z = Math.sin(t * 18) * 0.45;
    } else if (modo === 'latindo') {
      cabeca.rotation.x = -0.35 - Math.max(0, Math.sin(t * 14)) * 0.15; rabo.rotation.z = Math.sin(t * 18) * 0.5; g.position.y = Math.max(0, Math.sin(t * 7)) * 0.02;
    } else {
      rabo.rotation.z = Math.sin(t * 5) * 0.25; cabeca.rotation.y = Math.sin(t * 0.45) * 0.25; cabeca.rotation.z = Math.sin(t * 0.7) * 0.1;
    }
  }
}


const U = PICOCA.u;

class Alpaca extends Boneco {
  constructor(quem) {
    super(PICOCA.pernas[0][1] * U, 0.5);
    this.altura = PICOCA.altura + 0.06; this.vel = 2.2; this.estica = 0; this.cubo = PICOCA.cubinho;
    const P = pecasDaAlpaca(quem), [px, py, pz] = PICOCA.pescoco, [bx, by, bz] = PICOCA.boca;
    const peca = (k, vox) => malha(geo(quem + k, () => vox.build(PICOCA.cubinho, OP)));
    const parte = (k, vox, [x, y, z]) => { const p = new THREE.Group(); p.add(peca(k, vox)); p.position.set(x * U, y * U, z * U); this.corpo.add(p); return p; };
    parte('Tronco', P.tronco, [0, 0, 0]);
    this.pescoco = parte('Pescoco', P.pescoco, PICOCA.pescoco);
    this.olhos = peca('Olhos', P.olhos); this.sono = peca('Sono', P.sono);
    this.pernas = PICOCA.pernas.map((q, i) => parte('Perna' + i, P.pernas[i], q));
    // o que ela traz na boca
    this.mao = new THREE.Group(); this.mao.position.set((bx - px) * U, (by - py) * U, (bz - pz) * U);
    this.pescoco.add(this.olhos, this.sono, this.mao);
  }
  acenar(seg = 2) { this.aceno = seg; }
  animar(modo, t) {
    const { corpo, pescoco, pernas } = this, deitada = modo === 'dormindo' || modo === 'sentado';
    this.sono.visible = modo === 'dormindo'; this.olhos.visible = !this.sono.visible;
    const passo = modo === 'andando' && this.pulo <= 0 ? Math.sin(this.fase) * this.giro : 0;
    pernas.forEach((p, i) => { p.rotation.x = i === 0 || i === 3 ? passo : -passo; });
    // deitada, as patas dobram para baixo do corpo, como as alpacas fazem
    if (deitada) pernas.forEach((p, i) => { p.rotation.x = i < 2 ? -1.5 : 1.5; });
    if (modo === 'puxado') pernas.forEach((p, i) => { p.rotation.x = Math.sin(t * 16 + i * 1.7) * 0.6; });
    corpo.position.y = deitada ? -7 * U : modo === 'andando' ? Math.abs(Math.sin(this.fase)) * 0.025 : 0;
    this.estica += ((modo === 'farejando' ? 1 : modo === 'dormindo' ? 0.75 : modo === 'abraco' ? 0.45 : 0) - this.estica) * 0.12;
    if (modo === 'mostrando') pernas[1].rotation.x = -0.9;
    let cabeceio = Math.sin(t * 1.3) * 0.02 + this.estica * 0.85;
    if (modo === 'andando') cabeceio += Math.sin(this.fase * 2) * 0.05;
    if (modo === 'farejando') cabeceio += Math.sin(t * 12) * 0.05;
    if (this.aceno > 0) cabeceio += Math.sin(t * 9) * 0.09;
    pescoco.rotation.set(cabeceio, modo === 'dormindo' ? 0 : Math.sin(t * 0.7) * 0.08, 0);
    if (modo === 'rebolando') pescoco.rotation.set(Math.cos(t * 9) * 0.1, 0, Math.sin(t * 9) * 0.14);
  }
}

// as poses dos outros que no Kevin são uma das dele
const COMO_O_KEVIN = { mostrando: 'sentado', abraco: 'sentado', cocegas: 'rindo', barriga: 'rindo', agachado: 'espreita', bomba: 'buu' };

class PorcoDeQuatro extends Boneco {
  constructor() {
    const s = KEVIN.escala, op = { ...OP, origin: [0.5, 0, 0.5] };
    super(KEVIN.quadril * s, 0.6);
    this.cubo = s; this.altura = KEVIN.altura; this.vel = 2.5;
    const peca = (k, vox, o = op) => malha(geo('kevin' + k, () => vox().build(s, o)));
    const parte = (pai, [x, y, z], ...pecas) => { const p = new THREE.Group(); for (const q of pecas) p.add(q); p.position.set(x * s, y * s, z * s); pai.add(p); return p; };
    this.olhos = peca('Cabeca', () => vKevin('cabeca')); this.sono = peca('Sono', () => vKevin('sono'));
    this.lencol = peca('Lencol', vLencolFantasma); this.lencol.visible = false; this.lencol.scale.set(1.06, 1.02, 1.04);
    this.corpo.add(peca('Tronco', () => vKevin('tronco')), this.lencol);
    this.cabeca = parte(this.corpo, KEVIN.pivoCabeca, this.olhos, this.sono);
    this.rabo = parte(this.corpo, KEVIN.pivoRabo, peca('Rabo', () => vKevin('rabo')));
    this.pernas = KEVIN.pernas.map(([x, z]) => parte(this.corpo, [x, KEVIN.quadril, z], peca('Pata', () => vKevin('pata'), { ...op, origin: [0, 0, 0] })));
    this.mao = parte(this.cabeca, [0, -4, 17]);
    // a pose de agora, que vai chegando aos poucos na pose pedida
    this.agora = structuredClone(POSES_KEVIN.parado); this.antes = 0;
  }
  /** veste (ou tira) o lençol de fantasma */
  fantasiar(sim) { this.lencol.visible = sim; }
  acenar(seg = 2) { this.aceno = seg; }
  animar(modo, t) {
    const s = KEVIN.escala, anda = modo === 'andando', { agora: P, corpo } = this, pose = COMO_O_KEVIN[this.pose] ?? this.pose;
    const A = POSES_KEVIN[anda && pose !== 'espreita' ? 'parado' : pose] ?? POSES_KEVIN.parado, k = Math.min(1, (t - this.antes) * 9);
    this.antes = t;
    for (const c of ['rx', 'rz', 'dy', 'cab']) P[c] += (A[c] - P[c]) * k;
    for (const c of ['piv', 'pernas']) P[c] = P[c].map((v, i) => v + (A[c][i] - v) * k);
    this.sono.visible = modo === 'dormindo'; this.olhos.visible = !this.sono.visible;
    const rindo = pose === 'rindo' && !anda, rola = pose === 'rolando' && !anda, balanco = rola ? Math.sin(t * 3.3) * 1.7 : 0;
    // gira em volta do pivô, e não do chão entre as patas
    corpo.rotation.set(P.rx + (pose === 'buu' ? Math.sin(t * 20) * 0.03 : 0), 0, P.rz + balanco + (rindo ? Math.sin(t * 9) * 0.28 : 0), 'ZXY');
    const [px, py, pz] = P.piv, v = new THREE.Vector3(px, py, pz).applyEuler(corpo.rotation);
    corpo.position.set(px - v.x - balanco * 6, py - v.y + P.dy, pz - v.z).multiplyScalar(s);
    const passo = anda ? Math.sin(this.fase) * (pose === 'espreita' ? 0.35 : this.giro) : 0;
    this.pernas.forEach((p, i) => {
      const solta = rindo || rola ? Math.sin(t * 14 + i * 1.7) * 0.55 : modo === 'puxado' ? Math.sin(t * 18 + i * 1.7) * 0.7 : pose === 'buu' && i < 2 ? Math.sin(t * 16 + i * 2) * 0.35 : 0;
      p.rotation.x = P.pernas[i] + (i === 0 || i === 3 ? passo : -passo) + solta;
    });
    if (anda) corpo.position.y += Math.abs(Math.sin(this.fase)) * 0.012;
    const cabeceio = (anda ? Math.sin(this.fase * 2) * 0.04 : 0) + (this.aceno > 0 ? Math.sin(t * 10) * 0.12 : 0) + (rindo ? Math.sin(t * 18) * 0.1 : 0) + (pose === 'farejando' ? Math.sin(t * 13) * 0.06 : 0);
    this.cabeca.rotation.set(P.cab + Math.sin(t * 1.4) * 0.02 + cabeceio, rindo || modo === 'dormindo' ? 0 : Math.sin(t * 0.6) * 0.12, 0);
    this.rabo.rotation.y = Math.sin(t * (rindo || anda || pose === 'espreita' ? 16 : 4)) * (rindo || pose === 'espreita' ? 0.55 : 0.25);
  }
}

export class Arteiro extends Ator(PorcoDeQuatro) {
  constructor(palco) { super(); this.preparar(palco, 'kevin', 0.36); this.assento = [0.12, 0.46]; }
  // de frente o corpo comprido some atrás da cabeça: ele se mostra em três quartos, para o lado em que já estava
  olharFrente() { this.angAlvo = Math.sin(this.ang) < 0 ? -0.55 : 0.55; }
  deLado() { this.angAlvo = Math.sin(this.ang) < 0 ? -1.2 : 1.2; }
  // empinado ele fica mais alto
  get alto() { return super.alto + (this.pose === 'buu' ? 0.25 : 0); }
}
export class Cachorrinha extends Ator(Chihuahua) { constructor(palco) { super(); this.preparar(palco, 'luma', 0.34); this.assento = [0.1, 0.35]; } }
export class Mana extends Ator(Alpaca) { constructor(palco, quem) { super(quem); this.preparar(palco, quem, 0.38); this.assento = [8 * U, 24 * U]; } }


// a pose de cada perna da Lúcia quando é uma só o tempo todo, e quanto o corpo se inclina para a frente
const DA_LUCIA = { sentado: [-1.4, 0], farejando: [0, 0.34], puxando: [0.25, 0.2], abraco: [0, 0.16], agachado: [-0.5, 0.2], mostrando: [0, -0.1] };
// quando ela perde a pose de comandante, os óculos saem e aparecem os olhos arregalados
const SEM_OCULOS = new Set(['puxado', 'cocegas', 'abraco', 'tonto', 'girando']);

class Nano extends Boneco {
  constructor() {
    const { cubo: s, pescoco, quadril, megafone, topo } = LUCIA, op = { ...OP, origin: [0, 0, 0] };
    super(0.17, 0.6);
    this.cubo = s; this.altura = LUCIA.altura; this.vel = 1.5;
    const peca = (k, vox, [x, y, z]) => malha(geo('lucia' + k, () => vox().build(s, { ...op, origin: [x + 0.5, y, z + 0.5] })));
    const parte = ([x, y, z], ...pecas) => { const p = new THREE.Group(); if (pecas.length) p.add(...pecas); p.position.set(x * s, y * s, z * s); this.corpo.add(p); return p; };
    this.corpo.add(peca('Corpo', vLuciaCorpo, [0, 0, 0]));
    this.oculos = peca('Oculos', () => vLuciaCabeca(true), pescoco); this.olhos = peca('Olhos', () => vLuciaCabeca(false), pescoco); this.sono = peca('Sono', vLuciaSono, pescoco);
    this.cabeca = parte(pescoco, this.oculos, this.olhos, this.sono);
    this.pernas = [-1, 1].map(l => { const q = [l * quadril[0], quadril[1], quadril[2]]; return parte(q, peca('Perna' + l, () => vLuciaPerna(l), q)); });
    this.fone = parte(megafone.map((v, i) => v - pescoco[i]), malha(geo('megafone', () => vMegafone().build(s * 1.5, OP))));
    this.cabeca.add(this.fone); this.fone.visible = false; this.fone.rotation.set(-0.12, 0.95, 0);
    // o que ela traz vai em cima da cabeça, que os braços dela estão sempre cruzados
    this.mao = parte([0, topo, 0]);
    this.deita = 0;
  }
  /** pega (ou guarda) o megafone */
  megafone(sim) { this.fone.visible = sim; }
  acenar(seg = 2) { this.aceno = seg; }
  animar(modo, t) {
    const { corpo, cabeca, pernas, cubo: s } = this, [perna, tomba] = DA_LUCIA[modo] ?? [0, 0];
    const dorme = modo === 'dormindo', solta = SEM_OCULOS.has(modo);
    this.sono.visible = dorme; this.olhos.visible = solta; this.oculos.visible = !dorme && !solta;
    corpo.position.set(0, 0, 0); corpo.rotation.set(tomba, 0, 0); corpo.scale.setScalar(1);
    cabeca.rotation.set(Math.sin(t * 1.6) * 0.02, Math.sin(t * 0.6) * 0.1, Math.sin(t * 0.8) * 0.05);
    for (const p of pernas) p.rotation.set(perna, 0, 0);
    // ela anda aos pulinhos: um por passada, esticando na subida e amassando na descida
    if (modo === 'andando') {
      const sobe = Math.abs(Math.sin(this.fase)), passo = Math.cos(this.fase);
      corpo.position.y = sobe * 0.065; corpo.scale.set(1.04 - sobe * 0.06, 0.94 + sobe * 0.09, 1.04 - sobe * 0.06); corpo.rotation.x = 0.08;
      pernas[0].rotation.x = -passo * 0.5; pernas[1].rotation.x = passo * 0.5; cabeca.rotation.x = 0.06 - sobe * 0.1;
    } else if (modo === 'sentado') corpo.position.y = -11 * s;
    else if (modo === 'agachado') corpo.scale.set(1.1, 0.82, 1.1);
    else if (modo === 'farejando') cabeca.rotation.x = 0.16 + Math.sin(t * 13) * 0.08;
    else if (modo === 'mostrando') { corpo.position.y = 0.02 + Math.abs(Math.sin(t * 5)) * 0.03; cabeca.rotation.x = -0.14; }
    else if (modo === 'dancando') { pernas[0].rotation.x = Math.max(0, Math.sin(t * 4)) * -0.8; pernas[1].rotation.x = Math.max(0, -Math.sin(t * 4)) * -0.8; cabeca.rotation.z = Math.sin(t * 8) * 0.14; }
    else if (modo === 'puxado' || modo === 'cocegas') { pernas.forEach((p, i) => { p.rotation.x = Math.sin(t * 18 + i * Math.PI) * 0.7; }); cabeca.rotation.x = -0.1; }
    else if (modo !== 'dormindo') corpo.scale.y = 1 + Math.sin(t * 2.2) * 0.008;
    if (this.fone.visible) { cabeca.rotation.x = -0.08; corpo.scale.y *= 1 + Math.abs(Math.sin(t * 10)) * 0.04; }
    if (this.aceno > 0) cabeca.rotation.z = Math.sin(t * 10) * 0.2;
    // dorme deitada de lado, com o meio do corpo em cima de `pos`
    this.deita = limitar(this.deita + (modo === 'dormindo' ? 0.08 : -0.12));
    const k = this.deita * this.deita * (3 - 2 * this.deita);
    if (k) { corpo.rotation.z = k * Math.PI / 2; corpo.position.x = k * this.altura / 2; corpo.position.y = k * 12 * s * (1 + Math.sin(t * 1.8) * 0.02); }
  }
}
export class Comandante extends Ator(Nano) {
  constructor(palco) { super(); this.preparar(palco, 'lucia', 0.17); }
  // a lama não passa da jardineira: no rosto dela, pequeno assim, cobriria os óculos e o sorriso
  sujar(quanto) {
    super.sujar(Math.min(quanto, 0.6));
    this.cabeca.traverse(o => { if (o.material === this.matLama) o.material = MAT; });
  }
}

const OUTROS = { jaca: Jacare, picoca: Mana, picolla: Mana, luma: Cachorrinha, kevin: Arteiro, lucia: Comandante };
export const criarAtor = (palco, quem) => (quem in OUTROS ? new OUTROS[quem](palco, quem) : new Porquinho(palco, quem));
