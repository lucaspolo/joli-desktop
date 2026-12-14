// Os passos de que são feitos os comportamentos, as cenas e os truques: falar, andar, posar, atirar, chegar em alguém. São
// geradores (src/nucleo/roteiro.js), e se usam com `yield*`. O que eles mexem no ator volta ao normal num `finally`.
import * as E from '../nucleo/entre-eles.js';
import { ate, esperar } from '../nucleo/roteiro.js';
import { RITMO } from './atores.js';
import { coisa, vFumaca } from './objetos.js';

export const VOLTA = 2 * Math.PI;
/** 0 a 1 sem começar nem parar de repente */
export const suave = k => k * k * (3 - 2 * k);
/** a altura de um arremesso em `k` (0 a 1) do caminho, com o ponto mais alto em `alto` */
export const arco = (k, alto) => 4 * k * (1 - k) * alto;

/** a que distância, em ladrilhos, um fica do outro para conversar */
export const LADO_A_LADO = 0.85;

export function criarPassos(M) {
  const { palco, papel } = M;
  /** espera a fala de antes sair do balão, para uma não apagar a outra no meio da leitura */
  function* calado(p) { yield* ate(() => !papel.falando(p)); }
  /** uma fala da lista, do jeito de p (nucleo/voce.js); `q` é o irmão com quem ele fala, se for com um */
  const texto = (p, lista, q) => { const fala = M.boca.escolher(p.quem, lista); return q ? E.comNome(fala, p.quem, q.quem) : fala; };
  /** começa a falar e segue a vida; devolve quantos segundos a fala dura */
  function* diz(p, lista, q) { yield* calado(p); return papel.falar(p, texto(p, lista, q)); }
  /** fala e só segue depois de dar tempo de ler */
  function* dizer(p, lista, q) { yield* esperar((yield* diz(p, lista, q)) + 0.4); }
  function* andar(p, [x, z], corre = false) {
    p.ritmo = corre ? RITMO.corre : RITMO.anda;
    p.ir([[x, z]]);
    try { yield* ate(() => p.estado !== 'andando'); } finally { p.ritmo = RITMO.anda; }
  }
  /** chama `quadro(k, dt)` com k de 0 a 1 durante `seg` segundos, e no fim com 1 */
  function* durante(seg, quadro) { for (let t = 0; t < seg;) { const dt = yield; t += dt; quadro(Math.min(1, t / seg), dt); } }
  function* posar(p, pose, seg) { p.pose = pose; try { yield* esperar(seg); } finally { p.pose = null; } }
  /** cresce a coisa do tamanho `de` até `para` */
  function* crescer(objeto, seg, de = 0.05, para = 1) {
    for (let t = 0; t < seg; t += yield) objeto.scale.setScalar(de + (para - de) * t / seg);
    objeto.scale.setScalar(para);
  }
  /** a coisa voa em arco de onde está até (x, z), na altura `y` */
  function* arremessar(objeto, x, z, seg, alto = 0.6, y = 0) {
    const { x: x0, y: y0, z: z0 } = objeto.position;
    for (let t = 0; t < seg; t += yield) {
      const k = t / seg;
      objeto.position.set(x0 + (x - x0) * k, y0 * (1 - k) + y * k + Math.sin(k * Math.PI) * alto, z0 + (z - z0) * k);
    }
    objeto.position.set(x, y, z);
  }
  const beirada = p => (palco.paraTela(p.pos.x, 0).x < palco.tam.w / 2 ? -1 : 1);
  /** some pela beirada, fica `seg` lá fora e entra na mesma altura; `la` roda antes de entrar */
  function* irLaFora(p, lado, seg, la = () => {}) {
    yield* andar(p, palco.fora(lado, p.pos.y), true);
    p.mostrar(false);
    try { yield* esperar(seg); la(); } finally { p.mostrar(true); }
  }
  /** leva a coisa no colo até o lugar */
  function* carregar(p, objeto, lugar) {
    p.frente.add(objeto); p.colo = true;
    try { yield* andar(p, lugar); } finally { p.frente.remove(objeto); p.colo = false; }
  }
  /** chega do lado de q, que fica esperando; devolve false se q foi embora no meio */
  function* chegarEm(p, q, corre) {
    M.chamar(q, p);
    const lado = p.pos.x < q.pos.x ? -1 : 1;
    const dentro = x => Math.abs(palco.dentro(x, q.pos.y)[0] - x) < 0.01;
    const x = q.pos.x + lado * LADO_A_LADO;
    yield* andar(p, [dentro(x) ? x : q.pos.x - lado * LADO_A_LADO, q.pos.y], corre);
    p.conversarCom(q);
    yield* esperar(0.3);
    return M.junto(q);
  }
  /** o que está quente no chão solta fumaça por `seg` segundos */
  function* fumegar(x, z, seg) {
    const fumacas = [0, 1, 2].map(i => ({ f: palco.por(coisa('fumaca', vFumaca, 60), { x, z, raio: 0.1, alto: 0.6 }), fase: i / 3 }));
    try {
      for (let t = 0; t < seg; t += yield) for (const { f, fase } of fumacas) {
        const k = (t * 0.5 + fase) % 1;
        f.objeto.position.set(x + Math.sin((k + fase) * 7) * 0.03, 0.18 + k * 0.4, z); f.objeto.scale.setScalar(1 - k * 0.8);
      }
    } finally { for (const { f } of fumacas) f.tirar(); }
  }
  /** uma baforada que anda com a velocidade `v`, em ladrilhos por segundo, e some */
  function baforada(x, y, z, v = [0, 0.25, 0], lado = 60) {
    const nuvem = palco.por(coisa('fumaca', vFumaca, lado), { x, z, raio: 0.1, alto: 0.15 });
    nuvem.objeto.position.y = y;
    nuvem.passo = dt => { const { position: o } = nuvem.objeto; o.x += v[0] * dt; o.y += v[1] * dt; o.z += v[2] * dt; };
    nuvem.sumir(0.25);
  }
  /** `n` baforadas em roda, rente ao chão */
  function poeira(x, z, n = 8, v = 0.9) { for (let i = 0; i < n; i++) { const a = i / n * VOLTA; baforada(x + Math.cos(a) * 0.15, 0.08, z + Math.sin(a) * 0.15, [Math.cos(a) * v, 0.12, Math.sin(a) * v], 30); } }
  /** o pulo de onde está até (x, z), na altura `alto` */
  function* pularPara(p, x, z, alto) {
    const { x: x0, y: z0 } = p.pos, alto0 = p.alt, seg = 0.5;
    p.puxado = true;
    try {
      for (let t = 0; t < seg; t += yield) {
        const k = t / seg;
        p.colocar(x0 + (x - x0) * k, z0 + (z - z0) * k); p.alt = alto0 + (alto - alto0) * k + Math.sin(k * Math.PI) * 0.35;
      }
      p.colocar(x, z);
    } finally { p.puxado = false; p.alt = 0; }
  }
  /** Para quem usa várias coisas: `posta(objeto, x, z, y, raio, alto)` põe uma no palco, na altura `y`, e se lembra dela.
   *  `posta.recolher(seg)` some com todas as que sobraram, e `posta.guardar(c)`, lembra de uma que outro pôs. */
  function bancada() {
    const postas = [];
    const posta = (objeto, x, z, y = 0, raio = 0.2, alto = 0.3) => { const c = palco.por(objeto, { x, z, raio, alto }); objeto.position.y = y; return posta.guardar(c); };
    posta.guardar = c => { postas.push(c); return c; };
    posta.recolher = seg => { for (const c of postas) c.sumir(seg); };
    return posta;
  }

  return { calado, texto, diz, dizer, andar, durante, posar, crescer, arremessar, beirada, irLaFora, carregar, chegarEm, fumegar, baforada, poeira, pularPara, bancada };
}
