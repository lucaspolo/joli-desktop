// O que eles mostram em HTML: os balões de fala, o coração, o flash, a dica, a trena do Maurinho e a faixa do Milton. Nada disso pega o
// clique; o que pega está em folhas.js e menu.js.
import { tempoDeLeitura } from '../nucleo/falas.js';

const BEIRADA = 8;
const no = (pai, classe, texto = '') => { const d = document.createElement('div'); d.className = classe; d.textContent = texto; pai.append(d); return d; };
const mover = (d, x, y) => { d.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`; };

export function criarPapel(palco) {
  const alto = document.getElementById('baloes'), chao = document.getElementById('chao');
  const baloes = new Map(), coracoes = new Set();

  function calar(ator) { baloes.get(ator)?.d.remove(); baloes.delete(ator); }

  function seguirBalao(b, ator) {
    const p = palco.paraTela(ator.pos.x, ator.pos.y, Math.max(ator.alto, ator.teto) + 0.1);
    const x = Math.min(palco.tam.w - b.w - BEIRADA, Math.max(BEIRADA, p.x - b.w / 2));
    const y = Math.min(palco.tam.h - b.h - BEIRADA, Math.max(BEIRADA, p.y - b.h - 10));
    mover(b.d, x, y);
    // perto da beirada o balão não passa da tela, mas o bico continua em cima de quem fala
    const bico = Math.min(b.w / 2 - 16, Math.max(16 - b.w / 2, p.x - (x + b.w / 2)));
    b.d.style.setProperty('--bico', `${bico}px`);
  }

  return {
    /** põe a fala no balão de quem fala e devolve em quantos segundos dá para ler */
    falar(ator, texto, seg = tempoDeLeitura(texto)) {
      calar(ator);
      const d = no(alto, 'balao', texto), b = { d, falta: seg, w: d.offsetWidth, h: d.offsetHeight };
      baloes.set(ator, b);
      seguirBalao(b, ator);
      return seg;
    },
    calar,
    falando: ator => baloes.has(ator),
    /** um desenho que sobe da cabeça dele e some: o coração, uma nota de música, uma estrela */
    coracao(ator, desenho = '♥') { coracoes.add({ d: no(alto, `coracao${desenho === '♥' ? '' : ' outro'}`, desenho), ator, t: 0 }); },
    /** o flash da foto, só em volta de quem posou */
    clarao(a, b = a) {
      const d = no(alto, 'clarao'), p = palco.paraTela((a.pos.x + b.pos.x) / 2, (a.pos.y + b.pos.y) / 2, 0.5);
      mover(d, p.x, p.y);
      d.addEventListener('animationend', () => d.remove());
    },
    /** um respingo no vidro da tela, que escorre e some */
    sujarVidro(x, y) {
      const d = no(alto, 'vidro'), r = 9 + Math.random() * 8, pontas = 7, torto = Math.random() * 6;
      // dedos gordos de comprimentos diferentes, ligados por curvas, e umas gotinhas soltas
      const p = Array.from({ length: pontas * 2 }, (_, i) => {
        const a = torto + i / pontas * Math.PI, k = r * (i % 2 ? 0.8 : 1 + Math.random() * 0.75);
        return [40 + Math.cos(a) * k, 36 + Math.sin(a) * k];
      });
      const meio = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
      const borrao = `M${meio(p.at(-1), p[0])}` + p.map((q, i) => `Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${meio(q, p[(i + 1) % p.length])}`).join('') + 'Z';
      const soltas = [0, 2, 4].map(i => { const a = torto + i * 2.1, l = r * (1.9 + Math.random() * 0.5); return `<ellipse cx="${(40 + Math.cos(a) * l).toFixed(1)}" cy="${(36 + Math.sin(a) * l).toFixed(1)}" rx="${r * 0.2}" ry="${r * 0.24}"/>`; }).join('');
      d.innerHTML = `<svg width="80" height="110">${soltas}<path d="${borrao}"/><rect x="${37 - r * 0.2}" y="36" width="${r * 0.42}" height="${r + 10 + Math.random() * 26}" rx="${r * 0.21}"/><circle cx="${40 - r * 0.3}" cy="${36 - r * 0.3}" r="${r * 0.16}"/></svg>`;
      mover(d, x - 40, y - 36);
      d.addEventListener('animationend', e => { if (e.target === d) d.remove(); });
    },
    /** uma etiqueta dizendo o que fazer, embaixo de um ponto da tela */
    criarDica(texto) {
      const d = no(alto, 'dica', texto), w = d.offsetWidth;
      return { por({ x, y }) { mover(d, Math.min(palco.tam.w - w - BEIRADA, Math.max(BEIRADA, x - w / 2)), Math.min(palco.tam.h - 30, y + 16)); }, tirar() { d.remove(); } };
    },

    /** a faixa que o teco-teco puxa; `lado` é de que lado do avião ela vai (-1 ou 1) */
    criarFaixa(texto) {
      const d = no(alto, 'faixa', texto), w = d.offsetWidth, h = d.offsetHeight;
      return {
        w,
        por(x, y, lado, t) { d.classList.toggle('direita', lado > 0); mover(d, lado < 0 ? x - w : x, y - h / 2 + Math.sin(t * 3) * 3); },
        tirar() { d.remove(); },
      };
    },

    criarTrena() {
      const d = no(chao, 'trena'), b = document.createElement('b');
      d.append(b);
      return {
        esticar(x0, x1, y) {
          const w = Math.abs(x1 - x0);
          d.style.width = `${w}px`; b.textContent = `${Math.round(w)} px`;
          mover(d, Math.min(x0, x1), y - 7);
        },
        tirar() { d.remove(); },
      };
    },

    passo(dt) {
      for (const [ator, b] of baloes) { if ((b.falta -= dt) <= 0) calar(ator); else seguirBalao(b, ator); }
      for (const c of coracoes) {
        c.t += dt;
        const p = palco.paraTela(c.ator.pos.x, c.ator.pos.y, c.ator.alto);
        mover(c.d, p.x + 22 + Math.sin(c.t * 5) * 5, p.y - 14 - c.t * 26);
        c.d.style.opacity = 1 - c.t / 1.3;
        if (c.t >= 1.3) { c.d.remove(); coracoes.delete(c); }
      }
    },

  };
}
