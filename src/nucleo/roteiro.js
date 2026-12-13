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

const ultimos = new WeakMap();
/** um item da lista, nunca o mesmo duas vezes seguidas */
export function sorteia(lista) {
  let i = Math.floor(Math.random() * lista.length);
  if (lista.length > 1 && i === ultimos.get(lista)) i = (i + 1) % lista.length;
  ultimos.set(lista, i);
  return lista[i];
}
