// O Kevin, o irmão de quatro patas, rosa e sem roupa, que adora dar susto. O desenho é o da v1 (fazenda-joli-pig,
// src/jogo/062-kevin.js), que a Joli Farm ainda não tem. Aqui ele ganhou só a cabeça de olhos fechados, para dormir.
import { Vox, hash } from '../joli-farm/render/voxels.js';

// os rosas são mais claros que os da v1: o acerto de cor (cor.js) os aprofunda, e com os de lá ele saía quase vermelho
export const KEVIN = { escala: 1 / 50, quadril: 8, pernas: [[-6.5, 8.5], [6.5, 8.5], [-6.5, -9.5], [6.5, -9.5]], pivoCabeca: [0, 16, 9], pivoRabo: [0, 18, -16], altura: 0.78,
  pele: 0xf9c4cd, barriga: 0xf8d2d9, focinho: 0xf9a9b8, narina: 0x9c3450, orelha: 0xee9aab, casco: 0x9d7378, sobrancelha: 0x4a2622,
  palpebra: 0xcf8595, olho: 0x1a1414, bochecha: 0xf9a3b4, boca: 0x7a2236, dente: 0xfdfaf4, lencol: 0xf7f6f0, lencolSombra: 0xe4e2da };
/** uma parte do Kevin: 'tronco', 'cabeca', 'sono' (a cabeça de olhos fechados), 'pata' ou 'rabo' */
export function vKevin(parte) {
  const v = new Vox(), K = KEVIN;
  if (parte === 'pata'){
    // a pata pendurada no quadril: redonda (4 × 4 sem os cantos), com o casco escuro embaixo
    for (let x = -2; x <= 1; x++) for (let z = -2; z <= 1; z++){
      if ((x === -2 || x === 1) && (z === -2 || z === 1)) continue;
      for (let y = -8; y <= -1; y++) v.set(x, y, z, y <= -7 ? K.casco : K.pele);
    }
    return v;
  }
  if (parte === 'rabo'){
    // o rabinho enrolado, saindo do alto das costas, em volta do pivô do rabo
    const [px, py, pz] = K.pivoRabo;
    for (const [x, y, z] of [[0, 17, -16], [0, 18, -17]]) v.set(x - px, y - py, z - pz, K.pele);
    for (let k = 0; k <= 13; k++){ const a = -Math.PI / 2 + k * 0.55, r = 2.4 - k * 0.09; v.set(Math.round(Math.cos(a) * r) - px, Math.round(20.5 + Math.sin(a) * r) - py, (k > 7 ? -19 : -18) - pz, K.pele); }
    return v;
  }
  if (parte === 'tronco'){
    // o corpo: um barril redondo, com a barriga mais clarinha
    v.ell(0, 15, -1, 10.6, 10.2, 15, (x, y) => y <= 8 ? K.barriga : K.pele, (x, y) => y >= 5);
  }
  if (parte === 'cabeca' || parte === 'sono'){
    const c = new Vox();
    // a cabeça grande e redonda; o focinho, um disco achatado com as narinas fundas
    c.ell(0, 18.5, 15.5, 9.6, 9.4, 8, K.pele);
    c.ell(0, 16, 24.2, 4.8, 4, 2.6, K.focinho);
    const frente = (x, y) => { for (let z = 40; z > 0; z--) if (c.has(x, y, z)) return z; return 0; };
    for (const x of [-2, 2]) for (const y of [15, 16]){ const z = frente(x, y); c.set(x, y, z, K.narina); c.set(x, y, z - 1, K.narina); }
    for (const s of [-1, 1]){
      // o olho de malandro: a pálpebra pesada cobre a metade de cima, e embaixo o olho preto com um brilho
      for (const dx of [0, 1, 2]){ const x = s * (3 + dx); if (parte === 'sono'){ c.set(x, 21, frente(x, 21), K.palpebra); c.set(x, 20, frente(x, 20), dx < 2 ? K.olho : K.palpebra); } else if (dx < 2){ c.set(x, 21, frente(x, 21), dx === 1 ? 0xffffff : K.olho); c.set(x, 20, frente(x, 20), K.olho); } c.set(x, 22, frente(x, 22), K.palpebra); }
      // a bochecha corada
      for (const dx of [2, 3]){ const x = s * (4 + dx); c.set(x, 17, frente(x, 17), K.bochecha); }
    }
    // as sobrancelhas grossas, saltadas do rosto: a esquerda arqueada lá em cima, a direita descendo para o meio (a cara de
    // quem está tramando alguma)
    for (const [x, y] of [[-3, 24], [-4, 25], [-5, 25], [-6, 25], [-7, 24], [-4, 24], [-5, 24], [-6, 24], [2, 23], [3, 23], [4, 23], [4, 24], [5, 24], [6, 24], [6, 25], [7, 24], [5, 23]]){ const z = frente(x, y); c.set(x, y, z + 1, K.sobrancelha); }
    // o sorriso torto: sobe pela bochecha só de um lado, com um dentinho para fora
    // (na bochecha, ao lado do focinho, para aparecer na câmera de cima)
    for (const [x, y] of [[-5, 12], [-6, 13], [5, 12], [6, 12], [6, 13], [7, 13], [7, 14], [8, 15], [8, 16]]){ const z = frente(x, y); c.set(x, y, z, K.boca); }
    { const z = frente(6, 11); c.set(6, 11, z, K.dente); c.set(6, 10, frente(6, 10), K.dente); }
    // as orelhas em pé, pontudas, um pouco para fora e para a frente, com o lado de dentro rosa-escuro
    for (const s of [-1, 1]) [[2, 7], [2, 7], [3, 7], [3, 7], [4, 7], [5, 7], [5, 7], [6, 7]].forEach(([a, b], h) => {
      const y = 24 + h, z = 12 + Math.floor(h * 0.7);
      for (let x = a; x <= b; x++){ c.set(s * x, y, z, K.pele); c.set(s * x, y, z + 1, x > a && x < b && h < 6 ? K.orelha : K.pele); }
    });
    // em volta do pivô do pescoço
    const [px, py, pz] = K.pivoCabeca;
    for (const e of c.m.values()) v.set(e.x - px, e.y - py, e.z - pz, e.c);
  }
  return v;
}
// o lençol de fantasma da travessura de noite: cobre o Kevin inteiro, com a barra ondulada (as patinhas aparecem embaixo) e
// os dois furos dos olhos. Fica no tronco, nas mesmas coordenadas dele
export function vLencolFantasma() {
  const v = new Vox(), K = KEVIN, cx = 0, cy = 15, cz = 3.5, rx = 13, ry = 17.5, rz = 26;
  const barra = (x, z) => 4 + Math.round(Math.sin(Math.atan2(x, z - cz) * 7) * 1.6);
  for (let x = -rx - 1; x <= rx + 1; x++) for (let y = 0; y <= cy + ry + 1; y++) for (let z = cz - rz - 1; z <= cz + rz + 1; z++){
    const f = ((x - cx) / rx) ** 2 + ((Math.max(y, cy) - cy) / ry) ** 2 + ((z - cz) / rz) ** 2;
    const fd = ((x - cx) / (rx - 1.6)) ** 2 + ((Math.max(y, cy) - cy) / (ry - 1.6)) ** 2 + ((z - cz) / (rz - 1.6)) ** 2;
    if (f > 1 || fd < 1 || y < barra(x, z)) continue;
    v.set(x, y, z, hash(x, y >> 1, z) < 0.25 ? K.lencolSombra : K.lencol);
  }
  // os furos dos olhos, na frente, na altura dos olhos do Kevin
  for (const s of [-1, 1]) for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]){
    const x = s * (3 + dx), y = 20 + dy; for (let z = cz + rz + 1; z > 0; z--) if (v.has(x, y, z)){ v.set(x, y, z, 0x1a1414); v.set(x, y, z - 1, 0x1a1414); break; }
  }
  return v;
}

/** rx e rz giram o corpo em volta do pivô, que é em cubinhos; dy sobe ou desce o corpo; `pernas` é o giro de cada pata
 *  (frente esquerda, frente direita, trás esquerda, trás direita) e `cab` o da cabeça, para baixo (+) ou para cima (-) */
export const POSES_KEVIN = {
  parado: { rx: 0, rz: 0, piv: [0, 0, 0], dy: 0, pernas: [0, 0, 0, 0], cab: 0 },
  espreita: { rx: 0.14, rz: 0, piv: [0, 0, 0], dy: -1.8, pernas: [0.3, 0.3, -0.42, -0.42], cab: 0.3 },
  buu: { rx: -0.78, rz: 0, piv: [0, 0, -10], dy: 0, pernas: [-0.9, -0.6, 0.78, 0.78], cab: -0.25 },
  rindo: { rx: 0, rz: 2.55, piv: [0, 15, 0], dy: -4.5, pernas: [0, 0, 0, 0], cab: -0.2 },
  rolando: { rx: 0, rz: Math.PI, piv: [0, 15, 0], dy: -4.5, pernas: [0, 0, 0, 0], cab: -0.1 },
  sentado: { rx: -0.5, rz: 0, piv: [0, 8, -9.5], dy: -5.5, pernas: [0.5, 0.5, -1.15, -1.15], cab: -0.1 },
  dormindo: { rx: 0, rz: 0, piv: [0, 0, 0], dy: -5, pernas: [-1.4, -1.4, 1.4, 1.4], cab: 0.3 },
  farejando: { rx: 0.1, rz: 0, piv: [0, 0, 0], dy: -0.8, pernas: [-0.1, -0.1, -0.1, -0.1], cab: 0.45 },
};
