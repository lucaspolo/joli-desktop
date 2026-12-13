// O disco voador do ETzinho. A montagem é a de src/jogo/disco.js da Joli Farm, que lá não é exportada; o raio é daqui,
// mais estreito, do tamanho de um porquinho.
import * as THREE from 'three';
import { CDV, DISCO, vDiscoCasco, vDiscoDomo, vDiscoEt } from '../joli-farm/render/bonecos.js';
import { geo, malha } from '../joli-farm/render/voxels.js';

const S16 = 1 / 16, OP = { origin: [0.5, 0, 0.5], jitter: 0.02 }, ESCALA = 0.5;
export const ALTURA_DISCO = 2;

export function criarDisco() {
  const corpo = new THREE.Group(), g = new THREE.Group(), giro = new THREE.Group();
  corpo.add(g); g.add(giro); g.scale.setScalar(ESCALA);
  giro.add(malha(geo('discoCasco', () => vDiscoCasco().build(S16, OP))));
  const et = malha(geo('discoEt', () => vDiscoEt().build(S16, OP)));
  et.scale.setScalar(0.5); et.position.y = (DISCO.domo + 0.5) * S16; g.add(et);
  g.add(new THREE.Mesh(geo('discoDomo', () => vDiscoDomo().build(S16, OP)), new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.42, depthWrite: false })));
  const acesa = CDV.luzes.map(c => new THREE.MeshBasicMaterial({ color: c })), apagada = CDV.luzes.map(c => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(0.45) }));
  const geoLuz = new THREE.BoxGeometry(2.8 * S16, 1.8 * S16, 2.8 * S16), luzes = [];
  for (let i = 0; i < DISCO.luzes; i++) {
    const a = i / DISCO.luzes * Math.PI * 2, m = new THREE.Mesh(geoLuz, acesa[i % 3]), r = (DISCO.borda + 0.6) * S16;
    m.position.set(Math.cos(a) * r, 7 * S16, Math.sin(a) * r); m.rotation.y = -a;
    giro.add(m); luzes.push(m);
  }
  const raio = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.62, ALTURA_DISCO, 28, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe680, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }));
  raio.position.y = -ALTURA_DISCO / 2; raio.visible = false; corpo.add(raio);
  corpo.position.y = ALTURA_DISCO;
  let t = 0;
  return {
    corpo,
    raio(sim) { raio.visible = sim; },
    passo(dt) {
      t += dt;
      giro.rotation.y += dt * 1.6; et.rotation.y = Math.sin(t * 1.3) * 0.5;
      corpo.position.y = ALTURA_DISCO + Math.sin(t * 2.4) * 0.05;
      luzes.forEach((m, i) => { m.material = (Math.floor(t * 5) + i) % 3 ? apagada[i % 3] : acesa[i % 3]; });
    },
  };
}
