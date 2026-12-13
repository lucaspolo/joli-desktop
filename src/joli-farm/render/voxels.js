// Os cubinhos: o Vox do jogo de hoje (fazenda-joli-pig, src/jogo/003-voxels.js). build() só gera as faces à mostra e
// escurece os cantos (oclusão de ambiente).
import * as THREE from 'three';
import { luzComoR128 } from './luz-r128.js';

// o jogo foi pintado com a luz da r128: ela tem de valer antes do primeiro material
luzComoR128();

export function hash(x, y, z){
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(z | 0, 1440662683);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
const FACES = [
  { n:[1,0,0],  u:[0,1,0], v:[0,0,1] },
  { n:[-1,0,0], u:[0,0,1], v:[0,1,0] },
  { n:[0,1,0],  u:[0,0,1], v:[1,0,0] },
  { n:[0,-1,0], u:[1,0,0], v:[0,0,1] },
  { n:[0,0,1],  u:[1,0,0], v:[0,1,0] },
  { n:[0,0,-1], u:[0,1,0], v:[1,0,0] },
];
const AO = [0.56, 0.71, 0.86, 1];
export const AO_SUAVE = [0.88, 0.93, 0.97, 1];
const CANTOS = [[-1,-1],[1,-1],[1,1],[-1,1]];
export class Vox {
  constructor(){ this.m = new Map(); }
  k(x, y, z){ return (x + 512) * 1048576 + (y + 512) * 1024 + (z + 512); }
  set(x, y, z, c){
    if (c == null){ this.m.delete(this.k(x, y, z)); return this; }
    const e = this.m.get(this.k(x, y, z));
    if (e) e.c = c; else this.m.set(this.k(x, y, z), { x, y, z, c });
    return this;
  }
  has(x, y, z){ return this.m.has(this.k(x, y, z)); }
  box(x0, y0, z0, x1, y1, z1, c){
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++)
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++)
        for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++)
          this.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c);
    return this;
  }
  ell(cx, cy, cz, rx, ry, rz, c, cond){
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++)
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
        for (let z = Math.floor(cz - rz); z <= Math.ceil(cz + rz); z++){
          const dx = (x - cx) / rx, dy = (y - cy) / ry, dz = (z - cz) / rz;
          if (dx * dx + dy * dy + dz * dz <= 1 && (!cond || cond(x, y, z))) this.set(x, y, z, typeof c === 'function' ? c(x, y, z) : c);
        }
    return this;
  }
  // pinta o cubinho mais à frente (+z) na coluna (x, y)
  frente(x, y, c){ for (let z = 60; z >= -60; z--) if (this.has(x, y, z)){ this.set(x, y, z, c); return this; } return this; }
  build(s, opt = {}){
    const jitter = opt.jitter == null ? 0.045 : opt.jitter, ao = opt.ao || AO;
    let mnx = Infinity, mny = Infinity, mnz = Infinity, mxx = -Infinity, mxz = -Infinity;
    for (const e of this.m.values()){ if (e.x < mnx) mnx = e.x; if (e.y < mny) mny = e.y; if (e.z < mnz) mnz = e.z; if (e.x > mxx) mxx = e.x; if (e.z > mxz) mxz = e.z; }
    const o = opt.origin || [(mnx + mxx + 1) / 2, mny, (mnz + mxz + 1) / 2];
    const pos = [], nor = [], col = [], idx = [];
    const c = new THREE.Color();
    for (const e of this.m.values()){
      // opt.so: monta só os voxels dessas cores (o brilho das janelas e lâmpadas), com a mesma origem do modelo inteiro
      if (opt.so && !opt.so.has(e.c)) continue;
      const { x, y, z } = e;
      c.setHex(e.c);
      const j = 1 + (hash(x, y, z) - 0.5) * 2 * jitter;
      for (const f of FACES){
        const [nx, ny, nz] = f.n;
        if (opt.semFundo && ny === -1) continue;
        if (this.has(x + nx, y + ny, z + nz)) continue;
        const base = pos.length / 3, aos = [];
        for (const [su, sv] of CANTOS){
          pos.push(
            (x + 0.5 + 0.5 * (nx + su * f.u[0] + sv * f.v[0]) - o[0]) * s,
            (y + 0.5 + 0.5 * (ny + su * f.u[1] + sv * f.v[1]) - o[1]) * s,
            (z + 0.5 + 0.5 * (nz + su * f.u[2] + sv * f.v[2]) - o[2]) * s);
          nor.push(nx, ny, nz);
          const ax = x + nx, ay = y + ny, az = z + nz;
          const s1 = this.has(ax + su * f.u[0], ay + su * f.u[1], az + su * f.u[2]);
          const s2 = this.has(ax + sv * f.v[0], ay + sv * f.v[1], az + sv * f.v[2]);
          const cc = this.has(ax + su * f.u[0] + sv * f.v[0], ay + su * f.u[1] + sv * f.v[1], az + su * f.u[2] + sv * f.v[2]);
          const a = (s1 && s2) ? 0 : 3 - (s1 + s2 + cc);
          aos.push(a);
          const b = ao[a] * j;
          col.push(Math.min(1, c.r * b), Math.min(1, c.g * b), Math.min(1, c.b * b));
        }
        if (aos[0] + aos[2] < aos[1] + aos[3]) idx.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
        else idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeBoundingSphere(); g.computeBoundingBox();
    return g;
  }
}
export const MAT = new THREE.MeshLambertMaterial({ vertexColors: true });

// cada desenho vira geometria uma vez só: a mesma chave devolve a mesma geometria
const GEO = new Map();
export function geo(chave, fazer){
  if (!GEO.has(chave)) GEO.set(chave, fazer());
  return GEO.get(chave);
}
export function malha(g, sombra = true){ const m = new THREE.Mesh(g, MAT); m.castShadow = sombra; m.receiveShadow = true; return m; }
