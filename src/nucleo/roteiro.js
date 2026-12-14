// O motor dos comportamentos: cada um é um gerador que anda um passo por quadro. `yield` espera o próximo quadro e
// devolve o dt, em segundos. É gerador, e não async, porque precisa poder ser largado no meio (o porquinho foi pego pelo
// mouse): `parar` chama o return() do gerador, e o `finally` de cada comportamento recolhe o que ele tinha posto na tela.

export function* esperar(seg) { for (let t = 0; t < seg;) t += yield; }
export function* ate(pronto, limite = Infinity) { for (let t = 0; t < limite && !pronto();) t += yield; }

export class Mente {
  constructor() { this.gerador = null; this.fazendo = null; }
  fazer(nome, gerador) {
    this.parar();
    this.gerador = gerador; this.fazendo = nome;
    this.avancar();
  }
  parar() {
    const g = this.gerador;
    this.gerador = null; this.fazendo = null;
    if (g) g.return();
  }
  avancar(dt) {
    const g = this.gerador;
    if (!g) return;
    // o passo pode ter trocado de comportamento (uma rotina que emenda em outra): só limpa se ainda for o mesmo
    if (g.next(dt).done && this.gerador === g) { this.gerador = null; this.fazendo = null; }
  }
}

export const rnd = (a, b) => a + Math.random() * (b - a);

/** uma chave de { chave: peso }, com sorte proporcional ao peso; null se nenhuma tem peso */
export function sorteiaPeso(pesos, sorte = Math.random()) {
  const lista = Object.entries(pesos).filter(([, p]) => p > 0);
  let r = sorte * lista.reduce((a, [, p]) => a + p, 0);
  for (const [k, p] of lista) if ((r -= p) < 0) return k;
  return lista.length ? lista.at(-1)[0] : null;
}

const sacos = new WeakMap();
/** Um item da lista, como quem tira de um saco: ninguém sai de novo antes de todos os outros, nem duas vezes seguidas
 *  quando o saco enche. */
export function sorteia(lista) {
  const saco = sacos.get(lista) ?? { resta: [], ultimo: -1 }, { ultimo } = saco;
  if (!saco.resta.length) saco.resta = lista.map((_, i) => i);
  let n = Math.floor(Math.random() * saco.resta.length);
  if (saco.resta.length > 1 && saco.resta[n] === ultimo) n = (n + 1) % saco.resta.length;
  [saco.ultimo] = saco.resta.splice(n, 1);
  sacos.set(lista, saco);
  return lista[saco.ultimo];
}
