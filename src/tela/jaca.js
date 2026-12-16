// As manias do Jaca: o presentinho que ele sempre traz, e o caminho, que ele nunca acha. O caminhão é com o Beto
// (cenas/duplas.js).
import * as THREE from 'three';
import { vBiscoito } from '../joli-farm/render/bonecos.js';
import { VI } from '../joli-farm/render/modelos.js';
import * as F from '../nucleo/falas.js';
import { esperar, sorteia } from '../nucleo/roteiro.js';
import { coisa, vBombom, vPlaca, vPresente, vTampa } from './objetos.js';

// o que vem na caixa; para a Luma, biscoito, que chocolate faz mal para cachorro
const SURPRESAS = [['produtomorango', VI.morango, 44], ['produtocenoura', VI.cenoura, 44], ['produtotomate', VI.tomate, 44], ['bombom', vBombom, 48]], DA_LUMA = ['biscoito', vBiscoito, 34];

export function criarJaca(M, { diz, dizer, andar, crescer, durante, arremessar, beirada, irLaFora, chegarEm }) {
  const { palco, papel } = M, aqui = q => !!q && M.junto(q);

  return {
  /** para quem estiver à toa, ou para a pessoa */
  *presente(p) {
    const pacote = new THREE.Group(), tampa = coisa('tampaDoPresente', vTampa, 36);
    pacote.add(coisa('presente', vPresente, 36), tampa);
    let q, chao, surpresa;
    try {
      p.olharFrente();
      yield* dizer(p, F.PRESENTE.sai);
      pacote.position.set(0, -0.1, 0);
      yield* irLaFora(p, beirada(p), 1.5, () => { p.frente.add(pacote); p.colo = true; });
      yield* diz(p, F.PRESENTE.traz);
      q = M.companhia(p);
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      p.frente.remove(pacote); p.colo = false;
      const x = q ? (p.pos.x + q.pos.x) / 2 : p.pos.x, z = p.pos.y + 0.45;
      chao = palco.por(pacote, { x, z, raio: 0.3, alto: 0.6 });
      pacote.position.y = 0;
      yield* dizer(p, q ? F.PRESENTE.oferece : F.PRESENTE.sozinho, q);
      if (q) { if (!aqui(q)) return; M.segurar(q); q.olhar(x, z); }
      // a caixa treme, a tampa voa e a surpresa pula para fora
      yield* durante(0.7, k => { pacote.rotation.z = Math.sin(k * 40) * 0.06; });
      pacote.rotation.z = 0;
      yield* durante(0.35, k => { tampa.position.set(-0.5 * k, 1.1 * k, -0.15 * k); tampa.rotation.z = 2.4 * k; });
      pacote.remove(tampa);
      surpresa = palco.por(coisa(...(q?.quem === 'luma' ? DA_LUMA : sorteia(SURPRESAS))), { x, z, raio: 0.2, alto: 0.6 });
      surpresa.objeto.position.y = 0.2;
      for (const s of ['★', '♥']) papel.coracao(q ?? p, s);
      yield* arremessar(surpresa.objeto, x + (q ? Math.sign(q.pos.x - x) * 0.3 : 0.5), z + 0.3, 0.6, 0.7);
      if (!q) { p.pulo = 0.45; return; }
      if (!aqui(q)) return;
      q.conversarCom(p); q.pulo = 0.45;
      yield* dizer(q, F.PRESENTE.abre, p);
      papel.coracao(p);
      yield* dizer(p, F.PRESENTE.fim, q);
    } finally { p.frente.remove(pacote); p.colo = false; chao?.sumir(1); surpresa?.sumir(20); if (q) M.dispensar(q); }
  },
  /** roda atrás da saída, pergunta para alguém, vai para o outro lado e deixa uma placa */
  *perdido(p) {
    let q, chao;
    try {
      yield* diz(p, F.PERDIDO.anda);
      for (let i = 0; i < 2; i++) {
        yield* andar(p, palco.lugar());
        for (const ang of [-0.9, 0.9]) { p.angAlvo = ang; yield* esperar(0.6); }
      }
      p.olharFrente();
      yield* dizer(p, F.PERDIDO.volta);
      q = M.companhia(p);
      if (q) {
        if (!(yield* chegarEm(p, q))) return;
        yield* dizer(p, F.PERDIDO.pergunta, q);
        if (!aqui(q)) return;
        M.segurar(q);
        // ele vai para o lado contrário ao que q aponta; encostado na beirada, dá a volta por baixo
        const longe = Math.sign(p.pos.x - q.pos.x) || 1, cabe = Math.abs(palco.dentro(p.pos.x + longe * 2.2, p.pos.y)[0] - p.pos.x) > 1.5, para = cabe ? longe : -longe;
        q.angAlvo = -para * 0.8; q.pose = 'mostrando';
        yield* dizer(q, F.PERDIDO.aponta, p);
        if (!aqui(q)) return;
        q.pose = null; q.conversarCom(p);
        yield* dizer(p, F.PERDIDO.outro, q);
        M.dispensar(q);
        if (!cabe) yield* andar(p, palco.dentro(p.pos.x, p.pos.y + 1));
        yield* andar(p, palco.dentro(p.pos.x + para * (cabe ? 2.2 : 3), p.pos.y + 0.2));
      }
      p.olharFrente();
      const lado = -beirada(p);
      chao = palco.por(coisa('placa', vPlaca, 36), { x: p.pos.x + lado * 0.75, z: p.pos.y, raio: 0.35, alto: 0.8 });
      // a seta é para o lado em que ele está
      chao.objeto.rotation.y = lado > 0 ? Math.PI : 0;
      p.angAlvo = lado * 0.7; p.pulo = 0.45;
      yield* crescer(chao.objeto, 0.4);
      p.olharFrente();
      yield* dizer(p, q ? F.PERDIDO.placa : F.PERDIDO.sozinho);
    } finally { chao?.sumir(20); if (q) { if (aqui(q)) q.pose = null; M.dispensar(q); } }
  },
  };
}
