// A Picoça com o dobro da resolução da que veio da Joli Farm (`vPicoca`, em bonecos.js): as medidas são as de lá, mas a
// forma é calculada em vez de empilhada em elipses, para o pelo sair em cachinhos.
// A Picolla é a mesma alpaca, com o pelo marrom bem clarinho.
// Tudo aqui está na medida de lá ("u", um cubinho da v1); só `encher` e `pintar` falam em cubinhos de verdade.
import { Vox, hash } from '../joli-farm/render/voxels.js';

const K = 2;
// 25% mais alta que o Ed, com as orelhas: ele tem 71 cubinhos de 0,75/57. Ela tem 58 u.
const ALTURA = 1.25 * 71 * 0.75 / 57;
const U = ALTURA / 58;

export const PICOCA = {
  u: U, cubinho: U / K, altura: ALTURA,
  pescoco: [0, 22, 4], boca: [0, 35.5, 19.5],
  pernas: [[-6, 11, 7], [6, 11, 7], [-6, 11, -9], [6, 11, -9]],
};

const PELO = [0xe2d2b0, 0xefe4cb, 0xf7efde, 0xfdf9f0], COSTURA = 0xd0bd98;
// as cores do pelo da Picolla, na ordem de PELO, e a da costura
const PELO_PICOLLA = [0xcab190, 0xd9c3a3, 0xe5d3b7, 0xf0e3ce], COSTURA_PICOLLA = 0xae9270;
const FOCINHO = [0xfdfdfb, 0xf3f2ee], LINHA = 0x1a1414;
const OLHO = 0x161c2a, OLHO_BORDA = 0x2c3a5c, BRILHO = 0xeef4ff, BRILHO_AZUL = 0x8fa6d0;
const CASCO = [0x3b2a22, 0x45322a], SOLA = 0x2a1d17, PESPONTO = 0x7a5c48;
const ORELHA = [0x4a3428, 0x5a4232];
const CORDAO = [0xf9f6ee, 0xd6cfbf];
const POMPONS = [0x2a4fb8, 0xf28a4a, 0x2f9a48, 0xd8323a, 0x58aee8, 0xf2b630, 0x7a48b8, 0xe8a83a, 0x58aee8, 0xf2b630];
const FIOS = [2, 1, 3, 1, 2, 1, 1, 2, 1, 1];

// ----- as formas: distância até a superfície, negativa por dentro
const elipse = (x, y, z, rx, ry, rz) => (px, py, pz) => {
  const a = (px - x) / rx, b = (py - y) / ry, c = (pz - z) / rz, k = Math.hypot(a, b, c);
  return k < 1e-4 ? -Math.min(rx, ry, rz) : k * (k - 1) / Math.hypot(a / rx, b / ry, c / rz);
};
/** um rolinho do ponto a ao b, com um raio em cada ponta */
const rolo = ([ax, ay, az], [bx, by, bz], ra, rb) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, n = dx * dx + dy * dy + dz * dz;
  return (x, y, z) => {
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / n));
    return Math.hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - ra - (rb - ra) * t;
  };
};
/** junta as formas arredondando a emenda */
const juntar = (folga, ...formas) => (x, y, z) => {
  let d = Infinity;
  for (const f of formas) {
    const e = f(x, y, z), h = Math.max(0, folga - Math.abs(d - e)) / folga;
    d = Math.min(d, e) - (Number.isFinite(h) ? h * h * folga / 4 : 0);
  }
  return d;
};

/** os cachinhos: 1 no meio de um cacho, 0 no vão entre dois; o segundo valor é só daquele cacho */
function cacho(x, y, z, lado) {
  const gx = x / lado, gy = y / lado, gz = z / lado, ix = Math.floor(gx), iy = Math.floor(gy), iz = Math.floor(gz);
  let perto = 9, segundo = 9, dono = 0;
  for (let a = ix - 1; a <= ix + 1; a++) for (let b = iy - 1; b <= iy + 1; b++) for (let c = iz - 1; c <= iz + 1; c++) {
    const d = Math.hypot(a + hash(a, b, c) - gx, b + hash(a + 71, b, c) - gy, c + hash(a, b + 71, c) - gz);
    if (d < perto) { segundo = perto; perto = d; dono = hash(a, b, c + 71); } else if (d < segundo) segundo = d;
  }
  return [Math.min(1, (segundo - perto) * 2.2), dono];
}
const corDoPelo = (alto, dono, mais = 0) => PELO[Math.max(0, Math.min(3, Math.round(alto * 2.3 + (dono - 0.5) * 0.7 + 0.25 + mais)))];

// ----- os cubinhos
/** enche a forma de pelo; `fofo(x, y, z)` é quanto o cacho sobressai ali, e `mais` clareia */
function encher(v, [x0, y0, z0, x1, y1, z1], forma, { lado = 2.6, fofo = () => 0.9, mais = 0 } = {}) {
  for (let i = Math.floor(x0 * K); i <= x1 * K; i++) for (let j = Math.floor(y0 * K); j <= y1 * K; j++) for (let k = Math.floor(z0 * K); k <= z1 * K; k++) {
    const x = i / K, y = j / K, z = k / K, d = forma(x, y, z);
    if (d > 1.6) continue;
    // lá dentro ninguém vê
    if (d < -1.5) { v.set(i, j, k, PELO[1]); continue; }
    const [alto, dono] = cacho(x, y, z, lado);
    if (d <= fofo(x, y, z) * (alto - 0.35)) v.set(i, j, k, corDoPelo(alto, dono, mais));
  }
}
function bola(v, x, y, z, rx, ry, rz, cor) { v.ell(x * K, y * K, z * K, rx * K, ry * K, rz * K, cor); }
/** borda uma linha na frente do que já existe, passando pelos pontos */
function bordar(v, pontos, cor, grossura = 0.55) {
  const feitos = new Set();
  for (let n = 1; n < pontos.length; n++) {
    const [ax, ay] = pontos[n - 1], [bx, by] = pontos[n], passos = Math.ceil(Math.hypot(bx - ax, by - ay) * K * 2);
    for (let t = 0; t <= passos; t++) {
      const x = (ax + (bx - ax) * t / passos) * K, y = (ay + (by - ay) * t / passos) * K, r = grossura * K;
      for (let i = Math.ceil(x - r); i <= x + r; i++) for (let j = Math.ceil(y - r); j <= y + r; j++) if (Math.hypot(i - x, j - y) <= r) feitos.add(`${i},${j}`);
    }
  }
  for (const p of feitos) v.frente(...p.split(',').map(Number), cor);
}
/** põe a peça em volta do pivô: é por ele que ela gira */
function noPivo(v, [px, py, pz]) {
  const r = new Vox();
  for (const { x, y, z, c } of v.m.values()) r.set(x - px * K, y - py * K, z - pz * K, c);
  return r;
}

// ----- as peças
const corpo = juntar(3, elipse(0, 16, -1, 10.6, 8.3, 14), elipse(0, 17, -8, 11, 8.3, 7.6), elipse(0, 20, 8.6, 8.2, 6.8, 5), elipse(0, 21, 3, 8, 7, 7));
// o pescoço nasce redondo em volta do pivô: abaixado, ele gira dentro do peito sem abrir um buraco atrás
const pescoco = rolo(PICOCA.pescoco, [0, 40, 8], 7, 6.9);
const focinho = elipse(0, 40.5, 14, 7.4, 6, 5.6);
const OLHOS = [-1, 1].map(lado => [lado * 4.8, 46.6]);

function tronco() {
  const v = new Vox();
  encher(v, [-13, 5, -20, 13, 31, 17], corpo);
  encher(v, [-6, 15, -22, 6, 30, -10], juntar(1.5, elipse(0, 21.5, -15.5, 3.6, 3.6, 3.3), elipse(0, 24.4, -15.4, 2.6, 2.6, 2.4)), { lado: 1.7, fofo: () => 1.1, mais: 0.8 });
  return v;
}

function cabeca() {
  const v = new Vox();
  const mechas = [[-3.4, -3, 48.9], [-1.6, -1.2, 47.9], [0.4, 0.5, 48.5], [2, 1.9, 47.7], [3.6, 3.2, 49]].map(([de, ate, y], i) => rolo([de, 52.2, 9 + (i % 2)], [ate, y, 15.8], 1.9, 0.8));
  const crista = [[-2.9, 51.4, 6.5, 2.7], [2.6, 51.6, 6, 2.7], [0.2, 52, 9.4, 2.7], [-0.4, 53.2, 6, 2.7], [-1.4, 51.6, 2.6, 2.6], [2, 50.6, 1.2, 2.6]].map(([x, y, z, r]) => elipse(x, y, z, r, r * 0.85, r));
  const rosto = juntar(2.5, pescoco, elipse(0, 44, 8, 8.7, 7.2, 8.2), ...[-1, 1].map(l => elipse(l * 6.6, 40.2, 8.6, 3.2, 3.3, 3.4)));
  const forma = juntar(0.8, rosto, ...crista, ...mechas);
  // em volta dos olhos e do focinho o pelo é rente, para não tapar o rosto
  const rente = (x, y, z) => z > 9 && (Math.min(...OLHOS.map(([a, b]) => Math.hypot(x - a, y - b))) < 2.8 || focinho(x, y, z) < 1.4);
  encher(v, [-13, 14, -6, 13, 56, 18], forma, { lado: 2.3, fofo: (x, y, z) => (rente(x, y, z) ? 0.1 : y > 49 ? 1.2 : 0.85) });
  // a costura atrás, em pontinhos
  for (let j = 27 * K; j <= 50 * K; j++) {
    let k = -12 * K; while (k < 20 * K && !v.has(0, j, k)) k++;
    v.set(0, j, k, COSTURA);
    if (j % 4 === 0) for (const i of [-1, 1]) if (v.has(i, j, k)) v.set(i, j, k, COSTURA);
  }
  orelhas(v);
  rostinho(v);
  colar(v);
  return v;
}

function orelhas(v) {
  for (const lado of [-1, 1]) for (let j = 48 * K; j <= 57.5 * K; j++) {
    const y = j / K, t = (y - 48) / 9.5, meio = lado * (5.4 + t * 2.5);
    // folha: estreita embaixo, cheia no meio e em ponta
    const largo = 2.9 * Math.sin(Math.PI * Math.min(1, 0.22 + t * 0.78)) ** 0.75, fundo = 1.9 - t * 1.1;
    for (let i = Math.floor((meio - 4) * K); i <= (meio + 4) * K; i++) for (let k = 2 * K; k <= 10 * K; k++) {
      const x = i / K, z = k / K, a = (x - meio) / (largo + (hash(i, j >> 1, 5) - 0.5) * 0.7), b = (z - 6) / fundo;
      if (a * a + b * b > 1) continue;
      const miolo = Math.abs(a) < 0.62 && t > 0.2 && t < 0.86;
      // o miolo é fundo: a orelha faz uma conchinha virada para a frente
      if (miolo && b > 0.45) continue;
      v.set(i, j, k, miolo && b > -0.2 ? ORELHA[hash(i, j, 3) > 0.35 && Math.abs(a) < 0.45 ? 0 : 1] : PELO[1 + Math.round(hash(i, j >> 1, k) * 2)]);
    }
  }
}

function rostinho(v) {
  bola(v, 0, 40.5, 14, 7.4, 6, 5.6, (i, j, k) => (k <= 10.5 * K ? COSTURA : FOCINHO[hash(i, j, k) > 0.82 ? 1 : 0]));
  // o nariz em V cheio, o risquinho e o sorriso com os cantinhos subindo
  for (let y = 42.4; y <= 44.4; y += 0.5) bordar(v, [[-(y - 42.2) * 1.15, y], [(y - 42.2) * 1.15, y]], LINHA, 0.3);
  bordar(v, [[0, 42.4], [0, 37.6]], LINHA, 0.45);
  const sorriso = []; for (let x = -6; x <= 6; x += 0.5) sorriso.push([x, 37.2 + x * x / 11]);
  bordar(v, sorriso, LINHA, 0.45);
}

// o cordão trançado dá a volta no pescoço, alto atrás e caído no peito, e dele pendem os pompons em fiozinhos
function colar(v) {
  const pele = (x, y, z) => Math.min(corpo(x, y, z), pescoco(x, y, z));
  const altura = a => 29 - 5 * (Math.cos(a) + 1) / 2;
  const fora = (a, y) => {
    const cz = 4 + (y - 22) * 4 / 18, dx = Math.sin(a), dz = Math.cos(a);
    let r = 3; while (r < 20 && pele(dx * r, y, cz + dz * r) < 0.5) r += 0.25;
    return q => [dx * (r + q), cz + dz * (r + q)];
  };
  for (let n = 0; n < 420; n++) {
    const a = n / 420 * Math.PI * 2, y = altura(a), em = fora(a, y), torce = a * 24;
    for (const s of [0, 1]) {
      const [x, z] = em(0.35 * Math.sin(torce + s * Math.PI));
      bola(v, x, y + 0.55 * Math.cos(torce + s * Math.PI), z, 0.62, 0.62, 0.62, CORDAO[s]);
    }
  }
  POMPONS.forEach((cor, n) => {
    const a = (n + 0.5) / POMPONS.length * Math.PI * 2, y = altura(a) - 0.8, fio = FIOS[n] + (Math.cos(a) > 0.3 ? 1 : 0), em = fora(a, y - fio);
    const [fx, fz] = em(0.6), [x, z] = em(1.3), cy = y - fio - 1.6, r = 1.95;
    for (let j = Math.round((y - fio) * K); j <= y * K; j++) v.set(Math.round(fx * K), j, Math.round(fz * K), CORDAO[0]);
    const tons = [0.78, 1, 1, 1.18].map(t => [16, 8, 0].reduce((c, s) => c | Math.min(255, Math.round((cor >> s & 255) * t)) << s, 0));
    // felpudo: cada fiapo acaba num comprimento
    for (let i = Math.floor((x - 3) * K); i <= (x + 3) * K; i++) for (let j = Math.floor((cy - 3) * K); j <= (cy + 3) * K; j++) for (let k = Math.floor((z - 3) * K); k <= (z + 3) * K; k++) {
      const h = hash(i, j, k);
      if (Math.hypot(i / K - x, j / K - cy, k / K - z) <= r - 0.45 + h * 0.6) v.set(i, j, k, tons[Math.floor(hash(j, k, i) * 4)]);
    }
  });
}

function perna([px, , pz]) {
  const v = new Vox();
  // o casco de tecido, rachado na frente e pespontado em volta da sola
  bola(v, px, 2.6, pz + 0.6, 3.7, 3.1, 4.3, (i, j, k) => {
    if (j < 0) return null;
    const x = i / K - px, z = k / K - pz;
    if (j === 0 || (z > 2.6 && Math.abs(x) < 0.3)) return SOLA;
    return j === 2 && (i + k) % 3 === 0 ? PESPONTO : CASCO[hash(i, j, k) > 0.75 ? 1 : 0];
  });
  // a perna felpuda, com a franja caindo por cima do casco em pontas
  const la = juntar(2, elipse(px, 9, pz, 4.5, 4.6, 4.5), elipse(px, 6, pz, 4.3, 2.6, 4.4));
  const franja = (x, y, z) => { const a = Math.atan2(x - px, z - pz); return Math.max(la(x, y, z), 3.9 + 0.9 * Math.sin(a * 9 + pz) - y); };
  encher(v, [px - 6, 2, pz - 6, px + 6, 15, pz + 6], franja, { lado: 2, fofo: () => 0.6 });
  return v;
}

/** os olhos são peças soltas em cima do rosto: abertos, de botão; fechados, um risquinho */
function olhos(rosto, fechados) {
  const v = new Vox();
  for (const [x, y] of OLHOS) {
    let frente = 30 * K; while (frente > 0 && !rosto.has(Math.round(x * K), Math.round(y * K), frente)) frente--;
    const z = frente / K;
    if (fechados) {
      for (let i = -3; i <= 3; i++) for (const k of [0, 1]) v.set(Math.round(x * K) + i, Math.round((y - 0.6) * K) + Math.round(i * i / 6), frente + k, OLHO);
      continue;
    }
    bola(v, x, y, z - 0.1, 1.5, 1.9, 1.1, (i, j) => (j / K < y - 1.1 ? OLHO_BORDA : OLHO));
    // a luz vem do mesmo lado nos dois
    const luz = (a, b, c) => v.frente(Math.round(x * K) + a, Math.round(y * K) + b, c);
    luz(0, 2, BRILHO); luz(1, 2, BRILHO); luz(1, 1, BRILHO); luz(0, 1, BRILHO_AZUL); luz(-1, -2, BRILHO_AZUL);
  }
  return v;
}

const DE_OUTRA_COR = new Map([...PELO.map((c, i) => [c, PELO_PICOLLA[i]]), [COSTURA, COSTURA_PICOLLA]]);
function tingir(v) {
  const r = new Vox();
  for (const { x, y, z, c } of v.m.values()) r.set(x, y, z, DE_OUTRA_COR.get(c) ?? c);
  return r;
}

let pecas = null;
/** as peças da Picoça ou da Picolla, cada uma em volta do próprio pivô */
export function pecasDaAlpaca(quem) {
  pecas ??= montar();
  return quem === 'picolla' ? { ...Object.fromEntries(['tronco', 'pescoco'].map(k => [k, tingir(pecas[k])])), olhos: pecas.olhos, sono: pecas.sono, pernas: pecas.pernas.map(tingir) } : pecas;
}
function montar() {
  const rosto = cabeca(), noPescoco = v => noPivo(v, PICOCA.pescoco);
  return {
    tronco: tronco(), pescoco: noPescoco(rosto), olhos: noPescoco(olhos(rosto, false)), sono: noPescoco(olhos(rosto, true)),
    pernas: PICOCA.pernas.map(p => noPivo(perna(p), p)),
  };
}
