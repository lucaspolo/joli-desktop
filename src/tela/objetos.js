// As coisas que eles trazem, usam e comem, em cubinhos. O que vem da Joli Farm sem mudança está em src/joli-farm/render/.
import { vBiscoito } from '../joli-farm/render/bonecos.js';
import { VI, vTrufa } from '../joli-farm/render/modelos.js';
import { Vox, geo, malha } from '../joli-farm/render/voxels.js';

/** uma malha de cubinhos guardada pela chave; `lado` é quantos cubinhos dão um ladrilho */
export const coisa = (chave, vox, lado, origem = [0.5, 0, 0.5]) => malha(geo('coisa' + chave, () => vox().build(1 / lado, { origin: origem })));
/** a melancia do Dani, do tamanho dele; `corte` é até que z ela ainda não foi comida, para o vermelho ficar de frente para quem olha */
export const vMelanciona = (corte = 99) => {
  const v = new Vox(), [a, b] = [21, 16];
  for (let x = -a; x <= a; x++) for (let y = -b; y <= b; y++) for (let z = -b; z <= Math.min(b, corte); z++) {
    const d = Math.hypot(x / a, y / b, z / b);
    if (d > 1) continue;
    const gomo = Math.sin(Math.atan2(z, y) * 7 + Math.sin(x * 0.5) * 0.6);
    const casca = gomo > 0.25 ? 0x2f7d32 : 0x58aa48, semente = (y * 3 + z * 5 + x) % 17 === 0 && d > 0.35 && d < 0.75;
    v.set(x, y + b, z, d > 0.93 ? casca : d > 0.84 ? 0xe9f2cf : semente ? 0x2d2a2a : 0xe2443f);
  }
  return v;
};
export const vTerrinha = () => { const v = new Vox(); v.ell(0, 0, 0, 6, 3.5, 5, 0x7a4e2e, (x, y) => y >= 0); return v; };
export const vCaixote = () => {
  const v = new Vox();
  v.box(-7, 0, -5, 7, 8, 5, (x, y, z) => (Math.abs(x) === 7 || Math.abs(z) === 5 || y === 0 ? (y % 3 === 2 ? 0x8a5a36 : 0xc99a66) : null));
  return v;
};
/** o prato da Picolla, e o macarrão separado dele, para ir sumindo a cada garfada */
export const vPrato = () => {
  const v = new Vox();
  for (let x = -11; x <= 11; x++) for (let z = -11; z <= 11; z++) {
    const r = Math.hypot(x, z);
    if (r <= 11.3) v.set(x, r > 8.5 ? 1 : 0, z, r > 10 ? 0xd8323a : 0xfdfdfb);
  }
  return v;
};
export const vMacarrao = () => {
  const v = new Vox(), fio = [0xf2cf6a, 0xe8bd4e, 0xf8dd8a], molho = [0xc8301f, 0xdc4630];
  // os fios dão voltas no monte: a cor muda com o ângulo e a altura, como num ninho
  v.ell(0, 1, 0, 8, 5, 8, (x, y, z) => (y < 1 ? null : fio[(Math.round(Math.atan2(z, x) * 5 + y * 1.6 + Math.hypot(x, z) * 0.9) % 3 + 3) % 3]));
  v.ell(0, 5, 0, 5.4, 1.9, 5.4, (x, y, z) => (Math.hypot(x, z) < 4.2 + Math.sin(Math.atan2(z, x) * 5) ? molho[(x + y + z) & 1] : null));
  for (const [x, z] of [[-2.5, 1.5], [2.5, 2], [0, -2.5]]) v.ell(x, 7, z, 1.9, 1.7, 1.9, 0xb57650);
  v.ell(0, 8, 0.5, 1.6, 0.7, 1, 0x62bb58);
  return v;
};
export const vFumaca = () => { const v = new Vox(); v.ell(0, 1, 0, 1.4, 1.4, 1.4, 0xffffff); return v; };

const COMIDAS = { ...VI, trufa: vTrufa, biscoito: vBiscoito };
// o lanche preferido de cada um
const LANCHES = { ed: 'abobora', hud: 'morango', milton: 'milho', beto: 'tomate', pelucio: 'cenoura', patrinho: 'trufa', maurinho: 'ovo', picoca: 'alface', picolla: 'tomate', dani: 'melancia', kevin: 'milho', luma: 'biscoito' };
export const lancheDe = (quem, lado) => coisa('lanche' + LANCHES[quem], COMIDAS[LANCHES[quem]], lado);
