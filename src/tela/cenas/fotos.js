// O Hud e a câmera.
import * as E from '../../nucleo/entre-eles.js';
import { ate, esperar, rnd, sorteia } from '../../nucleo/roteiro.js';

/** a setinha do mouse de olhinhos, que é o que o Hud vê do outro lado da câmera */
function desenharSetinha() {
  const c = document.createElement('canvas'), k = 2;
  c.width = 186 * k; c.height = 150 * k; c.style.aspectRatio = '186 / 150';
  const g = c.getContext('2d');
  g.scale(k, k); g.translate(62, 22); g.scale(5.4, 5.4);
  g.lineWidth = 0.9; g.lineJoin = 'round'; g.strokeStyle = '#3b2a20'; g.fillStyle = '#fff';
  g.stroke(new Path2D('M0 0 L0 16 L4 12.4 L6.6 18.4 L9 17.4 L6.5 11.5 L11.6 11.5 Z')); g.fill(new Path2D('M0 0 L0 16 L4 12.4 L6.6 18.4 L9 17.4 L6.5 11.5 L11.6 11.5 Z'));
  g.fillStyle = '#3b2a20';
  for (const x of [2.2, 5]) { g.beginPath(); g.arc(x, 7.6, 0.75, 0, 7); g.fill(); }
  g.lineWidth = 0.5; g.beginPath(); g.arc(3.6, 8.8, 1.1, 0.3, 2.8); g.stroke();
  return c;
}

export const fotos = (M, { cena, texto, dizer, andar, posar, deFrente }) => {
  const { palco, papel, folhas } = M;
  const sinal = v => (Math.random() < 0.5 ? -v : v);
  /** o Hud troca de roupa num giro, vai para a frente deles, conta até três e a foto fica na tela */
  function* fotografar(hud, modelos) {
    try {
      hud.pulo = 0.45; hud.vestir(true);
      yield* posar(hud, 'girando', 0.6);
      hud.olharFrente();
      yield* dizer(hud, E.FOTO.chega, modelos[0]);
      const meio = modelos.reduce((s, m) => s + m.pos.x, 0) / modelos.length, z = modelos[0].pos.y, lado = palco.paraTela(meio, 0).x < palco.tam.w / 2 ? 1 : -1;
      yield* andar(hud, palco.dentro(meio + lado * 1.5, z + 0.9), true);
      hud.olhar(meio, z);
      deFrente(...modelos);
      yield* dizer(hud, modelos.length > 1 ? E.FOTO.pedeDois : E.FOTO.pede, modelos[0]);
      modelos.forEach((m, i) => { m.pose = sorteia(i ? ['mostrando', 'dancando'] : ['mostrando', 'sentado', 'dancando']); });
      hud.pose = 'fotografando';
      papel.falar(modelos[0], texto(modelos[0], E.FOTO.xis, hud));
      papel.falar(hud, E.FOTO.conta, 2.4);
      yield* esperar(2.5);
      let retrato = null;
      palco.retratar(modelos.map(m => m.caixa()), r => { retrato = r; });
      yield* ate(() => retrato, 1);
      papel.clarao(...modelos);
      yield* esperar(0.4);
      hud.pose = null;
      if (retrato) {
        const nomes = modelos.map(M.nome).join(' e '), f = folhas.criarFoto(retrato, `${nomes}, por Hud`), { x, y } = palco.paraTela(meio, z);
        // do lado dos modelos que o Hud deixou livre, ou acima deles se ali não couber
        f.por(x - lado * (30 + 75 * modelos.length) - (lado > 0 ? f.w : 0), y - f.h * 0.9);
        f.girar(sinal(rnd(2, 5))); f.caber();
      }
      for (const m of modelos) m.pose = null;
      hud.olharFrente(); hud.pulo = 0.45;
      yield* dizer(hud, E.FOTO.gostou, modelos[0]);
    } finally { hud.pose = null; hud.vestir(false); }
  }

  return {
  /** sozinho, o Hud fotografa a setinha do mouse */
  *fotografar(p) {
    const q = M.companhia(p);
    if (q) { yield* this.foto(p, q); return; }
    try {
      p.pulo = 0.45; p.vestir(true);
      yield* posar(p, 'girando', 0.6);
      p.olharFrente();
      yield* dizer(p, E.FOTO.chega, p);
      p.pose = 'fotografando';
      yield* dizer(p, E.FOTO.vocePede, p);
      papel.falar(p, E.FOTO.conta, 2.4);
      yield* esperar(2.5);
      papel.clarao(p);
      const f = folhas.criarFoto(desenharSetinha(), 'A setinha, por Hud'), { x, y } = palco.paraTela(p.pos.x, p.pos.y);
      f.por(x + (x < palco.tam.w / 2 ? 80 : -80 - f.w), y - f.h); f.girar(sinal(rnd(2, 5))); f.caber();
      p.pose = null;
      yield* dizer(p, E.FOTO.setinha, p);
    } finally { p.pose = null; p.vestir(false); }
  },
  foto: cena('foto', function* (p, q) {
    const hud = [p, q].find(a => a.quem === 'hud');
    if (hud) { yield* fotografar(hud, [hud === p ? q : p]); return; }
    yield* dizer(p, E.FOTO.chama, q);
    const vem = M.visita('hud');
    if (!vem) return;
    try {
      M.segurar(vem);
      p.colado = q.colado = true;
      const lado = Math.sign(p.pos.x - q.pos.x) || 1;
      yield* andar(p, [q.pos.x + lado * (p.raio + q.raio) * 0.9, q.pos.y]);
      deFrente(p, q);
      yield* fotografar(vem, [p, q]);
    } finally { M.dispensar(vem); }
  }),
  };
};
