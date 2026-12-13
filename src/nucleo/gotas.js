// As gotas de lama: voam, caem, e as que batem no chão viram um respingo que fica um tempo e seca. Só a conta; quem
// desenha é src/tela/lama.js. Medidas em ladrilhos e segundos, com `y` para cima.
const GRAVIDADE = 9, MAXIMO = 220, SOME = 0.8;

export class Gotas {
  constructor() { this.voando = []; this.chao = []; }
  get quantas() { return this.voando.length + this.chao.length; }
  /** `fica` é por quantos segundos o respingo dura no chão; 0 some ao bater */
  nascer({ x, y, z, vx = 0, vy = 0, vz = 0, tam = 0.03, fica = 8, seca = false }) {
    // muita gente se sacudindo junto: a gota nova vale mais que o respingo mais velho
    if (this.quantas >= MAXIMO) { if (!this.chao.length) return; this.chao.shift(); }
    this.voando.push({ x, y, z, vx, vy, vz, tam, fica, seca, giro: x * 7 + z * 13 });
  }
  /** uma coroa de gotas em volta de (x, z); `sorte` é trocada nos testes */
  coroa(x, z, { n = 20, forca = 1, raio = 0.25, y = 0.04 } = {}, sorte = Math.random) {
    for (let i = 0; i < n; i++) {
      const a = (i + sorte()) / n * 2 * Math.PI, fora = (0.5 + sorte() * 1.5) * forca;
      this.nascer({
        x: x + Math.cos(a) * raio, y, z: z + Math.sin(a) * raio * 0.8,
        vx: Math.cos(a) * fora, vz: Math.sin(a) * fora * 0.8, vy: (1.7 + sorte() * 2) * Math.sqrt(forca), tam: 0.018 + sorte() * sorte() * 0.05,
      });
    }
  }
  /** `naPoca(x, z)`: a gota que cai na poça some nela */
  passo(dt, naPoca = () => false) {
    this.voando = this.voando.filter(g => {
      g.vy -= GRAVIDADE * dt;
      g.x += g.vx * dt; g.y += g.vy * dt; g.z += g.vz * dt; g.giro += dt * 9;
      if (g.y > 0) return true;
      if (g.fica > 0 && !naPoca(g.x, g.z)) this.chao.push({ x: g.x, z: g.z, tam: g.tam * 1.7, falta: g.fica, seca: g.seca });
      return false;
    });
    this.chao = this.chao.filter(r => (r.falta -= dt) > 0);
  }
  /** o tamanho do respingo agora: ele encolhe no fim */
  static tamanho(r) { return r.tam * Math.min(1, r.falta / SOME); }
  /** o meio, o raio e a altura do que cabe todas, ou null sem nenhuma */
  limites() {
    const l = [...this.voando, ...this.chao];
    if (!l.length) return null;
    const de = k => [Math.min(...l.map(g => g[k])), Math.max(...l.map(g => g[k]))], [x0, x1] = de('x'), [z0, z1] = de('z');
    return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, raio: Math.max(x1 - x0, z1 - z0) / 2 + 0.1, alto: Math.max(0, ...this.voando.map(g => g.y)) + 0.1 };
  }
}
