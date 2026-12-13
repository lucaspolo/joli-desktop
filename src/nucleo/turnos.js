// Quem está de visita na tela. Cada um vem por uns minutos e vai embora, e o próximo chega um pouco antes: é nesse
// encontro que eles brincam entre eles. Só diz quem entra e quem já pode ir: ir de verdade é com a tela, que espera ele
// terminar o que está fazendo.
import { CASAL } from './familia.js';
import { rnd } from './roteiro.js';

/** em segundos */
export const TURNO = { primeira: 2, visita: [150, 300], intervalo: [20, 60], festa: [15, 60], encontro: 90, ponta: 20 };

export class Turnos {
  constructor() {
    this.podem = []; this.quantos = 1;
    this.naTela = new Map(); // quem → quantos segundos de visita ainda faltam
    this.fila = []; this.ultimo = null; this.espera = TURNO.primeira;
  }
  configurar({ podem, quantos }) {
    this.podem = podem; this.quantos = quantos;
    this.fila = this.fila.filter(q => podem.includes(q));
    // baixou o limite: quem está há mais tempo pode ir
    [...this.naTela.keys()].slice(0, Math.max(0, this.naTela.size - quantos)).forEach(q => this.naTela.set(q, 0));
  }
  /** anda o relógio e devolve quem chega agora, ou null */
  passo(dt) {
    for (const [q, falta] of this.naTela) this.naTela.set(q, falta - dt);
    const lotada = this.naTela.size >= this.quantos, alguemSaindo = Math.min(...this.naTela.values()) < TURNO.encontro;
    if (lotada && !(this.naTela.size === this.quantos && alguemSaindo)) return null;
    if ((this.espera -= dt) > 0) return null;
    const quem = this.proximo();
    if (quem) this.entrou(quem);
    return quem;
  }
  /** alguém chamou: o próximo vem agora, mesmo com a tela cheia. Se foi um em especial, vem só para uma ponta de `seg`. */
  visita(especial, seg = TURNO.ponta) {
    if (especial) {
      if (!this.podem.includes(especial) || this.naTela.has(especial)) return null;
      const { espera, ultimo } = this;
      this.entrou(especial, seg);
      Object.assign(this, { espera, ultimo });
      return especial;
    }
    const quem = this.proximo();
    if (quem) this.entrou(quem);
    return quem;
  }
  /** a fila é embaralhada e só recomeça quando todo mundo já veio */
  proximo() {
    const fora = this.podem.filter(q => !this.naTela.has(q));
    this.fila = this.fila.filter(q => fora.includes(q));
    if (!this.fila.length) {
      this.fila = fora.map(q => [Math.random(), q]).sort(([a], [b]) => a - b).map(([, q]) => q);
      if (this.fila.length > 1 && this.fila[0] === this.ultimo) this.fila.push(this.fila.shift());
      // o casal vem um atrás do outro, para se encontrar na tela
      const [um, outro] = this.fila.filter(q => CASAL.includes(q));
      if (outro) { this.fila.splice(this.fila.indexOf(outro), 1); this.fila.splice(this.fila.indexOf(um) + 1, 0, outro); }
    }
    return this.fila.shift() ?? null;
  }
  entrou(quem, seg = rnd(...TURNO.visita)) { this.naTela.set(quem, seg); this.ultimo = quem; this.espera = rnd(...TURNO.intervalo); }
  saiu(quem) { this.naTela.delete(quem); this.espera = rnd(...TURNO.intervalo); }
  /** acabou a visita. Se não há mais ninguém para vir no lugar, ele fica. */
  podeIr(quem) {
    if (!this.podem.includes(quem)) return true;
    return this.naTela.get(quem) <= 0 && (this.naTela.size > this.quantos || this.podem.some(q => !this.naTela.has(q)));
  }
  /** chama todo mundo de uma vez; devolve quem faltava. Depois eles vão embora aos poucos, até caber em `quantos`. */
  festa() {
    const faltavam = this.podem.filter(q => !this.naTela.has(q));
    for (const q of this.podem) this.entrou(q, rnd(...TURNO.festa));
    return faltavam;
  }
}
