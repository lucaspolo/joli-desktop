// A lama: a poça que se espalha, mexe e seca; as gotas e os respingos (a conta está em src/nucleo/gotas.js); e a sujeira
// em cima de quem se suja. Tudo anda na grade dos cubinhos, para combinar com os porquinhos.
import * as THREE from 'three';
import { Gotas } from '../nucleo/gotas.js';
import { rnd } from '../nucleo/roteiro.js';
import { realcar } from './cor.js';

// as cores de verdade na tela: entram depois da curva de cor.js
const MOLHADA = 'vec3(0.40, 0.245, 0.145)', FUNDA = 'vec3(0.29, 0.17, 0.10)', BRILHO = 'vec3(0.72, 0.53, 0.40)', SECA = 'vec3(0.66, 0.50, 0.35)';
const RUIDO = `
  float acaso(vec3 p) { p = fract(p * 0.3183099 + vec3(0.11, 0.27, 0.43)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float nuvem(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(acaso(i), acaso(i + vec3(1, 0, 0)), f.x), mix(acaso(i + vec3(0, 1, 0)), acaso(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(acaso(i + vec3(0, 0, 1)), acaso(i + vec3(1, 0, 1)), f.x), mix(acaso(i + vec3(0, 1, 1)), acaso(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;

/**
 * O material dos cubinhos com lama por cima. `cubo` é o lado do cubinho e `altura` a do corpo, em cubinhos. A lama vem em
 * manchas que crescem com `sujo` (0 a 1), dos pés para cima, e poupa os olhos e a boca: coberto por igual, como era,
 * o porquinho perdia o rosto e a roupa. `seco` (0 a 1) clareia e apaga o brilho.
 */
export function materialDeLama(cubo, altura) {
  const material = realcar(new THREE.MeshLambertMaterial({ vertexColors: true })), curva = material.onBeforeCompile;
  const uniforms = { sujo: { value: 0 }, seco: { value: 0 }, cubo: { value: cubo }, altura: { value: altura } };
  material.onBeforeCompile = shader => {
    curva(shader);
    Object.assign(shader.uniforms, uniforms);
    const troca = (onde, trecho, por) => {
      if (!shader[onde].includes(trecho)) throw new Error(`lama: o three.js mudou o trecho ${trecho}; confira src/tela/lama.js`);
      shader[onde] = shader[onde].replace(trecho, por);
    };
    troca('vertexShader', '#include <common>', '#include <common>\nuniform float cubo; varying vec3 vCubo;');
    troca('vertexShader', '#include <begin_vertex>', '#include <begin_vertex>\nvCubo = position / cubo + vec3(0.5, 0.0, 0.5) - normal * 0.5;');
    troca('fragmentShader', '#include <common>', `#include <common>\nuniform float sujo, seco, altura; varying vec3 vCubo; ${RUIDO}`);
    troca('fragmentShader', '#include <alphamap_fragment>', `#include <alphamap_fragment>
      {
        vec3 q = floor(vCubo + 0.001);
        // mais comprida para baixo, como quem escorreu
        float n = nuvem(q * vec3(0.16, 0.10, 0.16) + 7.0) * 0.68 + nuvem(q * vec3(0.42, 0.24, 0.42)) * 0.32;
        float alto = clamp(q.y / altura, 0.0, 1.0);
        float cobre = sujo * 1.12 - n - alto * 0.45 * (1.0 - sujo);
        float luz = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
        if (cobre > 0.0 && luz > 0.085 && luz < 0.93) {
          vec3 lama = mix(${FUNDA}, ${MOLHADA}, smoothstep(0.0, 0.10, cobre));
          lama = mix(lama, ${BRILHO}, step(0.77, nuvem(q * vec3(0.55, 0.2, 0.55) + 31.0)) * step(0.05, cobre) * 0.75 * (1.0 - seco));
          diffuseColor.rgb = mix(lama, ${SECA} * (0.9 + 0.2 * acaso(q + 3.0)), seco * 0.85);
        }
      }`);
  };
  return Object.assign(material, { lama: uniforms });
}

// ----- a poça
const RX = 0.92, RZ = 0.84, MARGEM = 0.35, ONDAS = 6, CRESCE = 1.1, SECAR = 1.6;
// a beirada da poça na direção `a`: a mesma conta no desenho e em `dentro`
const beirada = (a, s) => 1 + 0.03 * Math.sin(3 * a + s) + 0.035 * Math.sin(5 * a - 1.7 * s) + 0.03 * Math.sin(9 * a + 2.3 * s);
// um pouco quadrada: a tela vê o chão achatado, e uma elipse certinha parece ter duas pontas
const CANTO = 2.2, longe = (x, z) => (Math.abs(x) ** CANTO + Math.abs(z) ** CANTO) ** (1 / CANTO);
const FOLHA = new THREE.PlaneGeometry(2 * (RX + MARGEM), 2 * (RZ + MARGEM)).rotateX(-Math.PI / 2);
const materialDaPoca = semente => new THREE.ShaderMaterial({
  uniforms: {
    semente: { value: semente }, cresce: { value: 0 }, seca: { value: 0 }, tempo: { value: 0 },
    ondas: { value: Array.from({ length: ONDAS }, () => new THREE.Vector4(0, 0, 99, 0)) },
  },
  vertexShader: 'varying vec2 vQ; void main() { vQ = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform float semente, cresce, seca, tempo; uniform vec4 ondas[${ONDAS}]; varying vec2 vQ; ${RUIDO}
    float alturaEm(vec2 q) {
      float h = sin(q.x * 9.0 + tempo * 1.6) * sin(q.y * 8.0 - tempo * 1.2) * 0.10;
      for (int i = 0; i < ${ONDAS}; i++) {
        vec4 o = ondas[i]; float d = length(q - o.xy) - o.z * 0.75;
        h += o.w * sin(d * 24.0) * exp(-d * d * 22.0) * exp(-o.z * 1.7);
      }
      return h;
    }
    float ate(vec2 q) {
      float a = atan(q.y / ${RZ}, q.x / ${RX});
      vec2 k = pow(abs(q / vec2(${RX}, ${RZ})), vec2(${CANTO}));
      float d = pow(k.x + k.y, 1.0 / ${CANTO}) / (1.0 + 0.03 * sin(3.0 * a + semente) + 0.035 * sin(5.0 * a - 1.7 * semente) + 0.03 * sin(9.0 * a + 2.3 * semente));
      // três pocinhas soltas em volta, que aparecem por último
      for (int i = 0; i < 3; i++) {
        float b = semente * 2.0 + float(i) * 2.2; vec2 c = vec2(cos(b) * ${RX + 0.17}, sin(b) * ${RZ + 0.17});
        d = min(d, 0.86 + length(q - c) / (0.075 + 0.03 * float(i)) * 0.14);
      }
      return d;
    }
    void main() {
      vec2 q = (floor(vQ / 0.0245) + 0.5) * 0.0245;
      float d = ate(q);
      if (d > cresce) discard;
      float borda = cresce - d, h = alturaEm(q), luz = h - alturaEm(q + vec2(0.03, 0.05));
      vec3 c = mix(${MOLHADA}, ${FUNDA}, smoothstep(0.05, 0.5, borda));
      // em degraus, para parecer pintada cubinho a cubinho
      c *= 1.0 + floor(clamp(luz * 2.2, -0.5, 0.8) * 6.0 + 0.5) / 6.0;
      // o reflexo do céu: riscos deitados que se desmancham com as ondas
      float reflexo = nuvem(vec3(q.x * 2.6 + h * 0.9, q.y * 11.0 + h * 1.6, tempo * 0.12 + semente));
      c = mix(c, ${BRILHO}, (step(0.74, reflexo) * 0.55 + step(0.82, reflexo) * 0.45) * step(0.1, borda) * (1.0 - seca));
      // a beirada tem altura: o lado de trás pega luz, o da frente faz sombra
      if (borda < 0.055) c = q.y < 0.0 ? ${MOLHADA} * 1.35 : ${FUNDA} * 0.75;
      c = mix(c, ${SECA} * (0.85 + 0.3 * acaso(vec3(floor(q * 14.0), semente))), seca * 0.8);
      gl_FragColor = vec4(c, 1.0);
    }`,
});

const CUBO = new THREE.BoxGeometry(1, 1, 1), RODELA = new THREE.CircleGeometry(1, 9).rotateX(-Math.PI / 2);
const CORES = { gota: 0x6e452b, respingo: 0x63402a, seca: 0xa9805a }, QUANTAS = 220;

export function criarLama(palco) {
  const gotas = new Gotas(), pocas = new Set(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), cor = new THREE.Color();
  const lote = (geometria, material) => {
    const l = new THREE.InstancedMesh(geometria, material, QUANTAS);
    l.frustumCulled = false; l.count = 0; palco.cena.add(l);
    return l;
  };
  const voam = lote(CUBO, new THREE.MeshLambertMaterial()), chao = lote(RODELA, new THREE.MeshBasicMaterial());
  // o palco só desenha em volta do que está em `coisas`: esta ocupa o lugar de todas as gotas
  const ponto = new THREE.Object3D(), lugar = { objeto: ponto, raio: 0, alto: 0, tirar() {}, get ligeiro() { return gotas.voando.length > 0; }, passo };

  const em = (x, z) => [...pocas].find(p => p.dentro(x, z)) ?? null;
  function desenhar() {
    voam.count = gotas.voando.length; chao.count = gotas.chao.length;
    gotas.voando.forEach((g, i) => {
      // a gota se estica para onde vai
      const v = Math.min(1.6, 1 + Math.hypot(g.vx, g.vy, g.vz) * 0.14);
      q.setFromEuler(e.set(0, g.seca ? g.giro : 0, Math.atan2(-g.vx, g.vy)));
      voam.setMatrixAt(i, m.compose(new THREE.Vector3(g.x, g.y, g.z), q, new THREE.Vector3(g.tam, g.tam * v, g.tam)));
      voam.setColorAt(i, cor.setHex(g.seca ? CORES.seca : CORES.gota));
    });
    gotas.chao.forEach((r, i) => {
      const t = Gotas.tamanho(r);
      chao.setMatrixAt(i, m.makeScale(t, 1, t).setPosition(r.x, 0.005, r.z));
      chao.setColorAt(i, cor.setHex(r.seca ? CORES.seca : CORES.respingo));
    });
    for (const l of [voam, chao]) { l.instanceMatrix.needsUpdate = true; if (l.instanceColor) l.instanceColor.needsUpdate = true; }
  }
  function passo(dt) {
    gotas.passo(dt, (x, z) => { const p = em(x, z); p?.onda(x, z, 0.22); return !!p; });
    const l = gotas.limites();
    if (l) { ponto.position.set(l.x, 0, l.z); lugar.raio = l.raio; lugar.alto = l.alto; } else palco.coisas.delete(lugar);
    desenhar();
  }
  const acordar = () => { if (gotas.quantas) palco.coisas.add(lugar); };

  return {
    /** a poça em que o ponto está, ou null */
    em,
    /** um lugar perto de (x, z) em que a poça e a corrida até ela cabem na tela */
    lugar(x, z) {
      const { tam } = palco, limitar = (v, a, b) => Math.max(a, Math.min(b, v)), t = palco.paraTela(x + rnd(1.6, 2.6) * (Math.random() < 0.5 ? -1 : 1), z + rnd(-0.8, 0.8));
      return palco.paraChao(limitar(t.x, 330, tam.w - 330), limitar(t.y, 260, tam.h - 90));
    },
    coroa(x, z, opcoes) { gotas.coroa(x, z, opcoes); acordar(); },
    gota(g) { gotas.nascer(g); acordar(); },
    /** abre uma poça; devolve ela com `onda(x, z, forca)`, `dentro(x, z)` e `secar(espera)` */
    abrir(x, z) {
      const semente = rnd(0, 6), material = materialDaPoca(semente), malha = new THREE.Mesh(FOLHA, material), u = material.uniforms;
      malha.position.y = 0.006;
      let idade = 0, espera = Infinity, mexe = 0, proxima = 0;
      const coisa = palco.por(malha, { x, z, raio: 1.25, alto: 0.9 });
      const poca = {
        x, z,
        dentro: (px, pz) => {
          const dx = (px - x) / RX, dz = (pz - z) / RZ;
          return longe(dx, dz) < (u.cresce.value - 0.06) * beirada(Math.atan2(dz, dx), semente);
        },
        onda(ox, oz, forca = 1) {
          const o = u.ondas.value[proxima];
          proxima = (proxima + 1) % ONDAS; mexe = 1.6;
          o.set(ox - x, oz - z, 0, forca);
        },
        secar(seg = 0) { espera = Math.min(espera, seg); },
      };
      Object.defineProperty(coisa, 'ligeiro', { get: () => mexe > 0 || idade < CRESCE });
      coisa.passo = dt => {
        idade += dt; u.tempo.value += dt; mexe -= dt;
        for (const o of u.ondas.value) o.z += dt;
        if ((espera -= dt) > 0) {
          // passa um pouco do tamanho e volta, como quem derramou
          const k = Math.min(1, idade / CRESCE) - 1;
          u.cresce.value = 1 + 2.2 * k * k * k + 1.2 * k * k;
          return;
        }
        u.seca.value = Math.min(1, -espera / (SECAR * 0.7)); u.cresce.value = 1 + espera / SECAR;
        if (u.cresce.value > 0) return;
        coisa.tirar(); pocas.delete(poca); material.dispose();
      };
      pocas.add(poca);
      return poca;
    },
  };
}
