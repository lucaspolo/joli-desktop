// O palco: a tela inteira é um chão visto de cima, meio de frente, e cada ponto dela é um lugar em que dá para pisar.
// `pos` é (x, z) no chão, em ladrilhos da Joli Farm; `paraTela` e `paraChao` convertem de e para pixels da janela.
import * as THREE from 'three';
import { rendererComoR128 } from '../joli-farm/render/luz-r128.js';
import { MAT } from '../joli-farm/render/voxels.js';
import { rnd } from '../nucleo/roteiro.js';
import { criarAcabamento } from './acabamento.js';
import { realcar } from './cor.js';

realcar(MAT);

const PX = 140;
const ELEVACAO = 0.42;
const SEN = Math.sin(ELEVACAO), COS = Math.cos(ELEVACAO);
// quanto o porquinho fica longe das beiradas, em pixels; em cima, o bastante para a cabeça e o balão caberem
const MARGEM = { lado: 80, alto: 225, baixo: 34 };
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

  const tam = { w: 0, h: 0 }, pedaco = { x: 0, y: 0, w: 0, h: 0 };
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

  const paraTela = (x, z, alto = 0) => ({ x: tam.w / 2 + x * PX, y: tam.h / 2 + (z * SEN - alto * COS) * PX });
  const paraChao = (sx, sy) => [(sx - tam.w / 2) / PX, (sy - tam.h / 2) / PX / SEN];
  const limitar = (sx, sy) => [
    Math.min(tam.w - MARGEM.lado, Math.max(MARGEM.lado, sx)),
    Math.min(tam.h - MARGEM.baixo, Math.max(MARGEM.alto, sy)),
  ];

  /** a velocidade de um arremesso, de pixels para ladrilhos por segundo: para o lado e para cima */
  const impulso = (vx, vy) => [vx / PX, -vy / PX / COS];

  // o que está no chão além dos porquinhos: a abóbora, a poça, o avião. A que tem `passo(dt)` se mexe sozinha, e a que
  // está `ligeiro` pede 60 quadros por segundo.
  const coisas = new Set();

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
    cena, tam, paraTela, paraChao, impulso, coisas,
    /** tira uma foto do que está nas caixas no próximo quadro; `pronto` recebe um canvas */
    retratar(caixas, pronto) { retrato = { caixas, pronto }; },
    /** o ponto mais perto que cabe na tela. O que já cabe volta idêntico: quem quica compara com `!==`, e o
     *  arredondamento de ir a pixels e voltar parecia uma batida na beirada a cada quadro. */
    dentro(x, z) {
      const p = paraTela(x, z), [sx, sy] = limitar(p.x, p.y), [lx, lz] = paraChao(sx, sy);
      return [sx === p.x ? x : lx, sy === p.y ? z : lz];
    },
    lugar: () => paraChao(rnd(MARGEM.lado, tam.w - MARGEM.lado), rnd(MARGEM.alto, tam.h - MARGEM.baixo)),
    /** um lugar logo fora da tela, do lado pedido (-1 ou 1), na altura do ponto z */
    fora: (lado, z) => [lado * (tam.w / PX / 2 + 0.8), z],
    /** os retângulos da tela que uma coisa de `raio` e `alto` ocupa */
    caixa(x, z, raio, alto, folga = 14) {
      const pe = paraTela(x, z), topo = pe.y - alto * COS * PX - raio * SEN * PX;
      const r = raio * PX + folga;
      return { x: pe.x - r, y: topo - folga, width: 2 * r, height: pe.y + raio * SEN * PX + folga - (topo - folga) };
    },
    /** põe uma coisa no palco; devolve ela com `tirar()` (na hora) e `sumir()` (encolhe antes) */
    por(objeto, { x, z, raio = 0.3, alto = 0.3, folga }) {
      objeto.position.x = x; objeto.position.z = z;
      const c = { objeto, raio, alto, folga, some: null, tirar() { cena.remove(objeto); coisas.delete(c); }, sumir(espera = 0) { c.some ||= { espera, t: 0, s: objeto.scale.x }; } };
      cena.add(objeto); coisas.add(c);
      return c;
    },
    /** `caixas`: onde estão os porquinhos na tela; as coisas do palco entram sozinhas */
    desenhar(dt, caixas) {
      for (const c of coisas) {
        c.passo?.(dt);
        if (!c.some) continue;
        if ((c.some.espera -= dt) > 0) continue;
        c.some.t += dt;
        const k = 1 - c.some.t / 0.5;
        if (k <= 0) c.tirar(); else c.objeto.scale.setScalar(c.some.s * k);
      }
      for (const { objeto: { position: o }, raio, alto, folga } of coisas) caixas.push(this.caixa(o.x, o.z, raio, alto + o.y, folga));
      canvas.hidden = !caixas.length;
      if (!caixas.length) return;
      enquadrar(caixas);
      acabamento.desenhar(cena, camera);
      if (retrato) revelar();
    },
  };
}
