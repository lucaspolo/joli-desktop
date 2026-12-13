// A motinha do Popo com o sidecar da Popi: a moto no azul dele e o sidecar no rosa dela. O desenho é o de vMotoSidecar da v1
// (fazenda-joli-pig, src/jogo/012-trajes.js), que a Joli Farm ainda não tem.
import * as THREE from 'three';
import { Vox } from '../joli-farm/render/voxels.js';
import { coisa } from './objetos.js';

const LADO = 22;
const COR = { azul: 0x6aa2ea, azulE: 0x5589d0, rosa: 0xfab4d4, rosaE: 0xea94ba, rosaC: 0xfde0ec, creme: 0xf6ead0, cromo: 0xcfd2d6, cromoE: 0x9a9aa0, pneu: 0x2f2f33, couro: 0x94623c, couroC: 0xa87448, motor: [0x5a5a60, 0x8a8a90], farol: 0xfff3b0, lanterna: 0xe0483c, vidro: 0xcfe8f4 };
// quem pilota e quem vai no sidecar: quanto para trás do meio, a que altura e quanto para o lado, em cubinhos
const BANCO = [3.6, 12.6, 0], SIDECAR = [3.2, 7.4, -12];

/** de frente para +x, com o sidecar em +z */
function vMotoSidecar() {
  const v = new Vox(), C = COR, cz = 12;
  const roda = (wx, wy, r, z0, z1) => {
    for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) {
      const d = Math.hypot(x, y), raio = x === 0 || y === 0 || Math.abs(x) === Math.abs(y);
      if (d <= r + 0.3 && (d > r - 1.2 || d < 1.2 || raio)) v.box(wx + x, wy + y, z0, wx + x, wy + y, z1, d > r - 1.2 ? C.pneu : C.cromo);
    }
  };
  const paralama = (wx, wy, r, de, ate, z0, z1, cor, teto = Infinity) => {
    for (let a = de; a <= ate; a += 0.12) { const x = Math.round(wx + Math.cos(a) * r), y = Math.round(wy + Math.sin(a) * r); if (y <= teto) v.box(x, y, z0, x, y, z1, cor); }
  };
  roda(13, 4, 4, -1, 1); roda(-9, 4, 4, -1, 1);
  paralama(13, 4, 5.2, -0.2, 3.3, -2, 2, C.azul); paralama(-9, 4, 5.2, 0, 3.6, -2, 2, C.azul);
  // o motor com as aletas, o tanque gota com a faixa, o banco e o rabicho
  v.box(-3, 4, -2, 4, 8, 2, (x, y) => C.motor[y % 2]);
  v.ell(5, 11, 0, 5, 2.6, 2.8, (x, y) => (y === 11 ? C.creme : C.azul), (x, y) => y >= 9);
  v.box(-8, 10, -2, 0, 11, 2, C.couro); v.box(-7, 12, -2, -1, 12, 2, C.couroC);
  v.box(-13, 8, -1, -9, 9, 1, C.azulE); v.box(-14, 8, -1, -14, 9, 1, C.lanterna);
  v.box(-1, 9, -1, 1, 9, 1, C.azulE); v.box(-8, 5, -1, -4, 9, 1, C.azulE);
  // o escapamento
  for (let x = -12; x <= 1; x++) v.set(x, x > -2 ? 5 + Math.round((x + 2) * 0.5) : 5, -3, C.cromo);
  v.box(-13, 5, -3, -12, 6, -3, C.cromoE);
  // o garfo, o guidão com as manoplas e o farol
  for (let y = 4; y <= 15; y++) { const x = 13 - Math.round((y - 4) * 0.27); v.set(x, y, -2, C.cromo); v.set(x, y, 2, C.cromo); }
  v.box(10, 16, -6, 10, 16, 6, C.cromo); v.box(9, 17, -7, 10, 17, -6, C.pneu); v.box(9, 17, 6, 10, 17, 7, C.pneu);
  v.ell(12.5, 13.5, 0, 1.6, 2, 2, C.cromo); v.box(14, 13, -1, 14, 14, 1, C.farol);
  // as duas barras que prendem o sidecar, e ele: a banheira aberta em cima, de bico afilado, com o friso e o para-brisa
  for (const x of [-5, 6]) v.box(x, 5, 2, x, 5, 8, C.cromo);
  for (let x = -9; x <= 10; x++) for (let y = 3; y <= 10; y++) for (let z = cz - 5; z <= cz + 5; z++) {
    const largo = x > 3 ? 5 - (x - 3) * 0.55 : 5, alto = x > 3 ? 10 - (x - 3) * 0.35 : 10, dz = Math.abs(z - cz);
    if (dz > largo || y > alto || (dz / (largo + 0.01)) ** 2 + (Math.abs(y - 6.5) / 3.6) ** 2 > 1.15) continue;
    if (x > -8 && x < 3 && y > 5 && dz < largo - 1.2) continue;
    v.set(x, y, z, y === Math.floor(alto) ? C.creme : y < 5 ? C.rosaE : C.rosa);
  }
  v.box(-7, 6, cz - 3, 1, 6, cz + 3, C.rosaC); v.box(-8, 7, cz - 3, -7, 10, cz + 3, C.rosaC);
  for (let y = 10; y <= 13; y++) v.box(3, y, cz - 3, 3, y, cz + 3, y === 13 ? C.cromo : C.vidro);
  roda(-2, 3, 3, cz + 4, cz + 5); paralama(-2, 3, 4, 0.2, 2.9, cz + 4, cz + 6, C.rosaE, 5);
  v.box(10, 6, cz - 1, 10, 7, cz + 1, C.farol);
  return v;
}

const VIRA = 2.7, CHEGOU = 0.4;
/** anda como um ator (`pos`, `ang`, `alt`, `assento`), para quem sobe nela ir de carona; `sidecar` é o outro lugar */
export class Moto {
  constructor(palco, x, z, ang) {
    const corpo = coisa('moto', vMotoSidecar, LADO), g = new THREE.Group();
    // o desenho olha para +x, e os atores, para +z
    corpo.rotation.y = -Math.PI / 2; g.add(corpo);
    this.pos = new THREE.Vector2(x, z); this.ang = ang; this.alt = 0; this.fase = 0; this.vel = 1.7; this.t = 0;
    this.assento = BANCO.map(v => v / LADO);
    this.sidecar = Object.create(this, { assento: { value: SIDECAR.map(v => v / LADO) } });
    this.posta = palco.por(g, { x, z, raio: 0.9, alto: 0.95 });
    this.por();
  }
  por() { const { objeto } = this.posta; objeto.position.set(this.pos.x, this.alt, this.pos.y); objeto.rotation.y = this.ang; }
  /** um quadro na direção de (x, z), fazendo a curva; devolve true quando chegou */
  rodar(dt, [x, z], vel = this.vel) {
    const dx = x - this.pos.x, dz = z - this.pos.y, falta = Math.atan2(dx, dz) - this.ang, da = Math.atan2(Math.sin(falta), Math.cos(falta));
    this.ang += Math.max(-VIRA * dt, Math.min(VIRA * dt, da));
    // na curva fechada ela vai devagar: correndo, ficaria dando voltas em torno do ponto
    const passo = vel * (1 - 0.75 * Math.min(1, Math.abs(da) / 1.6)) * dt;
    this.pos.x += Math.sin(this.ang) * passo; this.pos.y += Math.cos(this.ang) * passo;
    this.t += dt; this.alt = Math.abs(Math.sin(this.t * 17)) * 0.014;
    this.por();
    return Math.hypot(dx, dz) < CHEGOU;
  }
  /** vira parada, até ficar com o ângulo `ang`; devolve true quando ficou */
  virar(dt, ang) {
    const falta = ang - this.ang, da = Math.atan2(Math.sin(falta), Math.cos(falta));
    this.ang += Math.max(-VIRA * dt, Math.min(VIRA * dt, da)); this.alt = 0;
    this.por();
    return Math.abs(da) < 0.03;
  }
  /** de onde sai a fumaça do escapamento */
  get escape() { const s = Math.sin(this.ang), c = Math.cos(this.ang), t = 13 / LADO, l = 3 / LADO; return [this.pos.x - s * t + c * l, this.pos.y - c * t - s * l]; }
  tirar() { this.posta.tirar(); }
}
