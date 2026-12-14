// O palco: desenha na tela o que está no chão (chao.js).
import * as THREE from 'three';
import { rendererComoR128 } from '../joli-farm/render/luz-r128.js';
import { MAT } from '../joli-farm/render/voxels.js';
import { criarAcabamento } from './acabamento.js';
import { ELEVACAO, PX, criarChao } from './chao.js';
import { realcar } from './cor.js';

realcar(MAT);

const SEN = Math.sin(ELEVACAO), COS = Math.cos(ELEVACAO);
// o canvas cobre só o pedaço da tela em que tem gente, e anda junto em saltos de GRADE pixels. A FOLGA é para o que a
// `caixa` não conta: o braço erguido, a ferramenta, o pulo.
const GRADE = 64, FOLGA = 80;

export function criarPalco(canvas) {
  const renderer = rendererComoR128({ canvas, alpha: true }), acabamento = criarAcabamento(renderer);
  const cena = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 200);
  camera.position.set(0, SEN, COS).multiplyScalar(100);
  camera.lookAt(0, 0, 0);
  // o sol vem mais de frente que na fazenda, para clarear os rostos, e a luz é mais branca: a amarela de lá, com a curva
  // de cor.js, deixava a pele cor de laranja
  cena.add(new THREE.HemisphereLight(0xffffff, 0xa89a90, 0.64));
  const sol = new THREE.DirectionalLight(0xfff6ee, 0.7);
  sol.position.set(10, 20, 22);
  cena.add(sol);

  const tam = { w: 0, h: 0 }, chao = criarChao(cena, tam), pedaco = { x: 0, y: 0, w: 0, h: 0 };
  function redimensionar() {
    tam.w = innerWidth; tam.h = innerHeight;
    pedaco.w = pedaco.h = 0;
    const a = tam.w / PX / 2, b = tam.h / PX / 2;
    Object.assign(camera, { left: -a, right: a, top: b, bottom: -b });
    camera.updateProjectionMatrix();
  }
  // o lado de um pedaço que cubra de a até b, sem mudar de tamanho enquanto quem está nele só anda
  function lado(a, b, total) {
    const tamanho = (Math.ceil((b - a + 2 * FOLGA) / GRADE) + 1) * GRADE;
    return tamanho >= total ? [0, total] : [Math.floor((a - FOLGA) / GRADE) * GRADE, tamanho];
  }
  function enquadrar(caixas) {
    const [x, w] = lado(Math.min(...caixas.map(c => c.x)), Math.max(...caixas.map(c => c.x + c.width)), tam.w);
    const [y, h] = lado(Math.min(...caixas.map(c => c.y)), Math.max(...caixas.map(c => c.y + c.height)), tam.h);
    if (w !== pedaco.w || h !== pedaco.h) {
      renderer.setPixelRatio(devicePixelRatio);
      renderer.setSize(w, h);
      acabamento.redimensionar(w, h);
    }
    if (x !== pedaco.x || y !== pedaco.y) canvas.style.transform = `translate(${x}px, ${y}px)`;
    Object.assign(pedaco, { x, y, w, h });
    camera.setViewOffset(tam.w, tam.h, x, y, w, h);
  }
  addEventListener('resize', redimensionar);
  redimensionar();

  let retrato = null;
  /** copia do desenho que acabou de sair o pedaço em volta das caixas; fora do quadro o canvas já foi apagado */
  function revelar() {
    const { caixas, pronto } = retrato, folga = 10;
    let x = Math.min(...caixas.map(c => c.x)) - folga, w = Math.max(...caixas.map(c => c.x + c.width)) + folga - x;
    const y = Math.min(...caixas.map(c => c.y)) - folga, h = Math.max(...caixas.map(c => c.y + c.height)) + folga - y;
    // um sozinho é alto e estreito: a foto ganha paisagem dos lados
    const largo = Math.max(w, h * 0.95);
    x -= (largo - w) / 2; w = largo;
    const c = document.createElement('canvas'), k = devicePixelRatio;
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(canvas, (pedaco.x - x) * k, (pedaco.y - y) * k);
    c.style.aspectRatio = `${w} / ${h}`;
    retrato = null;
    pronto(c);
  }

  return {
    ...chao,
    /** tira uma foto do que está nas caixas no próximo quadro; `pronto` recebe um canvas */
    retratar(caixas, pronto) { retrato = { caixas, pronto }; },
    /** `caixas`: onde estão os porquinhos na tela; as coisas do palco entram sozinhas */
    desenhar(dt, caixas) {
      chao.passo(dt);
      for (const { objeto: { position: o }, raio, alto, folga } of chao.coisas) caixas.push(chao.caixa(o.x, o.z, raio, alto + o.y, folga));
      canvas.hidden = !caixas.length;
      if (!caixas.length) return;
      enquadrar(caixas);
      acabamento.desenhar(cena, camera);
      if (retrato) revelar();
    },
  };
}
