// Os modelos em cubinhos, copiados do jogo de hoje (fazenda-joli-pig, src/jogo/012-trajes.js, 079-creditos.js e
// 099-modelos-avulsos.js) para a v2 ter a mesma cara. Mudou só o que dependia do resto do jogo: o Ed sem os trajes e
// a vaca sem a lembrança das férias no espaço. Ao mexer num desenho, mexa lá também, ou eles se separam.
import * as THREE from 'three';
import { Vox, hash } from './voxels.js';

export const COR = {
  pele: 0xf3e0c6, focinho: 0xf2cbb3, focinhoFrente: 0xf5d4be, narina: 0xe2558f, olho: 0x1a1414, sorriso: 0x6b3a22, orelha: 0xefc4ab, bochecha: 0xf1c9b4,
  ed: 0xf6e27c, edBolso: 0xfbed9f, beto: 0xb6d5ee, betoBolso: 0xcfe3f4, letra: 0xe0408a,
  verde: 0x6cbf47, verde2: 0x8ad560, verdeE: 0x4c9636, madeira: 0x9c6a40, madeiraClara: 0xc99a66, terra: 0x7a4e2e,
  vermelho: 0xe2442f, laranja: 0xf08a2c, amarelo: 0xf5d142, branco: 0xfbf6ea, preto: 0x2d2a2a,
};

// o macacão de sempre do Ed, do Hud e do Dani (também por baixo dos trajes que só põem algo por cima)
function corpoMacacao(v, frenteZ, cor, bolso){
  const tom = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();
  const costura = tom(cor, 0.84), barra = tom(cor, 0.9), botao = 0xfff3cf, borda = tom(bolso, 0.9);
  for (const lx of [-7, 7]) for (let y = 2; y <= 8; y++) for (let x = lx - 5; x <= lx + 5; x++) for (let z = -5; z <= 5; z++)
    if ((x - lx) ** 2 + z * z <= 27) v.set(x, y, z, y <= 3 ? barra : cor);
  v.ell(0, 15, 0, 16.8, 14.2, 14.1, cor, (x, y) => y >= 5);
  v.ell(0, 27, 0, 15.3, 7.6, 12.9, COR.pele);
  for (let x = -9; x <= 9; x++) for (let y = 16; y <= 30; y++){ const z = frenteZ(x, y); if (z != null) v.set(x, y, z, (y === 30 || Math.abs(x) === 9) ? costura : cor); }
  for (const lado of [-1, 1]) for (let x = 6; x <= 9; x++) for (let y = 22; y <= 36; y++) for (let z = -14; z <= 14; z++){
    const X = lado * x, d = (X / 15.3) ** 2 + ((y - 27) / 7.6) ** 2 + (z / 12.9) ** 2;
    if (d <= 1 && d >= 0.7) v.set(X, y, z, (x === 6 || x === 9) ? costura : cor);
  }
  for (const lado of [-1, 1]) for (const [x, y] of [[7, 29], [8, 29], [7, 30], [8, 30]]){ const z = frenteZ(lado * x, y); v.set(lado * x, y, z + 1, botao); }
  const zb = {};
  for (let x = -6; x <= 6; x++) for (let y = 9; y <= 20; y++){
    const z = frenteZ(x, y) + 1; zb[x + ',' + y] = z;
    v.set(x, y, z, (Math.abs(x) === 6 || y === 9 || y === 20) ? borda : bolso);
  }
  const P = [];
  for (let y = 11; y <= 18; y++) P.push([-3, y], [-2, y]);
  for (const x of [-1, 0, 1]) P.push([x, 17], [x, 18], [x, 13], [x, 14]);
  P.push([2, 17], [2, 14], [2, 15], [2, 16], [3, 15], [3, 16]);
  for (const [x, y] of P) v.set(x, y, zb[x + ',' + y], COR.letra);
  for (const [x, y, z] of [[0, 14, -15], [0, 15, -16], [1, 16, -16], [2, 16, -15], [2, 15, -15], [1, 14, -15]]) v.set(x, y, z, COR.focinho);
}

// os porquinhos: o vPorco do jogo de hoje, de macacão (o Ed, o Beto) ou de moletom (o Milton), sem os trajes de tarefa
export function vPorco(cor = COR.ed, bolso = COR.edBolso, roupa = 'macacao', oculos = false){
  const v = new Vox();
  const frenteZ = (x, y) => { for (let z = 80; z >= -80; z--) if (v.has(x, y, z)) return z; return null; };
  if (roupa === 'moletom') corpoMoletom(v, frenteZ);
  else if (roupa === 'sueterBranco') corpoSueter(v, frenteZ, SUETER_BRANCO);
  else if (roupa === 'sueter') corpoSueter(v, frenteZ, SUETER_MARROM);
  else corpoMacacao(v, frenteZ, cor, bolso);
  const cy = 45;
  v.ell(0, cy, 0, 19.8, 19.2, 18.3, (x, y, z) => (x === 0 && z < -5 && y > cy - 14) ? 0xead6b9 : COR.pele);
  const sy = cy - 2;
  for (let z = 12; z <= 23; z++) for (let x = -9; x <= 9; x++) for (let y = sy - 8; y <= sy + 8; y++){
    const r2 = x * x / 72 + (y - sy) ** 2 / 50;
    if (r2 > 1) continue;
    if (z === 23 && r2 <= 0.6) continue;
    v.set(x, y, z, z === 22 && r2 <= 0.6 ? COR.focinhoFrente : COR.focinho);
  }
  for (const x of [-3, 3]) for (let y = sy; y <= sy + 2; y++) v.set(x, y, 22, 0xe2508e);
  const oy = cy + 3;
  for (const lado of [-1, 1]){
    const ex = lado * 8;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++){
      if (dx * dx / 3.2 + dy * dy / 4.6 > 1) continue;
      const z = frenteZ(ex + dx, oy + dy); v.set(ex + dx, oy + dy, z + 1, COR.olho);
    }
    const hz = frenteZ(ex + 1, oy + 1); v.set(ex + 1, oy + 1, hz, 0xffffff);
  }
  // óculos redondos (ideia para o Maurinho): aro em volta de cada olho, ponte no meio e as hastes indo para os lados
  if (oculos){
    const aro = 0x3b2a20;
    for (const lado of [-1, 1]){
      const ex = lado * 8;
      for (let dx = -5; dx <= 5; dx++) for (let dy = -5; dy <= 5; dy++){
        const d = Math.sqrt(dx * dx / 13 + dy * dy / 15);
        if (Math.abs(d - 1) > 0.2) continue;
        // só na cabeça: onde o focinho fica na frente (z alto), o aro não entra, senão sobra pontinho solto no focinho
        const z = frenteZ(ex + dx, oy + dy); if (z != null && z < 19) v.set(ex + dx, oy + dy, z + 1, aro);
      }
      for (let x = 12; x <= 14; x++){ const z = frenteZ(lado * x, oy + 1); if (z != null) v.set(lado * x, oy + 1, z + 1, aro); }
    }
    for (let x = -4; x <= 4; x++){ const z = frenteZ(x, oy + 1); if (z != null) v.set(x, oy + 1, z + 1, aro); }
  }
  let ya = null;
  for (let x = -11; x <= 11; x++){
    const y = Math.round(sy - 9.5 + x * x / 22);
    const de = ya == null ? y : Math.min(y, ya), ate = ya == null ? y : Math.max(y, ya);
    for (let yy = de; yy <= ate; yy++) if (yy === y || Math.abs(x) > 0) v.frente(x, yy, COR.sorriso);
    ya = y;
  }
  for (const lado of [-1, 1]) for (let dx = 13; dx <= 15; dx++) for (let dy = -1; dy <= 1; dy++) v.frente(lado * dx, sy + dy, COR.bochecha);
  for (const lado of [-1, 1]){
    for (let y = cy + 10; y <= cy + 25; y++){
      const t = (y - (cy + 10)) / 15;
      const xin = Math.round(5 + t * 9.5), xout = Math.round(19.5 - t * 4);
      for (let x = xin; x <= xout; x++){
        let yy = y, dz = 0;
        if (lado === 1 && y > cy + 19){ const k = y - (cy + 19); dz = Math.round(k * 1.6); yy = cy + 19 + Math.round(k * 0.35); }
        for (let z = -3; z <= 1; z++) v.set(lado * x, yy, z + dz, COR.pele);
        const dentro = x > xin + 1 && x < xout - 1 && y > cy + 12 && y < cy + 22;
        if (dentro) v.set(lado * x, yy, 2 + dz, COR.orelha);
        else { v.set(lado * x, yy, 2 + dz, COR.pele); v.set(lado * x, yy, 3 + dz, COR.pele); }
      }
    }
  }
  return v;
}
export function vBraco(){
  const v = new Vox();
  v.ell(0, -8, 0, 4.7, 9, 4.7, COR.pele);
  v.ell(0, -15, 0.8, 3.8, 2.8, 3.8, COR.focinho, (x, y) => y <= -14);
  for (let y = -19; y <= -15; y++) for (let z = -5; z <= 5; z++) v.set(0, y, z, null);
  return v;
}
export function vPe(){
  const v = new Vox();
  v.ell(0, -5, 0.5, 4.3, 4.4, 4.6, COR.pele, (x, y) => y <= -1 && y >= -9);
  v.ell(0, -7, 4.5, 3.8, 2.4, 2.4, COR.focinho, (x, y) => y >= -9);
  for (let y = -9; y <= -5; y++) for (let z = 4; z <= 7; z++) v.set(0, y, z, null);
  return v;
}
export function vGalinha(){
  const v = new Vox();
  v.ell(0, 5, 0, 3.6, 3.2, 4.4, COR.branco);
  v.box(-1, 6, -6, 1, 9, -4, 0xefe6d2); v.set(0, 10, -5, 0xefe6d2);
  v.ell(-3.4, 5, 0, 0.9, 2, 2.6, 0xeee0c4); v.ell(3.4, 5, 0, 0.9, 2, 2.6, 0xeee0c4);
  v.ell(0, 9.5, 2.8, 2.2, 2.2, 2.2, COR.branco);
  v.box(0, 11, 2, 0, 12, 3, 0xe3423b); v.set(0, 13, 2, 0xe3423b); v.set(0, 12, 1, 0xe3423b);
  v.box(0, 9, 5, 0, 9, 6, 0xf2b43a); v.set(0, 8, 5, 0xe3423b);
  v.set(-2, 10, 4, COR.olho); v.set(2, 10, 4, COR.olho);
  v.box(-1, 0, 0, -1, 1, 0, 0xf2a43a); v.box(1, 0, 0, 1, 1, 0, 0xf2a43a); v.set(-1, 0, 1, 0xf2a43a); v.set(1, 0, 1, 0xf2a43a);
  return v;
}
export function vVaca(){
  const v = new Vox();
  const manchas = [[3, 11, 2, 3.2], [-4, 9, -4, 3], [2, 13, -6, 2.6], [-3, 13, 5, 2.4]];
  const corpo = (x, y, z) => { for (const [mx, my, mz, r] of manchas) if ((x - mx) ** 2 + (y - my) ** 2 + (z - mz) ** 2 <= r * r) return COR.preto; return 0xf7f3ea; };
  v.ell(0, 10, 0, 5.5, 4.8, 9.5, corpo, (x, y) => y >= 6);
  for (const [x, z] of [[-3, -6], [3, -6], [-3, 6], [3, 6]]){ v.box(x - 1, 1, z - 1, x, 6, z, 0xf7f3ea); v.box(x - 1, 0, z - 1, x, 0, z, 0x5b524c); }
  v.ell(0, 13, 10, 3.6, 3.6, 3.2, (x, y, z) => (x <= -2 && y >= 13) ? COR.preto : 0xf7f3ea);
  v.box(-3, 10, 13, 3, 12, 15, 0xf4b9b6); v.set(-1, 11, 16, 0xd4807e); v.set(1, 11, 16, 0xd4807e);
  v.box(-3, 16, 10, -3, 17, 10, 0xf2e6c4); v.box(3, 16, 10, 3, 17, 10, 0xf2e6c4);
  v.box(-5, 15, 9, -4, 15, 10, 0xf7f3ea); v.box(4, 15, 9, 5, 15, 10, 0xf7f3ea);
  v.set(-2, 14, 13, COR.olho); v.set(2, 14, 13, COR.olho);
  v.ell(0, 6, -4, 2, 1.5, 2, 0xf4b9b6, (x, y) => y <= 6);
  v.box(0, 8, -10, 0, 12, -10, 0xf7f3ea); v.box(0, 7, -10, 0, 7, -10, COR.preto);
  v.box(-1, 9, 9, 1, 10, 9, 0xf2c33b);
  return v;
}
const GRAOS_ADUBO = [[2, 3], [5, 12], [7, 2], [9, 8], [12, 4], [13, 13], [3, 8], [10, 12], [6, 6], [12, 9]];
export function vSolo(molhado, adubado){
  const v = new Vox();
  const a = molhado ? 0x6e472c : 0xb98a5a, b = molhado ? 0x5e3c25 : 0xa87a4c;
  v.box(1, 0, 1, 14, 0, 14, b);
  for (let z = 1; z <= 14; z++) if (z % 4 < 2) v.box(1, 1, z, 14, 1, z, a);
  if (adubado) GRAOS_ADUBO.forEach(([x, z], i) => v.box(x, 2, z, x + (i % 2), 2, z, i % 3 ? 0x2a1a0e : 0x7a9a3c));
  return v;
}
const P4 = [[4, 4], [11, 4], [4, 11], [11, 11]];
export function vPlanta(cult, est){
  const v = new Vox();
  if (est < 3){ plantaJovem(v, cult, est); return v; }
  switch (cult){
    case 'cenoura':
      for (const [x, z] of P4){
        v.box(x - 1, 0, z - 1, x + 1, 1, z + 1, COR.laranja);
        v.box(x, 2, z, x, 5, z, COR.verde); v.box(x - 1, 3, z, x - 1, 4, z, COR.verde2); v.box(x + 1, 3, z, x + 1, 5, z, COR.verde2); v.set(x, 4, z - 1, COR.verdeE); v.set(x, 4, z + 1, COR.verde2);
      }
      break;
    case 'alface':
      for (const [x, z] of P4) v.ell(x, 2, z, 2.6, 2.4, 2.6, (X, Y, Z) => Y >= 3 ? 0xc7ec8e : (hash(X, Y, Z) < 0.5 ? 0x7cc552 : 0x6db847));
      break;
    case 'tomate':
      for (const [x, z] of P4){
        v.ell(x, 4.5, z, 1.8, 3.6, 1.8, COR.verde);
        v.box(x, 0, z, x, 9, z, 0xb48a5a);
        for (const [dx, y, dz] of [[-2, 3, 0], [2, 5, 0], [0, 4, 2], [0, 6, -2], [-1, 7, 1]]) v.set(x + dx, y, z + dz, COR.vermelho);
      }
      break;
    case 'milho':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 10, z, COR.verde);
        v.set(x - 1, 3, z, COR.verde2); v.set(x - 2, 4, z, COR.verde2); v.set(x, 6, z - 1, COR.verde2); v.set(x, 7, z - 2, COR.verde2); v.set(x, 4, z + 1, COR.verdeE);
        v.box(x + 1, 5, z, x + 1, 8, z, COR.amarelo); v.set(x + 1, 4, z, COR.verde2); v.set(x + 1, 9, z, 0xd9c27a); v.set(x, 11, z, 0xe2c470);
      }
      break;
    case 'morango':
      for (const [x, z] of P4){
        v.ell(x, 1.2, z, 2.3, 1.7, 2.3, COR.verde);
        for (const [dx, y, dz] of [[-2, 1, 0], [2, 1, 1], [0, 1, 2], [1, 2, -2], [-1, 3, 0]]) v.set(x + dx, y, z + dz, 0xe8344a);
        v.set(x, 3, z + 1, 0xffffff);
      }
      break;
    case 'abobora':
      folhagem(v);
      v.ell(7.5, 3.4, 7.5, 5, 3.5, 4.6, (X) => ((X % 3) + 3) % 3 === 0 ? 0xd9711f : 0xef8a2b);
      v.box(7, 7, 7, 8, 8, 8, 0x6b8a3a); v.set(8, 9, 7, 0x6b8a3a);
      break;
    case 'cafe':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 1, z, 0x7a5232);
        v.ell(x, 4.5, z, 2.7, 4.3, 2.7, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x2f7a3a : 0x3c8f45);
        [[-3, 3, 0], [3, 5, 0], [0, 4, 3], [0, 6, -3], [2, 7, 2], [-2, 2, 2], [2, 2, -2], [-2, 6, -2]].forEach(([dx, y, dz], i) => v.set(x + dx, y, z + dz, i === 5 ? 0xd8a52a : 0xc8323a));
      }
      break;
    case 'rabanete':
      for (const [x, z] of P4){
        v.ell(x, 1, z, 1.7, 1.3, 1.7, 0xd8315b); v.set(x, 0, z, 0xf7e7ec);
        v.box(x, 2, z, x, 4, z, COR.verde); v.set(x - 1, 4, z, COR.verde2); v.set(x + 1, 3, z, COR.verde2); v.set(x, 5, z, COR.verdeE);
      }
      break;
    case 'couve':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 2, z, 0xa9c98a);
        v.ell(x, 4.5, z, 3, 2.4, 3, (X, Y, Z) => X === x || Z === z ? 0x9fd07a : (hash(X, Y, Z) < 0.5 ? 0x2f7d3a : 0x3c8f45));
      }
      break;
    case 'batata':
      for (const [x, z] of P4){
        v.ell(x, 2.8, z, 2.6, 2.4, 2.6, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x4f9a3d : 0x5aa845);
        v.set(x - 1, 5, z, 0xf4f0ff); v.set(x + 1, 5, z + 1, 0xc9a7e8); v.set(x, 5, z - 1, 0xf4f0ff);
        v.ell(x + 2, 0.5, z + 2, 1.3, 0.8, 1.2, 0xc9a268);
      }
      break;
    case 'feijao':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 10, z, 0xb48a5a);
        v.ell(x, 5.5, z, 1.7, 4, 1.7, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x6cb84c : 0x7cc45a);
        for (const [dx, y, dz] of [[-2, 3, 0], [2, 5, 0], [0, 7, 2], [0, 3, -2]]) v.box(x + dx, y, z + dz, x + dx, y + 2, z + dz, 0xa8cf5a);
      }
      break;
    case 'pimentao':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 1, z, 0x6b8a3a);
        v.ell(x, 3.4, z, 2.5, 2.6, 2.5, COR.verde);
        v.box(x - 3, 2, z, x - 2, 3, z + 1, 0xd9362e); v.box(x + 2, 3, z - 1, x + 3, 4, z, 0xd9362e); v.box(x, 4, z + 2, x + 1, 5, z + 3, 0xf2b632);
      }
      break;
    case 'mandioca':
      for (const [x, z] of P4){
        v.box(x - 2, 0, z, x + 2, 0, z, 0x8a5a36);
        v.box(x, 0, z, x, 8, z, 0x9c7a55);
        for (const [dx, dz] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]){ v.set(x + dx, 9, z + dz, COR.verde); v.set(x + dx * 2, 8, z + dz * 2, COR.verde2); }
        v.set(x, 9, z, COR.verdeE);
      }
      break;
    case 'alho':
      for (const [x, z] of P4){
        v.ell(x, 0.8, z, 1.7, 1.1, 1.7, 0xf1ead8);
        v.box(x, 2, z, x, 7, z, 0x7aa86a); v.box(x - 1, 3, z, x - 1, 6, z, 0x8fbc7c); v.box(x + 1, 3, z, x + 1, 5, z, 0x8fbc7c); v.set(x, 5, z + 1, 0x6a9a5c);
      }
      break;
    case 'amendoim':
      for (const [x, z] of P4){
        v.ell(x, 1.5, z, 2.8, 1.8, 2.8, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x4e8f3a : 0x5fa843);
        v.set(x - 1, 3, z, 0xf5d142); v.set(x + 1, 3, z - 1, 0xf5d142); v.set(x, 3, z + 1, 0xf5d142);
        v.box(x - 3, 0, z + 3, x - 2, 0, z + 3, 0xd8b678);
      }
      break;
    case 'cebola':
      for (const [x, z] of P4){
        v.ell(x, 1.4, z, 2.2, 1.8, 2.2, (X, Y) => Y % 2 ? 0x9a3a6a : 0x7d2a58);
        v.box(x, 3, z, x, 9, z, 0x4f9a3d); v.box(x - 1, 5, z, x - 1, 8, z, 0x5aa845); v.box(x + 1, 5, z, x + 1, 7, z, 0x5aa845);
      }
      break;
    case 'berinjela':
      for (const [x, z] of P4){
        v.box(x, 0, z, x, 2, z, 0x6b8a3a);
        v.ell(x, 5, z, 2.5, 3, 2.5, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x4f9a3d : 0x437f31);
        for (const [dx, y, dz] of [[-3, 2, 0], [3, 3, 0], [0, 2, 3]]){ v.box(x + dx, y, z + dz, x + dx, y + 2, z + dz, 0x4b2a78); v.set(x + dx, y + 3, z + dz, 0x6b8a3a); }
      }
      break;
    case 'uva':
      for (const z of [4, 11]){
        for (const x of [2, 13]) v.box(x, 0, z, x, 9, z, 0x8a5a36);
        v.box(2, 9, z, 13, 9, z, 0x8a5a36);
        v.ell(7.5, 10, z, 5.8, 1.6, 2, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x4f9a3d : 0x5fa843);
        for (const x of [4, 7, 10]){ v.box(x - 1, 8, z, x + 1, 8, z, 0x5a2a7a); v.box(x - 1, 7, z, x + 1, 7, z, 0x6d3a90); v.set(x, 6, z, 0x5a2a7a); v.set(x, 5, z, 0x6d3a90); }
      }
      break;
    case 'alcachofra':
      for (const [x, z] of P4){
        v.ell(x, 1.3, z, 3, 1.4, 3, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x7c9f7a : 0x8fb08a);
        v.box(x, 2, z, x, 6, z, 0x7f9f6a);
        v.ell(x, 8, z, 2, 2.1, 2, (X, Y, Z) => (X + Y + Z + 30) % 2 ? 0x7aa06e : 0x9c6aa8);
      }
      break;
    case 'pitaya':
      for (const [x, z] of P4){
        v.box(x, 0, z, x + 1, 7, z + 1, (X, Y) => Y % 2 ? 0x4f9a54 : 0x437f49);
        v.box(x - 2, 3, z, x - 1, 3, z, 0x4f9a54); v.box(x - 2, 3, z, x - 2, 6, z, 0x4f9a54);
        v.box(x + 2, 4, z + 1, x + 3, 4, z + 1, 0x4f9a54); v.box(x + 3, 4, z + 1, x + 3, 7, z + 1, 0x4f9a54);
        v.ell(x + 0.5, 9.2, z + 0.5, 1.7, 1.7, 1.7, (X, Y, Z) => hash(X, Y, Z) < 0.2 ? 0x8fd06a : 0xe83d8a);
      }
      break;
    case 'melancia':
      folhagem(v);
      v.ell(7.5, 3, 7.5, 5.6, 3.3, 4.3, (X) => ((X % 3) + 3) % 3 === 0 ? 0x2f7d32 : 0x58aa48);
      break;
  }
  return v;
}
// cada cultura tem cara própria em todas as fases, para dar para reconhecer sem tocar
const SEMENTE = { cenoura: 0xc98a4a, alface: 0xe9dcb0, tomate: 0xf2e2a0, milho: 0xf5d142, abobora: 0xfdf5e0, morango: 0xd8344a, melancia: 0x2d2a2a, cafe: 0x8a3b2b, rabanete: 0xc98a4a, couve: 0x4a3a2a, batata: 0xc9a268, feijao: 0x6f2f25, pimentao: 0xf2e2a0, mandioca: 0x9c7a55, alho: 0xf1ead8, amendoim: 0xd8b678, cebola: 0x2d2a2a, berinjela: 0xe9dcb0, uva: 0x7a5232, alcachofra: 0x4a3a2a, pitaya: 0x2d2a2a };
// as culturas sem desenho próprio de muda: [folha, folha clara, altura da touceira na fase 2]
const JOVEM = { rabanete: [0x4f9a3d, 0x6cbf52, 2], couve: [0x2f7d3a, 0x3c8f45, 4], batata: [0x4f9a3d, 0x5aa845, 3], feijao: [0x6cb84c, 0x7cc45a, 5], pimentao: [0x4f9a3d, 0x5aa845, 3], mandioca: [0x4e8f3a, 0x5fa843, 6], alho: [0x7aa86a, 0x8fbc7c, 4], amendoim: [0x4e8f3a, 0x5fa843, 2], cebola: [0x4f9a3d, 0x5aa845, 5], berinjela: [0x4f9a3d, 0x437f31, 5], uva: [0x4f9a3d, 0x5fa843, 6], alcachofra: [0x7c9f7a, 0x8fb08a, 4], pitaya: [0x4f9a54, 0x437f49, 6] };
function plantaJovem(v, cult, est){
  const verde = COR.verde, verde2 = COR.verde2, escuro = COR.verdeE;
  // marcas fixas que aparecem desde o plantio: estaca do tomate, palha do morango, monte do milho
  if (cult === 'tomate') for (const [x, z] of P4) v.box(x + 1, 0, z + 1, x + 1, est === 2 ? 9 : 6, z + 1, 0xb48a5a);
  if (cult === 'morango') for (let x = 1; x <= 14; x++) for (let z = 1; z <= 14; z++) if (hash(x, 9, z) < 0.28) v.set(x, 0, z, hash(z, 4, x) < 0.5 ? 0xe9cf7f : 0xd9b86a);
  if (cult === 'milho') for (const [x, z] of P4) v.box(x - 1, 0, z - 1, x + 1, 0, z + 1, 0x6e472c);
  if (est === 0){
    for (const [x, z] of P4){ if (cult !== 'milho' && cult !== 'morango') v.box(x - 1, 0, z - 1, x + 1, 0, z + 1, 0x5e3a22); v.set(x, 1, z, SEMENTE[cult]); v.set(x + 1, 1, z, SEMENTE[cult]); }
    return;
  }
  switch (cult){
    case 'cenoura': // folhas finas e rendadas; na fase 2 o ombro laranja aparece na terra
      for (const [x, z] of P4){
        const h = est === 1 ? 3 : 5;
        v.box(x, 0, z, x, h, z, escuro);
        for (const [dx, dz, y] of [[-1, 0, h - 1], [1, 0, h], [0, -1, h - 2], [0, 1, h - 1]]) v.set(x + dx, y, z + dz, est === 1 ? verde2 : escuro);
        if (est === 2) v.set(x, 0, z, COR.laranja), v.set(x + 1, 0, z, COR.laranja);
      }
      break;
    case 'alface': // roseta rente ao chão, verde-clara
      for (const [x, z] of P4){
        const r = est === 1 ? 1.2 : 2.1;
        v.ell(x, 0.6, z, r + 0.4, est === 1 ? 0.8 : 1.6, r + 0.4, (X, Y) => Y >= 1 ? 0xc7ec8e : 0x8fd35e);
      }
      break;
    case 'tomate': // folhagem presa na estaca; na fase 2, tomatinhos verdes
      for (const [x, z] of P4){
        v.ell(x, est === 1 ? 2 : 3.5, z, 1.4, est === 1 ? 1.6 : 2.8, 1.4, verde);
        if (est === 2) for (const [dx, y, dz] of [[-1, 3, 1], [1, 5, -1], [0, 2, -1]]) v.set(x + dx, y, z + dz, 0x9cc44a);
      }
      break;
    case 'milho': // uma folha comprida e alta, bem mais alto que as outras culturas
      for (const [x, z] of P4){
        const h = est === 1 ? 4 : 8;
        v.box(x, 1, z, x, h, z, verde);
        v.set(x - 1, Math.round(h * 0.5), z, verde2); v.set(x - 2, Math.round(h * 0.6), z, verde2);
        v.set(x, Math.round(h * 0.7), z + 1, verde2); v.set(x, Math.round(h * 0.8), z + 2, verde2);
      }
      break;
    case 'abobora': // folhas grandes e redondas rasteiras; fase 2 com uma abobrinha verde
    case 'melancia': // rama comprida com folhas recortadas; fase 2 com uma melancia listrada pequena
      if (cult === 'abobora'){
        for (const [x, z, r] of [[5, 6, 1.8], [10, 5, 1.6], [7, 10, 1.8]].slice(0, est === 1 ? 1 : 3)) v.ell(x, 0.8, z, r + 0.4, 0.9, r + 0.4, (X, Y, Z) => hash(X, Y, Z) < 0.2 ? 0x9cc44a : 0x5aa845);
        if (est === 2) v.ell(9, 1.4, 10, 1.6, 1.4, 1.5, 0x9cc44a);
      } else {
        for (let i = 0; i <= (est === 1 ? 6 : 12); i++){ const x = 2 + i, z = Math.round(7.5 + Math.sin(i * 0.8) * 2.5); v.set(x, 0, z, 0x3e7f2b); if (i % 2 === 0){ v.set(x, 1, z + 1, 0x2f7d32); v.set(x + 1, 1, z - 1, 0x58aa48); } }
        if (est === 2) v.ell(10, 1.4, 9, 2, 1.4, 1.5, (X) => ((X % 2) + 2) % 2 === 0 ? 0x2f7d32 : 0x58aa48);
      }
      break;
    case 'morango': // tufos baixos de três folhas sobre a palha; fase 2 com florzinhas brancas
      for (const [x, z] of P4){
        v.ell(x, 0.8, z, est === 1 ? 1.3 : 2, 1, est === 1 ? 1.3 : 2, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x3c8f45 : verde);
        if (est === 2) for (const [dx, dz] of [[-1, 1], [1, -1]]) v.set(x + dx, 2, z + dz, 0xffffff);
      }
      break;
    case 'cafe': // arbusto de folha escura e brilhante; fase 2 com flores brancas
      for (const [x, z] of P4){
        v.set(x, 0, z, 0x7a5232);
        v.ell(x, est === 1 ? 2 : 3.5, z, est === 1 ? 1.4 : 2.2, est === 1 ? 1.8 : 3, est === 1 ? 1.4 : 2.2, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0x2f7a3a : 0x24652f);
        if (est === 2) for (const [dx, y, dz] of [[-2, 3, 0], [2, 4, 0], [0, 5, 2]]) v.set(x + dx, y, z + dz, 0xffffff);
      }
      break;
    default: {
      const [folha, clara, alto] = JOVEM[cult];
      for (const [x, z] of P4){
        if (est === 1){ v.box(x, 0, z, x, 2, z, folha); v.set(x - 1, 2, z, clara); v.set(x + 1, 1, z, clara); }
        else v.ell(x, alto / 2, z, 1.8, alto / 2 + 0.4, 1.8, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? folha : clara);
      }
    }
  }
}
function folhagem(v){
  for (const [x, z] of [[2, 2], [13, 3], [2, 13], [13, 12], [8, 1], [1, 8], [14, 8], [8, 14]]) v.ell(x, 0.6, z, 1.6, 1, 1.6, hash(x, 0, z) < 0.5 ? COR.verde : COR.verde2);
}
export function vMato(){
  const v = new Vox();
  for (const [px, pz, h] of [[2, 7, 3], [7, 2, 4], [13, 6, 3], [8, 13, 4], [6, 8, 3]]){
    v.box(px, 0, pz, px, h, pz, 0x3f7a2a);
    v.set(px - 1, 1, pz, 0x4d8a33); v.set(px + 1, 2, pz, 0x4d8a33); v.set(px, 2, pz - 1, 0x355f22); v.set(px, 1, pz + 1, 0x4d8a33);
    v.set(px, h + 1, pz, hash(px, h, pz) < 0.5 ? 0xa35ccf : 0xf2d14a);
  }
  return v;
}

// a portinha da Luma: madeira clara, dobradiça escura em cima e um coraçãozinho rosa (coordenadas da casa)
const corPortinha = (x, y) => y === 6 ? 0x8b5634 : (x === 15 || x === 16) && (y === 3 || y === 4) ? 0xf28fac : 0xc99a66;
export function vCasa(){
  const v = new Vox();
  const parede = 0xf6bccb, branco = 0xfff7ee, porta = 0x8b5634, vidro = 0xbfe5f5, pedra = 0xb9b0a3;
  v.box(2, 0, 4, 29, 1, 29, pedra);
  v.box(2, 2, 4, 29, 14, 29, parede);
  v.box(2, 15, 4, 29, 15, 29, branco);
  for (const [x, z] of [[2, 4], [28, 4], [2, 28], [28, 28]]) v.box(x, 2, z, x + 1, 14, z + 1, branco);
  for (let i = 0; i <= 12; i++) v.box(2, 16 + i, 4 + i, 29, 16 + i, 29 - i, parede);
  for (let i = 0; i <= 14; i++){ const c = i % 2 ? 0xbb4436 : 0xd2513f; v.box(0, 15 + i, 31 - i, 31, 15 + i, 31 - i, c); v.box(0, 15 + i, 2 + i, 31, 15 + i, 2 + i, c); }
  v.box(21, 23, 10, 23, 31, 12, 0xa95b46); v.box(20, 31, 9, 24, 31, 13, 0x7a3f30);
  v.box(13, 2, 29, 18, 11, 29, (x) => x % 2 ? 0x7e4c2e : porta);
  v.box(12, 2, 29, 12, 12, 29, branco); v.box(19, 2, 29, 19, 12, 29, branco); v.box(12, 12, 29, 19, 12, 29, branco);
  v.set(17, 8, 30, 0xf2c335);
  // portinha da Luma embaixo da porta, com moldura branca
  v.box(13, 2, 29, 13, 7, 29, branco); v.box(18, 2, 29, 18, 7, 29, branco); v.box(13, 7, 29, 18, 7, 29, branco);
  v.box(14, 2, 29, 17, 6, 29, corPortinha);
  for (const wx of [4, 22]){
    v.box(wx, 6, 29, wx + 5, 11, 29, branco); v.box(wx + 1, 7, 29, wx + 4, 10, 29, vidro); v.box(wx + 1, 8, 29, wx + 4, 8, 29, branco);
    v.box(wx, 4, 30, wx + 5, 5, 31, 0x9a6038);
    for (let k = 0; k <= 5; k++) v.set(wx + k, 6, 31, k % 2 ? 0xf05d7e : 0xffd34d);
  }
  v.box(29, 6, 10, 29, 11, 16, branco); v.box(29, 7, 11, 29, 10, 15, vidro);
  v.box(2, 6, 10, 2, 11, 16, branco); v.box(2, 7, 11, 2, 10, 15, vidro);
  v.box(12, 0, 30, 19, 1, 31, pedra);
  v.ell(15.5, 13.5, 29.5, 2.6, 1.6, 0.6, 0xf28fac); v.set(15, 13, 30, 0xc9557a); v.set(16, 13, 30, 0xc9557a);
  return v;
}
export function vCeleiro(){
  const v = new Vox();
  const verm = 0xc9483c, vermE = 0xa93a30, branco = 0xfff4ea, feno = 0xf0cf63;
  v.box(4, 0, 5, 35, 1, 34, 0xa9a196);
  v.box(4, 2, 5, 35, 19, 34, (x, y, z) => (z === 34 || z === 5) ? (x % 3 === 0 ? vermE : verm) : (z % 3 === 0 ? vermE : verm));
  for (const [x, z] of [[4, 5], [35, 5], [4, 34], [35, 34]]) v.box(x, 2, z, x, 19, z, branco);
  const off = [2, 2, 3, 3, 4, 5, 7, 9, 11, 14, 17, 19, 20];
  for (let i = 0; i < off.length - 1; i++){
    const y = 20 + i, a = off[i], b = Math.max(off[i], off[i + 1] - 1);
    const c = i % 2 ? 0x6e5a53 : 0x5f4d47;
    v.box(a, y, 2, b, y, 37, c); v.box(39 - b, y, 2, 39 - a, y, 37, c);
    if (39 - b - 1 >= b + 1) v.box(b + 1, y, 5, 39 - b - 1, y, 34, verm);
    v.box(a, y, 37, b, y, 37, branco); v.box(39 - b, y, 37, 39 - a, y, 37, branco);
  }
  v.box(19, 32, 2, 20, 32, 37, 0x5f4d47);
  v.box(13, 2, 34, 26, 15, 34, vermE);
  v.box(12, 2, 34, 12, 16, 34, branco); v.box(27, 2, 34, 27, 16, 34, branco); v.box(12, 16, 34, 27, 16, 34, branco); v.box(19, 2, 34, 20, 15, 34, branco);
  for (let t = 0; t <= 13; t++){ const d = Math.round(t * 5 / 13); v.set(13 + d, 2 + t, 34, branco); v.set(18 - d, 2 + t, 34, branco); v.set(21 + d, 2 + t, 34, branco); v.set(26 - d, 2 + t, 34, branco); }
  v.box(15, 22, 34, 24, 28, 34, branco); v.box(16, 23, 34, 23, 27, 34, 0x4a3328);
  v.box(17, 23, 35, 22, 24, 35, feno); v.set(18, 25, 35, feno); v.set(21, 25, 35, feno);
  for (const z of [12, 25]){ v.box(35, 9, z, 35, 14, z + 4, branco); v.box(35, 10, z + 1, 35, 13, z + 3, 0x4a3328); }
  v.box(20, 33, 30, 20, 35, 30, 0x8a8a8a);
  v.box(18, 36, 29, 21, 38, 31, 0xf3a9bd); v.set(22, 37, 30, 0xf28fac); v.set(18, 39, 30, 0xf3a9bd); v.set(21, 39, 30, 0xf3a9bd);
  return v;
}
export function vGalinheiro(){
  const v = new Vox();
  for (const [x, z] of [[1, 1], [14, 1], [1, 14], [14, 14]]) v.box(x, 0, z, x, 4, z, 0x7a5232);
  v.box(0, 5, 0, 15, 5, 15, 0xb07e4a);
  v.box(1, 6, 2, 14, 12, 13, (x, y) => y % 2 ? 0xd9a96a : 0xc99858);
  for (let i = 0; i <= 7; i++){ const c = i % 2 ? 0xb8433a : 0xd0503f; v.box(0, 13 + i, 15 - i, 15, 13 + i, 15 - i, c); v.box(0, 13 + i, i, 15, 13 + i, i, c); if (2 + i <= 13 - i) v.box(1, 13 + i, 2 + i, 14, 13 + i, 13 - i, 0xd9a96a); }
  v.box(6, 6, 13, 9, 10, 13, 0x3a2a22);
  v.box(6, 3, 14, 9, 4, 15, 0x9a6a40);
  v.box(14, 8, 6, 14, 10, 9, 0x3a2a22);
  return v;
}
export function vAbrigo(){
  const v = new Vox();
  for (const [x, z] of [[0, 0], [15, 0], [0, 7], [15, 7]]) v.box(x, 0, z, x, 10, z, 0x7a5232);
  v.box(-1, 11, -1, 16, 11, 3, 0x9c5a3c); v.box(-1, 10, 4, 16, 10, 8, 0xb06a48);
  v.box(1, 0, 1, 7, 3, 4, 0xf0cf63); v.set(3, 4, 2, 0xf0cf63); v.set(5, 4, 3, 0xf0cf63);
  v.box(9, 0, 5, 14, 2, 6, 0x9c6a40); v.box(10, 2, 5, 13, 2, 6, 0x58b6f0);
  return v;
}
export function vPoco(){
  const v = new Vox();
  for (let x = 0; x < 8; x++) for (let z = 0; z < 8; z++){
    const d = Math.hypot(x - 3.5, z - 3.5);
    if (d <= 3.9 && d >= 2.3) v.box(x, 0, z, x, 3, z, (X, Y, Z) => hash(X, Y, Z) < 0.5 ? 0xaaa59c : 0x928d84);
    else if (d < 2.3) v.set(x, 1, z, 0x4aa6e0);
  }
  v.box(0, 4, 3, 0, 10, 4, 0x8a5a36); v.box(7, 4, 3, 7, 10, 4, 0x8a5a36);
  for (let i = 0; i <= 3; i++) v.box(-1, 11 + i, -1 + i, 8, 11 + i, 8 - i, i % 2 ? 0xb8433a : 0xd0503f);
  v.box(1, 9, 3, 6, 9, 3, 0x6a4428);
  v.box(3, 6, 3, 3, 8, 3, 0xe8d9b0);
  v.box(3, 4, 3, 4, 5, 4, 0x8c8c8c);
  return v;
}
export function vArvore(tipoA){
  const v = new Vox();
  const verdes = [[0x5aa845, 0x4f9a3d, 0x66b54f], [0x4e8f3a, 0x437f31, 0x5a9d44], [0x6cb84c, 0x5fa843, 0x7cc45a]][tipoA];
  v.box(3, 0, 3, 4, 7, 4, 0x8a5a36); v.set(2, 0, 3, 0x7a4c2c); v.set(5, 0, 4, 0x7a4c2c);
  const cor = (x, y, z) => verdes[Math.floor(hash(x, y, z) * 3)];
  v.ell(3.5, 10, 3.5, 4.6, 4, 4.6, cor);
  v.ell(3.5, 13.5, 3.5, 3.2, 2.6, 3.2, cor);
  if (tipoA !== 1) for (const e of v.m.values()) if (e.y >= 8 && hash(e.x, e.y + 5, e.z) < 0.07) e.c = tipoA === 0 ? 0xe0483c : 0xf2902f;
  return v;
}
export function vArbusto(){ const v = new Vox(); v.ell(3.5, 2.6, 3.5, 3.6, 2.9, 3.6, (x, y, z) => hash(x, y, z) < 0.08 ? 0xf27fa4 : (hash(z, x, y) < 0.5 ? 0x5aa845 : 0x4f9a3d)); return v; }
export function vFlores(seed){
  const v = new Vox();
  const cores = [0xf05d7e, 0xffd34d, 0xffffff, 0xa35ccf];
  for (let k = 0; k < 6; k++){
    const x = 2 + Math.floor(hash(seed, k, 1) * 12), z = 2 + Math.floor(hash(seed, k, 2) * 12), h = 1 + Math.floor(hash(seed, k, 3) * 3);
    v.box(x, 0, z, x, h, z, COR.verde); v.set(x, h + 1, z, cores[Math.floor(hash(seed, k, 4) * 4)]);
    v.set(x + 1, h + 1, z, cores[Math.floor(hash(seed, k, 4) * 4)]);
  }
  return v;
}
export function vCerca(m){
  const v = new Vox();
  const trilho = 0xd8b07c;
  v.box(7, 0, 7, 8, 11, 8, 0xa8774a); v.box(7, 12, 7, 8, 12, 8, 0xc7976a);
  for (const y of [4, 8]){
    if (m & 1) v.box(9, y, 7, 15, y + 1, 8, trilho);
    if (m & 2) v.box(0, y, 7, 6, y + 1, 8, trilho);
    if (m & 4) v.box(7, y, 9, 8, y + 1, 15, trilho);
    if (m & 8) v.box(7, y, 0, 8, y + 1, 6, trilho);
  }
  return v;
}
export function vPortao(arco){
  const v = new Vox();
  if (arco){
    v.box(-3, 0, 6, -1, 32, 9, 0x9c6a40); v.box(16, 0, 6, 18, 32, 9, 0x9c6a40);
    v.box(-5, 32, 6, 20, 33, 9, 0x7a5232);
    // tábua da frente e tábua de trás ficam por fora dos postes, para nada cobrir o letreiro
    for (const z of [10, 5]){ v.box(-6, 21, z, 21, 31, z, 0xf3e3c3); v.box(-6, 31, z, 21, 31, z, 0xc99a66); v.box(-6, 21, z, 21, 21, z, 0xc99a66); v.box(-6, 21, z, -6, 31, z, 0xc99a66); v.box(21, 21, z, 21, 31, z, 0xc99a66); }
  } else {
    v.box(0, 0, 7, 1, 12, 8, 0xa8774a); v.box(14, 0, 7, 15, 12, 8, 0xa8774a);
  }
  const folha = 0xf3e7d3;
  v.box(2, 3, 1, 2, 4, 6, folha); v.box(2, 8, 1, 2, 9, 6, folha); v.box(2, 3, 1, 2, 9, 1, folha); v.box(2, 3, 6, 2, 9, 6, folha);
  v.box(13, 3, 1, 13, 4, 6, folha); v.box(13, 8, 1, 13, 9, 6, folha); v.box(13, 3, 1, 13, 9, 1, folha); v.box(13, 3, 6, 13, 9, 6, folha);
  return v;
}
// a ponte de madeira do lago do canto Sul: um ladrilho de largura e cinco de comprimento (em z), com o tabuado na altura do
// chão (para quem passa não afundar nem flutuar), vigas e pilares que entram na água e guarda-corpo dos dois lados

// do 079-creditos.js
// o canteiro do Ed (vCanteiroGigante, vRamaAbobora e vAboboraGigante de 180-festa-da-colheita.js, 2 × 2 ladrilhos em
// 1/16, com o meio na origem): a borda de tábuas, a terra fofa e a plaquinha, que na v2 leva um coração no lugar de
// "GIGANTE"; a rama com as folhas grandes; a abóbora com os gomos e o cabinho
export function vCanteiroEd(){
  const v = new Vox(), tabua = [0xa87448, 0x8e5f38];
  for (let x = -16; x <= 15; x++) for (let z = -16; z <= 15; z++){
    const borda = x <= -15 || x >= 14 || z <= -15 || z >= 14;
    v.set(x, borda ? 2 : 0, z, borda ? tabua[(x + z) & 1] : hash(x, 5, z) < 0.5 ? 0x5a3a22 : 0x6e472c);
    if (borda){ v.set(x, 0, z, tabua[1]); v.set(x, 1, z, tabua[0]); }
  }
  v.box(11, 0, 12, 11, 7, 12, 0x8e5f38); v.box(8, 6, 12, 14, 10, 12, 0xfdf3e3);
  for (const [x, y] of [[10, 9], [12, 9], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [10, 7], [11, 7], [12, 7], [11, 6]]) v.set(x, y, 13, 0xe0566e);
  return v;
}
export function vRamaAbobora(){
  const v = new Vox(), folha = (x, y, z) => hash(x, y, z) < 0.3 ? 0x3f8a2c : 0x55a83a;
  for (const [cx, cz, r] of [[-9, -8, 5], [8, -10, 4.5], [-11, 7, 4.5], [10, 6, 5], [0, -12, 4], [-3, 11, 4]]){
    v.ell(cx, 2.5, cz, r, 1.6, r, folha, (x, y) => y >= 1);
    for (let k = 0; k <= 8; k++) v.set(Math.round(cx * k / 8), 1, Math.round(cz * k / 8), 0x6a8a2a);
  }
  for (const [x, z] of [[-13, -2], [13, -3]]) v.set(x, 3, z, 0xf2c335);
  return v;
}
export function vAboboraEd(){
  const v = new Vox(), C = [0xf08a2c, 0xe0761e, 0xf6a23c];
  v.ell(0, 9, 0, 12, 9, 12, (x, y, z) => { const a = Math.atan2(z, x), g = Math.round(a / (Math.PI / 6)); return Math.abs(a - g * Math.PI / 6) < 0.09 ? C[1] : y > 13 && hash(x, y, z) < 0.2 ? C[2] : C[0]; });
  v.box(-1, 17, -1, 1, 21, 1, 0x6b8a3a); v.box(0, 21, 0, 2, 21, 0, 0x6b8a3a);
  return v;
}

// varal de luzes (079-creditos.js): mourões de madeira com um fio caído entre eles e lâmpadas coloridas de festa
// penduradas. Tem o dobro da resolução dos outros modelos (VARAL_RES voxels por ladrilho), para o mourão e o fio ficarem
// finos. ponto(a, y, w, c) põe o voxel com a = posição ao longo do fio e w = posição de lado
export const CORES_VARAL = [0xffd84a, 0xff8fc8, 0x7ad4ff, 0x9be27a, 0xffa04a];
export const VARAL_RES = 32;
export function mouraoVaral(ponto, a, w, alto){
  for (let y = 0; y <= alto; y++) for (const da of [0, 1]) for (const dw of [0, 1]) ponto(a + da, y, w + dw, y === alto ? 0x5e3a20 : hash(a + da, y, w + dw) < 0.5 ? 0x8a5a34 : 0x7c4f2c);
}
/** Um vão de fio entre os mourões que começam em a0 e a1, com as lâmpadas; devolve onde ficou o meio de cada lâmpada. */
export function fioVaral(ponto, a0, a1, w, alto, k0 = 0, lampada = ponto){
  const ini = a0 + 2, fim = a1 - 1, meio = (a0 + 1 + a1) / 2, meia = (a1 - a0 - 1) / 2, caida = Math.max(3, Math.round((a1 - a0) / 12));
  const yFio = a => Math.round(alto - 2 - caida * (1 - ((a - meio) / meia) ** 2));
  let ant = alto - 2, k = k0;
  for (let a = ini; a <= fim; a++){ const y = yFio(a); for (let yy = Math.min(y, ant); yy <= Math.max(y, ant); yy++) ponto(a, yy, w, 0x2d2a2a); ant = y; }
  const lamps = [];
  for (let a = ini + 7; a <= fim - 7; a += 14){
    const y = yFio(a), cor = CORES_VARAL[k++ % CORES_VARAL.length];
    ponto(a, y - 1, w, 0x3a3a3e);
    for (let yy = y - 4; yy <= y - 2; yy++) for (let da = -1; da <= 1; da++) for (let dw = -1; dw <= 1; dw++) lampada(a + da, yy, w + dw, cor);
    lamps.push({ a: a + 0.5, y: y - 2.5, w: w + 0.5, cor });
  }
  return { lamps, k };
}
export function vVaralTrecho(){
  const v = new Vox(), ponto = (a, y, w, c) => v.set(a, y, w, c);
  mouraoVaral(ponto, 0, 15, 71); mouraoVaral(ponto, 62, 15, 71);
  fioVaral(ponto, 0, 62, 15, 71);
  return v;
}

// o coletor de ovos (vColetor(false) de 099-modelos-avulsos.js): a rampa que desce do galinheiro até uma cesta grande
// a ordenhadeira (vColetor(true)): o tanque de inox com o cano até o curral e um latão de leite
export function vColetor(vaca){
  const v = new Vox();
  if (vaca){
    for (let y = 0; y <= 11; y++) for (let x = 2; x <= 13; x++) for (let z = 2; z <= 13; z++) if (Math.hypot(x - 7.5, z - 7.5) <= 5.2) v.set(x, y, z, y === 11 ? 0xd8dfe5 : (y % 4 === 0 ? 0xa9b3bb : 0xc4ccd3));
    v.box(6, 12, 6, 9, 13, 9, 0x8e99a3);
    v.box(-8, 9, 7, 2, 10, 8, 0x8e99a3); v.box(-8, 0, 7, -8, 9, 8, 0x8e99a3);
    v.box(10, 0, 13, 13, 6, 16, 0xdfe5ea); v.box(11, 7, 14, 12, 8, 15, 0xa9b3bb); v.box(10, 3, 16, 13, 3, 16, 0x4a8fd6);
    v.box(4, 6, 13, 6, 8, 13, 0x4a8fd6);
    return v;
  }
  for (let i = 0; i <= 8; i++) v.box(-8 + i, 9 - i, 6, -8 + i, 9 - i, 9, 0xb07e4a);
  for (let i = 0; i <= 8; i++){ v.set(-8 + i, 10 - i, 5, 0x8a5a36); v.set(-8 + i, 10 - i, 10, 0x8a5a36); }
  v.box(-7, 0, 7, -7, 8, 7, 0x7a5232); v.box(-2, 0, 7, -2, 4, 7, 0x7a5232);
  for (let x = 0; x <= 12; x++) for (let z = 2; z <= 13; z++){ const d = Math.hypot(x - 6, z - 7.5); if (d <= 5.6) v.box(x, 0, z, x, d >= 4.4 ? 5 : 1, z, (X, Y) => Y % 2 ? 0xb7864e : 0xa47442); }
  for (const [x, z] of [[4, 6], [6, 8], [8, 6], [5, 9], [7, 5], [6, 6]]) v.set(x, 2, z, hash(x, 2, z) < 0.5 ? 0xfdf3e2 : 0xf3e2c6);
  v.set(4, 3, 7, 0xfdf3e2); v.set(7, 3, 8, 0xf3e2c6);
  return v;
}
export function vAlimentador(vaca){
  const v = new Vox();
  const metal = 0xbac3cb, metal2 = 0x9aa3ad, madeira = 0x9c6a40, grao = vaca ? 0xe9c95a : 0xf5d142;
  for (const [x, z] of [[5, 5], [11, 5], [5, 11], [11, 11]]) v.box(x, 0, z, x, 6, z, madeira);
  for (let y = 7; y <= 18; y++) for (let x = 3; x <= 13; x++) for (let z = 3; z <= 13; z++) if ((x - 8) ** 2 + (z - 8) ** 2 <= 24) v.set(x, y, z, (y === 10 || y === 15) ? metal2 : metal);
  for (let i = 0; i <= 5; i++){ const r = 5.6 - i; for (let x = 2; x <= 14; x++) for (let z = 2; z <= 14; z++) if ((x - 8) ** 2 + (z - 8) ** 2 <= r * r) v.set(x, 19 + i, z, i % 2 ? 0xb8433a : 0xd0503f); }
  v.box(8, 12, 13, 9, 13, 14, vaca ? 0x2f6fb3 : 0xe0408a);
  v.box(-1, 8, 7, 2, 9, 9, metal2); v.box(-3, 4, 7, -2, 8, 9, metal2);
  v.box(-10, 0, 5, -2, 3, 11, madeira); v.box(-9, 3, 6, -3, 3, 10, grao);
  if (vaca) for (const [x, z] of [[-8, 7], [-5, 9], [-4, 7], [-7, 9]]) v.set(x, 4, z, grao);
  return v;
}
export function vCanteiroFlor(){
  const v = new Vox();
  v.box(2, 0, 2, 13, 1, 13, 0xb9b0a3); v.box(3, 1, 3, 12, 1, 12, 0x7a4e2e);
  const cores = [0xf05d7e, 0xffd34d, 0xffffff, 0xa35ccf, 0xf28fac];
  for (let x = 4; x <= 11; x += 2) for (let z = 4; z <= 11; z += 2){ const h = 2 + Math.floor(hash(x, 2, z) * 2); v.box(x, 2, z, x, h, z, 0x5aa845); const c = cores[Math.floor(hash(z, 3, x) * 5)]; v.set(x, h + 1, z, c); v.set(x + 1, h, z, c); v.set(x, h, z + 1, c); }
  return v;
}
export function vBanco(){
  const v = new Vox();
  for (const x of [2, 13]){ v.box(x, 0, 6, x, 4, 6, 0x4a4a4e); v.box(x, 0, 10, x, 7, 10, 0x4a4a4e); }
  v.box(1, 5, 5, 14, 5, 10, (x, y, z) => z % 2 ? 0xb8834f : 0xa47442);
  v.box(1, 7, 10, 14, 9, 10, (x, y) => y % 2 ? 0xb8834f : 0xa47442);
  return v;
}
export function vEspantalho(){
  const v = new Vox();
  v.box(7, 0, 7, 8, 16, 8, 0x8a5a36); v.box(1, 12, 7, 14, 13, 8, 0x8a5a36);
  v.box(4, 8, 6, 11, 14, 9, (x, y) => y > 12 ? 0xd2513f : 0x5f8fbf);
  for (const x of [1, 2, 13, 14]) v.set(x, 11, 7, 0xf0cf63);
  v.ell(7.5, 18, 7.5, 3, 3, 3, 0xe9d7a8); v.set(6, 18, 10, 0x2d2a2a); v.set(9, 18, 10, 0x2d2a2a); v.box(6, 16, 10, 9, 16, 10, 0x6b3a22);
  v.box(3, 21, 3, 12, 21, 12, 0xd9b86a); v.box(5, 22, 5, 10, 24, 10, 0xd9b86a); v.box(5, 22, 5, 10, 22, 10, 0xd2513f);
  return v;
}

// as ferramentas na mão do Ed, do 099-modelos-avulsos.js
export function vEnxada(){ const v = new Vox(); v.box(0, -3, 0, 0, 12, 0, 0x9c6a40); v.box(-1, 11, 1, 1, 12, 3, 0x9aa3ad); return v; }
export function vRegador(){ const v = new Vox(); v.box(-2, -6, -2, 2, -1, 2, 0x5aa86a); v.box(0, -3, 3, 0, -2, 6, 0x4c9a5c); v.set(0, -1, 6, 0x4c9a5c); v.box(-1, 0, 0, 1, 0, 0, 0x3f7f4c); v.box(0, 0, -3, 0, -1, -3, 0x3f7f4c); return v; }
export function vCesta(){ const v = new Vox(); v.box(-3, -7, -2, 3, -3, 2, (x, y) => y % 2 ? 0xb7864e : 0xa47442); v.box(-3, -2, 0, -3, 0, 0, 0x8a5a36); v.box(3, -2, 0, 3, 0, 0, 0x8a5a36); v.box(-3, 1, 0, 3, 1, 0, 0x8a5a36); v.box(-2, -3, -1, 2, -3, 1, COR.laranja); return v; }
// a pá (de virar o gramado em caminho) e o rastelo (de desfazer): desenhos novos da v2, que o jogo de hoje não tem.
// Na mão do Ed a ponta de baixo do desenho (y negativo) segue o braço e é a que encosta no chão: a lâmina da pá e os dentes
// do rastelo ficam nela, com o cabo subindo pela mão
export function vPa(){ const v = new Vox(); v.box(0, -9, 0, 0, 6, 0, 0x9c6a40); v.box(-1, 7, 0, 1, 7, 0, 0x7a5232); v.box(0, -11, 0, 0, -10, 1, 0x7a8590); v.box(-2, -16, 0, 2, -12, 0, 0x9aa3ad); v.box(-1, -17, 0, 1, -17, 0, 0x9aa3ad); return v; }
export function vRastelo(){ const v = new Vox(); v.box(0, -10, 0, 0, 6, 0, 0x9c6a40); v.box(-3, -11, 0, 3, -11, 1, 0x9aa3ad); for (let x = -3; x <= 3; x++) v.box(x, -12, 1, x, -13, 2, 0x7a8590); return v; }
export function vSaco(){ const v = new Vox(); v.box(-3, -8, -2, 3, -2, 2, 0xe2cfa0); v.box(-1, -1, -1, 1, 0, 1, 0xd2bd8a); v.box(-3, -6, 3, 3, -4, 3, 0x6cbf47); v.set(0, 1, 0, 0xf5d142); return v; }

// os ícones (VI no jogo de hoje): o desenho de cada item na interface e nas bolhas
// o poste de luz (vPoste, 079-creditos.js do jogo de hoje): a lâmpada (0xfff1a8) acende à noite
export function vPoste(){
  const v = new Vox();
  v.box(6, 0, 6, 9, 1, 9, 0x4a4a4e); v.box(7, 2, 7, 8, 20, 8, 0x3a3a3e);
  v.box(5, 21, 5, 10, 24, 10, 0xfff1a8); v.box(4, 25, 4, 11, 25, 11, 0x3a3a3e); v.box(6, 26, 6, 9, 26, 9, 0x3a3a3e);
  for (const [x, z] of [[5, 5], [10, 5], [5, 10], [10, 10]]) v.box(x, 21, z, x, 24, z, 0x3a3a3e);
  return v;
}

// o moinho e as pás dele (vMoinho e vPas, 079-creditos.js do jogo de hoje): 16 × 16 cubinhos de 1/8 (2 × 2 ladrilhos),
// com a porta na frente (+z). As pás giram quando ele está moendo
// o telhado de duas águas das fábricas (telhado de 079-creditos.js)
function telhado(v, x0, x1, z0, z1, y0, cor1, cor2, parede){
  const meio = (z1 - z0) / 2;
  for (let i = 0; i <= Math.ceil(meio) + 1; i++){
    const c = i % 2 ? cor1 : cor2;
    v.box(x0 - 1, y0 + i, z0 - 1 + i, x1 + 1, y0 + i, z0 - 1 + i, c); v.box(x0 - 1, y0 + i, z1 + 1 - i, x1 + 1, y0 + i, z1 + 1 - i, c);
    if (z0 + i <= z1 - i) v.box(x0, y0 + i, z0 + i, x1, y0 + i, z1 - i, parede);
  }
}
// a queijaria (vQueijaria de 079-creditos.js): paredes brancas, telhado azul e as fatias de queijo na fachada; 2 × 2
// ladrilhos em 1/8
export function vQueijaria(){
  const v = new Vox();
  v.box(1, 0, 2, 14, 9, 13, (x, y) => y === 0 ? 0xbdb5a6 : 0xf6f0e0);
  telhado(v, 1, 14, 2, 13, 10, 0x4a8fc0, 0x5f9fd6, 0xf6f0e0);
  v.box(6, 1, 14, 9, 6, 14, 0x6aa7da); v.box(6, 1, 13, 9, 6, 13, 0x6aa7da);
  v.box(2, 4, 14, 4, 6, 14, 0x9fc8e0); v.box(11, 4, 14, 13, 6, 14, 0x9fc8e0);
  for (let i = 0; i <= 5; i++) v.box(5 + i, 8, 14, 5 + i, 8 + Math.floor(i / 2), 15, i % 2 ? 0xf5d142 : 0xe9c235);
  v.set(6, 9, 15, 0xc9a326); v.set(9, 10, 15, 0xc9a326);
  return v;
}
// o chafariz (vFonte de 079-creditos.js), 1 ladrilho em 1/16
export function vChafariz(){
  const v = new Vox();
  for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++){ const d = Math.hypot(x - 7.5, z - 7.5); if (d <= 7.6){ v.box(x, 0, z, x, d >= 6.2 ? 3 : 1, z, d >= 6.2 ? 0xc9c2b4 : 0x5fb0e6); } }
  v.box(6, 2, 6, 9, 8, 9, 0xc9c2b4);
  for (let x = 3; x <= 12; x++) for (let z = 3; z <= 12; z++){ const d = Math.hypot(x - 7.5, z - 7.5); if (d <= 4.6) v.set(x, 9, z, d >= 3.6 ? 0xc9c2b4 : 0x5fb0e6); }
  v.box(7, 10, 7, 8, 12, 8, 0xc9c2b4); v.box(7, 13, 7, 8, 14, 8, 0x9fd3f5);
  return v;
}
// a cozinha de doces (vCozinha de 079-creditos.js): parede rosa, telhado roxo, toldinho e o pote de doce na fachada; 2 × 2
export function vCozinha(){
  const v = new Vox();
  v.box(1, 0, 2, 14, 9, 13, (x, y) => y === 0 ? 0xbdb5a6 : 0xf7c9d9);
  telhado(v, 1, 14, 2, 13, 10, 0x8f5bbf, 0xa35ccf, 0xf7c9d9);
  v.box(6, 1, 14, 9, 6, 14, 0xffffff); v.box(6, 1, 13, 9, 6, 13, 0xffffff);
  v.box(2, 4, 14, 4, 6, 14, 0x9fc8e0); v.box(11, 4, 14, 13, 6, 14, 0x9fc8e0);
  v.box(2, 3, 15, 4, 3, 15, 0xf28fac); v.box(11, 3, 15, 13, 3, 15, 0xf28fac);
  v.box(6, 7, 15, 9, 10, 15, 0xd8344a); v.box(6, 11, 15, 9, 11, 15, 0xfdf8ef); v.set(7, 9, 16, 0xf27fa0);
  return v;
}
// o terreiro de café (vTerreiro de 079-creditos.js): o chão de cimento com a mureta e o rastelo; cheio, com as cerejas
// secando em fileiras. 3 × 2
export function vTerreiro(cheio){
  const v = new Vox();
  v.box(0, 0, 0, 23, 0, 15, 0xd8d2c6);
  for (let x = 0; x <= 23; x++){ v.set(x, 1, 0, 0xbdb5a6); v.set(x, 1, 15, 0xbdb5a6); }
  for (let z = 0; z <= 15; z++){ v.set(0, 1, z, 0xbdb5a6); v.set(23, 1, z, 0xbdb5a6); }
  if (cheio) for (let x = 2; x <= 21; x++) for (let z = 2; z <= 13; z++) if ((z % 3) !== 1 && hash(x, 5, z) < 0.8) v.set(x, 1, z, [0x8a3b2b, 0x6b3a22, 0xa8432f, 0x5a3324][Math.floor(hash(z, 3, x) * 4)]);
  v.box(19, 1, 6, 19, 1, 14, 0x9c6a40); v.box(17, 1, 14, 21, 1, 14, 0x9c6a40);
  return v;
}
// o relógio de sol (vRelogioSol de 080-enfeites-novos.js): pedestal de pedra, mostrador com as marcas das horas e o
// ponteiro de latão; a sombra é uma malha à parte (visuais.js) que anda com a hora do jogo
export function vRelogioSol(){
  const v = new Vox(), pedra = (x, y, z) => hash(x, y, z) < 0.5 ? 0xc9c2b4 : 0xbab2a3;
  v.box(5, 0, 5, 10, 4, 10, pedra); v.box(4, 0, 4, 11, 0, 11, pedra);
  for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++){
    const d = Math.hypot(x - 7.5, z - 7.5); if (d > 6.6) continue;
    const a = Math.atan2(x - 7.5, z - 7.5), marca = d > 5.4 && Math.abs(((a / (Math.PI / 6)) % 1 + 1) % 1 - 0.5) > 0.36;
    v.set(x, 5, z, d > 6 ? 0xb9a37a : marca ? 0x3b2a20 : 0xeee4cc);
  }
  for (let z = 4; z <= 11; z++) v.box(7, 6, z, 8, 6 + Math.round((11 - z) * 0.75), z, 0xc9a23a);
  return v;
}
// a estátua do Ed (vEstatua de 079-creditos.js): o boneco do Ed em pedra clara, num pedestal; em 1/40
export function vEstatua(){
  const v = new Vox();
  v.box(-14, 0, -14, 14, 9, 14, (x, y) => y === 9 ? 0xd9d2c4 : 0xc9c2b4);
  const ed = vPorco(0xd8d0c0, 0xe4ddce), c = new THREE.Color();
  for (const e of ed.m.values()){ c.setHex(e.c); const g = (c.r + c.g + c.b) / 3; v.set(e.x, e.y + 10, e.z, new THREE.Color(0.55 + g * 0.35, 0.53 + g * 0.35, 0.5 + g * 0.33).getHex()); }
  return v;
}
// o irrigador (vIrrigadorBase e vIrrigadorCabeca de 079-creditos.js): o cano no meio do terreno e a cabeça que gira
export function vIrrigadorBase(){
  const v = new Vox();
  v.box(-2, 0, -2, 2, 1, 2, 0xa9a196);
  v.box(-1, 2, -1, 0, 9, 0, 0x8e99a3);
  v.box(-1, 5, 1, 0, 5, 1, 0x8e99a3); v.box(-2, 4, 2, 1, 6, 2, 0xd0503f); v.set(-1, 5, 3, 0xb8433a); v.set(0, 5, 3, 0xb8433a);
  return v;
}
export function vIrrigadorCabeca(){
  const v = new Vox();
  v.box(-1, 0, -1, 0, 1, 0, 0xd9a520);
  v.box(-5, 1, -1, 4, 1, 0, 0xc9951a);
  v.box(-6, 1, -1, -6, 2, 0, 0x4aa6e0); v.box(5, 1, -1, 5, 2, 0, 0x4aa6e0);
  v.set(-1, 2, -1, 0xe9bf3a); v.set(0, 2, 0, 0xe9bf3a);
  return v;
}
// a mesa de piquenique (vMesaPiquenique de 080-enfeites-novos.js): redonda, de madeira, com toalha xadrez vermelha e
// branca e a cesta de vime no chão; 1 ladrilho em 1/16
export function vMesaPiquenique(){
  const v = new Vox(), xadrez = (x, y, z) => ((x >> 1) + (z >> 1)) % 2 ? 0xd8344a : 0xfdf8ef;
  v.box(6, 0, 6, 9, 0, 9, 0x6a4a2c); v.box(7, 1, 7, 8, 7, 8, 0x8a5a36);
  for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++){ const d = Math.hypot(x - 7.5, z - 7.5); if (d <= 6.2) v.set(x, 8, z, xadrez(x, 8, z)); else if (d <= 6.9) v.set(x, 7, z, xadrez(x, 7, z)); }
  v.box(12, 0, 12, 15, 2, 14, (x, y) => (x + y) % 2 ? 0xc99a5a : 0xb5864a); v.box(12, 3, 13, 12, 4, 13, 0xa47442); v.box(15, 3, 13, 15, 4, 13, 0xa47442); v.box(12, 5, 13, 15, 5, 13, 0xa47442);
  return v;
}
// a padaria (vPadaria de 079-creditos.js): tijolo à vista, telhado vermelho, chaminé, janelas acesas de forno e o pão
// em cima da porta; 2 × 2
export function vPadaria(){
  const v = new Vox();
  v.box(1, 0, 2, 14, 9, 13, (x, y) => ((x + (y % 2) * 2) % 4 === 0 || y % 3 === 0) ? 0xb5603c : 0xc8734c);
  telhado(v, 1, 14, 2, 13, 10, 0xb8433a, 0xd0503f, 0xc8734c);
  v.box(11, 10, 4, 12, 19, 5, 0x6e4a3a); v.box(10, 19, 3, 13, 19, 6, 0x5a3a2c);
  v.box(6, 1, 14, 9, 6, 14, 0x7a4a2a); v.box(6, 1, 13, 9, 6, 13, 0x7a4a2a);
  v.box(2, 4, 14, 4, 6, 14, 0xffb347); v.box(11, 4, 14, 13, 6, 14, 0xffb347);
  v.ell(7.5, 9.5, 15, 3.2, 1.6, 1, 0xe0a050); v.set(6, 10, 16, 0xc98a3a); v.set(8, 10, 16, 0xc98a3a);
  return v;
}
// a carriola florida (vCarriola de 080-enfeites-novos.js): carrinho de mão velho, vermelho, cheio de flores, com a roda
// na frente; 1 ladrilho em 1/16
export function vCarriola(){
  const v = new Vox(), cores = [0xf05d7e, 0xffd34d, 0xffffff, 0xa35ccf, 0xf28fac];
  for (let y = 0; y <= 4; y++) for (let z = 10; z <= 14; z++) if (Math.hypot(y - 2, z - 12) <= 2.3) v.box(7, y, z, 8, y, z, Math.hypot(y - 2, z - 12) < 1 ? 0x9aa3ab : 0x2a2a2e);
  for (let y = 3; y <= 6; y++){ const k = y - 3; v.box(4 - k, y, 3 + k, 11 + k, y, 11 - (k >> 1), (x, Y, z) => x === 4 - k || x === 11 + k || z === 3 + k || z === 11 - (k >> 1) ? 0xc8433a : 0x6a4a2c); }
  for (const x of [4, 11]){ v.box(x, 4, -1, x, 4, 3, 0x8a5a36); v.box(x, 0, 4, x, 3, 4, 0x8a5a36); }
  for (let x = 2; x <= 13; x += 2) for (let z = 4; z <= 11; z += 2){ const h = 7 + Math.floor(hash(x, 3, z) * 2), c = cores[Math.floor(hash(z, 5, x) * 5)]; v.set(x, h - 1, z, 0x4f9a3d); v.set(x, h, z, c); v.set(x + 1, h, z, c); v.set(x, h, z + 1, c); }
  return v;
}
// as árvores do pomar (vFrutifera de 079-creditos.js), 1 ladrilho em 1/8. A laranjeira tem a copa redonda e fechada,
// verde-escura; o limoeiro é mais baixo e mais claro. Sem fruta madura, mostram frutinhas verdes
const FRUTIFERA = {
  laranjeira: { verdes: [0x3f8f3a, 0x357f31, 0x4a9a42], cor: 0xf08a2c, cor2: 0xf6a23c, verde: 0x8fc24a,
    forma: (v, cor) => { v.box(3, 0, 3, 4, 4, 4, 0x8a5a36); v.set(2, 0, 3, 0x7a4c2c); v.ell(3.5, 8, 3.5, 4.2, 4, 4.2, cor); } },
  limoeiro: { verdes: [0x4a9a42, 0x3f8f3a, 0x58a84e], cor: 0xd7e04a, cor2: 0xb9d03c, verde: 0x8fc24a,
    forma: (v, cor) => { v.box(3, 0, 3, 4, 3, 4, 0x8a5a36); v.ell(3.5, 6.5, 3.5, 3.6, 3.2, 3.6, cor); } },
  // tronco claro bifurcado e copa baixa e larga, verde-clara
  goiabeira: { verdes: [0x7cc45a, 0x6fb84e, 0x8fd06a], cor: 0xb8d65a, cor2: 0xe0607a, verde: 0xa8d07a,
    forma: (v, cor) => {
      const casca = 0xc8a27a;
      v.box(3, 0, 3, 4, 3, 4, casca); v.box(1, 3, 3, 2, 6, 3, casca); v.box(5, 3, 4, 6, 6, 4, casca);
      v.ell(1.5, 7.5, 3.5, 3, 2, 3, cor); v.ell(6, 7.5, 4, 3, 2, 3, cor); v.ell(3.5, 8.6, 3.5, 3.2, 1.6, 3.2, cor);
    } },
  // tronco alto e copa comprida, em ovo
  abacateiro: { verdes: [0x6fb04c, 0x62a243, 0x7cbc58], cor: 0x3a5a24, cor2: 0x6b4a2c, verde: 0x8fbc5a,
    forma: (v, cor) => { v.box(3, 0, 3, 4, 6, 4, 0x7a5232); v.set(2, 0, 3, 0x6a4a2c); v.ell(3.5, 9.6, 3.5, 3.5, 4.6, 3.5, cor); } },
  // os galhos claros saindo do chão e a copa baixa; as jabuticabas grudadas no tronco (cacho: a fruta já está no desenho)
  jabuticabeira: { verdes: [0x4e8f3a, 0x437f31, 0x5a9d44], cor: 0x2a1a3a, cor2: 0x46285a, verde: 0xa8d07a, cacho: true,
    forma: (v, cor, fruta, comFruta) => {
      const casca = 0xb09a80;
      for (const [x, z] of [[2, 3], [5, 4], [3, 5], [4, 2]]) v.box(x, 0, z, x, 6, z, casca);
      v.box(3, 4, 3, 4, 6, 4, casca);
      v.ell(3.5, 9.5, 3.5, 4.4, 3, 4.4, cor);
      for (const [x, y, z] of [[2, 2, 3], [2, 4, 3], [2, 6, 3], [5, 3, 4], [5, 5, 4], [3, 1, 5], [3, 3, 5], [3, 5, 5], [4, 2, 2], [4, 4, 2]]) v.set(x, y, z, comFruta ? (y % 2 ? 0x2a1a3a : 0x46285a) : fruta);
    } },
  // o tronco alto em gomos, as folhas em estrela lá em cima e os cocos pendurados (cacho: a fruta já está no desenho)
  coqueiro: { verdes: [0x4f9a3d, 0x437f31, 0x5aa845], cor: 0x7a5232, cor2: 0x5e3e28, verde: 0x9cc44a, cacho: true,
    forma: (v, cor, fruta) => {
      v.box(3, 0, 3, 4, 13, 4, (x, y) => y % 3 === 0 ? 0x93764e : 0xa88a62);
      v.box(3, 14, 3, 4, 15, 4, cor);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let i = 1; i <= 5; i++) {
        const f = dx && dz ? 0.75 : 1, x = Math.round(3.5 + dx * (i + 0.5) * f), z = Math.round(3.5 + dz * (i + 0.5) * f), y = 15 - Math.floor(i * i / 6);
        v.set(x, y, z, cor(x, y, z)); v.set(x, y - 1, z, cor(z, y, x));
      }
      for (const [x, z] of [[2, 3], [5, 4], [3, 5], [4, 2]]) v.box(x, 12, z, x, 13, z, fruta);
    } },
  // a maior: copa alta em dois andares, verde bem escuro
  // os galhos tortos e a copa larga e baixa
  cajueiro: { verdes: [0x3c8f45, 0x2f7a3a, 0x4a9a4e], cor: 0xe8483a, cor2: 0xf2c23a, verde: 0x9cc44a,
    forma: (v, cor) => {
      const galho = 0x7a5a3a;
      v.box(3, 0, 3, 4, 2, 4, galho); v.box(5, 2, 3, 5, 4, 4, galho); v.box(2, 3, 4, 3, 4, 4, galho);
      v.ell(3.5, 7, 3.5, 5, 2.6, 4.6, cor);
    } },
  mangueira: { verdes: [0x2c6e33, 0x25602c, 0x357a3b], cor: 0xf2b632, cor2: 0xe8603a, verde: 0x9cc44a,
    forma: (v, cor) => {
      v.box(3, 0, 3, 4, 6, 4, 0x6e4a30); v.set(2, 0, 3, 0x5e3e28); v.set(5, 0, 4, 0x5e3e28);
      v.ell(3.5, 8.5, 3.5, 4.8, 2.8, 4.8, cor); v.ell(3.5, 11.8, 3.5, 3.6, 2.4, 3.6, cor); v.ell(3.5, 14, 3.5, 2, 1.3, 2, cor);
    } },
  // as folhas compridas caindo em volta do tronco e o cacho pendurado (cacho: a fruta já está no desenho, sem pintas)
  bananeira: { verdes: [0x6cb84c, 0x5fa843, 0x7cc45a], cor: 0xf5d142, cor2: 0xe8bc2c, verde: 0xa8d07a, cacho: true,
    forma: (v, cor, fruta) => {
      v.box(3, 0, 3, 4, 8, 4, 0x8fae5a);
      for (let i = 1; i <= 5; i++) {
        const y = 11 - Math.floor(i * i / 7);
        for (const k of [3, 4]) { v.set(3 - i, y, k, cor(i, y, k)); v.set(4 + i, y, k, cor(k, y, i)); v.set(k, y, 3 - i, cor(y, i, k)); v.set(k, y, 4 + i, cor(y, k, i)); }
      }
      v.ell(3.5, 10.5, 3.5, 1.6, 1.8, 1.6, cor);
      v.box(5, 6, 3, 6, 8, 4, fruta);
    } },
};
export function vFrutifera(tipo, comFruta){
  const F = FRUTIFERA[tipo], v = new Vox(), cor = (x, y, z) => F.verdes[Math.floor(hash(x, y, z) * 3)];
  F.forma(v, cor, comFruta ? F.cor : F.verde, comFruta);
  if (F.cacho) return v;
  for (const e of v.m.values()){
    if (e.y < 5 || !F.verdes.includes(e.c)) continue;
    const exposto = !v.has(e.x + 1, e.y, e.z) || !v.has(e.x - 1, e.y, e.z) || !v.has(e.x, e.y, e.z + 1) || !v.has(e.x, e.y, e.z - 1) || !v.has(e.x, e.y + 1, e.z);
    if (!exposto) continue;
    const h = hash(e.x + 3, e.y * 7, e.z + 11);
    if (comFruta && h < 0.16) e.c = h < 0.05 ? F.cor2 : F.cor;
    else if (!comFruta && h < 0.08) e.c = F.verde;
  }
  return v;
}
// a colmeia (vColmeia de 079-creditos.js), 1 ladrilho em 1/16: as caixas de madeira clara em pé, com o telhadinho
export function vColmeia(){
  const v = new Vox();
  for (const [x, z] of [[4, 4], [11, 4], [4, 11], [11, 11]]) v.box(x, 0, z, x, 1, z, 0x7a5232);
  v.box(3, 2, 3, 12, 2, 12, 0x9c6a40);
  for (let i = 0; i < 3; i++) v.box(4, 3 + i * 3, 4, 11, 5 + i * 3, 11, i % 2 ? 0xe9cf7f : 0xf5e2a0);
  v.box(3, 12, 3, 12, 12, 12, 0xc8734c); v.box(5, 13, 5, 10, 13, 10, 0xb5603c);
  v.box(6, 3, 12, 9, 3, 12, 0x3a2a22); v.box(5, 2, 13, 10, 2, 14, 0xc99a66);
  return v;
}
// o carrinho de mão (vCarrinho de 079-creditos.js), o ícone da melhoria
export function vCarrinho(){
  const v = new Vox();
  for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (x * x + y * y <= 10) v.box(0, y + 3, x + 8, 1, y + 3, x + 8, (x * x + y * y <= 2) ? 0x9a9aa0 : 0x3a3a3e);
  v.box(-5, 5, -4, 6, 6, 9, 0x58a8d8); v.box(-6, 7, -5, 7, 10, -5, 0x4a8fc0); v.box(-6, 7, 10, 7, 10, 10, 0x4a8fc0);
  v.box(-6, 7, -5, -6, 10, 10, 0x4a8fc0); v.box(7, 7, -5, 7, 10, 10, 0x4a8fc0);
  v.box(-5, 9, -4, 6, 9, 9, 0xf08a2c); v.set(-2, 10, 2, COR.vermelho); v.set(3, 10, 5, 0xf5d142);
  v.box(-5, 5, -12, -4, 6, -5, 0x9c6a40); v.box(5, 5, -12, 6, 6, -5, 0x9c6a40);
  v.box(-5, 0, -6, -5, 4, -6, 0x7a5232); v.box(6, 0, -6, 6, 4, -6, 0x7a5232);
  return v;
}
// a galinha aposentada (vGalinhaAposentada de 012-trajes.js): chapéu de palha com a fita rosa e a malinha de couro
export function vGalinhaAposentada(){
  const v = vGalinha(), palha = 0xe8c66a, palhaEsc = 0xcfa94e, fita = 0xe0408a, couro = 0x9a6234, couroEsc = 0x6e4224, metal = 0xd9b54a;
  for (let x = -4; x <= 4; x++) for (let z = -1; z <= 7; z++){ const d = Math.hypot(x, z - 2.8); if (d <= 3.9) v.set(x, 12, z, d > 3.2 ? palhaEsc : hash(x, 12, z) < 0.5 ? palha : palhaEsc); }
  for (let y = 13; y <= 15; y++) for (let x = -2; x <= 2; x++) for (let z = 1; z <= 5; z++){ if (Math.hypot(x, z - 2.8) > (y === 15 ? 1.7 : 2.3)) continue; v.set(x, y, z, y === 13 ? fita : palha); }
  v.set(2, 13, 5, fita); v.set(3, 13, 5, fita); v.set(3, 12, 6, fita);
  v.box(-7, 1, -2, -5, 6, 3, (x, y, z) => y === 1 || y === 6 || z === -2 || z === 3 ? couroEsc : couro);
  for (const z of [-1, 2]) v.box(-8, 2, z, -8, 5, z, couroEsc);
  for (const z of [-1, 2]) v.set(-8, 4, z, metal);
  v.box(-6, 7, -1, -6, 8, -1, couroEsc); v.box(-6, 7, 2, -6, 8, 2, couroEsc); v.box(-6, 8, -1, -6, 8, 2, couroEsc);
  v.box(-8, 3, 0, -8, 4, 1, 0xfdf3e3); v.set(-8, 4, 0, 0x4a8fd6);
  return v;
}
// o cartão-postal da praia (vCartaoPostal de 012-trajes.js): o desenho de um lado, a mensagem e o selo do outro
export function vCartaoPostal(){
  const v = new Vox();
  v.box(-7, 0, -5, 7, 0, 5, 0xfdf6e6);
  v.box(-6, 1, -4, -1, 1, 4, (x, y, z) => z >= 2 ? 0xf2d58a : z >= 0 ? 0x3f9ad6 : z === -1 ? 0x8fd0f2 : 0xbfe6fa);
  v.box(-5, 1, -4, -4, 1, -3, 0xf6c935);
  for (const z of [-1, 1, 3]) v.box(1, 1, z, 5, 1, z, 0xc9b896);
  v.box(4, 1, -4, 6, 1, -2, 0xe0408a); v.set(5, 1, -3, 0xfdf6e6);
  v.box(0, 1, -4, 0, 1, 4, 0xe6dcc4);
  return v;
}
// a motinha do Maurinho: a lambreta do jogo de hoje (vLambreta de 012-trajes.js, que lá é do Patrinho e leva o Maurinho
// na garupa) pintada de azul de prancheta, com o banco comprido para a garupa e, no bagageiro, o canudo das plantas no
// lugar do baú do Joli Bistrô. A frente aponta para +x
// a trufa (vTrufa de 012-trajes.js): o torrão escuro e encaroçado, com umas pintas claras
export function vTrufa(){
  const v = new Vox(), c = (x, y, z) => hash(x, y, z) < 0.12 ? 0xcdbfa8 : hash(z, x, y) < 0.5 ? 0x3a2a24 : 0x4f3a30;
  v.ell(0, 3.4, 0, 4.2, 3.4, 3.8, c);
  for (const [x, y, z, r] of [[3, 5, 1, 1.8], [-3, 2, 2, 1.6], [1, 6, -2, 1.7], [-2, 5, -2, 1.5], [2, 1.6, -3, 1.4]]) v.ell(x, y, z, r, r, r, c);
  return v;
}
export function vMotinha(){
  const v = new Vox(), cor = 0x2f7fa8, corE = 0x23617f, creme = 0xf6ead0, cromo = 0xcfd2d6, pneu = 0x2f2f33;
  for (const wx of [2, 19]) for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (x * x + y * y <= 10) v.box(wx + x, 3 + y, -1, wx + x, 3 + y, 1, x * x + y * y <= 2 ? cromo : pneu);
  v.ell(3, 7, 0, 8, 4.4, 4.4, (x, y) => y === 6 ? creme : cor, (x, y) => y >= 3);
  v.box(9, 3, -4, 15, 4, 4, corE);
  for (let y = 4; y <= 15; y++){ const x = 15 + Math.round((y - 4) * 0.2); v.box(x, y, -5, x + 1, y, 5, (X, Y, Z) => Math.abs(Z) === 5 ? creme : cor); }
  v.ell(19, 5.4, 0, 4.4, 2.8, 2.8, cor, (x, y) => y >= 5);
  v.box(17, 5, 0, 18, 7, 0, cromo);
  v.box(18, 15, 0, 18, 18, 0, cromo);
  v.box(18, 18, -7, 19, 18, 7, cromo);
  for (const z of [-8, -7, 7, 8]) v.box(18, 18, z, 19, 18, z, pneu);
  v.ell(20, 16.5, 0, 2, 2.2, 2.4, cor);
  v.ell(21.4, 16.5, 0, 0.9, 1.6, 1.6, 0xfff3b0);
  v.box(-7, 11, -4, 9, 12, 4, 0x6b4226);
  v.box(-6, 13, -3, 8, 13, 3, 0x7f5230);
  // o bagageiro com o canudo azul das plantas
  v.box(-10, 10, -3, -8, 10, 3, cromo);
  for (let z = -5; z <= 5; z++) for (const [y, x] of [[11, -9], [12, -9], [11, -10], [12, -10]]) v.set(x, y, z, Math.abs(z) === 5 ? 0x1d4f6b : 0x4a8fc0);
  v.box(-10, 8, -1, -9, 9, 1, 0xe0483c);
  return v;
}
export function vMoinho(){
  const v = new Vox();
  v.box(1, 0, 1, 14, 1, 14, 0xa9a196);
  for (let y = 2; y <= 22; y++){ const r = 6.4 - y * 0.08; for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++) if ((x - 7.5) ** 2 + (z - 7.5) ** 2 <= r * r) v.set(x, y, z, y % 6 === 0 ? 0xd9cdb8 : 0xf3eadb); }
  for (let y = 23; y <= 30; y++){ const r = 6.6 - (y - 23) * 0.95; for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++) if ((x - 7.5) ** 2 + (z - 7.5) ** 2 <= r * r) v.set(x, y, z, y % 2 ? 0x8a5a3c : 0x7a4a2a); }
  v.box(6, 2, 13, 9, 7, 13, 0x7a4a2a); v.box(6, 2, 14, 9, 2, 14, 0xa9a196); v.set(8, 5, 14, 0xf2c335);
  v.box(7, 12, 13, 8, 14, 13, 0x9fc8e0); v.box(1, 11, 7, 1, 13, 8, 0x9fc8e0);
  v.box(12, 2, 14, 13, 3, 15, 0xe2cfa0); v.set(13, 4, 14, 0xd2bd8a);
  return v;
}
export function vPas(n = 0){
  const v = new Vox(), fim = n ? 15 : 12, lona = i => n >= 2 ? ((i >> 1) % 2 ? 0xd9483c : 0xf2c335) : n && (i >> 1) % 2 ? 0xd9483c : 0xfdf8ef, moldura = n >= 3 ? 0xe0b040 : 0x9c6a40;
  v.box(-1, -1, 0, 1, 1, 1, 0x7a4a2a);
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){
    for (let i = 2; i <= fim; i++){
      v.set(dx * i, dy * i, 0, 0x8a5a3c);
      if (i >= 4) for (let k = 1; k <= 3; k++) v.set(dx * i + dy * k, dy * i - dx * k, 0, (i === 4 || i === fim || k === 3) ? moldura : lona(i));
    }
  }
  return v;
}
// a casinha da Luma (vCasinhaLuma, 080-enfeites-novos.js): tábuas cor de mel, telhado rosa, a porta de arco para a frente
export function vCasinhaLuma(){
  const v = new Vox(), tabua = (x, y, z) => y % 2 ? 0xe2b072 : 0xd29f62;
  v.box(2, 0, 2, 13, 0, 13, 0xb08a5a);
  v.box(3, 1, 3, 12, 7, 12, tabua);
  for (let i = 0; i <= 5; i++){
    const y = 8 + i, a = 2 + i, b = 13 - i, c = i % 2 ? 0xd8344a : 0xe8526a;
    v.box(a, y, 1, a, y, 14, c); v.box(b, y, 1, b, y, 14, c);
    if (a + 1 <= b - 1) v.box(a + 1, y, 3, b - 1, y, 12, tabua);
  }
  v.box(7, 14, 1, 8, 14, 14, 0xb82a40);
  for (let x = 6; x <= 9; x++) for (let y = 1; y <= 6; y++){ if (y === 6 && (x === 6 || x === 9)) continue; v.set(x, y, 12, 0x3a2a24); }
  v.box(6, 8, 13, 9, 9, 13, 0xf28fac); v.box(7, 8, 14, 8, 8, 14, 0xfdf8ef); v.set(6, 9, 14, 0xfdf8ef); v.set(9, 9, 14, 0xfdf8ef);
  v.box(11, 1, 13, 13, 1, 15, 0xd23a2a); v.box(12, 2, 14, 12, 2, 14, 0x8a5a36); v.set(11, 2, 14, 0xd23a2a); v.set(13, 2, 14, 0xd23a2a);
  return v;
}

export const VI = {
  cenoura(){ const v = new Vox(); for (let y = 0; y <= 8; y++){ const r = 0.6 + y * 0.22; v.ell(0, y, 0, r, 0.6, r, COR.laranja); } for (let y = 1; y <= 7; y += 2) v.frente(0, y, 0xd8731f); v.box(0, 9, 0, 0, 13, 0, COR.verde); v.box(-1, 10, 0, -1, 12, 0, COR.verde2); v.box(1, 10, 0, 1, 13, 0, COR.verde2); return v; },
  alface(){ const v = new Vox(); v.ell(0, 3, 0, 3.4, 3, 3.4, (x, y) => y >= 4 ? 0xc7ec8e : (hash(x, y, 2) < 0.5 ? 0x7cc552 : 0x6db847)); return v; },
  tomate(){ const v = new Vox(); v.ell(0, 3, 0, 3.4, 3, 3.4, COR.vermelho); v.box(-1, 6, 0, 1, 6, 0, COR.verde); v.box(0, 6, -1, 0, 6, 1, COR.verde); v.set(0, 7, 0, COR.verde); return v; },
  milho(){ const v = new Vox(); v.ell(0, 5, 0, 2, 5, 2, (x, y, z) => (x + y + z) % 2 ? COR.amarelo : 0xe8c235); v.ell(-2, 2.5, 0, 1, 3, 1.5, COR.verde); v.ell(2, 2.5, 0, 1, 3, 1.5, COR.verde2); return v; },
  abobora(){ const v = new Vox(); v.ell(0, 3, 0, 4.5, 3.2, 4.5, (x) => ((x % 3) + 3) % 3 === 0 ? 0xd9711f : 0xef8a2b); v.box(0, 6, 0, 0, 8, 0, 0x6b8a3a); return v; },
  morango(){ const v = new Vox(); for (let y = 0; y <= 5; y++){ const r = 0.6 + y * 0.5; v.ell(0, y, 0, r, 0.6, r, (x, Y, z) => hash(x, Y, z) < 0.15 ? 0xffe066 : 0xe8344a); } v.ell(0, 6, 0, 2.5, 0.6, 2.5, COR.verde); v.set(0, 7, 0, COR.verdeE); return v; },
  rabanete(){ const v = new Vox(); v.ell(0, 3, 0, 3.2, 3, 3.2, (x, y) => y <= 1 ? 0xf7e7ec : 0xd8315b); v.box(0, 6, 0, 0, 9, 0, 0x4f9a3d); v.box(-1, 8, 0, -1, 9, 0, 0x6cbf52); v.box(1, 7, 0, 1, 9, 0, 0x6cbf52); return v; },
  couve(){ const v = new Vox(); v.ell(0, 6, 0, 4.4, 5, 1.6, (x, y) => x === 0 ? 0xbfe59a : (y % 2 ? 0x2f7d3a : 0x3c8f45)); v.box(0, 0, 0, 0, 1, 0, 0xa9c98a); return v; },
  batata(){ const v = new Vox(); v.ell(0, 3, 0, 4.2, 3, 3.2, (x, y, z) => hash(x, y, z) < 0.1 ? 0x8a6a3c : 0xc9a268); return v; },
  feijao(){ const v = new Vox(); for (const [x, y, z] of [[-3, 1, 0], [0, 1, 1], [3, 1, 0], [-1.5, 3.4, 0], [1.5, 3.4, 0], [0, 5.6, 0]]) v.ell(x, y, z, 1.7, 1.2, 1.3, 0x6f2f25); return v; },
  pimentao(){ const v = new Vox(); v.ell(0, 3, 0, 3.6, 3.6, 3.6, (x) => x === -2 || x === 2 ? 0xb82a2a : 0xd9362e); v.box(0, 7, 0, 0, 8, 0, 0x4f9a3d); v.box(-1, 7, 0, 1, 7, 0, 0x4f9a3d); return v; },
  ovo(){ const v = new Vox(); v.ell(0, 4, 0, 2.8, 3.8, 2.8, (x, y) => y > 5 ? 0xfdf3e2 : 0xf3e2c6); return v; },
  leite(){ const v = new Vox(); v.box(-2, 0, -2, 2, 7, 2, 0xfdfcf8); v.box(-1, 8, -1, 1, 9, 1, 0xfdfcf8); v.box(-1, 10, -1, 1, 10, 1, 0x4a8fd6); v.box(-2, 3, -2, 2, 4, 2, 0x8ec1ec); return v; },
  racao(){ const v = new Vox(); v.box(-3, 0, -2, 3, 7, 2, 0xe2cfa0); v.box(-2, 8, -1, 2, 8, 1, 0xd2bd8a); v.box(-1, 9, -1, 1, 9, 1, 0xf5d142); v.box(-2, 2, 3, 2, 4, 3, 0xf0a33a); v.set(0, 3, 4, 0xf5d142); return v; },
  semente(){ const v = new Vox(); v.box(-4, 0, 0, 4, 11, 0, 0xfff1d0); v.box(-4, 11, 0, 4, 11, 0, 0xd9a85a); v.box(-3, 1, 1, 3, 3, 1, 0x8a5a36); v.box(0, 4, 1, 0, 7, 1, COR.verde); v.box(-2, 6, 1, -1, 7, 1, COR.verde2); v.box(1, 7, 1, 2, 8, 1, COR.verde2); return v; },
  moeda(){ const v = new Vox(); for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++){ const d = x * x + y * y; if (d <= 18) v.box(x, y, 0, x, y, 1, d >= 11 ? 0xd9a520 : 0xf6c935); } v.box(-1, -1, 2, 1, 1, 2, 0xd9a520); v.set(0, 0, 2, 0xf6c935); return v; },
  gota(){ const v = new Vox(); v.ell(0, 3, 0, 2.8, 2.8, 2.8, 0x58b6f0); v.box(-1, 5, -1, 1, 6, 1, 0x58b6f0); v.set(0, 7, 0, 0x58b6f0); v.set(-1, 4, 2, 0xc8ecff); return v; },
  mato(){ const v = new Vox(); for (const [x, z, h] of [[0, 0, 6], [-2, 0, 4], [2, 1, 5], [1, -1, 3]]){ v.box(x, 0, z, x, h, z, 0x3f7a2a); v.set(x - 1, h - 2, z, 0x4d8a33); v.set(x + 1, h - 1, z, 0x4d8a33); } v.set(0, 7, 0, 0xa35ccf); return v; },
  enxada: vEnxada, regador: vRegador, cesta: vCesta, pa: vPa, rastelo: vRastelo,
  galinha: vGalinha, vaca: vVaca, ed: () => vPorco(), hud: () => vPorco(),
  casa: vCasa, celeiro: vCeleiro, poco: vPoco, galinheiro: vGalinheiro, curral: vAbrigo,
  terreno(){ const v = vSolo(false); v.box(6, 2, 6, 6, 5, 6, 0x8a5a36); v.box(3, 5, 6, 9, 8, 6, 0xf3e3c3); return v; },
  canteiroFlor: vCanteiroFlor, banco: vBanco, espantalho: vEspantalho, alimentador: () => vAlimentador(false), coletor: () => vColetor(), varal: () => vVaralTrecho(), canteiroEd(){ const v = vCanteiroEd(); for (const e of vAboboraEd().m.values()) v.set(e.x, e.y + 1, e.z, e.c); return v; }, poste: () => vPoste(),
  moinho(){ const v = vMoinho(); for (const e of vPas().m.values()) v.set(e.x + 8, e.y + 19, 15, e.c); return v; }, casinhaLuma: () => vCasinhaLuma(), queijaria: () => vQueijaria(), padaria: () => vPadaria(), cozinha: () => vCozinha(), terreiroCafe: () => vTerreiro(true), relogioSol: () => vRelogioSol(), estatua: () => vEstatua(), abacateiro: () => vFrutifera('abacateiro', true), irrigador(){ const v = vIrrigadorBase(); for (const e of vIrrigadorCabeca().m.values()) v.set(e.x, e.y + 10, e.z, e.c); for (const [x, y, z] of [[-8, 12, 0], [-9, 11, -1], [7, 12, 0], [8, 11, -1], [-10, 9, 0], [9, 9, 0]]) v.set(x, y, z, 0x8fd3f5); return v; }, mesaPiquenique: () => vMesaPiquenique(), goiabeira: () => vFrutifera('goiabeira', true), ordenhadeira: () => vColetor(true), carriola: () => vCarriola(), bananeira: () => vFrutifera('bananeira', true), chafariz: () => vChafariz(), laranjeira: () => vFrutifera('laranjeira', true), limoeiro: () => vFrutifera('limoeiro', true), colmeia: () => vColmeia(), carrinho: () => vCarrinho(), aposentada: () => vGalinhaAposentada(), trufa: () => vTrufa(), cartao: () => vCartaoPostal(),
  // os produtos e o adubo dos níveis 6 a 10 (099-modelos-avulsos.js)
  // os do nível 20 (099-modelos-avulsos.js, 012-trajes.js, 081-parquinho.js e 143-enfeites-viagem.js)
  caju(){ const v = new Vox(); v.ell(0, 5, 0, 3, 4, 3, (x, y) => y > 6 ? 0xf2c23a : 0xe8483a); v.ell(0, 0.6, 0, 1.6, 1.2, 1.6, 0x8a5a36); return v; },
  cajueiro: () => vFrutifera('cajueiro', true),
  cacau(){ const v = new Vox(); v.ell(0, 4, 0, 2.6, 4.4, 2.6, (x, y, z) => (x + z + 20) % 2 ? 0xe8a32c : 0xd9802a); v.box(0, 9, 0, 0, 10, 0, 0x7a5a3a); return v; },
  latex(){ const v = new Vox(); v.box(-3, 0, -3, 3, 5, 3, (x, y) => y === 5 ? 0xfff7ee : 0xb0683a); v.box(-3, 6, 0, 3, 6, 0, 0x7a5a3a); return v; },
  cacaueiro: () => vNativa('cacaueiro', true), seringueira: () => vNativa('seringueira', true),
  mata: () => vNativa('cacaueiro', true),
  comedouro: () => vComedouro(), malasViagem: () => vMalasViagem(),
  // os do nível 19 (099-modelos-avulsos.js, 079-creditos.js e 081-parquinho.js)
  torrado(){ const v = new Vox(); v.box(-3, 0, -2, 3, 8, 2, 0x5a3a2c); v.box(-2, 9, -1, 2, 9, 1, 0x4a2e22); v.box(-2, 3, 3, 2, 5, 3, 0xe0408a); v.set(0, 4, 4, 0xfdf8ef); return v; },
  torrador: () => vTorrador(),
  jabuticaba(){ const v = new Vox(), c = (x, y) => y >= 3 && x < 0 ? 0x5a3a70 : 0x2a1a3a; v.ell(-2.6, 2.4, 0, 2.4, 2.4, 2.4, c); v.ell(2.6, 2.4, 0, 2.4, 2.4, 2.4, c); v.ell(0, 6.4, 0, 2.4, 2.4, 2.4, c); return v; },
  jabuticabeira: () => vFrutifera('jabuticabeira', true),
  // o ícone junta o suporte e a tábua no eixo
  gangorra: () => { const v = vGangorraBase(), [px, py, pz] = GANGORRA.pivo; for (const e of vGangorraTabua().m.values()) v.set(e.x + px, e.y + py, e.z + pz, e.c); return v; },
  // os do nível 18 (099-modelos-avulsos.js e 080-enfeites-novos.js)
  pitaya(){ const v = new Vox(); v.ell(0, 4, 0, 3.6, 4.2, 3.6, (x, y, z) => (x + z + y * 2 + 40) % 5 === 0 ? 0x8fd06a : 0xe83d8a); v.box(0, 8, 0, 0, 9, 0, 0x8fd06a); return v; },
  // o ícone junta a árvore e o pneu pendurado no gancho
  balanco: () => { const v = vBalanco(); for (const e of vPneuBalanco().m.values()) v.set(e.x + 10, e.y + 28, e.z + 7, e.c); return v; },
  // os do nível 17 (099-modelos-avulsos.js e 080-enfeites-novos.js)
  coco(){ const v = new Vox(); v.ell(0, 4, 0, 4, 4, 4, (x, y, z) => hash(x, y, z) < 0.25 ? 0x5e3e28 : 0x7a5232); for (const [x, z] of [[-1, 1], [1, 1], [0, -1]]) v.set(x, 8, z, 0x2e2018); return v; },
  coqueiro: () => vFrutifera('coqueiro', true), pergola: () => vPergola(),
  // os do nível 16 (099-modelos-avulsos.js e 127-composteira-minhoquinhas.js)
  alcachofra(){ const v = new Vox(); v.ell(0, 5, 0, 3.8, 4.4, 3.8, (x, y, z) => (x + y + z + 30) % 2 ? 0x7aa06e : 0x9c6aa8); v.box(0, 0, 0, 0, 1, 0, 0x7f9f6a); return v; },
  manga(){ const v = new Vox(); v.ell(0, 3, 0, 3, 3.8, 2.6, (x, y) => y > 4 ? 0xe8603a : 0xf2b632); v.set(0, 7, 0, 0x5a8f3a); return v; },
  mangueira: () => vFrutifera('mangueira', true), composteira: () => vComposteira(true), minhoquinha: () => vRostoMinhoca(),
  cavalinho(){ const v = vCavalinhoBase(), [px, py, pz] = CAVALINHO.pivo; for (const e of vCavalinho().m.values()) v.set(e.x + px, e.y + py, e.z + pz, e.c); return v; },
  // os do nível 15 (099-modelos-avulsos.js): o ícone do café é o do café seco, nos saquinhos (a semente usa o mesmo)
  cafe(){ const v = new Vox(); v.ell(-2.4, 2, 0, 2.3, 1.7, 3.3, 0x6b4226); v.ell(2.6, 2, 0.6, 2.3, 1.7, 3.3, 0x7d4e2c); for (let z = -2; z <= 2; z++){ v.set(-2, 3, z, 0x3f2616); v.set(3, 3, z + 1, 0x3f2616); } v.ell(0, 1.4, -4.5, 1.8, 1.2, 1.8, 0xc8323a); return v; },
  cereja(){ const v = new Vox(); for (const [x, y, z] of [[-2, 2, 0], [2, 2, 0], [0, 2, 2], [0, 4, -1], [-1, 5, 1]]) v.ell(x, y, z, 1.7, 1.7, 1.7, 0xc8323a); v.box(0, 6, 0, 0, 8, 0, 0x2f7a3a); v.box(1, 8, 0, 3, 8, 0, 0x3c8f45); return v; },
  // os do nível 14 (099-modelos-avulsos.js)
  geleia(){ const v = new Vox(); v.box(-3, 0, -3, 3, 6, 3, 0xd8344a); v.box(-3, 7, -3, 3, 8, 3, 0xfdf8ef); v.box(-2, 2, 4, 2, 4, 4, 0xfdf8ef); v.set(0, 3, 5, 0xe0408a); return v; },
  doce(){ const v = new Vox(); v.box(-3, 0, -3, 3, 6, 3, 0xef8a2b); v.box(-3, 7, -3, 3, 8, 3, 0xf28fac); v.box(-2, 2, 4, 2, 4, 4, 0xfdf8ef); return v; },
  goiabada(){ const v = new Vox(); v.box(-4, 0, -3, 4, 4, 3, 0xb8344a); v.box(-4, 5, -3, 4, 5, 3, 0xd8506a); return v; },
  abacate(){ const v = new Vox(), c = (x, y, z) => hash(x, y, z) < 0.3 ? 0x3a5a24 : 0x4f7a30; v.ell(0, 3, 0, 3.4, 3.2, 3.4, c); v.ell(0, 7, 0, 2, 2.4, 2, c); return v; },
  // os do nível 13 (099-modelos-avulsos.js)
  uva(){ const v = new Vox(), c = (x, y, z) => hash(x, y, z) < 0.4 ? 0x6d3a90 : 0x5a2a7a; for (const [x, y] of [[0, 1], [-1.6, 3.4], [1.6, 3.4], [-3.2, 6], [0, 6], [3.2, 6]]) v.ell(x, y, 0, 1.7, 1.7, 1.7, c); v.box(0, 8, 0, 0, 10, 0, 0x7a5232); v.box(1, 9, 0, 3, 9, 0, 0x6cbf52); return v; },
  // os do nível 12 (099-modelos-avulsos.js)
  berinjela(){ const v = new Vox(); v.ell(0, 3.4, 0, 3, 3.4, 3, 0x4b2a78); v.ell(0, 7.4, 0, 2, 2.4, 2, (x, y) => y >= 9 ? 0x4f9a3d : 0x5e3a92); v.box(0, 10, 0, 0, 11, 0, 0x4f9a3d); return v; },
  goiaba(){ const v = new Vox(); v.ell(0, 3, 0, 3, 3.6, 3, (x, y, z) => z > 1 && x > 0 ? 0xe0607a : 0xb8d65a); v.set(0, 7, 0, 0x7a5232); return v; },
  // os do nível 11 (099-modelos-avulsos.js)
  banana(){ const v = new Vox(); for (let i = -5; i <= 5; i++){ const y = Math.round(i * i / 6); v.box(i, y, -1, i, y + 2, 1, Math.abs(i) === 5 ? 0x7a5232 : (y % 2 ? 0xf5d142 : 0xe8bc2c)); } return v; },
  bolo(){ const v = new Vox(); v.ell(0, 2, 0, 5, 2.5, 5, (x, y) => y >= 4 ? 0xfdf3e2 : 0xe0a050); v.ell(0, 0, 0, 6, 0.6, 6, 0xfdf8ef); v.set(0, 5, 0, 0xd8344a); return v; },
  paodequeijo(){ const v = new Vox(); for (const [x, z] of [[-3, 0], [3, 0], [0, 3], [0, -3]]) v.ell(x, 1.5, z, 2.4, 2, 2.4, (X, Y) => Y >= 2 ? 0xf2c95a : 0xe9b84a); return v; },
  bolomel(){ const v = new Vox(); v.ell(0, 2, 0, 5, 2.5, 5, (x, y) => y >= 4 ? 0xf2b42a : 0xc98a3a); v.ell(0, 0, 0, 6, 0.6, 6, 0xfdf8ef); return v; },
  melancia(){ const v = new Vox(); v.ell(0, 3, 0, 5, 3.4, 3.8, (x) => ((x % 3) + 3) % 3 === 0 ? 0x2f7d32 : 0x58aa48); return v; },
  mandioca(){ const v = new Vox(); v.ell(0, 3, 0, 6, 2, 2, (x) => x >= 5 ? 0xf4ecd8 : 0x8a5a36); return v; },
  alho(){ const v = new Vox(); v.ell(0, 3, 0, 3.6, 3, 3.6, (x, y, z) => (x + z + 20) % 3 === 0 ? 0xe3d6bf : 0xf4ecdc); v.box(0, 6, 0, 0, 8, 0, 0xe3d6bf); return v; },
  amendoim(){ const v = new Vox(), c = (x, y, z) => hash(x, y, z) < 0.4 ? 0xc39e5c : 0xd8b678; v.ell(-2.5, 3, 0, 2.5, 2.5, 2.4, c); v.ell(2.5, 3, 0, 2.5, 2.5, 2.4, c); return v; },
  cebola(){ const v = new Vox(); v.ell(0, 3, 0, 3.8, 3.4, 3.8, (x) => (x + 20) % 2 ? 0x9a3a6a : 0x7d2a58); v.box(0, 7, 0, 0, 9, 0, 0xc9a0b4); return v; },
  fuba(){ const v = new Vox(); v.box(-3, 0, -2, 3, 8, 2, 0xf3e3c3); v.box(-2, 9, -1, 2, 9, 1, 0xe2cfa0); v.box(-3, 3, 3, 3, 5, 3, 0xf5d142); v.set(0, 10, 0, 0xc99a66); return v; },
  queijo(){ const v = new Vox(); for (let z = 0; z <= 8; z++) v.box(-4 + Math.floor(z / 2), 0, z, 4 - Math.floor(z / 2), 4, z, 0xf5d142); for (const [x, y, z] of [[-2, 2, 0], [1, 3, 0], [0, 1, 0]]) v.set(x, y, z, 0xd9b52a); for (const [x, y] of [[-1, 4], [1, 4]]) v.set(x, y, 3, 0xd9b52a); return v; },
  limao(){ const v = new Vox(); v.ell(0, 3, 0, 3.6, 3, 3, (x) => x >= 3 ? 0xb9d03c : 0xd7e04a); v.set(-4, 3, 0, 0x7a9a3a); return v; },
  laranja(){ const v = new Vox(); v.ell(0, 3, 0, 3.4, 3.2, 3.4, 0xf08a2c); v.set(0, 6, 0, 0x5a8f3a); v.box(1, 6, 0, 2, 6, 0, 0x6cbf52); return v; },
  mel(){ const v = new Vox(); v.box(-3, 0, -3, 3, 6, 3, 0xf2b42a); v.box(-3, 7, -3, 3, 8, 3, 0xb5603c); v.box(-2, 2, 4, 2, 4, 4, 0xfdf8ef); v.set(0, 3, 5, 0xf2b42a); return v; },
  adubo(){ const v = new Vox(); v.box(-3, 0, -2, 3, 7, 2, 0x8a5a36); v.box(-2, 8, -1, 2, 8, 1, 0x6e472c); v.box(-3, 3, 3, 3, 5, 3, 0xe8d9b0); v.set(-1, 4, 4, 0x4a8a2e); v.set(0, 4, 4, 0x6cbf52); v.set(1, 4, 4, 0x4a8a2e); v.set(0, 5, 4, 0x6cbf52); v.box(-2, 0, 3, 2, 0, 3, 0x5e3c25); return v; },
  botas(){ const v = new Vox(); for (const x of [-4, 3]){ v.box(x, 0, -2, x + 2, 7, 1, 0x3f8a3a); v.box(x, 0, 2, x + 2, 2, 4, 0x3f8a3a); v.box(x, 7, -2, x + 2, 7, 1, 0x2c6a2a); } return v; },
};

// a mata, o matagal do terreno abandonado e a ponte do lago (012-trajes.js)
export function vCopa(tipoA){
  const v = new Vox(), verdes = [[0x2f7a3a, 0x3c8f45, 0x276b33], [0x3f8f3a, 0x357f31, 0x2c6e33], [0x4e8f3a, 0x437f31, 0x356b2c]][tipoA];
  const cor = (x, y, z) => verdes[Math.floor(hash(x, y, z) * 3)];
  v.box(3, 0, 3, 4, 6, 4, 0x5e4028);
  if (tipoA === 0) v.ell(3.5, 8.5, 3.5, 3.5, 3.4, 3.5, cor);
  else if (tipoA === 1) v.ell(3.5, 10, 3.5, 2.7, 4.4, 2.7, cor);
  else v.ell(3.5, 7.5, 3.5, 4.1, 2.4, 4.1, cor);
  return v;
}
export function vMatagal(tipoA){
  const v = new Vox(), capins = [0x5f8236, 0x6f8f3a, 0x547432, 0x8a9440], capim = (x, y, z) => capins[Math.floor(hash(x, y + 3, z) * 4)];
  const tufo = (x, z, h) => { v.box(x, 0, z, x, h - 1, z, capim); if (hash(x, h, z) < 0.12) v.set(x, h, z, 0xc9b765); };
  if (tipoA === 0) for (let x = 0; x < 8; x++) for (let z = 0; z < 8; z++){ if (hash(x, 11, z) < 0.16) tufo(x, z, 2 + Math.floor(hash(x, 12, z) * hash(z, 13, x) * 8)); }
  else if (tipoA === 1){
    v.ell(3.5, 2.2, 3.5, 3.4, 2.6, 3.4, (x, y, z) => [0x4f7a34, 0x44692e, 0x5f8238, 0x76703a][Math.floor(hash(x, y, z) * 4)]);
    for (const [x, z, h] of [[1, 2, 6], [5, 1, 7], [6, 5, 6], [2, 6, 7]]) v.box(x, 3, z, x, h, z, 0x6b4a2c);
  } else if (tipoA === 2){
    v.ell(2.5, 0.8, 4.5, 2, 1.5, 1.7, (x, y, z) => hash(x, y, z) < 0.5 ? 0x9a968a : 0x87837a);
    for (const [x, z, h] of [[5, 1, 2], [6, 3, 3], [1, 1, 3], [6, 6, 2], [4, 6, 2]]) tufo(x, z, h);
  } else {
    v.box(1, 0, 3, 6, 1, 4, (x, y) => y === 1 ? 0x7a5636 : 0x65462c); v.box(0, 0, 3, 0, 1, 4, 0xc2a06c);
    for (const [x, z, h] of [[2, 2, 3], [5, 5, 3], [3, 5, 2], [6, 1, 2]]) tufo(x, z, h);
  }
  return v;
}
export function vPonte(){
  const v = new Vox(), N = 5 * 16, tabua = [0xc0915c, 0xb3844f, 0xa87a48], escura = 0x6e4a2e, poste = 0x8a5a36, corrimao = 0xd8b07c;
  for (let z = -3; z < N + 3; z++){
    const fresta = (z + 3) % 5 === 4;
    for (let x = 1; x <= 14; x++) v.set(x, -1, z, fresta ? escura : tabua[(Math.floor((z + 3) / 5) + (x > 7 ? 1 : 0)) % 3]);
  }
  for (const x of [2, 13]) v.box(x, -3, -2, x, -2, N + 1, 0x7a5232);
  for (const z of [14, 40, 66]) for (const x of [1, 14]) v.box(x, -6, z, x, -2, z + 1, poste);
  for (const x of [0, 15]){
    for (let z = 0; z <= N; z += 10) v.box(x, 0, z, x, 10, Math.min(z + 1, N), poste);
    v.box(x, 10, 0, x, 11, N, corrimao);
    v.box(x, 5, 0, x, 5, N, corrimao);
  }
  return v;
}

// o moletom do Pelúcio, que o Milton usa (011-modelos.js e 012-trajes.js)
// estampa do moletom do Pelúcio: estrelinhas azul-claro, amarelas e brancas espalhadas no rosa
export const MOLETOM = { rosa: 0xf8c2ba, punho: 0xe6a097, p: 0xc8303a, pBorda: 0x96202a, cordao: 0x9ad8cc, cordaoE: 0x79bfb2 };
function estampaMoletom(x, y, z){
  const cx = Math.floor(x / 7), cy = Math.floor(y / 7), cz = Math.floor(z / 7);
  const h = hash(cx * 7 + 3, cy * 5 + 1, cz * 11 + 2);
  if (h > 0.55) return null;
  const d = Math.abs(x - (cx * 7 + 3)) + Math.abs(y - (cy * 7 + 3)) + Math.abs(z - (cz * 7 + 3));
  return d <= 2 ? [0x7fcdd3, 0xf0ea86, 0xffffff][Math.floor(h * 30) % 3] : null;
}
const panoMoletom = (x, y, z) => estampaMoletom(x, y, z) || MOLETOM.rosa;
// o suéter do Maurinho (011-modelos.js do jogo de hoje): o do Patrinho, branco com o ursinho marrom bordado no peito;
// abaixo da barra, sem calça
const SUETER_BRANCO = { claro: 0xfdfbf6, base: 0xf0ebe1, escuro: 0xd6cfc2, urso: 0x8a5a36, sombra: 0x6b4426, tinta: 0x2a1c14 };
// o do Patrinho (SUETER de 011-modelos.js): marrom, com o ursinho branco
export const SUETER_MARROM = { claro: 0x9a6a42, base: 0x8a5a36, escuro: 0x6b4426, urso: 0xfdf8ef, sombra: 0xd9d2c4, tinta: 0x3b2a20 };
const panoSueter = (x, y, P) => ((x + 40) % 4 < 2) === ((y + 40) % 4 < 2) ? P.base : P.claro;
function corpoSueter(v, frenteZ, P){
  const pano = (x, y) => panoSueter(x, y, P);
  for (const lx of [-7, 7]) for (let y = 2; y <= 8; y++) for (let x = lx - 5; x <= lx + 5; x++) for (let z = -5; z <= 5; z++)
    if ((x - lx) ** 2 + z * z <= 27) v.set(x, y, z, COR.pele);
  v.ell(0, 15, 0, 17, 14.4, 14.3, (x, y) => y <= 9 ? COR.pele : y <= 11 ? P.escuro : pano(x, y), (x, y) => y >= 5);
  v.ell(0, 26, 0, 15.8, 8.6, 13.4, (x, y) => y >= 31 ? P.escuro : pano(x, y));
  const dentro = (x, y) => (x * x / 30 + (y - 20) ** 2 / 25 <= 1) || ((x / 5.6) ** 2 + (y - 12.5) ** 2 / 9 <= 1) || ((Math.abs(x) - 5) ** 2 + (y - 25) ** 2 <= 5) || ((Math.abs(x) - 6) ** 2 + (y - 13.5) ** 2 / 2.5 <= 2.2);
  for (let x = -9; x <= 9; x++) for (let y = 9; y <= 28; y++){
    if (!dentro(x, y)) continue;
    const borda = !dentro(x + 1, y) || !dentro(x - 1, y) || !dentro(x, y + 1) || !dentro(x, y - 1);
    v.set(x, y, frenteZ(x, y) + 1, borda ? P.sombra : P.urso);
  }
  const ponto = (x, y, c) => v.set(x, y, frenteZ(x, y) + 1, c);
  for (const x of [-2, 2]) for (const y of [20, 21]) ponto(x, y, P.tinta);
  for (const x of [-1, 0, 1]) ponto(x, 18, P.tinta);
  ponto(0, 17, P.tinta);
  for (const x of [-5, 5]) ponto(x, 25, P.sombra);
}
export function vBracoSueter(P = SUETER_BRANCO){
  const v = new Vox();
  v.ell(0, -7, 0, 5.2, 8.6, 5.2, (x, y) => y <= -13 ? P.escuro : panoSueter(x, y, P));
  v.ell(0, -16, 0.8, 3.6, 3, 3.6, COR.focinho, (x, y) => y <= -14);
  for (let y = -19; y <= -15; y++) for (let z = -5; z <= 5; z++) v.set(0, y, z, null);
  return v;
}

function corpoMoletom(v, frenteZ){
  for (const lx of [-7, 7]) for (let y = 2; y <= 8; y++) for (let x = lx - 5; x <= lx + 5; x++) for (let z = -5; z <= 5; z++)
    if ((x - lx) ** 2 + z * z <= 28) v.set(x, y, z, y <= 3 ? MOLETOM.punho : panoMoletom(x, y, z));
  v.ell(0, 15, 0, 17.4, 14.6, 14.4, panoMoletom, (x, y) => y >= 5);
  v.ell(0, 26, 0, 15.8, 8.6, 13.4, panoMoletom);
  // capuz amontoado atrás do pescoço
  v.ell(0, 30, -9, 14, 6, 7, panoMoletom, (x, y, z) => z <= -6);
  for (let x = -12; x <= 12; x++){ const y = 35 - Math.round(x * x / 40); for (let z = -16; z <= -6; z++) if (v.has(x, y, z) && !v.has(x, y + 1, z)) v.set(x, y, z, MOLETOM.punho); }
  // P vermelho aplicado no peito, com a borda mais escura
  const noP = (x, y) => (x >= -6 && x <= -3 && y >= 7 && y <= 21) ||
    ((x / 6.2) ** 2 + ((y - 16.5) / 5) ** 2 <= 1 && !((x / 2.8) ** 2 + ((y - 16.5) / 2) ** 2 <= 1) && x >= -6);
  for (let x = -7; x <= 7; x++) for (let y = 6; y <= 22; y++){
    if (!noP(x, y)) continue;
    const borda = !noP(x + 1, y) || !noP(x - 1, y) || !noP(x, y + 1) || !noP(x, y - 1);
    v.set(x, y, frenteZ(x, y) + 1, borda ? MOLETOM.pBorda : MOLETOM.p);
  }
  // cordão verde-água: laço embaixo do queixo e duas pontas com nó
  const cordao = (x, y, dz = 1, c = MOLETOM.cordao) => { const z = frenteZ(x, y); if (z != null) v.set(x, y, z + dz, c); };
  for (const [x, y] of [[-1, 27], [0, 27], [1, 27], [-2, 28], [2, 28], [-3, 28], [3, 28]]) cordao(x, y, 1, MOLETOM.cordaoE);
  for (let y = 26; y >= 18; y--) cordao(-1 - Math.round((26 - y) * 0.25), y);
  for (let y = 26; y >= 15; y--) cordao(1 + Math.round((26 - y) * 0.3), y);
  for (const [x, y] of [[-3, 17], [-2, 17], [-3, 18], [-2, 18], [3, 14], [4, 14], [3, 15], [4, 15]]) cordao(x, y, 2, MOLETOM.cordaoE);
}
export function vBracoMoletom(){
  const v = new Vox();
  v.ell(0, -7, 0, 5.2, 8.6, 5.2, (x, y, z) => y <= -13 ? MOLETOM.punho : panoMoletom(x, y, z));
  v.ell(0, -16, 0.8, 3.6, 3, 3.6, COR.focinho, (x, y) => y <= -14);
  for (let y = -19; y <= -15; y++) for (let z = -5; z <= 5; z++) v.set(0, y, z, null);
  return v;
}

// o caminhão do Joli Market, o Jaca (014-popo-popi-moram-fazenda.js), o teco-teco, a hélice, a biruta e o hangar da pista (099-modelos-avulsos.js)
export function vCaminhao(cafe, cores){
  const v = new Vox();
  let azul = cafe ? 0xf2a9b8 : 0xa9cff0, azulE = cafe ? 0x8a5a3c : 0x7fb3e0, branco = cafe ? 0xfdf3e6 : 0xfdf8ef;
  const vidro = 0x9fc8e0;
  if (cores) [azul, azulE, branco] = cores;
  if (cafe){
    for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (x * x + z * z <= 17) v.box(12 + x, 25, 8 + z, 12 + x, 31, 8 + z, (X, Y) => Y === 28 ? 0xe0408a : 0xfdf8ef);
    for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++) if (x * x + z * z <= 10) v.set(12 + x, 31, 8 + z, 0x6b4226);
    v.box(17, 26, 8, 18, 26, 8, 0xfdf8ef); v.box(17, 30, 8, 18, 30, 8, 0xfdf8ef); v.box(18, 26, 8, 18, 30, 8, 0xfdf8ef);
  }
  v.box(2, 4, 2, 37, 6, 15, 0x3e3e44);
  for (const wx of [8, 30]) for (const wz of [0, 15]){
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (x * x + y * y <= 10) v.box(wx + x, 3 + y, wz, wx + x, 3 + y, wz + 2, (x * x + y * y <= 2) ? 0xbdbdbd : 0x222226);
  }
  v.box(27, 7, 2, 35, 21, 15, azul); v.box(36, 7, 2, 39, 13, 15, azul);
  v.box(27, 21, 2, 35, 21, 15, azulE);
  v.box(35, 14, 4, 35, 19, 13, vidro);
  for (const z of [2, 15]) v.box(29, 14, z, 34, 19, z, vidro);
  v.box(39, 8, 5, 39, 11, 12, 0x8a8a90);
  v.box(39, 10, 3, 39, 11, 4, 0xfff1a8); v.box(39, 10, 13, 39, 11, 14, 0xfff1a8);
  v.box(39, 6, 2, 40, 7, 15, 0x9a9aa0);
  v.box(1, 7, 1, 26, 24, 16, branco);
  v.box(1, 9, 1, 26, 10, 16, azul); v.box(1, 24, 1, 26, 24, 16, azulE);
  v.box(0, 7, 3, 0, 23, 14, 0xe9e2d4);
  return v;
}
// Jaca: jacarezinho filhote, melhor amigo e sócio do Beto. Verde, barriga clara listrada, olhões no alto da cabeça,
// focinho comprido com sorriso e dentinhos, bochecha rosada, cristas nas costas e no rabo, lenço azul do Joli Market.
// Mesma resolução do Ed e do Beto.
const CJ = { verde: 0x74c45c, verdeE: 0x4f9a3e, barriga: 0xf2ecaa, barrigaL: 0xe0d889, boca: 0x2e5a2a, rosa: 0xf4a3b5, lenco: 0x6aa7da };
export function vJaca(soCabeca){
  const v = new Vox();
  const trasZ = (x, y) => { for (let z = -80; z <= 80; z++) if (v.has(x, y, z)) return z; return null; };
  const frenteZ = (x, y) => { for (let z = 80; z >= -80; z--) if (v.has(x, y, z)) return z; return null; };
  if (!soCabeca){
    v.ell(0, 15, 0, 12.5, 13, 10.5, (x, y, z) => (z > 3 && Math.abs(x) < 9) ? (y % 3 === 0 ? CJ.barrigaL : CJ.barriga) : CJ.verde, (x, y) => y >= 3);
    for (let i = 0; i <= 26; i++){
      const t = i / 26, cx = Math.sin(t * 2.2) * 4, cy = 7 - t * 4, cz = -7 - i, r = 6.5 * (1 - t * 0.8);
      v.ell(cx, cy, cz, r, r * 0.8, 1.2, (x, y) => y < cy - r * 0.35 ? CJ.barriga : CJ.verde, (x, y) => y >= 1);
      if (i % 3 === 1) v.set(Math.round(cx), Math.round(cy + r * 0.8) + 1, Math.round(cz), CJ.verdeE);
    }
    for (let y = 9; y <= 27; y += 3) for (const x of [-2, 2]){ const z = trasZ(x, y); if (z != null) v.set(x, y, z - 1, CJ.verdeE); }
    for (let y = 25; y <= 26; y++) for (let x = -12; x <= 12; x++) for (let z = -11; z <= 11; z++){
      const d = (x / 11.5) ** 2 + (z / 10) ** 2;
      if (d >= 0.55 && d <= 1.08) v.set(x, y, z, CJ.lenco);
    }
    for (let k = 0; k <= 5; k++) for (let x = -(5 - k); x <= 5 - k; x++){ const y = 24 - k, z = frenteZ(x, y); if (z != null) v.set(x, y, z + 1, CJ.lenco); }
    v.set(0, 22, frenteZ(0, 22), COR.letra);
  }
  v.ell(0, 36, 1, 12.5, 10.5, 11.5, CJ.verde);
  v.ell(0, 32, 13, 9.5, 5.2, 10, (x, y) => y < 31 ? CJ.barriga : CJ.verde);
  const aberto = (e) => !v.has(e.x + 1, e.y, e.z) || !v.has(e.x - 1, e.y, e.z) || !v.has(e.x, e.y, e.z + 1);
  for (const e of [...v.m.values()]) if (e.y === 31 && e.z >= 5 && aberto(e)) e.c = CJ.boca;
  for (const z of [12, 16, 20]) for (const lado of [-1, 1]){
    for (let x = lado * 12; x !== 0; x -= lado) if (v.has(x, 30, z)){ v.set(x, 30, z, 0xffffff); break; }
  }
  for (const x of [-2, 2]){ const z = frenteZ(x, 30); if (z != null) v.set(x, 30, z, 0xffffff); }
  for (const x of [-3, 3]){ v.set(x, 37, 20, CJ.verdeE); v.set(x, 37, 21, CJ.verdeE); }
  for (const lado of [-1, 1]) for (let dx = 10; dx <= 11; dx++) for (let dy = 33; dy <= 34; dy++) v.frente(lado * dx, dy, CJ.rosa);
  for (const lado of [-1, 1]){
    const ex = lado * 6;
    v.ell(ex, 45, 4, 4.6, 4.6, 4.4, CJ.verde);
    v.ell(ex, 45.5, 7.5, 3.6, 3.8, 1.8, 0xffffff);
    v.ell(ex, 45, 9, 2, 2.6, 1, COR.olho);
    const hz = frenteZ(ex + 1, 46); if (hz != null) v.set(ex + 1, 46, hz, 0xffffff);
    v.ell(ex, 48.5, 4, 3.8, 1.2, 3.6, CJ.verdeE, (x, y) => y >= 48);
  }
  for (let z = -8; z <= 4; z += 3) v.set(0, Math.round(36 + 10.5 * Math.sqrt(Math.max(0, 1 - ((z - 1) / 11.5) ** 2))) + 1, z, CJ.verdeE);
  return v;
}
export function vBracoJaca(){ const v = new Vox(); v.ell(0, -5.5, 0, 3.3, 6.5, 3.3, CJ.verde); for (const [x, z] of [[-1, 1], [1, 1], [0, 2]]) v.set(x, -12, z, CJ.barriga); return v; }
export function vPeJaca(){ const v = new Vox(); v.ell(0, -4, 1, 4, 4, 5.5, CJ.verde, (x, y) => y >= -7 && y <= -1); for (const x of [-2, 0, 2]) v.box(x, -7, 6, x, -6, 7, CJ.barriga); return v; }
export function vTecoTeco(){
  const v = new Vox();
  const lar = 0xff5500, larE = 0xd84800, branco = 0xfdf8ef, vidro = 0x9fd3f5, cinza = 0x8e99a3;
  v.box(0, 3, -3, 21, 8, 3, (x, y) => y === 5 ? branco : lar);
  for (let i = 0; i <= 8; i++){ const h = Math.round(i * 0.45), w = Math.round(i * 0.3); v.box(-1 - i, 4 + h, -3 + w, -1 - i, 8, 3 - w, lar); }
  v.box(-9, 9, 0, -6, 15, 0, lar); v.box(-9, 13, 0, -7, 15, 0, branco);
  v.box(-9, 8, -8, -5, 8, 8, larE);
  v.box(12, 7, -3, 17, 8, -3, vidro); v.box(12, 7, 3, 17, 8, 3, vidro); v.box(18, 7, -2, 18, 9, 2, vidro);
  v.box(9, 10, -22, 17, 10, 22, (x, y, z) => Math.abs(z) > 18 ? lar : branco); v.box(10, 11, -21, 16, 11, 21, branco);
  for (const l of [-1, 1]) for (let k = 0; k <= 5; k++) v.set(13, 9 - Math.round(k * 0.9), l * (3 + Math.round(k * 1.6)), cinza);
  v.box(22, 3, -3, 24, 8, 3, cinza); v.box(25, 5, -1, 25, 6, 0, 0x4a4a4e);
  for (const z of [-5, 4]){ v.box(15, 0, z, 17, 2, z + 1, 0x2d2a2a); v.box(16, 2, z < 0 ? z + 1 : z, 16, 3, z < 0 ? -3 : 3, cinza); }
  v.box(-8, 1, 0, -8, 3, 0, 0x2d2a2a);
  return v;
}
export function vHelice(){ const v = new Vox(); v.box(0, -6, 0, 0, 6, 0, 0x5e5e64); v.box(0, -6, -1, 0, -5, 1, 0x5e5e64); v.box(0, 5, -1, 0, 6, 1, 0x5e5e64); return v; }
export function vBiruta(){
  const v = new Vox();
  v.box(7, 0, 7, 8, 18, 8, 0xc4ccd3);
  for (let i = 0; i <= 9; i++){ const r = 2.2 - i * 0.14; for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) if (y * y + z * z <= r * r) v.set(9 + i, 16 + y, 7 + z, Math.floor(i / 2) % 2 ? 0xffffff : 0xff5500); }
  return v;
}
export function vHangar(){
  const v = new Vox();
  v.box(0, 0, 0, 31, 0, 23, 0xa9a196);
  for (let x = 0; x <= 31; x++) for (let z = 1; z <= 22; z++){ const h = Math.round(13 * Math.sqrt(Math.max(0, 1 - ((z - 11.5) / 11.5) ** 2))); v.box(x, 1, z, x, 1 + h, z, (X, Y) => (X % 4 === 0 ? 0x9aa3ad : 0xb7c0c8)); }
  v.box(31, 1, 5, 31, 9, 18, 0x4a4a4e); v.box(31, 6, 10, 31, 6, 13, 0xff5500);
  return v;
}

// ----- a composteira das Minhoquinhas (127-composteira-minhoquinhas.js do jogo de hoje)
/** a minhoca rosada em pé: corpo de 2 × 2, cabeça de 3 × 3 com olhinhos e boquinha (1/16) */
export function vMinhoca(){
  const v = new Vox(), P = 0xf2a3b5, P2 = 0xea8ea6, CL = 0xf9cdd6;
  const dx = y => Math.round(Math.sin(y * 0.75) * 1.4);
  for (let y = 0; y <= 6; y++){ const x = dx(y); v.box(x - 1, y, -1, x, y, 0, y === 4 || y === 5 ? CL : (y % 2 ? P2 : P)); }
  const hx = dx(6);
  v.box(hx - 1, 7, -1, hx + 1, 9, 1, (x, y, z) => y === 9 && z < 1 ? P2 : P);
  v.set(hx - 1, 8, 1, 0x1a1414); v.set(hx + 1, 8, 1, 0x1a1414);
  v.set(hx - 1, 9, 1, 0xffffff); v.set(hx + 1, 9, 1, 0xffffff);
  v.set(hx - 1, 7, 1, 0xf08aa0); v.set(hx + 1, 7, 1, 0xf08aa0);
  v.set(hx, 7, 1, 0xb5546f);
  return v;
}
/** o rosto da caixa de diálogo e do caderno: a cabeça grande saindo da terra */
export function vRostoMinhoca(){
  const v = new Vox(), P = 0xf2a3b5;
  v.box(-8, -4, -5, 8, 0, 5, (x, y, z) => hash(x, y, z) < 0.3 ? 0x5b3a25 : 0x7a4e2e);
  v.ell(0, 5, 0, 6.2, 5.6, 5, (x, y) => y >= 9 ? 0xea8ea6 : P);
  v.box(-1, 3, 4, 1, 3, 5, 0xf9cdd6);
  for (const s of [-1, 1]){
    v.box(s * 3 - 1, 5, 4, s * 3, 8, 5, 0xffffff);
    v.box(s * 3 - (s > 0 ? 1 : 0), 5, 4, s * 3 - (s > 0 ? 1 : 0), 7, 5, 0x1a1414);
    v.box(s * 4 - (s > 0 ? 1 : 0), 4, 4, s * 4 - (s > 0 ? 1 : 0), 4, 5, 0xf08aa0);
  }
  v.box(-1, 2, 4, 1, 2, 5, 0xb5546f);
  v.set(-2, 3, 4, 0xb5546f); v.set(2, 3, 4, 0xb5546f);
  return v;
}
/** a caixa de madeira de 2 × 2 ladrilhos (1/8) com terra escura, restos por cima e, no ícone, duas Minhoquinhas */
export function vComposteira(icone){
  const v = new Vox(), M1 = 0x9c6a40, M2 = 0xb07a4a, MD = 0x7a4e2e;
  v.box(0, 0, 0, 15, 0, 15, MD);
  for (let y = 1; y <= 6; y++){
    const c = y % 2 ? M1 : M2;
    v.box(0, y, 0, 15, y, 0, c); v.box(0, y, 15, 15, y, 15, c); v.box(0, y, 0, 0, y, 15, c); v.box(15, y, 0, 15, y, 15, c);
  }
  for (const [x, z] of [[0, 0], [14, 0], [0, 14], [14, 14]]){ v.box(x, 1, z, x + 1, 7, z + 1, MD); v.box(x, 8, z, x + 1, 8, z + 1, M2); }
  v.box(1, 1, 1, 14, 5, 14, (x, y, z) => { const r = hash(x, y, z); return r < 0.2 ? 0x3a2416 : r < 0.55 ? 0x4a2f1e : 0x5b3a25; });
  const sobras = [0x6cbf47, 0xe2442f, 0xf08a2c, 0xf5d142, 0x8ad560];
  for (let x = 2; x <= 13; x++) for (let z = 2; z <= 13; z++) if (hash(x, 6, z) < 0.09) v.set(x, 6, z, sobras[Math.floor(hash(z, 9, x) * sobras.length)]);
  if (icone){ v.box(2, 7, 9, 3, 9, 10, 0xf2a3b5); v.box(10, 7, 4, 11, 10, 5, 0xf2a3b5); v.set(2, 9, 11, 0x1a1414); v.set(3, 9, 11, 0x1a1414); }
  return v;
}

// ----- o cavalinho de mola (081-parquinho.js do jogo de hoje): a base em 1/16 a partir do canto, e o cavalinho à parte,
// com o zero no meio, preso na mola no pivô CAVALINHO.pivo (em cubinhos da base)
export const CAVALINHO = { pivo: [8, 7, 8], assento: [0, 6, -3.6] };
const areiaParque = (v, r) => { for (let x = 0; x < 16; x++) for (let z = 0; z < 16; z++) if (Math.hypot(x - 7.5, z - 7.5) <= r) v.set(x, 0, z, hash(x, 3, z) < 0.3 ? 0xd9bf86 : 0xe8d29a); };
/** a mola vermelha fincada na areia */
export function vCavalinhoBase(){
  const v = new Vox(); areiaParque(v, 5.4);
  v.box(5, 1, 5, 10, 1, 10, 0x8a8e94);
  for (let y = 2; y <= 6; y++) for (let x = 6; x <= 9; x++) for (let z = 6; z <= 9; z++) if (x === 6 || x === 9 || z === 6 || z === 9) v.set(x, y, z, y % 2 ? 0xe2403a : 0xb52f2a);
  return v;
}
/** o cavalinho amarelo de crina vermelha, comprido e baixinho, com as alças na cabeça */
export function vCavalinho(){
  const v = new Vox(), corpo = 0xffd23f, crina = 0xe2403a;
  v.ell(0, 3, -1, 2.4, 2.4, 5.6, corpo, (x, y) => y >= 1);
  v.ell(0, 6, 4.8, 1.6, 2.6, 1.6, corpo);
  v.ell(0, 8.5, 6.4, 1.8, 1.8, 2.4, corpo);
  v.ell(0, 8, 8.6, 1.4, 1.3, 1, 0xfff1c9);
  for (const s of [-1, 1]){ v.set(s * 2, 9, 6.6, 0x222222); v.box(s, 10, 5.5, s, 11, 5.5, corpo); v.box(s * 2, 1, 2, s * 2, 1, 3, 0xc99a2a); v.box(s * 2, 1, -5, s * 2, 1, -4, 0xc99a2a); }
  v.box(0, 7, 3.6, 0, 11, 4.4, crina); v.box(0, 2, -7, 0, 4, -8, crina);
  for (const s of [-1, 1]) v.box(s * 2, 6, 4, s * 4, 6, 4, 0xcfd2d6), v.set(s * 4, 6, 4, 0x3a6ea5);
  v.box(-2, 5, -5, 2, 5, -2, 0x4fb4e8);
  return v;
}

/** a pérgola florida (080-enfeites-novos.js do jogo de hoje): quatro colunas brancas, as vigas e a trepadeira com flores por cima e subindo pelas colunas (1/16) */
export function vPergola(){
  const v = new Vox(), branco = 0xf3ece0, cores = [0xf05d7e, 0xb48be0, 0xffd34d];
  for (const [x, z] of [[2, 2], [13, 2], [2, 13], [13, 13]]) v.box(x, 0, z, x, 15, z, branco);
  for (const z of [2, 13]) v.box(1, 16, z, 14, 16, z, branco);
  for (let x = 1; x <= 14; x += 2) v.box(x, 17, 1, x, 17, 14, branco);
  for (let x = 1; x <= 14; x++) for (let z = 1; z <= 14; z++){ const h = hash(x, 18, z); if (h < 0.55) v.set(x, 18, z, h < 0.12 ? cores[Math.floor(hash(z, 2, x) * 3)] : h < 0.35 ? 0x4f9a3d : 0x3f8a33); }
  for (const [x, z] of [[2, 2], [13, 2], [2, 13], [13, 13]]) for (let y = 3; y <= 15; y++){ const h = hash(x, y, z); if (h < 0.6){ v.set(x + (x < 8 ? 1 : -1) * (h < 0.3 ? 1 : 0), y, z + (z < 8 ? 1 : -1) * (h >= 0.3 ? 1 : 0), h < 0.1 ? cores[Math.floor(hash(y, 4, x) * 3)] : 0x4f9a3d); } }
  return v;
}

// o balanço de pneu (080-enfeites-novos.js do jogo de hoje): árvore com um galho comprido; o pneu, as cordas e o gancho
// são uma malha à parte (vPneuBalanco), que balança em volta do gancho (BALANCO.pivo). O galho é alto e a corda é
// comprida para caber sentado no pneu até o Dani, o maior (na v1 o Lucas pediu: o Ed não cabia)
export const BALANCO = { pivo: [10.5, 28, 7.5], corda: 22, amp: 0.08, ampSentado: 0.3, vel: 2.2 };
export function vBalanco(){
  const v = new Vox(), tronco = (x, y, z) => hash(x, y, z) < 0.25 ? 0x6a4428 : 0x7a5232;
  v.box(1, 0, 6, 3, 31, 9, tronco); v.box(0, 0, 5, 4, 0, 10, 0x6a4428);
  v.box(3, 28, 7, 12, 29, 8, tronco);
  v.ell(4, 34, 7.5, 6, 4, 6, (x, y, z) => [0x4f9a3d, 0x3f8a33, 0x5aa847][Math.floor(hash(x, y, z) * 3)]);
  v.ell(10, 32, 7.5, 3.5, 2.5, 4, (x, y, z) => [0x4f9a3d, 0x3f8a33, 0x5aa847][Math.floor(hash(z, y, x) * 3)]);
  return v;
}
/** o pneu deitado, pendurado por três cordas que se juntam no gancho; a origem é o gancho */
export function vPneuBalanco(){
  const v = new Vox(), L = BALANCO.corda;
  for (let x = -5; x <= 5; x++) for (let z = -5; z <= 5; z++){ const d = Math.hypot(x, z); if (d <= 5.2 && d >= 2.4) v.box(x, -L - 1, z, x, -L, z, d > 4.4 ? 0x2a2a2e : 0x3a3a3e); }
  for (const a of [0, 2.1, 4.2]){ const ex = Math.cos(a) * 3.8, ez = Math.sin(a) * 3.8; for (let k = 0; k <= L; k++) v.set(Math.round(ex * k / L), -k, Math.round(ez * k / L), 0xd9c49a); }
  v.set(0, 0, 0, 0x6a6e74);
  return v;
}

// o torrador de café (vTorrador de 079-creditos.js): a casa de tijolo com o tambor de cobre do lado de fora e a chaminé;
// 2 × 3, com o tambor na frente
export function vTorrador(){
  const v = new Vox();
  v.box(1, 0, 2, 14, 8, 13, (x, y) => y === 0 ? 0xa9a196 : (x % 3 === 0 ? 0x7a4a2a : 0x8a5a3c));
  telhado(v, 1, 14, 2, 13, 9, 0x5f4d47, 0x6e5a53, 0x8a5a3c);
  v.box(6, 1, 14, 9, 6, 14, 0x5a3a2c); v.box(6, 1, 13, 9, 6, 13, 0x5a3a2c);
  for (let x = 0; x <= 5; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) if (y * y + z * z <= 9) v.set(x + 9, y + 5, z + 15 + 2, (y * y + z * z >= 6) ? 0xb87333 : 0x8a5226);
  v.box(10, 1, 16, 13, 1, 18, 0x555555);
  v.box(3, 9, 4, 4, 20, 5, 0x8e99a3); v.box(2, 20, 3, 5, 20, 6, 0x6e7880);
  return v;
}
// a gangorra (081-parquinho.js): o suporte azul com o eixo e a tábua vermelha com os assentos e as alças amarelas; a
// tábua é uma malha à parte, que gira no eixo (GANGORRA.pivo); os assentos ficam nas pontas dela
export const GANGORRA = { pivo: [8, 6, 8], assentos: [[-6, 2, 0], [6, 2, 0]], escala: 1.25 / 16 };
export function vGangorraBase(){
  const v = new Vox(); areiaParque(v, 6.2);
  for (const z of [5, 10]){ v.box(7, 1, z, 8, 5, z, 0x3a6ea5); v.box(6, 1, z, 9, 1, z, 0x2e5a88); }
  v.box(7, 5, 5, 8, 5, 10, 0x8a8e94);
  return v;
}
export function vGangorraTabua(){
  const v = new Vox(), madeira = (x, y, z) => hash(x, y, z) < 0.3 ? 0xc8433a : 0xe2403a;
  v.box(-7, 0, -1, 7, 0, 1, madeira);
  for (const s of [-1, 1]){ v.box(s * 5, 1, -1, s * 7, 1, 1, 0x4fb4e8); v.box(s * 4, 1, 0, s * 4, 3, 0, 0xffd23f); v.box(s * 4, 3, -2, s * 4, 3, 2, 0xffd23f); }
  return v;
}

// as árvores nativas da mata (vNativa de 012-trajes.js do jogo de hoje), 1/8: o cacau nasce direto no tronco; a seringueira
// tem o tronco claro com o corte em diagonal e a canequinha que recolhe o látex
export function vNativa(tipo, comFruta){
  const v = new Vox(), cor = (x, y, z) => [0x2f7a3a, 0x276b33, 0x3c8f45][Math.floor(hash(x, y, z) * 3)];
  if (tipo === 'cacaueiro'){
    v.box(3, 0, 3, 4, 7, 4, 0x7a5a3a);
    v.ell(3.5, 9.6, 3.5, 3.8, 2.8, 3.8, cor);
    for (const [x, y, z] of [[2, 2, 3], [5, 4, 4], [3, 3, 5], [4, 5, 2], [2, 5, 4], [5, 2, 3]]) v.box(x, y, z, x, y + 1, z, comFruta ? (y % 2 ? 0xe8a32c : 0xd9802a) : 0xa8c85a);
  } else {
    v.box(3, 0, 3, 4, 10, 4, 0xcbb898);
    v.ell(3.5, 12.6, 3.5, 3, 2.8, 3, cor);
    for (const [x, y] of [[3, 6], [4, 5], [3, 4], [4, 3]]) v.set(x, y, 4, 0x8a6a4a);
    v.box(3, 1, 5, 4, 2, 5, 0xb0683a);
    if (comFruta) v.box(3, 2, 5, 4, 2, 5, 0xfff7ee);
  }
  return v;
}
// o comedouro de passarinho (081-parquinho.js): poste, a bandejinha com sementes e o telhadinho vermelho, alto para o
// passarinho caber embaixo; o tucano e o papagaio pousam na beira da bandeja (COMEDOURO.poleiro), 1/16
export const COMEDOURO = { poleiro: [[7.5, 14, 4.2], [4.2, 14, 7.5], [10.8, 14, 7.5]] };
export function vComedouro(){
  const v = new Vox(), madeira = 0xa47448;
  v.box(7, 0, 7, 8, 12, 8, 0x8a5a36); v.box(6, 0, 6, 9, 0, 9, 0x6a4a2c);
  v.box(4, 13, 4, 11, 13, 11, madeira);
  for (let x = 4; x <= 11; x++) for (const z of [4, 11]) v.set(x, 14, z, madeira);
  for (let z = 5; z <= 10; z++) for (const x of [4, 11]) v.set(x, 14, z, madeira);
  for (let x = 5; x <= 10; x++) for (let z = 5; z <= 10; z++) if (hash(x, 14, z) < 0.6) v.set(x, 14, z, [0xe8c56a, 0xc99a4a, 0x8a5a36][Math.floor(hash(z, 1, x) * 3)]);
  for (const [x, z] of [[5, 5], [10, 5], [5, 10], [10, 10]]) v.box(x, 14, z, x, 21, z, madeira);
  for (let i = 0; i <= 3; i++){ const y = 22 + i, c = i % 2 ? 0xc8433a : 0xd8544a; v.box(3 + i, y, 3, 3 + i, y, 12, c); v.box(12 - i, y, 3, 12 - i, y, 12, c); }
  v.box(7, 26, 3, 8, 26, 12, 0xa8332a);
  return v;
}
// as malas de viagem do Milton (vMalasViagem de 143-enfeites-viagem.js): três malas empilhadas, com as tiras de couro, os
// adesivos de viagem e o chapéu de palha em cima; centradas na origem, 1/16
export function vMalasViagem(){
  const v = new Vox(), escura = c => { const r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255; return (Math.round(r * 0.8) << 16) | (Math.round(g * 0.8) << 8) | Math.round(b * 0.8); };
  const mala = (x0, y0, z0, x1, y1, z1, cor, faixa) => {
    v.box(x0, y0, z0, x1, y1, z1, (x, y, z) => (x === x0 || x === x1) && (z === z0 || z === z1) ? escura(cor) : cor);
    for (const fx of [x0 + 2, x1 - 2]) for (let y = y0; y <= y1; y++){ v.set(fx, y, z0, faixa); v.set(fx, y, z1, faixa); }
    const mx = (x0 + x1) >> 1; v.box(mx - 1, y1 + 1, (z0 + z1) >> 1, mx + 1, y1 + 2, (z0 + z1) >> 1, 0x3b2a20); v.set(mx, y1 + 1, (z0 + z1) >> 1, null);
  };
  mala(-6, 0, -4, 6, 4, 4, 0x8a5a32, 0x5a3820);
  mala(-5, 5, -3, 4, 8, 3, 0x3a7fc8, 0x2a5a8a);
  mala(-4, 9, -2, 2, 11, 2, 0xd8402a, 0x8a2a1a);
  for (const [x, y, z, c] of [[-3, 2, 5, 0xf2c230], [3, 1, 5, 0x5ab84a], [0, 3, 5, 0xffffff], [-2, 6, 4, 0xf27fa4], [2, 7, 4, 0xf2c230], [-1, 10, 3, 0x6fbfee]])
    v.box(x, y, z, x + 1, y + 1, z, c);
  v.ell(-1, 12, 0, 4, 0.6, 4, 0xe2c27a); v.ell(-1, 13, 0, 2.4, 1.6, 2.4, (x, y) => y === 13 ? 0xc8303a : 0xe2c27a, (x, y) => y >= 12);
  return v;
}
// a placa de madeira (vPlaca de 012-trajes.js): o poste e a tábua clara, onde vai o texto; 1/16, de frente para +z
export function vPlaca(){ const v = new Vox(); v.box(7, 0, 7, 8, 11, 8, 0x8a5a36); v.box(1, 8, 7, 14, 14, 8, 0xf3e3c3); v.box(1, 8, 7, 14, 8, 8, 0xc99a66); v.box(1, 14, 7, 14, 14, 8, 0xc99a66); return v; }
