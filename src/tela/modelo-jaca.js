// O Jaca: o desenho é o da Joli Farm, com as cores mais claras e o rabo separado do corpo. Lá é uma peça só; aqui ele abana,
// e sai de baixo quando o Jaca deita.
import { COR } from '../joli-farm/render/modelos.js';
import { Vox } from '../joli-farm/render/voxels.js';
import { MODELOS } from '../joli-farm/jogo/personagens.js';
import { clara } from './cor.js';

const { jaca } = MODELOS;
/** de onde o rabo nasce, em cubinhos */
export const RABO = [1, 7, -10];
const noRabo = ({ y, z }) => z < RABO[2] && y <= 12;
const pintar = (inteira, serve = () => true) => { const v = new Vox(); for (const e of inteira.m.values()) if (serve(e)) v.set(e.x, e.y, e.z, e.c === COR.olho ? e.c : clara(e.c)); return v; };

export const vRaboJaca = () => pintar(jaca.corpo(), noRabo);
/** como em PORCOS (atores.js). O tamanho é o da fazenda: quase o do Beto, só que mais estreito. `altura` vai até o alto da
 *  cabeça, que o balão fica em cima dela. */
export const JACA = {
  ...jaca, altura: 0.93, raio: 0.42,
  corpo: () => pintar(jaca.corpo(), e => !noRabo(e)), braco: () => pintar(jaca.braco()), pe: () => pintar(jaca.pe()),
  olhos: { alto: [41, 50], lado: [2, 10], frente: 5, risco: 44, palpebra: clara(0x74c45c) },
};
