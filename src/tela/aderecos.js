// Os adereços dos truques (truques.js) e das cenas (cenas/), em cubinhos.
import { Vox } from '../joli-farm/render/voxels.js';

const cor = (cores, n) => cores[((n % cores.length) + cores.length) % cores.length];
/** um disco deitado de raio `r`, na altura `y`; `pinta` recebe a distância do meio e o ângulo */
function disco(v, r, y, pinta) {
  for (let x = -Math.ceil(r); x <= r; x++) for (let z = -Math.ceil(r); z <= r; z++) {
    const d = Math.hypot(x, z), c = d <= r + 0.2 ? pinta(d, Math.atan2(z, x), x, z) : null;
    if (c !== null) v.set(x, y, z, c);
  }
}

// ----- a cozinha
/** o cabo vem para a frente de quem segura, no lado direito */
export const vFrigideira = () => {
  const v = new Vox();
  disco(v, 9, 0, () => 0x35353c); disco(v, 9, 1, d => (d > 7.6 ? 0x4a4a54 : null));
  v.box(9, 1, 0, 11, 1, 1, 0x4a4a54); v.box(12, 1, 0, 18, 2, 1, 0x8a5a36);
  return v;
};
export const vPanqueca = () => {
  const v = new Vox();
  disco(v, 7, 0, (d, a) => (d > 6 ? 0xf3d08a : d > 4.6 || Math.sin(a * 5) > 0.6 ? 0xd9963e : 0xc98230));
  disco(v, 7, 1, (d, a) => (d > 6 ? 0xf3d08a : d > 4.4 || Math.cos(a * 4) > 0.5 ? 0xe0a24a : 0xcf8a36));
  return v;
};
/** um andar do bolo, com a cobertura escorrendo */
export const vAndar = (r, massa, glace) => {
  const v = new Vox();
  for (let y = 0; y <= 5; y++) disco(v, r, y, d => (d < r - 2 && y < 5 ? null : y === 2 ? glace : massa));
  disco(v, r + 0.6, 6, () => glace);
  disco(v, r + 0.6, 5, d => (d > r - 0.6 ? glace : null)); disco(v, r + 0.6, 4, (d, a) => (d > r - 0.4 && Math.sin(a * 6) > 0.1 ? glace : null));
  return v;
};
export const vBandeja = () => { const v = new Vox(); disco(v, 12, 0, d => (d > 10.6 ? 0xb9bec6 : 0xdfe3e8)); disco(v, 12, 1, d => (d > 11 ? 0xc9ced6 : null)); return v; };
export const vMassaDePizza = () => {
  const v = new Vox();
  disco(v, 10, 0, (d, a, x, z) => ((x * 3 + z * 5) % 7 === 0 ? 0xe9d5a8 : 0xf6e7c4)); disco(v, 10, 1, d => (d > 8.2 ? 0xf2dcae : null));
  return v;
};
export const vPizza = () => {
  const v = new Vox();
  disco(v, 10, 0, () => 0xd9a55e);
  disco(v, 10, 1, (d, a) => (d > 8.4 ? cor([0xe0ad66, 0xcf9650], Math.round(a * 9)) : Math.sin(a * 5 + d) > 0.2 ? 0xf7dc84 : 0xd2432f));
  for (const [x, z] of [[-4, -3], [4, -4], [0, 2], [-5, 3], [5, 3], [0, -6]]) disco(v, 1.6, 2, (d, a, dx, dz) => { v.set(x + dx, 2, z + dz, 0xc0392b); return null; });
  for (const [x, z] of [[-1, -1], [3, 0], [-3, 6], [2, 6]]) { v.set(x, 2, z, 0x4f9a3d); v.set(x + 1, 2, z, 0x62bb58); }
  return v;
};

// ----- o circo
export const vBambole = (a, b) => {
  const v = new Vox(), n = 64;
  for (let i = 0; i < n; i++) { const g = i / n * 2 * Math.PI; v.box(Math.round(Math.cos(g) * 11), 0, Math.round(Math.sin(g) * 11), Math.round(Math.cos(g) * 11), 1, Math.round(Math.sin(g) * 11), i % 16 < 8 ? a : b); }
  return v;
};
export const vTijolo = claro => {
  const v = new Vox(), barro = claro ? [0xd07a52, 0xc86f48] : [0xb85c3c, 0xc0653f];
  v.box(-12, 0, -8, 12, 8, 8, (x, y, z) => (y === 8 || y === 0 ? 0xd9cfc2 : cor(barro, Math.floor((x + 40) / 5) + Math.floor((z + 40) / 6) + (y > 4 ? 1 : 0))));
  return v;
};

/** um vagão do trem do Jaca, de frente para +x, com a carga aparecendo */
export const vVagao = pintura => {
  const v = new Vox(), carga = [0xd2a05c, 0xe2443f, 0xef8a2b, 0x62bb58];
  v.box(-8, 3, -6, 8, 11, 6, (x, y, z) => (Math.abs(x) === 8 || Math.abs(z) === 6 || y === 3 ? (y === 11 || y === 3 ? 0xfdf8ef : x % 4 === 0 ? 0x5a4a44 : pintura) : null));
  for (const [i, [x, z]] of [[-4, -2], [4, -2], [0, 3], [-5, 3], [5, 2]].entries()) v.ell(x, 10, z, 3, 2.8, 2.8, carga[i % carga.length]);
  for (const x of [-5, 5]) for (const z of [-7, 7]) v.ell(x, 2.5, z, 2.6, 2.6, 0.4, (a, b) => (Math.hypot(a - x, b - 2.5) < 1.2 ? 0xbdbdbd : 0x2f2f33));
  v.box(9, 4, 0, 11, 4, 0, 0x8a8a90);
  return v;
};

// ----- as brincadeiras
export const vCorda = () => {
  const v = new Vox();
  v.box(-34, 0, 0, 34, 1, 1, (x, y, z) => ((x + y + z + 80) % 4 < 2 ? 0xd9b77c : 0xc39a5c));
  v.box(-1, -5, 0, 1, 1, 1, 0xe04a3c);
  return v;
};
/** grande o bastante para esconder um porquinho; a Picoça, quase */
export const vMoita = () => {
  const v = new Vox(), folha = (x, y, z) => { const h = (x * 7 + y * 13 + z * 5 + 400) % 11; return h === 0 && y > 4 ? 0xf27fa4 : h < 4 ? 0x5aa845 : h < 8 ? 0x4f9a3d : 0x65b551; };
  for (const [x, y, r] of [[-9, 6, 8], [9, 6, 8], [0, 10, 10]]) v.ell(x, y, 0, r, r * 0.95, 6, folha, (_, y) => y >= 0);
  return v;
};
/** uma bolha de sabão é só o contorno, de frente para quem olha, com o brilho */
export const vBolha = r => {
  const v = new Vox(), n = Math.round(r * 9);
  for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; v.set(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r), 0, cor([0xa8dcf5, 0xc9b8f2, 0xf5c3dd, 0xbdf0e0], Math.floor(a / Math.PI * 4))); }
  for (let a = 1.9; a < 2.8; a += 0.5 / r) v.set(Math.round(Math.cos(a) * r * 0.7), Math.round(Math.sin(a) * r * 0.7), 0, 0xffffff);
  return v;
};
export const vBatata = () => { const v = new Vox(); v.ell(0, 5, 0, 7, 5, 5, (x, y, z) => ((x * 5 + y * 3 + z * 7 + 90) % 13 === 0 ? 0x9a6a3a : (x + y + z + 40) % 5 ? 0xd2a05c : 0xc49050)); return v; };

// ----- o tempo
export const vNuvem = () => {
  const v = new Vox(), c = (x, y) => (y < 1 ? 0x9fb0c4 : y < 4 ? 0xc3cfdc : 0xe6edf4);
  for (const [x, y, r] of [[-11, 3, 5], [-4, 6, 7], [5, 5, 6], [12, 3, 4.5]]) v.ell(x, y, 0, r, r * 0.8, 4, c);
  return v;
};
export const vPingo = () => { const v = new Vox(); v.box(0, 0, 0, 0, 3, 0, 0x5fb4ee); return v; };
export const vGuardaChuva = () => {
  const v = new Vox(), gomo = [0xe0408a, 0xfdf3ea];
  for (let x = -17; x <= 17; x++) for (let z = -17; z <= 17; z++) {
    const d = Math.hypot(x, z); if (d > 17.4) continue;
    const y = Math.round(30 - d * d / 32); v.box(x, y, z, x, y + 1, z, gomo[Math.floor((Math.atan2(z, x) + Math.PI) / Math.PI * 4) % 2]);
  }
  v.box(0, 0, 0, 0, 33, 0, 0x7a4e2e); v.box(0, -1, 0, 3, -1, 0, 0x7a4e2e); v.set(3, 0, 0, 0x7a4e2e);
  return v;
};
export const vArcoIris = () => {
  const v = new Vox(), CORES = [0xe8443a, 0xf08a2c, 0xf7d23e, 0x5fb551, 0x3f8fe0, 0x7a56c8];
  for (let x = -40; x <= 40; x++) for (let y = 0; y <= 40; y++) { const i = Math.floor((40 - Math.hypot(x, y)) / 2); if (i >= 0 && i < 6) v.set(x, y, 0, CORES[i]); }
  return v;
};

// ----- o piquenique, a viola e o varal
export const vToalha = () => { const v = new Vox(); v.box(-26, 0, -18, 26, 0, 18, (x, y, z) => ((Math.floor((x + 60) / 6) + Math.floor((z + 60) / 6)) % 2 ? 0xe0443c : 0xfdf6ee)); return v; };
export const vViola = () => {
  const v = new Vox(), madeira = (x, y, z) => (z === 1 ? 0xe0a050 : 0xa8642c);
  v.ell(0, 6, 0, 6, 5.5, 1, madeira); v.ell(0, 14, 0, 4.6, 4.5, 1, madeira);
  v.ell(0, 9, 1, 1.8, 1.8, 0.4, 0x3a2416); v.box(-2, 4, 2, 2, 4, 2, 0x5a3820);
  v.box(0, 17, 0, 1, 30, 1, 0x5a3820); v.box(-1, 31, 0, 2, 35, 1, 0x7a4a26);
  v.box(0, 4, 2, 0, 30, 2, 0xf2ead8);
  return v;
};
