// A Lúcia, a dona do Nano Hostel. O desenho é o da Joli Farm (vLucia), que lá é uma peça só; aqui ela se
// divide em corpo, cabeça e pernas, para sentar, acenar com a cabeça e balançar os pés.
import { LUCIA as L, vLucia } from '../joli-farm/render/lucia.js';
import { Vox } from '../joli-farm/render/voxels.js';

// na fazenda ela tem 1/224 por cubinho, e na tela não daria para ver o rosto; ainda é a menor de todos
export const LUCIA = { cubo: 1 / 146, altura: 0.48, pescoco: [0, 41, 0], quadril: [5, 17, 0], megafone: [8, 45, 13], topo: 69 };

// a curva de cor.js escurece, e sem este desconto a pele e a jardineira dela saíam cor de laranja, e o cabelo castanho, preto
const clara = c => [16, 8, 0].reduce((s, b) => s + (Math.round(255 * (((c >> b) & 255) / 255) ** 0.62) << b), 0);
const recorte = (inteira, serve) => { const v = new Vox(); for (const { x, y, z, c } of inteira.m.values()) if (serve(x, y, z, c)) v.set(x, y, z, clara(c)); return v; };
const daCabeca = (x, y) => y >= 41;
// a barra dobrada do short vai com a perna, e cobre o corte quando ela senta
const daPerna = (x, y, z, c) => y <= 16 || (y === 17 && c === L.barra);

export const vLuciaCorpo = () => recorte(vLucia(), (...e) => !daCabeca(...e) && !daPerna(...e));
export const vLuciaPerna = lado => recorte(vLucia(), (...e) => daPerna(...e) && (lado < 0 ? e[0] < 0 : e[0] >= 0));
/** de óculos escuros; sem eles, de olhos arregalados e sorriso aberto */
export const vLuciaCabeca = oculos => recorte(vLucia(oculos), daCabeca);
/** de olhos fechados: cada olho vira um risquinho de cílios, curvado para baixo, e o sorriso se fecha */
export function vLuciaSono() {
  const inteira = vLucia(false), rosto = new Set([L.olho, L.iris, L.cilio, L.branco, L.boca, L.lingua]);
  for (const e of inteira.m.values()) if (e.z > 5 && e.y >= 41 && rosto.has(e.c)) e.c = L.pele;
  const v = recorte(inteira, daCabeca);
  for (const s of [-1, 1]) for (let x = -3; x <= 3; x++) v.frente(s * 5 + x, 53 + (Math.abs(x) > 1 ? 1 : 0), clara(L.cilio));
  for (let x = -2; x <= 2; x++) v.frente(x, 46 + (Math.abs(x) > 1 ? 1 : 0), clara(L.boca));
  return v;
}
export function vMegafone() {
  const v = new Vox();
  for (let z = 0; z <= 10; z++) { const r = 1.5 + z * 0.55; v.ell(0, 0, z, r, r, 0.6, (x, y) => (z < 9 ? (z === 4 ? 0xfdfdfb : 0xf7a04a) : Math.hypot(x, y) > r - 1.6 ? 0xfdfdfb : z === 10 ? null : 0xb5531c)); }
  v.box(0, -5, 1, 0, -2, 2, 0x3a3a3a);
  return v;
}
