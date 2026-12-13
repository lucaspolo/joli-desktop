// Os bonecos da fazenda viva, copiados do jogo de hoje sem mudança: a Luma (015), o galo e o pintinho (012), o disco e o
// ETzinho (018), a mesa do cafezinho (099), os veículos do trânsito (012), o beija-flor e os bichos da mata (026 a 028).
import * as THREE from 'three';
import { Vox, hash } from './voxels.js';
import { COR, MOLETOM } from './modelos.js';
function olhoBicho(v, x, y, c, brilho){ x = Math.round(x); y = Math.round(y); for (let z = 40; z >= -40; z--) if (v.has(x, y, z)){ v.set(x, y, z + 1, c); if (brilho) v.set(x, y + 1, z + 1, brilho); return; } }
function galhoBicho(v){ for (let x = -7; x <= 7; x++) v.ell(x, 1, 0, 0.6, 1.1, 1.1, 0x7a5232); v.set(5, 2, 1, 0x6cbf47); v.set(-6, 2, -1, 0x6cbf47); }
export const CL = { pelo: 0xe39a4c, claro: 0xf0b268, escuro: 0xc97c38, creme: 0xfbe7cc, creme2: 0xf3d5ae, focinho: 0xf8e2c6, nariz: 0x2e2220, narizBrilho: 0x6a5450, olho: 0x1a1414, orelha: 0xf4b2a2, coracao: 0xff7ac8, boca: 0x5a2c24, bola: 0x8b4fd6, bola2: 0xb98cf2 };
export const LUMA = { escala: 0.8, quadril: [0, 13, -7], pescoco: [0, 26, 8], rabo: [0, 23, -9], pernas: [[-4.5, 6], [4.5, 6], [-4.5, -7], [4.5, -7]] };
export const peloLuma = (x, y, z) => hash(x, Math.floor(y / 3), z) > 0.86 ? CL.claro : CL.pelo;
export function tufosLuma(v, cx, cy, cz, sel, chance, cor){
  for (const e of [...v.m.values()]){
    if (!sel(e)) continue;
    const dx = e.x - cx, dy = e.y - cy, dz = e.z - cz, n = Math.hypot(dx, dy, dz) || 1;
    const nx = Math.round(e.x + dx / n * 1.5), ny = Math.round(e.y + dy / n * 1.5), nz = Math.round(e.z + dz / n * 1.5);
    if (!v.has(nx, ny, nz) && hash(e.x * 3 + 1, e.y * 5, e.z * 7) < chance) v.set(nx, ny, nz, cor || e.c);
  }
}
export function vLumaTronco(){
  const v = new Vox();
  // corpo comprido e baixinho, com a barriga creme
  v.ell(0, 18, 0, 8, 7.5, 11, (x, y, z) => y < 13 ? CL.creme2 : peloLuma(x, y, z));
  // ancas fofas atrás, com o pelo comprido das coxas
  for (const lado of [-1, 1]) v.ell(lado * 5, 15, -7, 4.5, 6, 5, (x, y, z) => y < 11 ? CL.creme : peloLuma(x, y, z));
  // juba no pescoço e no peito; o peito é creme, como nas fotos
  const peito = (x, y, z) => z > 9 && Math.abs(x) < 6 && y < 26 ? CL.creme : peloLuma(x, y, z);
  v.ell(0, 22, 7, 10.5, 9.5, 7.5, peito);
  // a juba cai em franja embaixo do peito
  tufosLuma(v, 0, 22, 7, e => e.y < 18 && e.z > 6, 0.5);
  return v;
}
export function vLumaPerna(frente){
  const v = new Vox();
  // perninha fina; o topo entra no corpo para esconder a junta
  v.ell(0, -4.5, 0, 2.4, 8.5, 2.4, peloLuma);
  if (!frente) v.ell(0, -1, -0.5, 2.8, 4.5, 3.2, peloLuma);
  // franja de pelo comprido atrás da perna
  for (let y = -9; y <= -2; y++) for (const x of [-1, 0, 1]) if (hash(x, y, frente ? 3 : 9) > 0.35) v.set(x, y, -2, y < -5 ? CL.creme : CL.claro);
  // patinha creme, um pouco para a frente
  v.ell(0, -12, 0.8, 2.5, 1.6, 3, CL.creme2, (x, y) => y >= -13);
  return v;
}
export function vLumaCabeca(dormindo){
  const v = new Vox();
  const frenteZ = (x, y) => { for (let z = 60; z >= -60; z--) if (v.has(x, y, z)) return z; return null; };
  // cabeça de maçã, grande para o corpo, com as bochechas fofas abertas para os lados
  v.ell(0, 10, 4, 11.5, 10.5, 10, peloLuma);
  for (const lado of [-1, 1]) v.ell(lado * 9.5, 6, 4, 4, 4.5, 5, peloLuma);
  tufosLuma(v, 0, 8, 4, e => Math.abs(e.x) > 10 && e.y < 9, 0.4);
  // focinho curto e creme, com o nariz escuro na ponta
  v.ell(0, 6, 13, 4.8, 3.8, 3.8, CL.focinho);
  v.ell(0, 7.6, 16.6, 2, 1.4, 1, CL.nariz);
  v.set(0, 9, frenteZ(0, 9), CL.narizBrilho);
  // boquinha
  for (const [x, y] of [[0, 5], [-1, 4], [1, 4]]) v.frente(x, y, CL.boca);
  // olhos grandes e redondos, saltados, com brilho; dormindo, as pálpebras de pelo com um risquinho curvo embaixo
  for (const lado of [-1, 1]){
    const ex = lado * 5, ey = 12;
    for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++){
      if (dx * dx / 3.4 + dy * dy / 4.6 > 1) continue;
      const risco = dy === (Math.abs(dx) === 2 ? 0 : -1);
      const z = frenteZ(ex + dx, ey + dy); v.set(ex + dx, ey + dy, z + 1, !dormindo || risco ? CL.olho : CL.pelo);
    }
    if (!dormindo) v.set(ex + 1, ey + 1, frenteZ(ex + 1, ey + 1), 0xffffff);
  }
  // coraçãozinho rosa na testa
  for (const [x, y] of [[-2, 17], [-1, 17], [1, 17], [2, 17], [-2, 16], [-1, 16], [0, 16], [1, 16], [2, 16], [-1, 15], [0, 15], [1, 15], [0, 14]]){ const z = frenteZ(x, y); v.set(x, y, z + 1, CL.coracao); }
  // orelhonas em pé, abertas para os lados, com o dentro rosa e franja de pelo na borda de fora
  for (const lado of [-1, 1]){
    const H = 13;
    for (let k = 0; k <= H; k++){
      const t = k / H, y = 16 + k, cx = 6 + t * 6.5, w = 4.6 * (1 - t) + 0.6;
      for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++){
        const dentro = t < 0.82 && x > cx - w + 1 && x < cx + w - 1;
        v.set(lado * x, y, 1, peloLuma(lado * x, y, 1)); v.set(lado * x, y, 2, peloLuma(lado * x, y, 2));
        v.set(lado * x, y, 3, dentro ? (t < 0.15 ? CL.creme : CL.orelha) : peloLuma(lado * x, y, 3));
      }
      const xf = Math.round(cx + w) + 1;
      if (t > 0.1 && t < 0.9 && hash(lado, y, 4) > 0.35) for (let z = 1; z <= 2; z++) v.set(lado * xf, y, z, t > 0.5 ? CL.claro : CL.creme);
    }
  }
  return v;
}
export function vLumaRabo(){
  const v = new Vox();
  // rabo de pluma que sobe e se enrola por cima das costas, creme por baixo e na ponta
  let y = 0, z = 0;
  const N = 15;
  for (let i = 0; i <= N; i++){
    const t = i / N, a = Math.PI * (0.42 + 0.72 * t);
    y += Math.sin(a) * 1.25; z -= Math.cos(a) * 1.25;
    const r = 1.8 + 2.8 * Math.sin(Math.PI * Math.min(1, t * 1.1)), cy = y;
    v.ell(0, y, z, r * 1.1, r, r, (X, Y, Z) => t > 0.85 ? CL.claro : Y < cy - r * 0.35 ? CL.creme : peloLuma(X, Y, Z));
  }
  tufosLuma(v, 0, 6, -2, e => e.y > 4, 0.12);
  return v;
}
export function vBolinha(cor = CL.bola, cor2 = CL.bola2){
  const v = new Vox();
  v.ell(0, 4.9, 0, 4.9, 4.9, 4.9, (x, y, z) => Math.abs((y - 4.9) - Math.sin(2 * Math.atan2(z, x)) * 2.2) < 0.8 ? cor2 : cor);
  return v;
}
export function vOsso(){
  const v = new Vox(), c = (x, y, z) => hash(x, y, z) < 0.5 ? 0xf5ecd6 : 0xe8dcc0;
  v.box(-5, 0, -1, 5, 1, 0, c);
  for (const x of [-6, 6]) for (const z of [-2, 1]) v.ell(x, 0.5, z, 1.3, 1.2, 1.3, c);
  return v;
}
export function vBiscoito(){
  const v = new Vox();
  for (let x = -3; x <= 3; x++) for (let z = -3; z <= 3; z++){ const d = x * x + z * z; if (d > 10) continue; v.box(x, 0, z, x, 1, z, hash(x, 1, z) < 0.16 ? 0x6b3b22 : d > 6 ? 0xc98a44 : 0xd9a25a); }
  return v;
}
export function vGalo(parte){
  const P = { corpo: new Vox(), cabeca: new Vox(), asaE: new Vox(), asaD: new Vox() }, v = P.corpo, h = P.cabeca;
  const preto = 0x26262b, telha = 0xb5482a, telhaEsc = 0x8a3422, ouro = 0xe8902a, ouroClaro = 0xf2b04a, verde = 0x1f3a32, brilho = 0x2f5a48, crista = 0xe3423b, bico = 0xf2b43a;
  // pernas mais compridas, com o esporão para trás
  for (const x of [-1, 1]){ v.box(x, 0, 0, x, 2, 0, bico); v.box(x, 0, 1, x, 0, 2, bico); v.set(x, 0, -1, bico); v.set(x, 1, -1, 0xd9902a); }
  v.ell(0, 6.5, -0.5, 3.6, 3.4, 4.4, (x, y, z) => z >= 1 && y <= 7 ? preto : y >= 8 ? telha : telhaEsc);
  // asas: telha com a faixa preta embaixo
  P.asaE.ell(-3.6, 6.5, -0.5, 0.9, 2.2, 2.8, (xx, y) => y <= 5 ? preto : telhaEsc);
  P.asaD.ell(3.6, 6.5, -0.5, 0.9, 2.2, 2.8, (xx, y) => y <= 5 ? preto : telhaEsc);
  // pescoço dourado cobrindo o alto das costas, e a cabeça
  v.ell(0, 9.5, 1.8, 2.5, 2.6, 2.3, (x, y, z) => y >= 10 || z >= 3 ? ouro : ouroClaro);
  h.ell(0, 12, 3.2, 2, 2, 2, ouro);
  // crista de cinco pontas, do bico até a nuca
  h.box(0, 14, 1, 0, 14, 5, crista);
  for (const [z, a] of [[1, 15], [2, 16], [3, 17], [4, 16], [5, 15]]) h.box(0, 15, z, 0, a, z, crista);
  h.box(0, 12, 5, 0, 12, 6, bico); h.set(0, 11, 5, bico);
  h.box(0, 9, 5, 0, 10, 5, crista); h.set(0, 10, 4, crista);
  h.set(-2, 12, 4, COR.olho); h.set(2, 12, 4, COR.olho); h.set(-2, 11, 4, crista); h.set(2, 11, 4, crista);
  // rabo: o tufo escuro na base, as penas de sela cor de telha por cima e três foices que sobem e caem para trás,
  // a do meio mais comprida, com a beirada de cima mais clara, como o brilho das penas
  v.box(-1, 7, -6, 1, 10, -5, verde); v.box(-1, 8, -5, 1, 9, -4, telha); v.set(0, 10, -4, telha);
  const foice = (x, pts) => pts.forEach(([z, y], i) => { v.set(x, y, z, brilho); v.set(x, y - 1, z, verde); if (i < 3) v.set(x, y - 2, z, verde); });
  foice(0, [[-6, 12], [-6, 13], [-7, 14], [-7, 15], [-8, 16], [-9, 16], [-10, 15], [-10, 14], [-11, 13], [-11, 12], [-12, 11], [-12, 10]]);
  for (const x of [-1, 1]) foice(x, [[-6, 11], [-7, 12], [-7, 13], [-8, 14], [-9, 14], [-10, 13], [-10, 12], [-11, 11], [-11, 10]]);
  for (const k of ['cabeca', 'asaE', 'asaD']) for (const e of P[k].m.values()) v.set(e.x, e.y, e.z, null);
  if (parte) return P[parte];
  const tudo = new Vox();
  for (const k of ['corpo', 'asaE', 'asaD', 'cabeca']) for (const e of P[k].m.values()) tudo.set(e.x, e.y, e.z, e.c);
  return tudo;
}
export function vPintinho(){
  const v = new Vox(), amarelo = 0xffd84a, amareloE = 0xf2c230, laranja = 0xf2a43a;
  for (const x of [-1, 1]){ v.set(x, 0, 0, laranja); v.set(x, 0, 1, laranja); }
  v.ell(0, 2.6, -0.2, 2.1, 1.9, 2.3, amarelo);
  v.ell(-2, 2.6, -0.4, 0.6, 1.1, 1.4, amareloE); v.ell(2, 2.6, -0.4, 0.6, 1.1, 1.4, amareloE);
  v.ell(0, 5, 1, 1.6, 1.6, 1.6, amarelo);
  v.set(0, 7, 1, amareloE); v.set(0, 7, 0, amareloE); v.set(0, 8, 0, amareloE);
  v.set(0, 5, 3, laranja); v.set(0, 4, 3, laranja);
  v.set(-1, 6, 2, COR.olho); v.set(1, 6, 2, COR.olho);
  v.set(0, 2, -3, amareloE);
  return v;
}
export const CDV = { casco: 0xd6dde4, cascoE: 0xb4bfca, borda: 0x7c8fa3, topo: 0xeef2f5, janela: 0x8fe0ff, base: 0xfff3a0, vidro: 0x9fe3ff, et: 0x7ed957, etE: 0x5cb83c, olho: 0x1a1414, antena: 0xff7ac8, luzes: [0xffd84d, 0xff7ac8, 0x6fe3ff] };
export const DISCO = { luzes: 12, borda: 24.5, domo: 12 };
export function vDiscoCasco(){
  const v = new Vox();
  const disco = (y, r, c) => { for (let x = -Math.ceil(r); x <= Math.ceil(r); x++) for (let z = -Math.ceil(r); z <= Math.ceil(r); z++) if (x * x + z * z <= r * r) v.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c); };
  // embaixo, um prato raso que abre até a borda, com anéis um pouco mais escuros
  v.ell(0, 6, 0, 23.5, 7, 23.5, (x, y, z) => Math.round(Math.hypot(x, z)) % 4 === 0 ? CDV.cascoE : CDV.casco, (x, y) => y >= 0 && y <= 5);
  // a base no meio, que acende
  disco(0, 6, CDV.base);
  // a borda larga das luzes
  for (let y = 6; y <= 7; y++) disco(y, DISCO.borda, CDV.borda);
  // em cima, o casco convexo até o aro do domo
  v.ell(0, 7, 0, 23, 6, 23, CDV.topo, (x, y) => y >= 8 && y < DISCO.domo);
  for (let x = -13; x <= 13; x++) for (let z = -13; z <= 13; z++){ const d = Math.hypot(x, z); if (d >= 10.5 && d <= 12.8) v.set(x, DISCO.domo, z, CDV.borda); }
  // janelinhas redondas em volta do casco de cima
  for (let k = 0; k < 8; k++){
    const a = (k + 0.5) * Math.PI / 4, ex = Math.cos(a), ez = Math.sin(a);
    for (const y of [9, 10]) for (const dl of [-0.5, 0.5]) for (let r = 24; r > 5; r -= 0.5){
      const px = Math.round(ex * r - ez * dl), pz = Math.round(ez * r + ex * dl);
      if (v.has(px, y, pz)){ v.set(px, y, pz, CDV.janela); break; }
    }
  }
  return v;
}
export function vDiscoDomo(){ const v = new Vox(); v.ell(0, DISCO.domo, 0, 10.5, 10, 10.5, CDV.vidro, (x, y) => y > DISCO.domo); return v; }
export function vDiscoEt(){
  const v = new Vox();
  v.ell(0, 3, 0, 2.6, 3, 2.2, CDV.et);
  for (const lado of [-1, 1]) v.ell(lado * 3.2, 3.5, 0.8, 1, 2.4, 1, CDV.etE);
  v.ell(0, 9, 0, 4.4, 3.8, 3.8, CDV.et);
  const frenteZ = (x, y) => { for (let z = 20; z >= -20; z--) if (v.has(x, y, z)) return z; return null; };
  for (const lado of [-1, 1]){
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, -1], [lado, 1]]){ const x = lado * 2 + dx * lado, y = 9 + dy, z = frenteZ(x, y); v.set(x, y, z + 1, CDV.olho); }
    v.set(lado * 2, 10, frenteZ(lado * 2, 10), 0xffffff);
    v.box(lado * 2, 12, 0, lado * 2, 15, 0, CDV.etE);
    v.ell(lado * 2.5, 16, 0, 1.2, 1.2, 1.2, CDV.antena);
  }
  for (const x of [-1, 0, 1]) v.frente(x, x ? 7 : 6, 0x2e5a2a);
  return v;
}
export function vMesaCafe(){
  const v = new Vox();
  v.box(-10, 8, -10, 10, 9, 10, 0xc98a52); v.box(-10, 10, -10, 10, 10, 10, (x, y, z) => ((x >> 2) + (z >> 2)) & 1 ? 0xe8505b : 0xfdf8ef);
  for (const [x, z] of [[-9, -9], [8, -9], [-9, 8], [8, 8]]) v.box(x, 0, z, x + 1, 7, z + 1, 0x8a5a36);
  return v;
}
export function vBancoCafe(){ const v = new Vox(); v.box(-4, 4, -4, 4, 5, 4, 0xd9a05b); for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) v.box(x, 0, z, x, 3, z, 0x8a5a36); return v; }
export function vPratoCafe(){ const v = new Vox(); v.ell(0, 0, 0, 6, 0.6, 6, 0xfdf8ef); v.ell(0, 0, 0, 3.5, 0.6, 3.5, 0xe6dfd2); return v; }
export function vFatia(){
  const v = new Vox();
  for (let x = 0; x <= 6; x++){ const w = Math.round(x / 2); v.box(x, 0, -w, x, 1, w, 0xe0a050); v.box(x, 2, -w, x, 2, w, 0xfdf3e2); v.box(x, 3, -w, x, 4, w, 0xe0a050); v.box(x, 5, -w, x, 5, w, 0x6b3b22); }
  v.set(5, 6, 0, 0xd8344a);
  return v;
}
export function vCaneca(){ const v = new Vox(); v.box(-2, 0, -2, 2, 4, 2, 0xf4efe6); v.box(-2, 1, -2, 2, 1, 2, 0xd8344a); v.box(-1, 4, -1, 1, 4, 1, 0x5a3320); v.box(3, 1, 0, 3, 3, 0, 0xf4efe6); v.set(0, 5, 0, 0xfdfcf8); v.set(1, 5, 0, 0xfdfcf8); return v; }
export function vTrator(){
  const v = new Vox(), verde = 0x3f9a4a, verdeE = 0x2f7a3a, amarelo = 0xf2c23a, pneu = 0x2f2f33;
  for (const lado of [-1, 1]){
    for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y <= 27) v.box(4 + x, 5 + y, lado * 5, 4 + x, 5 + y, lado * 7, x * x + y * y <= 6 ? amarelo : pneu);
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (x * x + y * y <= 10) v.box(18 + x, 3 + y, lado * 4, 18 + x, 3 + y, lado * 5, x * x + y * y <= 2 ? amarelo : pneu);
    v.box(0, 11, lado * 4, 8, 11, lado * 8, verdeE);
  }
  v.box(1, 5, -3, 21, 7, 3, verdeE);
  v.box(9, 8, -3, 21, 13, 3, (x, y) => y === 13 ? verdeE : verde);
  v.box(22, 8, -2, 22, 12, 2, (x, y, z) => (y + 20) % 2 ? 0x8a8a8a : 0x4a4a4a);
  v.box(1, 8, -3, 8, 10, 3, verde);
  v.box(1, 11, -3, 7, 11, 3, 0x3a3a3e);
  v.box(0, 11, -3, 0, 15, 3, 0x3a3a3e);
  v.box(16, 14, 0, 16, 19, 0, 0x4a4a4a);
  v.box(9, 14, 0, 9, 16, 0, 0x8a8a8a);
  v.box(9, 16, -3, 9, 16, 3, 0x2f2f33);
  return v;
}
export function vBicicleta(cor){
  const v = new Vox(), pneu = 0x2f2f33, cromo = 0xcfd2d6;
  const linha = (x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) v.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 0, c); };
  for (const wx of [2, 18]) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++){ const d = x * x + y * y; if (d >= 13 && d <= 26) v.set(wx + x, 5 + y, 0, pneu); else if (d <= 1 || (d <= 13 && (x === 0 || y === 0))) v.set(wx + x, 5 + y, 0, cromo); }
  linha(2, 5, 8, 12, cor); linha(8, 5, 8, 13, cor); linha(2, 5, 8, 5, cor); linha(8, 12, 15, 12, cor); linha(8, 5, 15, 11, cor); linha(18, 5, 15, 13, cor); linha(15, 13, 15, 15, cromo);
  v.box(15, 15, -3, 15, 15, 3, cromo);
  for (const z of [-3, 3]) v.set(15, 15, z, pneu);
  v.box(6, 14, -1, 10, 14, 1, 0x3a2a20);
  return v;
}
export function vTriciclo(cor){
  const v = new Vox(), pneu = 0x2f2f33, cromo = 0xcfd2d6, vime = 0xc9955a, vimeE = 0xa8743e;
  const linha = (x0, y0, x1, y1, c, z = 0) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) v.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), z, c); };
  const roda = (wx, wy, r, z) => { for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++){ const d = x * x + y * y; if (d >= (r - 1.6) ** 2 && d <= r * r + 1) v.set(wx + x, wy + y, z, pneu); else if (d <= 1 || (d <= (r - 1.6) ** 2 && (x === 0 || y === 0))) v.set(wx + x, wy + y, z, cromo); } };
  roda(18, 5, 5, 0); for (const z of [-5, 5]) roda(2, 4, 4, z);
  // o eixo de trás, o quadro até a frente e o garfo
  v.box(2, 4, -4, 2, 4, 4, cromo);
  linha(2, 5, 8, 12, cor); linha(8, 5, 8, 13, cor); linha(2, 5, 8, 5, cor); linha(8, 12, 15, 12, cor); linha(8, 5, 15, 11, cor); linha(18, 5, 15, 13, cor); linha(15, 13, 15, 15, cromo);
  v.box(15, 15, -3, 15, 15, 3, cromo);
  for (const z of [-3, 3]) v.set(15, 15, z, pneu);
  v.box(6, 14, -1, 10, 14, 1, 0x3a2a20);
  // a cestinha de vime entre as rodas de trás, com laranjas e uma alface
  v.box(-3, 7, -3, 4, 11, 3, (x, y, z) => (x === -3 || x === 4 || z === -3 || z === 3 || y === 7) ? ((x + y + z) % 2 ? vime : vimeE) : null);
  v.box(-3, 11, -3, 4, 11, 3, (x, y, z) => (x === -3 || x === 4 || z === -3 || z === 3) ? vimeE : null);
  for (const [x, z, c] of [[-1, -1, 0xf29a2e], [1, 1, 0xf29a2e], [2, -1, 0xe2403a], [-1, 1, 0x7cc35a], [0, 0, 0x7cc35a]]) v.set(x, 11, z, c);
  return v;
}
export function vLambreta(){
  const v = new Vox(), cor = 0xa8324a, corE = 0x84263a, creme = 0xf6ead0, cromo = 0xcfd2d6, pneu = 0x2f2f33;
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
  v.box(-2, 11, -4, 9, 12, 4, 0x6b4226);
  v.box(-1, 13, -3, 8, 13, 3, 0x7f5230);
  v.box(-9, 11, -6, -3, 19, 6, (X, Y) => Y === 11 || Y === 19 ? cor : creme);
  v.box(-10, 8, -1, -9, 9, 1, 0xe0483c);
  return v;
}
export function vBeijaFlor(){
  const v = new Vox(), verde = 0x2fb36a, verdeE = 0x1f7f4c, peito = 0xbfeccf, preto = 0x1a1a1a;
  v.ell(0, 6, 0, 1.8, 1.8, 3, (x, y) => y < 5.5 ? peito : verde);
  v.ell(0, 7.6, 2.6, 1.6, 1.6, 1.6, verde);
  for (let z = 4; z <= 9; z++) v.set(0, 7, z, preto);
  for (const lado of [-1, 1]){
    olhoBicho(v, lado * 1, 8, 0x141414);
    for (let i = 1; i <= 5; i++) v.box(lado * (1 + i), 7 + (i > 2 ? 1 : 0), 0, lado * (1 + i), 7 + (i > 2 ? 1 : 0), i < 4 ? 1 : 0, verdeE);
  }
  for (let i = 0; i <= 3; i++) v.box(-1, 5, -3 - i, 1, 5, -3 - i, verdeE);
  return v;
}
export function vBugio(){
  const v = new Vox(), pelo = (x, y, z) => hash(x, y >> 1, z) > 0.8 ? 0xb5582a : 0xa0471f, escuro = 0x7a3216, cara = 0x2b1b16;
  v.ell(0, 9, -1, 5, 6.5, 4.5, pelo);
  v.ell(0, 17, 1, 4.2, 4, 4, pelo);
  v.ell(0, 13.5, 3, 3.2, 2.6, 2.2, escuro);
  v.ell(0, 16, 4.4, 2.6, 2.6, 1.6, cara);
  v.ell(0, 15, 5.4, 1.8, 1.4, 1, cara);
  for (const x of [-1, 1]) v.set(x, 17, 6, 0x6b3a1c);
  for (const lado of [-1, 1]){
    v.ell(lado * 5.2, 9, 1.5, 1.6, 5.5, 1.7, pelo);
    v.ell(lado * 4.6, 3.6, 4, 1.4, 1, 1.6, cara);
    v.ell(lado * 3, 3, 2.5, 2.2, 2.2, 3.6, pelo);
    v.ell(lado * 2.6, 1, 5.5, 1.3, 1, 1.8, cara);
  }
  // rabo: sai de trás, sobe e enrola a ponta
  for (let i = 0; i <= 40; i++){
    const t = i / 40, a = t < 0.75 ? 0 : (t - 0.75) / 0.25 * Math.PI * 1.6;
    const y = 3 + t * 14 + (t > 0.75 ? Math.sin(a) * 2.5 : 0), z = -5 - Math.sin(t * Math.PI * 0.9) * 4 + (t > 0.75 ? (1 - Math.cos(a)) * 2.5 : 0);
    v.ell(0, y, z, 1.1, 1.1, 1.1, pelo);
  }
  return v;
}
export function vJaguatirica(){
  const v = new Vox(), mel = 0xd9a35a, melE = 0xb7803e, creme = 0xf3e2c2, preto = 0x1d1714;
  v.ell(0, 9, 0, 4, 3.8, 9, (x, y) => y < 7 ? creme : mel);
  for (const [x, z] of [[-2.5, 6], [2.5, 6], [-2.5, -6], [2.5, -6]]) v.ell(x, 3.5, z, 1.4, 3.8, 1.5, (xx, y) => y < 1 ? creme : mel, (xx, y) => y >= 0);
  v.ell(0, 13, 9.5, 3.6, 3.2, 3.4, mel);
  v.ell(0, 11.8, 12.6, 2, 1.6, 1.4, creme);
  v.set(0, 13, 14, 0xd98a8a);
  for (const lado of [-1, 1]){
    v.ell(lado * 2.4, 16, 8.6, 1.3, 1.6, 0.8, preto); v.set(lado * 2, 16, 9, 0xf3f0e6);
    olhoBicho(v, lado * 1.6, 13.6, 0x9aa83a);
    for (let z = 9; z <= 11; z++) v.set(lado * 3.4, 12 + (z - 9) * 0.4 | 0, z, preto);
  }
  // rosetas: um anel preto com o meio mais escuro, numa grade torta pelo corpo
  for (const e of [...v.m.values()]){
    if (e.c !== mel || e.z > 8.5 || e.y < 6) continue;
    const gy = Math.floor((e.y + 1) / 3), gz = Math.floor((e.z + 9) / 3.2), lado = e.x >= 0 ? 1 : 0;
    if (hash(gy, gz, lado) < 0.35) continue;
    const cy = gy * 3 - 1 + 1.5, cz = gz * 3.2 - 9 + 1.6, d = Math.hypot(e.y - cy, e.z - cz);
    if (d >= 0.9 && d <= 1.6) e.c = preto; else if (d < 0.9) e.c = melE;
  }
  for (let i = 0; i <= 16; i++){ const z = -9 - i * 0.55, y = 8.5 - i * 0.32; v.ell(0, y, z, 1, 1, 0.8, (i % 4 < 2 && i > 3) ? preto : mel); }
  return v;
}
export function vTucano(semGalho){
  const v = new Vox(), preto = 0x161616, branco = 0xf5f0e0;
  if (!semGalho) galhoBicho(v);
  v.ell(0, 8, -0.5, 3.2, 5, 3, (x, y, z) => z > 1 && y > 8 ? branco : preto, (x, y) => y >= 2);
  v.ell(0, 13.5, 0.5, 2.8, 2.8, 2.8, (x, y, z) => z > 1.5 && y < 13 ? branco : preto);
  for (let y = 2; y <= 6; y++) for (let x = -1; x <= 1; x++) v.set(x, y - 1, -3 - (6 - y) * 0.4 | 0, preto);
  v.set(0, 3, -1, 0xd23a2a); v.set(0, 3, 0, 0xd23a2a);
  for (const lado of [-1, 1]){ v.set(lado * 2.6 | 0, 14, 1, 0x3fa0e6); v.set(lado * 2.6 | 0, 14, 2, 0x3fa0e6); v.set(lado * 3, 14, 1, preto); v.set(lado, 2, 1, 0x8a8a8a); }
  for (let z = 3; z <= 12; z++){
    const t = (z - 3) / 9, r = 1.9 * (1 - t * 0.55), cy = 13.5 - t * 1.6;
    v.ell(0, cy, z, r * 0.8, r, 0.6, (x, y) => z >= 11 ? preto : y > cy + r * 0.5 ? 0xffc93a : 0xff8a1f);
  }
  return v;
}
export function vPapagaio(semGalho){
  const v = new Vox(), verde = 0x3cae3c, verdeE = 0x2e8f30, preto = 0x2a2a2a;
  if (!semGalho) galhoBicho(v);
  v.ell(0, 8, 0, 3, 5, 3, verde, (x, y) => y >= 2);
  for (const lado of [-1, 1]){
    v.ell(lado * 2.8, 8, -0.5, 1, 4, 2.4, (x, y) => y > 10 ? 0xd8332a : y < 6 ? 0x2f6fd6 : verdeE);
    v.set(lado, 2, 1, 0x8a8a8a);
  }
  for (let i = 0; i <= 6; i++) v.ell(0, 3.5 - i * 0.55, -2.4 - i * 0.45, 1.6 - i * 0.12, 0.8, 0.8, i > 4 ? 0xf7d23a : verde);
  v.ell(0, 13.5, 0.8, 2.8, 2.8, 2.8, (x, y, z) => z > 2 && y > 14.5 ? 0x4a8fe0 : z > 1.5 && y <= 14.5 ? 0xf7d23a : verde);
  for (const lado of [-1, 1]) olhoBicho(v, lado * 1.4, 14, 0x111111, 0xf2f2f2);
  v.box(-1, 12, 3, 1, 13, 4, preto); v.box(-1, 11, 4, 1, 11, 4, preto); v.set(0, 10, 4, preto);
  return v;
}
export function vCobraCoral(){
  const v = new Vox(), cores = [[0xd8302a, 4], [0x141414, 1.4], [0xf2ead0, 0.9], [0x141414, 1.4], [0xf2ead0, 0.9], [0x141414, 1.4]];
  const total = cores.reduce((a, c) => a + c[1], 0);
  const anel = s => { let k = s % total; for (const [c, l] of cores){ if (k < l) return c; k -= l; } return cores[0][0]; };
  let s = 0, ant = null;
  for (let th = 0; th <= Math.PI * 4.3; th += 0.05){
    const r = 7.5 - th * 0.38, x = Math.cos(th) * r, z = Math.sin(th) * r, fim = th > Math.PI * 3.8, y = 1.3 + (fim ? (th - Math.PI * 3.8) * 2.4 : 0);
    if (ant) s += Math.hypot(x - ant[0], y - ant[1], z - ant[2]);
    ant = [x, y, z];
    const rr = th < 0.6 ? 0.5 + th : 1.3;
    v.ell(x, y, z, rr, rr, rr, anel(s));
  }
  // a cabeça preta com a faixa branca, olhinhos e a língua
  const [hx, hy, hz] = ant;
  v.ell(hx, hy + 0.5, hz + 1.2, 1.5, 1.2, 1.8, (x, y, z) => z > hz + 1.6 ? 0x141414 : 0xf2ead0);
  for (const lado of [-1, 1]) v.set(Math.round(hx + lado * 1.2), Math.round(hy + 1), Math.round(hz + 2), 0xf5c518);
  v.set(Math.round(hx), Math.round(hy), Math.round(hz + 3.4), 0xff4d6d); v.set(Math.round(hx), Math.round(hy), Math.round(hz + 4.2), 0xff4d6d);
  return v;
}
export function vCutia(){
  const v = new Vox(), pelo = (x, y, z) => hash(x, y, z) > 0.82 ? 0xc0632b : 0xd9783a, escuro = 0x9a4a1f, nariz = 0x3a2418;
  v.ell(0, 7, -1, 3.2, 3.6, 5.5, pelo);
  v.ell(0, 8.5, -3, 3.4, 3.4, 3.6, pelo);
  v.ell(0, 9, 4.5, 2.4, 2.3, 2.8, pelo);
  v.ell(0, 8.4, 7, 1.5, 1.4, 1.2, escuro);
  v.set(0, 8, 8, nariz);
  for (const lado of [-1, 1]){
    v.ell(lado * 1.6, 11.4, 4, 0.8, 1, 0.6, escuro);
    olhoBicho(v, lado * 1.6, 9.6, 0x141414, 0xf2f2f2);
    // pernas finas; as de trás mais grossas em cima
    for (let y = 0; y <= 4; y++) v.set(lado * 2, y, 3, escuro);
    v.ell(lado * 2.2, 5, -3.5, 1.2, 2.4, 1.6, pelo);
    for (let y = 0; y <= 3; y++) v.set(lado * 2, y, -3, escuro);
    v.set(lado * 2, 0, -2, escuro);
  }
  return v;
}
export function vTatu(){
  const v = new Vox(), casco = 0x9c8a6a, faixa = 0x7d6c52, pele = 0xc8a98a;
  v.ell(0, 4, 0, 3.6, 3.6, 6, (x, y, z) => Math.abs(z) < 2.6 && Math.round(z + 10) % 2 === 0 ? faixa : casco, (x, y) => y >= 1.5);
  for (let i = 0; i <= 6; i++) v.ell(0, 3.2 - i * 0.15, 6 + i * 0.7, 1.4 - i * 0.12, 1.3 - i * 0.12, 0.7, i > 4 ? 0x8f7056 : pele);
  for (const lado of [-1, 1]){ v.ell(lado * 1, 5.3, 6.2, 0.4, 1.2, 0.4, pele); olhoBicho(v, lado * 1.1, 3.8, 0x141414); }
  for (const [x, z] of [[-2.2, 3.5], [2.2, 3.5], [-2.2, -3.5], [2.2, -3.5]]) v.box(Math.round(x), 0, Math.round(z), Math.round(x), 1, Math.round(z), pele);
  for (let i = 0; i <= 7; i++) v.set(0, Math.round(2.6 - i * 0.25), -6 - i, faixa);
  return v;
}
export function quati(v, ox, oz, s = 1){
  const pelo = 0x9a6a3c, escuro = 0x5a3a1e, claro = 0xe6d2a8;
  const S = n => n * s;
  v.ell(ox, S(7), oz, S(3), S(3), S(5.5), pelo);
  v.ell(ox, S(8.5), oz + S(5.5), S(2.4), S(2.4), S(2.4), pelo);
  for (let i = 0; i <= 4; i++) v.ell(ox, S(8) - i * 0.2, oz + S(7.5) + i * 0.8, S(1.1) - i * 0.12, S(1) - i * 0.12, 0.6, i === 4 ? 0x2a1a10 : escuro);
  for (const lado of [-1, 1]){
    v.ell(ox + lado * S(1.3), S(9.2), oz + S(7.3), 0.6, 0.6, 0.6, claro);
    olhoBicho(v, ox + lado * S(1.2), S(9), 0x141414);
    v.set(Math.round(ox + lado * S(1.6)), Math.round(S(10.8)), Math.round(oz + S(5.5)), escuro);
    for (const dz of [S(3.5), S(-3.5)]) v.box(Math.round(ox + lado * S(1.8)), 0, Math.round(oz + dz), Math.round(ox + lado * S(1.8)), Math.round(S(4.5)), Math.round(oz + dz), escuro);
  }
  // o rabo, em pé e meio curvo, com anéis
  for (let i = 0; i <= 14; i++){ const t = i / 14; v.ell(ox, S(8 + t * 9), oz - S(5.5) - Math.sin(t * 2.2) * S(2.5), S(1.1), S(1.1), S(1.1), i % 3 === 2 ? claro : escuro); }
}
export function vQuati(){ const v = new Vox(); quati(v, 0, 0); return v; }
export function vBandoQuati(){ const v = new Vox(); quati(v, -6, 3); quati(v, 6, -2); quati(v, 0, -9, 0.7); return v; }
export function vTamandua(){
  const v = new Vox(), cinza = 0x8a8278, escuro = 0x2a2522, branco = 0xece6d8;
  v.ell(0, 11, 0, 4, 4.6, 8, (x, y, z) => (z > -1 && z < 4 && y > 9) ? (Math.abs(x) > 3 ? branco : escuro) : (z > 2 && y < 11 && Math.abs(x) > 2.6 ? escuro : cinza));
  v.ell(0, 12, 8.5, 2.6, 2.6, 2.6, cinza);
  for (let i = 0; i <= 12; i++) v.ell(0, 11.5 - i * 0.35, 10.5 + i * 0.9, 1.2 - i * 0.05, 1.1 - i * 0.05, 0.7, cinza);
  v.set(0, 7, 22, escuro);
  for (const lado of [-1, 1]){
    v.ell(lado * 1.6, 14, 8, 0.6, 0.9, 0.5, cinza);
    olhoBicho(v, lado * 1.4, 12.6, 0x141414);
    for (const dz of [5, -5]){ v.ell(lado * 2.6, 4, dz, 1.4, 4, 1.6, dz > 0 ? escuro : cinza); v.ell(lado * 2.6, 0.6, dz + 1, 1.2, 0.6, 1.6, escuro); }
  }
  // o rabo grande, de pelo comprido, arrastando
  for (let i = 0; i <= 10; i++) v.ell(0, 8 - i * 0.2, -8 - i * 1.1, 1.6, 4.5 - i * 0.15, 1.6, (x, y) => y < 6 ? escuro : cinza);
  return v;
}
export function vAnta(){
  const v = new Vox(), pelo = (x, y, z) => hash(x, y >> 1, z) > 0.85 ? 0x4a3a30 : 0x3e3029, claro = 0xd8cdb8, pe = 0x2a201b;
  v.ell(0, 13, -1, 6, 6.2, 11, pelo);
  v.ell(0, 15, 10, 4, 4.4, 4.4, pelo);
  for (let i = 0; i <= 5; i++) v.ell(0, 13.5 - i * 0.7, 14 + i * 0.8, 2 - i * 0.12, 1.8 - i * 0.12, 1, pelo);
  for (let z = 4; z <= 11; z++) v.set(0, 19 + (z < 9 ? 0 : 0), z, 0x2a201b);
  for (const lado of [-1, 1]){
    v.ell(lado * 2.6, 19.5, 9, 1.2, 1.5, 0.6, pelo); v.set(lado * 2.6 | 0, 21, 9, claro);
    olhoBicho(v, lado * 2.6, 16, 0x141414);
    for (const dz of [6, -7]){ v.ell(lado * 3.8, 4, dz, 1.8, 5, 2, pelo); v.ell(lado * 3.8, 0.5, dz + 0.5, 1.8, 0.6, 2, pe); }
  }
  v.ell(0, 12, -12, 1, 1, 1, pelo);
  return v;
}
export function porcoRio(v, ox, oz, s = 1){
  const S = n => n * s, R = n => Math.round(n);
  const pelo = (x, y, z) => { const h = hash(x, y >> 1, z); return y < S(6.5) ? (h > 0.6 ? 0x8a3e16 : 0x9a4818) : h > 0.86 ? 0xb85414 : h > 0.7 ? 0xd8742c : 0xc8631e; };
  const preto = 0x221a16, branco = 0xf3efe4, cinza = 0x46403c, disco = 0xc0918a, perna = 0x2e1e16, casco = 0x141010;
  // o corpo, com a corcunda dos ombros
  v.ell(ox, S(11), oz, S(7.5), S(7.2), S(14), pelo);
  v.ell(ox, S(12.6), oz + S(7), S(7), S(6.6), S(7), pelo);
  // as pernas curtas e escuras, com os cascos
  for (const lado of [-1, 1]) for (const dz of [S(9), S(-9)]){
    v.ell(ox + lado * S(4.2), S(2.8), oz + dz, S(2), S(3.2), S(2.1), perna, (x, y) => y >= 0);
    v.ell(ox + lado * S(4.2), S(0.6), oz + dz + S(0.6), S(2), S(0.8), S(2.2), casco, (x, y) => y >= 0);
  }
  // a cabeça: laranja em cima e atrás, a máscara preta na frente
  const zc = oz + S(18.5);
  v.ell(ox, S(11), zc, S(5.6), S(5.6), S(6.2), (x, y, z) => z > zc + S(0.5) || y < S(8.5) ? preto : pelo(x, y, z));
  // o focinho comprido, descendo um pouco para a ponta, e o disco do nariz com as duas narinas
  for (let i = 0; i <= 10; i++){ const t = i / 10; v.ell(ox, S(9.2 - t * 2.4), zc + S(4.5 + t * 7), S(3.4 - t * 1), S(3 - t * 0.8), S(1), t < 0.25 ? preto : cinza); }
  v.ell(ox, S(6.6), zc + S(12.2), S(2.6), S(2.3), S(0.8), disco);
  for (const lado of [-1, 1]) v.set(R(ox + lado * S(1)), R(S(6.6)), R(zc + S(13)), 0x5a3a36);
  for (const lado of [-1, 1]){
    const ex = ox + lado * S(3), ey = S(12.6);
    // o anel branco em volta do olho e a listra branca que desce até a bochecha
    for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++){ const d = Math.hypot(dx, dy); if (d > S(1.1) && d <= S(2.4)) v.frente(R(ex + dx), R(ey + dy), branco); }
    for (let i = 0; i <= 6; i++){ const t = i / 6; v.frente(R(ex + lado * S(1 + t * 2)), R(ey - S(2.4 + t * 3)), branco); }
    olhoBicho(v, ex, ey, 0x141414, 0x6a5040);
    // a barba branca e farta das bochechas
    v.ell(ox + lado * S(5), S(8.2), zc + S(3), S(2.3), S(2.8), S(3.2), (x, y, z) => hash(x, y, z) > 0.8 ? 0xd8d2c4 : branco);
    // a orelha comprida e pontuda, para cima e um pouco para fora, e o pincel branco na ponta
    // a orelha: larga na base, pontuda, de lado e para cima, escura com a beirada ruiva, e o pincel branco na ponta
    for (let i = 0; i <= 8; i++){ const t = i / 8; v.ell(ox + lado * S(4 + t * 3.6), S(15.2 + t * 4.6), zc - S(1.6 + t * 1.2), S(2.4 - t * 1.6), S(1.1), S(1.8 - t * 1.1), (x, y, z) => t < 0.25 ? pelo(x, y, z) : Math.abs(z - (zc - S(1.6 + t * 1.2))) > S(1.2 - t * 0.6) ? 0xb85414 : preto); }
    for (let k = 0; k <= 2; k++){ v.set(R(ox + lado * S(7.8 + k * 0.5)), R(S(20 + k)), R(zc - S(2.9)), branco); v.set(R(ox + lado * S(7.4 + k * 0.5)), R(S(20.4 + k)), R(zc - S(2.9)), branco); }
  }
  // a crina branca, da nuca até o rabo, por cima de tudo
  for (let z = R(zc - S(4)); z >= R(oz - S(13)); z--){
    for (let y = 40; y >= 0; y--) if (v.has(R(ox), y, z)){ v.set(R(ox), y + 1, z, branco); if (z % 2 === 0) v.set(R(ox), y + 2, z, branco); if (z % 3 === 0){ v.set(R(ox) - 1, y, z, branco); v.set(R(ox) + 1, y, z, branco); } break; }
  }
  // o rabinho fino, caído, com o tufo escuro na ponta
  for (let i = 0; i <= 7; i++){ const t = i / 7; v.set(R(ox), R(S(13.5 - t * 6.5)), R(oz - S(14.2 + t * 1.2)), t > 0.75 ? preto : 0xb85414); }
}
export function vPorcoRio(){ const v = new Vox(); porcoRio(v, 0, 0); return v; }
export function vBandoPorcoRio(){ const v = new Vox(); porcoRio(v, -10, 4); porcoRio(v, 10, -4); porcoRio(v, 0, -22, 0.72); return v; }
export function vJabuti(){
  const v = new Vox(), placa = 0x4a3420, meio = 0xc99a3a, pele = 0x5a4632, laranja = 0xe0782e;
  v.ell(0, 3, 0, 5, 4.6, 6, (x, y, z) => { const gx = Math.round(x / 3.2), gz = Math.round(z / 3.2), d = Math.hypot(x - gx * 3.2, z - gz * 3.2); return d < 1.1 && y > 4 ? meio : placa; }, (x, y) => y >= 1.6);
  v.ell(0, 3, 7.4, 1.6, 1.6, 2, pele);
  for (const lado of [-1, 1]){
    olhoBicho(v, lado * 1, 3.6, 0x141414);
    for (const dz of [3.6, -3.6]) v.ell(lado * 4, 1, dz, 1.3, 1, 1.3, (x, y, z) => hash(x, y, z) > 0.6 ? laranja : pele);
  }
  v.set(0, 2, -7, pele);
  return v;
}
export function vOnca(){
  const v = new Vox(), ouro = 0xe0a53a, ouroE = 0xb9802a, branco = 0xf3ead6, preto = 0x1b1512;
  v.ell(0, 11, 0, 5, 4.6, 11, (x, y) => y < 8.5 ? branco : ouro);
  for (const [x, z] of [[-3.2, 7.5], [3.2, 7.5], [-3.2, -7.5], [3.2, -7.5]]){ v.ell(x, 4.5, z, 1.9, 5, 2, (xx, y) => y < 1.5 ? branco : ouro, (xx, y) => y >= 0); }
  v.ell(0, 15, 11.5, 4.6, 4, 4, ouro);
  v.ell(0, 13.4, 15, 2.6, 2, 1.6, branco);
  v.set(0, 15, 16, 0x5a3a30);
  for (const lado of [-1, 1]){
    v.ell(lado * 3.2, 18.4, 10.6, 1.4, 1.4, 0.8, preto); v.set(lado * 3, 18, 11, ouroE);
    olhoBicho(v, lado * 1.8, 15.8, 0xc8b030);
  }
  // rosetas: anéis pretos com o miolo mais escuro, maiores que os da jaguatirica
  for (const e of [...v.m.values()]){
    if (e.c !== ouro) continue;
    const gy = Math.floor((e.y + 2) / 4), gz = Math.floor((e.z + 13) / 4.2), lado = e.x >= 0 ? 1 : 0;
    if (hash(gy, gz, lado + 4) < 0.25) continue;
    const cy = gy * 4 - 2 + 2, cz = gz * 4.2 - 13 + 2.1, d = Math.hypot(e.y - cy, e.z - cz);
    if (d >= 1.2 && d <= 2) e.c = preto; else if (d < 1.2) e.c = ouroE;
  }
  for (let i = 0; i <= 18; i++){ const z = -11 - i * 0.6, y = 10 - i * 0.35; v.ell(0, y, z, 1.2, 1.2, 0.9, i > 14 ? preto : i % 4 < 1 ? preto : ouro); }
  return v;
}
export function vPreguica(semTronco){
  const v = new Vox(), pelo = (x, y, z) => hash(x, y >> 1, z) > 0.7 ? 0xa59a84 : 0x938872, cara = 0xe2d6b8, mascara = 0x4a3a2c, unha = 0xe8e0c8, tronco = 0x6e4a2c;
  if (!semTronco) for (let y = 0; y <= 26; y++) v.ell(0, y, -4, 2.2, 0.6, 2.2, tronco);
  v.ell(0, 12, 0, 4.2, 6.5, 3.6, pelo);
  v.ell(0, 19.5, 1.5, 3.6, 3.4, 3.2, pelo);
  v.ell(0, 19.5, 3.8, 2.6, 2.4, 1.4, cara);
  for (const lado of [-1, 1]){
    v.ell(lado * 1.3, 20, 4.8, 1, 0.6, 0.4, mascara); olhoBicho(v, lado * 1.3, 20, 0x141414);
    // braços compridos abraçando o tronco, com as unhas compridas
    for (let i = 0; i <= 8; i++) v.ell(lado * (3.6 - i * 0.2), 16 - i * 0.2, 0 - i * 0.5, 1.2, 1.2, 1.2, pelo);
    v.box(lado * 2, 14, -5, lado * 2, 16, -5, unha);
    for (let i = 0; i <= 6; i++) v.ell(lado * (3 - i * 0.15), 7 - i * 0.3, -i * 0.5, 1.2, 1.2, 1.2, pelo);
    v.box(lado * 2, 4, -5, lado * 2, 6, -5, unha);
  }
  v.set(0, 18, 5, 0x3a2a20); v.set(-1, 19, 5, 0x3a2a20); v.set(1, 19, 5, 0x3a2a20);
  return v;
}
export function arara(v, ox, oz, vira){
  const vermelho = 0xd8262a, amarelo = 0xf2c230, azul = 0x2a5fd0, branco = 0xf4efe6;
  v.ell(ox, 9, oz, 3, 5, 3, vermelho, (x, y) => y >= 3);
  for (const lado of [-1, 1]) v.ell(ox + lado * 2.8, 8.5, oz - 0.5, 1, 4.4, 2.4, (x, y) => y > 10.5 ? vermelho : y > 8 ? amarelo : azul);
  for (let i = 0; i <= 12; i++) v.ell(ox, 4 - i * 0.55, oz - 2.4 - i * 0.5, 1.4 - i * 0.06, 0.8, 0.8, i > 7 ? azul : vermelho);
  v.ell(ox, 14.5, oz + 0.8, 2.8, 2.8, 2.8, (x, y, z) => z > oz + 1.6 && y < 15.5 && Math.abs(x - ox) > 0.6 ? branco : vermelho);
  for (const lado of [-1, 1]) olhoBicho(v, ox + lado * 1.6, 15, 0x141414);
  v.box(ox - 1, 13, oz + 3, ox + 1, 14, oz + 4, 0xe8dcc8); v.box(ox - 1, 12, oz + 4, ox + 1, 12, oz + 4, 0x2a2a2a); v.set(ox, 11, oz + 4, 0xe8dcc8);
  v.set(ox - 1, 2, oz + 1, 0x8a8a8a); v.set(ox + 1, 2, oz + 1, 0x8a8a8a);
}
export function vArara(){ const v = new Vox(); arara(v, 0, 0); return v; }
export function vCasalArara(){ const v = new Vox(); arara(v, -4, 0); arara(v, 4, -1); return v; }
export function borboleta(v, x, y, z){
  const azul = 0x2f8af5, claro = 0x6fc0ff, preto = 0x111111;
  for (const lado of [-1, 1]) for (let dx = 1; dx <= 3; dx++) for (let dz = -2; dz <= 2; dz++){
    if (dx === 3 && Math.abs(dz) === 2) continue;
    v.set(x + lado * dx, y, z + dz, dx === 3 || Math.abs(dz) === 2 ? preto : dx === 1 ? claro : azul);
  }
  v.box(x, y, z - 2, x, y, z + 2, preto); v.set(x - 1, y, z + 3, preto); v.set(x + 1, y, z + 3, preto);
}
export function vBorboleta(){ const v = new Vox(); borboleta(v, 0, 0, 0); return v; }
export function vBorboletas(){ const v = new Vox(); borboleta(v, 0, 10, 0); borboleta(v, -7, 6, -5); borboleta(v, 6, 14, -6); return v; }
export function vCorujaBuraqueira(){
  const v = new Vox(), marrom = (x, y, z) => hash(x, y, z) < 0.2 ? 0xf2ead8 : hash(x, y + 9, z) < 0.5 ? 0x9a6e44 : 0x8a6038;
  const peito = (x, y, z) => (y % 3 === 0) && hash(x, y, z) < 0.6 ? 0x9a6e44 : 0xf2ead8;
  for (const l of [-1, 1]){ for (let y = 1; y <= 4; y++) v.set(l, y, 0, 0xd8c49a); v.box(l - (l < 0 ? 1 : 0), 0, 0, l + (l > 0 ? 1 : 0), 0, 2, 0x9a8a6a); }
  v.ell(0, 8, 0, 3.4, 4, 3, (x, y, z) => z > 1.2 && Math.abs(x) < 2.6 ? peito(x, y, z) : marrom(x, y, z));
  v.ell(0, 13, 0.3, 3.2, 2.6, 2.8, marrom);
  v.ell(0, 6, -3.2, 2, 1.2, 1.4, marrom);
  for (const x of [-2, -1, 1, 2]) olhoBicho(v, x, 13, 0xf5d030);
  for (const x of [-2, 2]) olhoBicho(v, x, 13, 0x141414);
  for (const x of [-2, -1, 1, 2]) olhoBicho(v, x, 15, 0xf6f2e6);
  olhoBicho(v, 0, 12, 0xc8b890); olhoBicho(v, 0, 11, 0xf6f2e6);
  return v;
}
export function vGamba(){
  const v = new Vox(), cinza = (x, y, z) => hash(x, y, z) < 0.3 ? 0xe8e6e0 : 0x8a8a86, branco = 0xf2f0ea, preto = 0x1e1a1a;
  v.ell(0, 6, -1, 3.4, 3.4, 6, cinza);
  v.ell(0, 7, 5.6, 2.4, 2.4, 3, branco); v.ell(0, 6.4, 8.4, 1.2, 1.1, 1.6, branco); v.set(0, 6.4, 10, 0xf2a0a8);
  for (const l of [-1, 1]){
    v.ell(l * 2, 9.6, 4.6, 0.9, 1.3, 0.5, 0xf6f2ee); olhoBicho(v, l * 1.2, 7.6, 0x141414);
    for (const dz of [3.5, -4.5]) for (let y = 0; y <= 3; y++) v.set(l * 2, y, dz | 0, preto);
  }
  for (let i = 0; i <= 10; i++) v.ell(0, 4.5 - i * 0.25, -7 - i * 0.9, 0.8, 0.8, 0.6, i < 2 ? preto : 0xe8c8c0);
  // os filhotes agarrados no pelo das costas
  for (const [x, z] of [[-1.8, -0.5], [1.6, -3]]){ v.ell(x, 10, z, 1.4, 1.2, 1.8, cinza); v.ell(x, 10.4, z + 1.8, 1, 1, 1, branco); v.set(Math.round(x), 10, Math.round(z + 2.9), 0xf2a0a8); }
  return v;
}
export function vSeriema(){
  const v = new Vox(), parda = (x, y, z) => hash(x, y, z) < 0.25 ? 0x9a8a6a : 0xb0a080, perna = 0xe07a3a;
  for (const l of [-1, 1]){ for (let y = 0; y <= 12; y++) v.set(l, y, 0, perna); v.box(l, 0, 0, l, 0, 2, perna); }
  v.ell(0, 15, 0, 3.2, 3.6, 5.6, parda);
  for (let z = -5; z >= -12; z--) v.box(-1, 14, z, 1, 15, z, z < -9 && z > -12 ? 0x3a3020 : z === -12 ? 0xf2ead8 : 0xa09070);
  for (let i = 0; i <= 8; i++){ const t = i / 8; v.ell(0, 17 + t * 6, 3 + t * 1.2, 1.4, 1, 1.4, parda); }
  v.ell(0, 24, 3.8, 2, 2, 2.4, parda);
  for (let z = 6; z <= 8; z++) v.set(0, 24 - (z === 8 ? 1 : 0), z, 0xd8342a);
  for (let y = 25; y <= 28; y++) v.set(0, y, 5 + (y > 26 ? 1 : 0), 0x9a8a6a);
  for (const l of [-1, 1]){ olhoBicho(v, l * 1.4, 24.6, 0x5ab0e0); olhoBicho(v, l * 1.4, 24.6, 0x141414); }
  return v;
}
export function vVeado(){
  const v = new Vox(), pelo = (x, y, z) => hash(x, y, z) < 0.25 ? 0x904e2c : 0xa0623a, perna = 0x8a522c;
  v.ell(0, 11, 0, 3.2, 3.4, 6.5, pelo);
  v.ell(0, 15, 6, 1.8, 3, 2, pelo); v.ell(0, 17, 8.4, 2, 2, 3, pelo); v.ell(0, 16.4, 11, 1.2, 1.2, 1, 0x3a2a20);
  for (const l of [-1, 1]){
    v.ell(l * 2.2, 19.6, 7, 0.8, 1.6, 0.5, pelo); olhoBicho(v, l * 1.4, 17.6, 0x141414);
    for (let y = 20; y <= 22; y++) v.set(l, y, 8, 0x8a6a4a);
    for (const dz of [4, -4]){ for (let y = 1; y <= 8; y++) v.set(l * 2, y, dz, perna); v.set(l * 2, 0, dz, 0x2a1e18); }
  }
  v.ell(0, 12, -6.6, 1.2, 1.2, 0.6, 0xf6f2ee);
  return v;
}
export function vPicaPau(){
  const v = new Vox(), corpo = (x, y, z) => (y % 3 === 0) && hash(x, y, z) < 0.7 ? 0xe8c030 : 0x1e1a14, amarelo = 0xf0cc30;
  v.ell(0, 6, 0, 2.2, 4, 2, corpo);
  v.ell(0, 11, 0.6, 2.2, 2.2, 2.2, amarelo);
  for (let y = 12; y <= 14; y++) v.set(0, y, -1 - (y - 12), amarelo);
  for (let z = 2; z <= 5; z++) v.set(0, 10.6 | 0, z, 0xd8d0b0);
  for (const l of [-1, 1]){ v.set(l * 2, 10, 1, 0xd8342a); v.set(l * 2, 10, 2, 0xd8342a); olhoBicho(v, l * 1.2, 11.6, 0x141414); v.set(l, 3, 2, 0x5a5048); }
  v.box(-1, 0, -2, 1, 2, -1, 0x1e1a14);
  return v;
}
export function vMaca(){ const v = new Vox(); v.ell(0, 3, 0, 3.4, 3.2, 3.4, (x, y) => x <= -1 && y >= 4 ? 0xf0695c : 0xd9362e); v.box(0, 6, 0, 0, 8, 0, 0x7a4c2c); v.box(1, 7, 0, 3, 7, 0, 0x6cbf52); return v; }
export function vCobraCoralEsticada(){
  const v = new Vox(), cores = [[0xd8302a, 4], [0x141414, 1.4], [0xf2ead0, 0.9], [0x141414, 1.4], [0xf2ead0, 0.9], [0x141414, 1.4]];
  const total = cores.reduce((a, c) => a + c[1], 0), anel = s => { let k = s % total; for (const [c, l] of cores){ if (k < l) return c; k -= l; } return cores[0][0]; };
  let s = 0, ant = null;
  for (let z = -10; z <= 9; z += 0.25){
    const x = Math.sin(z * 0.45) * 1.6;
    if (ant) s += Math.hypot(x - ant[0], z - ant[1]);
    ant = [x, z];
    const r = z < -8 ? 0.4 + (z + 10) * 0.45 : 1.2;
    v.ell(x, 1.2, z, r, r, r, anel(s));
  }
  const [hx, hz] = ant;
  v.ell(hx, 1.4, hz + 1.2, 1.4, 1.1, 1.7, (x, y, z) => z > hz + 1.6 ? 0x141414 : 0xf2ead0);
  for (const lado of [-1, 1]) v.set(Math.round(hx + lado), 2, Math.round(hz + 2), 0xf5c518);
  v.set(Math.round(hx), 1, Math.round(hz + 3), 0xff4d6d);
  return v;
}

// ----- a Lúcia, a dona do Nano Hostel (vLucia de 062-kevin.js), o envelope do aluguel e o hostel atrás do celeiro (vNanoHostel,
// vNanoMetro e vNanoBanco de 059-easter-egg.js)
const lerp = (a, b, t) => a + (b - a) * t;
export const LUCIA = { escala: 1 / 224, megafone: [7, 45, 12], pele: 0xf2bf98, sombra: 0xe2a47e, bochecha: 0xf09a88, cabelo: 0x17110f, brilho: 0x2e2420, moletom: 0xf3b81c,
  punho: 0xdc9f12, calca: 0xf6cb36, barraCalca: 0xe8b524, flor: 0xfdfbf4, miolo: 0xf09a1c, pantufa: 0xf6f4ef, pelo: 0xe4e0d8, sola: 0xcfc9bf,
  laco: 0xf6c516, dobra: 0xd99d0e, olho: 0x5a2e14, iris: 0x8a4a22, boca: 0x8a1f2a, lingua: 0xe0606a, dente: 0xfbf6ef, corrente: 0xd9b23c, correnteSombra: 0x9c7a1f, preto: 0x141010 };
export function vLucia(){
  const v = new Vox(), C = LUCIA;
  // um traço grosso de A a B (bolinhas de raio r ao longo do caminho), para braços, mechas e alças
  const seg = (a, b, r, c) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * 2) + 1; for (let i = 0; i <= n; i++){ const t = i / n; v.ell(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t), r, r, r, c); } };
  const fio = (x, y, z) => hash(x, y >> 2, z) < 0.18 ? C.brilho : C.cabelo;
  const rosto = (x, y) => (x / 10.6) ** 2 + ((y - 51) / 11.6) ** 2 <= 1 && y <= 63 - 0.07 * x * x;
  // ----- o cabelão: um volume comprido atrás e dos lados do corpo, até a cintura, com as pontas desfiadas (o corpo e a cabeça
  // entram depois por cima dele)
  for (let y = 22; y <= 58; y++) for (let x = -15; x <= 15; x++) for (let z = -13; z <= 4; z++){
    const onda = Math.sin(y * 0.45 + x * 0.3) * 0.8, rx = 13.6 + onda + (y < 34 ? (y - 34) * 0.12 : 0), rz = 10.5 + onda * 0.6;
    if ((x / rx) ** 2 + ((z + 2) / rz) ** 2 > 1) continue;
    if (y < 24 + hash(x, 7, z) * 6 + Math.abs(x) * 0.12) continue;
    if (z > 1 && Math.abs(x) < 10.5) continue;
    v.set(x, y, z, fio(x, y, z));
  }
  // ----- as pantufas: brancas e fofas, com sola cinza e a carinha amarela no bico
  for (const s of [-1, 1]){
    v.ell(s * 5, 2.6, 1.6, 3.9, 2.9, 5.6, (x, y, z) => y === 0 ? C.sola : hash(x, y, z) < 0.35 ? C.pelo : C.pantufa, (x, y) => y >= 0);
    for (let x = -2; x <= 2; x++) for (let y = 2; y <= 5; y++) if (x * x + (y - 3.4) ** 2 <= 4.6) v.frente(s * 5 + x, y, C.laco);
    v.frente(s * 5 - 1, 4, C.preto); v.frente(s * 5 + 1, 4, C.preto);
    v.frente(s * 5 - 1, 3, C.preto); v.frente(s * 5, 2, C.preto); v.frente(s * 5 + 1, 3, C.preto);
  }
  // ----- a calça amarela, larguinha, franzida no tornozelo, com margaridas brancas de miolo laranja
  const calca = new Vox();
  calca.ell(0, 19, 0, 9.6, 4.2, 6.6, C.calca);
  for (const s of [-1, 1]) for (let y = 5; y <= 18; y++){ const r = 4.5 + (y < 8 ? 0.5 : 0) + (y > 14 ? (y - 14) * 0.25 : 0); calca.ell(s * 4.9, y, 0.4, r, 0.5, r + 0.4, y <= 6 ? C.barraCalca : C.calca); }
  const sup = (x, y, z) => [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]].some(([a, , c]) => !calca.has(x + a, y, z + c));
  const centros = [];
  for (const e of calca.m.values()) if (e.y >= 7 && e.y <= 21 && sup(e.x, e.y, e.z) && hash(e.x * 3, e.y * 5, e.z * 7) < 0.075) centros.push(e);
  const miolos = centros.filter((e, i) => !centros.slice(0, i).some(o => Math.abs(o.x - e.x) + Math.abs(o.y - e.y) + Math.abs(o.z - e.z) < 4));
  for (const e of calca.m.values()) if (sup(e.x, e.y, e.z) && miolos.some(o => o !== e && Math.abs(o.x - e.x) + Math.abs(o.y - e.y) + Math.abs(o.z - e.z) === 1)) e.c = C.flor;
  for (const e of miolos) e.c = C.miolo;
  for (const e of calca.m.values()) v.set(e.x, e.y, e.z, e.c);
  // ----- o moletom: corpo fofo com a barra canelada, o bolso canguru e o capuz caído nas costas
  v.ell(0, 31, 0, 10.6, 11.2, 7.6, (x, y) => y <= 21 ? C.punho : C.moletom, (x, y) => y >= 20 && y <= 41);
  for (let x = -6; x <= 6; x++) for (let y = 23; y <= 29; y++) if (y === 29 || ((x === -6 || x === 6) && y >= 25) || (Math.abs(x) === 5 && y === 24)) v.frente(x, y, C.punho);
  v.ell(0, 40, -5.5, 8, 3.4, 4.6, (x, y, z) => z > -4 && y > 40 ? C.punho : C.moletom, (x, y, z) => y >= 38 && !v.has(x, y, z));
  v.box(-3, 39, -2, 3, 43, 3, C.pele);
  // os braços: manga do ombro até o cotovelo, que dobra, e o antebraço subindo até as mãos juntas embaixo do queixo
  for (const s of [-1, 1]){
    seg([s * 9.6, 37, 0], [s * 11.2, 28, 4.5], 3.3, C.moletom);
    seg([s * 11.2, 28, 4.5], [s * 4.6, 37.5, 9.4], 3.1, C.moletom);
    seg([s * 4.6, 37.5, 9.4], [s * 3.4, 39.3, 10], 3.2, C.punho);
    v.ell(s * 1.7, 41.2, 10.4, 2.5, 2.7, 2.4, C.pele);
  }
  // os dedinhos entrelaçados: as juntas mais escuras e a fresta entre as mãos
  for (let y = 39; y <= 43; y++) v.frente(0, y, C.sombra);
  for (const x of [-3, -1, 1, 3]) for (const y of [40, 42]) v.frente(x, y, C.sombra);
  for (let x = -4; x <= 4; x++) v.frente(x, 44, C.sombra);
  // a bolsinha amarela no quadril direito (lado -x), com a carinha sorridente, e a corrente dourada até o ombro
  v.ell(-12, 23.5, 3.6, 3.6, 3.9, 2.4, C.laco);
  for (let x = -14; x <= -10; x++) for (let y = 22; y <= 26; y++) if ((x + 12) ** 2 + (y - 24) ** 2 > 3.6 && (x + 12) ** 2 + (y - 24) ** 2 <= 5.5) v.frente(x, y, C.dobra);
  v.frente(-13, 25, C.preto); v.frente(-11, 25, C.preto); v.frente(-13, 23, C.preto); v.frente(-12, 22, C.preto); v.frente(-11, 23, C.preto);
  for (let i = 0; i <= 24; i++){ const t = i / 24, x = lerp(-11.5, -9.8, t), y = lerp(27.4, 39.5, t), z = lerp(4.2, 3.6, t) + Math.sin(t * Math.PI) * 1.4; v.set(Math.round(x), Math.round(y), Math.round(z), i % 2 ? C.corrente : C.correnteSombra); }
  // ----- a cabeça: grande e redonda, com as bochechas fofas
  v.ell(0, 54, 1, 12, 12.6, 11, C.pele);
  for (const s of [-1, 1]) v.ell(s * 6.8, 48.6, 5.4, 4.6, 4.2, 4.6, C.pele);
  for (const [x, y] of [[0, 51], [-1, 51], [1, 51], [0, 52]]){ let z = 30; while (z > 0 && !v.has(x, y, z)) z--; v.set(x, y, z + 1, C.sombra); }
  // o cabelo de cima: uma capa um pouco maior que a cabeça, com repartido no meio e a franja abrindo para os lados do rosto
  v.ell(0, 55.2, 0.2, 13.2, 13.6, 12.2, fio, (x, y, z) => !(z > 1 && rosto(x, y)) && (y >= 47 || z < -2 || Math.abs(x) > 10));
  for (let y = 63; y <= 66; y++) v.frente(0, y, C.sombra);
  for (const s of [-1, 1]) for (let y = 44; y <= 60; y++){ const x = s * (10.6 + Math.sin(y * 0.6) * 0.7); seg([x, y, 2.5], [x + s * 1.2, y - 0.6, 5.5 - Math.abs(y - 52) * 0.15], 1.1, fio(x, y, 3)); }
  // fios rebeldes soltos em volta da cabeça
  for (const [x, y, z, dx, dy] of [[-6, 68, 3, -2, 2], [5, 69, 2, 3, 1], [-12, 63, 0, -2, 1], [12, 62, -1, 2, 2], [-14, 40, -2, -2, -2], [15, 44, -3, 2, -1], [9, 67, -4, 2, 2]])
    for (let i = 0; i <= 3; i++) v.set(x + Math.round(dx * i / 3), y + Math.round(dy * i / 3), z, C.cabelo);
  // o coque no alto, bagunçado, e o laço amarelo na frente dele
  v.ell(0.5, 69.5, -3.5, 7, 6.2, 6.4, fio, (x, y, z) => hash(x, y, z) > 0.12);
  v.ell(2, 74, -4, 3.6, 2.6, 3.4, fio);
  const lx = -3.5, ly = 70, lz = 2.4;
  for (const s of [-1, 1]){
    v.ell(lx + s * 3.6, ly + 0.8 + s * 0.4, lz, 3.3, 2.5, 1.5, (x, y) => Math.abs(x - lx) < 1.8 || Math.abs(y - ly - 0.8) > 1.6 ? C.dobra : C.laco);
    seg([lx + s * 0.8, ly - 0.5, lz + 0.6], [lx + s * 2.4, ly - 3.6, lz + 1.2], 0.8, C.laco);
  }
  v.ell(lx, ly + 0.3, lz + 0.8, 1.5, 1.6, 1.3, C.laco); v.set(Math.round(lx), Math.round(ly), Math.round(lz + 2), C.dobra);
  // ----- o rosto: olhos grandes castanhos com o brilho, a pálpebra preta com cílios no canto, as sobrancelhas grossas
  // levantadas, as bochechas coradas e o sorrisão aberto com os dentes de cima
  for (const s of [-1, 1]){
    const cx = s * 5.4, cy = 55.4;
    for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++){
      const X = Math.round(cx) + x, Y = Math.round(cy) + y, dx = X - cx, dy = Y - cy;
      if ((dx / 3.2) ** 2 + (dy / 3.6) ** 2 > 1) continue;
      const ix = dx - 0.6, iy = dy - 0.2, r = Math.hypot(ix * 0.95, iy * 0.85);
      v.frente(X, Y, r <= 1.2 ? C.preto : r <= 2.75 ? (iy < -0.8 ? C.iris : C.olho) : C.dente);
    }
    const bx = Math.round(cx + 0.6) - 1, by = Math.round(cy + 0.2) + 1;
    v.frente(bx, by, 0xffffff); v.frente(bx, by - 1, 0xffffff); v.frente(bx + 2, by - 2, 0xe8d6c8);
    for (let x = -3; x <= 3; x++) v.frente(Math.round(cx) + x, Math.round(cy) + 4 - (Math.abs(x) === 3 ? 1 : 0), C.preto);
    v.frente(Math.round(cx) + s * 4, Math.round(cy) + 3, C.preto); v.frente(Math.round(cx) + s * 5, Math.round(cy) + 4, C.preto);
    for (let x = 0; x <= 6; x++){ const X = s * (2 + x), Y = 61 + (x >= 1 && x <= 4 ? 1 : 0) - (x === 6 ? 1 : 0); v.frente(X, Y, C.cabelo); if (x <= 4) v.frente(X, Y - 1, C.cabelo); }
    for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) if (x * x + y * y * 2 <= 5) v.frente(s * 8 + x, 50 + y, C.bochecha);
  }
  const BOCA = ['D.............D', '.DTTTTTTTTTTTD.', '..MTTTTTTTTTM..', '..MMMMMMMMMMM..', '...MMLLLLLMM...', '.....MMMMM.....'];
  BOCA.forEach((l, i) => [...l].forEach((ch, k) => { if (ch !== '.') v.frente(k - 7, 51 - i, ch === 'T' ? C.dente : ch === 'L' ? C.lingua : C.boca); }));
  return v;
}
// o envelope do aluguel que a Lúcia deixa na porta da casa
export function vEnvelope(){
  const v = new Vox();
  v.box(-5, 0, -3, 5, 1, 3, 0xfdf3e3);
  for (let x = -5; x <= 5; x++) v.set(x, 2, Math.round(-3 + (5 - Math.abs(x)) * 0.6), 0xe0cfae);
  v.box(-1, 2, 0, 1, 2, 1, 0xe0408a); v.set(0, 2, -1, 0xe0408a);
  return v;
}
const CNANO = { parede: 0xf6d36b, branco: 0xfff7ee, telhado: 0x3f7fcf, telhadoE: 0x3570b8, porta: 0x7a4a2c, janela: 0xffe9a3, cortina: 0xf28fac, flor: 0xf05d7e, folha: 0x5ea341 };
export function vNanoHostel(){
  const v = new Vox(), C = CNANO;
  v.box(0, 0, 0, 29, 17, 21, (x, y) => y === 9 ? C.branco : C.parede);
  for (const [x, z] of [[0, 0], [29, 0], [0, 21], [29, 21]]) v.box(x, 0, z, x, 17, z, C.branco);
  for (let i = 0; i <= 7; i++) v.box(-1, 18 + i, i - 1, 30, 18 + i, 22 - i, i % 2 ? C.telhadoE : C.telhado);
  // a porta da frente, com o degrau
  v.box(12, 0, 22, 17, 7, 22, C.branco); v.box(13, 0, 22, 16, 6, 22, C.porta); v.set(16, 3, 23, 0xf2c335); v.box(12, 0, 23, 17, 0, 24, 0xc9c2b4);
  // janelinhas acesas, algumas com cortina, e floreiras embaixo das de cima
  const janela = (x, y, cortina) => { v.box(x - 1, y - 1, 22, x + 4, y + 4, 22, C.branco); v.box(x, y, 22, x + 3, y + 3, 22, C.janela); if (cortina) v.box(x, y + 2, 22, x + 3, y + 3, 22, C.cortina); };
  janela(3, 3, false); janela(23, 3, true); janela(3, 12, true); janela(13, 12, false); janela(23, 12, true);
  for (const x of [3, 13, 23]){ v.box(x - 1, 10, 23, x + 4, 10, 23, 0x9a6038); for (let k = 0; k <= 5; k++) v.set(x - 1 + k, 11, 23, k % 2 ? C.flor : C.folha); }
  // as janelas do lado
  for (const x of [-1, 30]) for (const z of [5, 14]) v.box(x, 4, z, x, 6, z + 2, C.janela);
  return v;
}
// o Nano Metrô: a boca da escada, com o corrimão verde e a placa redonda com o M
export function vNanoMetro(){
  const v = new Vox();
  v.box(-4, 0, -3, 4, 0, 3, 0x2a2a2a);
  for (const x of [-4, 4]) v.box(x, 1, -3, x, 3, 3, 0x2f7d4a);
  v.box(-4, 3, -3, 4, 3, -3, 0x2f7d4a);
  v.box(6, 0, 0, 6, 9, 0, 0x8a8a8a);
  v.ell(6, 12, 0, 0.6, 2.6, 2.6, 0xd8302a);
  for (const [y, z] of [[11, -1], [12, -1], [13, -1], [12, 0], [11, 1], [12, 1], [13, 1], [13, 0]]) v.set(7, y, z, 0xffffff);
  return v;
}
export function vNanoBanco(){ const v = new Vox(); v.box(-4, 3, -1, 4, 3, 1, 0xc99a66); v.box(-4, 4, -2, 4, 6, -2, 0xc99a66); for (const x of [-3, 3]) v.box(x, 0, -1, x, 2, 1, 0x5e5e5e); return v; }

// A Picoça (061-picoca.js): a pequena alpaca de pelúcia, a irmã mais velha dos porquinhos e sócia do Pelúcio na Joli
// Coffee. Pelúcia creme de pescoço comprido, focinho branco com o sorriso bordado, o colar de cordão com pompons. De
// frente para +z, os cascos em y 0; pivôs do pescoço e das pernas, em cubinhos, para ela andar, pular e esticar o pescoço
export const PICOCA = { escala: 1 / 37.3, pescoco: y => 6 + (y - 24) * 0.12, nivel: 16, pivoPescoco: [0, 22, 3], pernas: [[-6, 11, 7], [6, 11, 7], [-6, 11, -9], [6, 11, -9]], altura: 1.7 };
export function vPicoca(){
  const v = new Vox(), PC = PICOCA;
  const pelo = (x, y, z) => hash(x, y >> 1, z) > 0.78 ? 0xe4d6b8 : hash(x + 7, y, z) > 0.9 ? 0xf6eedc : 0xefe3c8;
  const fio = 0xf6f3ea, linha = 0x1a1414;
  // as quatro patas: casco de tecido marrom com a sola mais escura, e a perninha felpuda caindo por cima
  for (const [x, z] of [[-6, 7], [6, 7], [-6, -9], [6, -9]]){
    v.ell(x, 2.6, z + 0.6, 3.8, 3, 4.4, (xx, y) => y === 0 ? 0x2a1d17 : hash(xx, y, z) > 0.75 ? 0x45322a : 0x3b2a22, (xx, y) => y >= 0);
    v.ell(x, 8.5, z, 4.6, 5, 4.6, pelo);
    // a franja de pelo em volta do alto do casco
    for (let a = 0; a < 12; a++){ const t = a / 12 * Math.PI * 2; v.set(Math.round(x + Math.sin(t) * 4.4), 5 - (a % 2), Math.round(z + Math.cos(t) * 4.4), pelo(a, 5, z)); }
  }
  // o corpo (o traseiro um pouco mais cheio), o peito felpudo e o pescoço comprido, um pouco para a frente
  v.ell(0, 16, -1, 11, 8.5, 14.5, pelo);
  v.ell(0, 17, -8, 11.5, 8.5, 8, pelo);
  v.ell(0, 20, 9, 8.5, 7, 5, pelo);
  for (let y = 18; y <= 40; y++) v.ell(0, y, PC.pescoco(y), 7.4, 1.2, 7, pelo);
  // a cabeça, as bochechas fofas e o topete, com a franja caindo na testa
  v.ell(0, 44, 8, 9, 7.5, 8.5, pelo);
  for (const lado of [-1, 1]) v.ell(lado * 6.8, 40, 8.5, 3.2, 3.2, 3.4, pelo);
  for (const [x, y, z, r] of [[-3, 50.5, 6, 2.6], [2, 51, 5, 2.6], [0, 51, 9, 2.4], [4, 50, 8, 2.2], [-4, 50, 9, 2.2], [0, 52, 6, 2], [-1, 49.5, 11.5, 2.2], [2, 49, 11, 2], [-3, 48.5, 11, 1.8]]) v.ell(x, y, z, r, r * 0.75, r, pelo);
  // os tufos do pelo: pelo comprido saindo em vários pontos (menos no rosto e nas patas)
  const tufos = [];
  for (const e of v.m.values()){
    if (e.y < 6 || (e.y > 35 && e.z > 9)) continue;
    if (hash(e.x * 3, e.y * 5, e.z * 7) < 0.955) continue;
    for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]]) if (!v.has(e.x + dx, e.y + dy, e.z + dz)){ tufos.push([e.x + dx, e.y + dy, e.z + dz, dx, dy, dz]); break; }
  }
  for (const [x, y, z, dx, dy, dz] of tufos){ v.set(x, y, z, pelo(x, y, z)); if (hash(x, z, y) > 0.5) v.set(x + dx, y + dy - (dy ? 0 : 1), z + dz, pelo(x, z, y)); }
  // o rabinho: um pompom de pelo virado para cima
  v.ell(0, 21.5, -15.5, 3.8, 3.8, 3.4, pelo);
  v.ell(0, 24, -15, 2.6, 2.4, 2.4, pelo);
  // a costura atrás da cabeça e do pescoço, como na pelúcia
  for (let y = 26; y <= 50; y++){ for (let z = -20; z <= 20; z++) if (v.has(0, y, z)){ v.set(0, y, z, 0xd9cbab); break; } }
  // as orelhas em pé, um pouco abertas, com a borda felpuda e o miolo de tecido marrom virado para a frente
  for (const lado of [-1, 1]){
    for (let i = 0; i <= 6; i++) v.ell(lado * (6.2 + i * 0.25), 51 + i, 6, 2.6 - i * 0.22, 1.2, 1.8 - i * 0.1, pelo);
    for (let i = 0; i <= 4; i++) v.ell(lado * (6.2 + i * 0.25), 51.5 + i, 7.6, 1.4 - i * 0.2, 1, 0.5, i ? 0x4a3428 : 0x5a4232);
  }
  // o focinho branco, saltado para a frente, um pouco mais cinza na costura com o rosto
  v.ell(0, 40.5, 14, 7.6, 6.2, 5.6, (x, y, z) => z <= 10 ? 0xeceae6 : hash(x, y, z) > 0.85 ? 0xf3f2ee : 0xfcfcfa);
  // olhos de botão: azul-marinho quase preto, com um brilho azulado em cima
  for (const lado of [-1, 1]){
    for (const [x, y] of [[5, 47], [4, 47], [5, 46], [4, 46], [5, 45]]) v.frente(lado * x, y, 0x161c2a);
    v.frente(lado * 4, 48, 0x161c2a); v.frente(lado * 5, 48, 0x8fa6d0);
  }
  // o bordado: o nariz em V, o risquinho e o sorriso largo, com os cantinhos subindo
  for (const [x, y] of [[-2, 44], [-1, 43], [0, 42], [1, 43], [2, 44], [0, 41], [0, 40], [0, 39], [0, 38]]) v.frente(x, y, linha);
  for (let x = -6; x <= 6; x++) v.frente(x, 37 + Math.round(x * x / 10), linha);
  // o colar: o cordão branco trançado (dois cubinhos de altura, com os nós em diagonal) dá a volta no pescoço, mais alto atrás
  // e caído no peito na frente; os pompons felpudos pendem dele em fiozinhos de comprimentos diferentes
  const POMPONS = [0x2a4fb8, 0xf28a4a, 0x2f9a48, 0xd8323a, 0x58aee8, 0xf2b630, 0x7a48b8, 0xe8a83a, 0x58aee8, 0xf2b630];
  const FIOS = [2, 1, 3, 1, 2, 1, 1, 2, 1, 1];
  const alturaColar = a => Math.round(29 - 5 * (Math.cos(a) + 1) / 2);
  const superficie = (y, a) => { const cz = PC.pescoco(y), dx = Math.sin(a), dz = Math.cos(a); let r = 0; while (r < 20 && v.has(Math.round(dx * r), y, Math.round(cz + dz * r))) r += 0.5; return [Math.round(dx * r), y, Math.round(cz + dz * r)]; };
  for (let k = 0; k < 72; k++){ const a = k / 72 * Math.PI * 2, y = alturaColar(a), p = superficie(y, a); v.set(p[0], p[1], p[2], k % 3 ? fio : 0xdcd7ca); v.set(p[0], p[1] - 1, p[2], (k + 1) % 3 ? fio : 0xdcd7ca); }
  POMPONS.forEach((c, i) => {
    const a = (i + 0.5) / POMPONS.length * Math.PI * 2, y = alturaColar(a) - 1, [x, , z] = superficie(y, a), cz = PC.pescoco(y), d = Math.hypot(x, z - cz) || 1;
    const ox = x + x / d * 1.2, oz = z + (z - cz) / d * 1.2, n = FIOS[i] + (Math.cos(a) > 0.3 ? 1 : 0);
    for (let k = 1; k <= n; k++) v.set(Math.round(ox), y - k, Math.round(oz), fio);
    const escuro = new THREE.Color(c).multiplyScalar(0.85).getHex(), claro = new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.18).getHex();
    v.ell(ox + x / d * 0.8, y - n - 1.6, oz + (z - cz) / d * 0.8, 1.7, 1.7, 1.7, (xx, yy, zz) => { const h = hash(xx, yy, zz); return h > 0.75 ? escuro : h < 0.15 ? claro : c; });
  });
  return v;
}
// a Picoça em partes (tronco, pescoço com a cabeça e o colar, e as quatro pernas), cada uma em volta do próprio pivô
let partesPicocaCache = null;
export function partesPicoca(){
  if (partesPicocaCache) return partesPicocaCache;
  const P = PICOCA, tronco = new Vox(), pescoco = new Vox(), pernas = P.pernas.map(() => new Vox());
  for (const e of vPicoca().m.values()){
    const k = e.y <= 11 ? P.pernas.findIndex(([x, , z]) => Math.hypot(e.x - x, e.z - z) <= 5.6) : -1;
    if (k >= 0){ const [px, py, pz] = P.pernas[k]; pernas[k].set(e.x - px, e.y - py, e.z - pz, e.c); }
    else if ((e.y >= 22 && e.z >= -3) || e.y >= 30){ const [px, py, pz] = P.pivoPescoco; pescoco.set(e.x - px, e.y - py, e.z - pz, e.c); }
    else tronco.set(e.x, e.y, e.z, e.c);
  }
  return (partesPicocaCache = { tronco, pescoco, pernas });
}
// a caneca da Joli Coffee, presente da Picoça: rosa do moletom do Pelúcio, com o P vermelho e a asa
export function vCanecaJoli(){
  const v = new Vox(), R = MOLETOM.rosa;
  v.box(-2, 0, -2, 2, 4, 2, R); v.box(-2, 0, -2, 2, 0, 2, MOLETOM.punho);
  for (const [x, y] of [[-1, 1], [-1, 2], [-1, 3], [0, 3], [1, 3], [1, 2], [0, 2]]) v.set(x, y, 3, MOLETOM.p);
  v.box(-1, 4, -1, 1, 4, 1, 0x5a3320); v.box(3, 1, 0, 3, 3, 0, R); v.set(0, 5, 0, 0xfdfcf8); v.set(1, 5, 0, 0xfdfcf8);
  return v;
}
