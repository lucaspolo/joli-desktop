// As roupas que eles vestem para uma mania: a de fotógrafo do Hud (o colete cáqui de muitos bolsos, o chapéu de pescador e
// a câmera na alça) e a de cozinha da Popi (o avental e o chapelão). Os desenhos são os da v1 (fazenda-joli-pig,
// src/jogo/012-trajes.js), que a Joli Farm ainda não tem. Lá o traje é um corpo novo; aqui é uma roupa por cima do corpo
// de sempre.
import * as THREE from 'three';
import { Vox, geo, malha, AO_SUAVE } from '../joli-farm/render/voxels.js';

const S = 1 / 57, OP = { origin: [0.5, 0, 0.5], jitter: 0.015, ao: AO_SUAVE };
const COR = { colete: 0xc7b07a, coleteE: 0xa18a56, chapeu: 0xd8c690, chapeuE: 0xb09c66, camera: 0x26262a, prata: 0xc4c8cc, aro: 0x707780, lente: 0x5f9ccc, alca: 0x1a1a1a, pano: 0xfbfaf6, panoE: 0xdedbd2 };
const CABECA = 45;
const NO_PEITO = [0, 17 * S, 18 * S], NO_OLHO = [0, 45 * S, 25 * S];

/** só o que `costurar(v, naFrente)` põe em cima do corpo */
function porCima(corpo, costurar) {
  const v = corpo(), pele = new Set(v.m.keys()), roupa = new Vox();
  costurar(v, (x, y, c) => { for (let z = 40; z >= -40; z--) if (v.has(x, y, z)) { v.set(x, y, z + 1, c); return; } });
  for (const [k, { x, y, z, c }] of v.m) if (!pele.has(k)) roupa.set(x, y, z, c);
  return roupa;
}
const vFotografo = corpo => porCima(corpo, (v, naFrente) => {
  // o colete: uma casca em volta da barriga, aberta na frente
  for (let x = -18; x <= 18; x++) for (let y = 10; y <= 27; y++) for (let z = -16; z <= 16; z++) {
    if ((x / 18) ** 2 + ((y - 17) / 15.5) ** 2 + (z / 15.4) ** 2 > 1 || (z > 6 && Math.abs(x) <= 5)) continue;
    if (!v.has(x, y, z)) v.set(x, y, z, y === 10 ? COR.coleteE : COR.colete);
  }
  for (const lado of [-1, 1]) {
    for (const [y0, y1] of [[11, 15], [17, 20]]) for (let x = 7; x <= 11; x++) for (let y = y0; y <= y1; y++) naFrente(lado * x, y, y === y1 || x === 7 || x === 11 ? COR.coleteE : COR.colete);
    for (let y = 22; y <= 29; y++) naFrente(lado * Math.round(3 + (y - 22) * 0.75), y, COR.alca);
  }
  // o chapéu: a aba e a copa
  for (let x = -22; x <= 22; x++) for (let z = -22; z <= 22; z++) {
    const d = (x / 21.5) ** 2 + (z / 20.5) ** 2;
    if (d <= 1) v.set(x, CABECA + (d > 0.72 ? 11 : 12), z, d > 0.9 ? COR.chapeuE : COR.chapeu);
    for (let y = CABECA + 13; y <= CABECA + 21; y++) if (Math.hypot(x, z) <= 14.5 - (y - CABECA - 13) * 0.35) v.set(x, y, z, y <= CABECA + 14 ? COR.chapeuE : COR.chapeu);
  }
});
const vCozinheira = corpo => porCima(corpo, (v, naFrente) => {
  for (let x = -11; x <= 11; x++) for (let y = 6; y <= 25; y++) {
    const largo = y <= 20 ? 11 : 8, beira = y === 6 || y === 25 || Math.abs(x) === largo, bolso = y >= 9 && y <= 13 && Math.abs(x) <= 4 && (y === 13 || Math.abs(x) === 4);
    if (Math.abs(x) <= largo) naFrente(x, y, beira || bolso ? COR.panoE : COR.pano);
  }
  // o chapelão: a faixa justa e a copa fofa, de pregas. Mais alto que o da v1, para passar das orelhas, que lá o traje tira.
  for (let y = CABECA + 13; y <= CABECA + 23; y++) for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) if (Math.hypot(x, z) <= 13.6) v.set(x, y, z, y <= CABECA + 14 ? COR.panoE : COR.pano);
  v.ell(0, CABECA + 31, 0, 19, 10, 18, (x, y, z) => (y < CABECA + 34 && Math.round(Math.atan2(z, x) * 3) % 2 === 0 ? COR.panoE : COR.pano), (x, y) => y >= CABECA + 23);
});
function vCamera() {
  const v = new Vox();
  v.box(-4, 0, -1, 4, 5, 1, COR.camera); v.box(-4, 5, -1, 4, 5, 1, COR.prata); v.box(2, 6, -1, 3, 6, 0, COR.camera);
  for (let x = -2; x <= 2; x++) for (let y = 0; y <= 5; y++) {
    const d = Math.hypot(x, y - 2.5);
    if (d <= 2.2) for (let z = 2; z <= 4; z++) v.set(x, y, z, d > 1.4 ? COR.aro : z === 4 ? COR.lente : COR.camera);
  }
  v.set(-3, 6, 0, 0xffffff);
  return v;
}

const pendurar = (corpo, chave, vox) => {
  const traje = new THREE.Group();
  traje.add(malha(geo(chave, () => vox().build(S, OP))));
  traje.visible = false;
  corpo.add(traje);
  return traje;
};
/** o traje de cada um, pendurado no corpo dele, ainda sem vestir. `noOlho(sim)` leva a câmera do peito até o olho. */
export const TRAJES = {
  hud(corpo, modelo) {
    const traje = pendurar(corpo, 'trajeFoto', () => vFotografo(modelo)), camera = malha(geo('cameraFoto', () => vCamera().build(S * 1.5, OP)));
    traje.add(camera);
    return { vestir(sim) { traje.visible = sim; }, noOlho(sim) { camera.position.set(...(sim ? NO_OLHO : NO_PEITO)); } };
  },
  popi(corpo, modelo) {
    const traje = pendurar(corpo, 'trajeCozinha', () => vCozinheira(modelo));
    return { vestir(sim) { traje.visible = sim; } };
  },
};
