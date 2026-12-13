// A bolinha da Luma quando é a pessoa que joga: ela se pega com o mouse, voa na velocidade em que foi solta, quica, rola e
// bate nas beiradas da tela.
import { vBolinha } from '../joli-farm/render/bonecos.js';
import { coisa } from './objetos.js';

const GRAVIDADE = 9, QUIQUE = 0.55, ATRITO = 1.5, PARADA = 0.25;
const RAIO = 4.9 / 46, NA_MAO = 0.3;
// a área que o mouse acerta, em pixels: a bolinha tem uns 30, e mirar nela com a Luma pulando em volta é difícil
const ALVO = 34;
const limitar = (v, m) => Math.min(m, Math.max(-m, v));

export function criarBola(palco) {
  const objeto = coisa('bola', vBolinha, 46), { position: o } = objeto;
  let posta = null, vx = 0, vy = 0, vz = 0;
  const centro = () => palco.paraTela(o.x, o.z, o.y + RAIO);
  const bola = {
    objeto, naMao: false, jogada: false,
    get x() { return o.x; }, get z() { return o.z; },
    get parada() { return !bola.naMao && o.y <= 0 && Math.hypot(vx, vz) < PARADA; },
    por(x, z) {
      bola.tirar();
      vx = vy = vz = 0; bola.jogada = false;
      posta = palco.por(objeto, { x, z, raio: 0.16, alto: 0.25 });
      o.y = 0; objeto.rotation.set(0, 0, 0);
    },
    tirar() { posta?.tirar(); posta = null; bola.naMao = false; },
    pegar() { bola.naMao = true; vx = vy = vz = 0; },
    levar(x, y) {
      const chao = palco.paraChao(x, y + palco.paraTela(0, 0).y - palco.paraTela(0, 0, NA_MAO + RAIO).y), [dx, dz] = palco.dentro(...chao);
      o.set(dx, NA_MAO, dz);
    },
    /** `px` e `py` são a velocidade do mouse, em pixels por segundo: para cima, ela vai para o fundo e para o alto */
    soltar(px, py) {
      const [lado, cima] = palco.impulso(px, py);
      bola.naMao = false;
      vx = limitar(lado, 9); vz = limitar(-cima * 0.7, 5); vy = Math.min(5, Math.hypot(lado, cima) * 0.35);
      bola.jogada = Math.hypot(vx, vz) > 0.8;
    },
    passo(dt) {
      if (!posta || bola.naMao) return;
      vy -= GRAVIDADE * dt;
      o.x += vx * dt; o.y += vy * dt; o.z += vz * dt;
      if (o.y <= 0) { o.y = 0; vy = vy < -1 ? -vy * QUIQUE : 0; const k = Math.max(0, 1 - ATRITO * dt); vx *= k; vz *= k; }
      const [x, z] = palco.dentro(o.x, o.z);
      if (x !== o.x) { o.x = x; vx *= -0.7; }
      if (z !== o.z) { o.z = z; vz *= -0.7; }
      objeto.rotation.z -= vx * dt / RAIO * 0.6;
    },
    em(x, y) { if (!posta) return false; const c = centro(); return Math.hypot(x - c.x, y - c.y) < ALVO; },
    * areas() { if (posta) { const c = centro(); yield { x: c.x - ALVO, y: c.y - ALVO, width: 2 * ALVO, height: 2 * ALVO }; } },
  };
  return bola;
}
