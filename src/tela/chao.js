// O chão: a tela inteira é um plano visto de cima, meio de frente, e cada ponto dela é um lugar em que dá para pisar.
// `pos` é (x, z), em ladrilhos da Joli Farm; `paraTela` e `paraChao` convertem de e para pixels da janela. Só faz conta,
// sem placa de vídeo: quem desenha é palco.js.
import { rnd } from '../nucleo/roteiro.js';

export const PX = 140;
export const ELEVACAO = 0.42;
const SEN = Math.sin(ELEVACAO), COS = Math.cos(ELEVACAO);
// quanto o porquinho fica longe das beiradas, em pixels; em cima, o bastante para a cabeça e o balão caberem
const MARGEM = { lado: 80, alto: 225, baixo: 34 };

/** `tam` é o tamanho da janela, e pode mudar; `cena`, onde entram as coisas */
export function criarChao(cena, tam) {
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

  return {
    cena, tam, paraTela, paraChao, impulso, coisas,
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
    /** anda o que se mexe sozinho e o que está sumindo */
    passo(dt) {
      for (const c of coisas) {
        c.passo?.(dt);
        if (!c.some) continue;
        if ((c.some.espera -= dt) > 0) continue;
        c.some.t += dt;
        const k = 1 - c.some.t / 0.5;
        if (k <= 0) c.tirar(); else c.objeto.scale.setScalar(c.some.s * k);
      }
    },
  };
}
