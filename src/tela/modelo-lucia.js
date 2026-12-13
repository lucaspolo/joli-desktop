// A Lúcia, a dona do Nano Hostel. O desenho é o da Joli Farm (vLucia, em bonecos.js), que lá é uma peça só; aqui ela se
// divide em corpo, cabeça e pernas, para sentar, acenar com a cabeça e balançar os pés.
import { LUCIA as L, vLucia } from '../joli-farm/render/bonecos.js';
import { Vox } from '../joli-farm/render/voxels.js';

// na fazenda ela tem 1/224 por cubinho, e na tela não daria para ver o rosto; ainda é a menor de todos
export const LUCIA = { cubo: 1 / 158, altura: 0.5, pescoco: [0, 43, 0], quadril: [5, 16, 0], megafone: [8, 46, 13], topo: 78 };

const CABELO = new Set([L.cabelo, L.brilho]), OLHO_DELA = [L.preto, L.olho, L.iris, L.dente, 0xffffff, 0xe8d6c8];
// a curva de cor.js escurece, e sem este desconto a pele e o moletom amarelo dela saíam cor de laranja
const clara = c => [16, 8, 0].reduce((s, b) => s + (Math.round(255 * (((c >> b) & 255) / 255) ** 0.62) << b), 0);
const OLHO = new Set(OLHO_DELA.map(clara));
const recorte = serve => { const v = new Vox(); for (const { x, y, z, c } of vLucia().m.values()) if (serve(x, y, z, c)) v.set(x, y, z, CABELO.has(c) ? c : clara(c)); return v; };
// o cabelo comprido desce até a cintura e vai com a cabeça
const daCabeca = (x, y, z, c) => y >= 44 || (CABELO.has(c) && y >= 22);
const daPerna = y => y <= 15;

export const vLuciaCorpo = () => recorte((x, y, z, c) => !daCabeca(x, y, z, c) && !daPerna(y));
export const vLuciaPerna = lado => recorte((x, y) => daPerna(y) && (lado < 0 ? x < 0 : x >= 0));
export const vLuciaCabeca = () => recorte(daCabeca);
/** de olhos fechados: cada olho vira um risquinho de cílios, curvado para baixo */
export function vLuciaSono() {
  const v = vLuciaCabeca(), pele = clara(L.pele);
  for (const e of v.m.values()) if (e.z > 5 && e.y >= 52 && e.y <= 60 && Math.abs(e.x) >= 1 && Math.abs(e.x) <= 11 && OLHO.has(e.c)) e.c = pele;
  for (const s of [-1, 1]) for (let x = -4; x <= 4; x++) v.frente(s * 5 + x, 54 + (Math.abs(x) > 2 ? 1 : 0), L.preto);
  return v;
}
export function vMegafone() {
  const v = new Vox();
  for (let z = 0; z <= 10; z++) { const r = 1.5 + z * 0.55; v.ell(0, 0, z, r, r, 0.6, (x, y) => (z < 9 ? (z === 4 ? 0xfdfdfb : 0xf7a04a) : Math.hypot(x, y) > r - 1.6 ? 0xfdfdfb : z === 10 ? null : 0xb5531c)); }
  v.box(0, -5, 1, 0, -2, 2, 0x3a3a3a);
  return v;
}
