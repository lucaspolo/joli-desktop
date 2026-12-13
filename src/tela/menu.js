// O menu do botão direito: o que dá para pedir para cada um.
import { FAMILIA, PEDIDOS } from '../nucleo/familia.js';

// pelo XWayland o app não vê o clique fora do menu, então ele também se fecha sozinho
const ESPERA = 5;

/** `antes(p)` diz o que entra no menu dele além da mania e dos PEDIDOS */
export function criarMenu(palco, pedir, antes) {
  let aberto = null;
  function fechar() { aberto?.d.remove(); aberto = null; }
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointerdown', e => { if (aberto && !aberto.d.contains(e.target)) fechar(); }, true);
  return {
    abrir(p, x, y) {
      fechar();
      const d = document.createElement('div'), nome = document.createElement('b'), { nome: n, mania, outra } = FAMILIA[p.quem];
      d.className = 'menu-dele'; nome.textContent = n; d.append(nome);
      for (const [rotulo, rotina] of [mania, ...(outra ? [outra] : []), ...antes(p), ...PEDIDOS]) {
        const b = document.createElement('button');
        b.textContent = rotulo;
        b.addEventListener('click', () => { fechar(); pedir(p, rotina); });
        d.append(b);
      }
      document.getElementById('baloes').append(d);
      const w = d.offsetWidth, h = d.offsetHeight;
      const a = { d, p, falta: ESPERA, w, h, x: Math.min(x, palco.tam.w - w - 8), y: Math.max(8, Math.min(y, palco.tam.h - h - 8)) };
      d.style.transform = `translate(${a.x}px, ${a.y}px)`;
      d.addEventListener('pointermove', () => { a.falta = ESPERA; });
      aberto = a;
    },
    fechar,
    de: p => aberto?.p === p,
    passo(dt) { if (aberto && (aberto.falta -= dt) <= 0) fechar(); },
    em: (x, y) => !!aberto && x >= aberto.x && x <= aberto.x + aberto.w && y >= aberto.y && y <= aberto.y + aberto.h,
    * areas() { if (aberto) yield { x: aberto.x, y: aberto.y, width: aberto.w, height: aberto.h + 4 }; },
  };
}
