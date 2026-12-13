// O laço: quem está na tela, o que cada um faz agora, o mouse e o recorte da janela.
import * as THREE from 'three';
import { cenasDe } from '../nucleo/entre-eles.js';
import { FAMILIA, gostosDe, maisNovo } from '../nucleo/familia.js';
import { Mente, rnd, sorteia, sorteiaPeso } from '../nucleo/roteiro.js';
import { TURNO, Turnos } from '../nucleo/turnos.js';
import { Boca } from '../nucleo/voce.js';
import { PEGADA, criarAtor } from './atores.js';
import { criarComportamentos } from './comportamentos.js';
import { criarPalco } from './palco.js';
import { criarFolhas } from './folhas.js';
import { criarLama } from './lama.js';
import { criarMenu } from './menu.js';
import { criarPapel } from './papel.js';
import { voz } from './som.js';

const { ponte } = window;
const MOUSE_VELHO = 3000;
// um porquinho só entra na conversa ou leva mordida se estiver à toa
const NAO_SOCORRE = new Set(['pego', 'solto', 'chegar', 'partir', 'acudir']);
const A_TOA = new Set([null, 'passear', 'reparar', 'pular', 'cumprimentar']);

const palco = criarPalco(document.getElementById('tela')), papel = criarPapel(palco), folhas = criarFolhas(palco), lama = criarLama(palco);
const menu = criarMenu(palco, (p, rotina) => { if (atores.has(p.quem)) mandar(p, rotina); }, p => [
  atores.size > 1 ? ['Brincar com alguém', 'brincar'] : ['Chamar alguém', 'chamarIrmao'],
  ...(FAMILIA[p.quem].gosta.lama ? [['Rolar na lama', 'lama']] : []),
]);
const atores = new Map(), turnos = new Turnos();
// o respiro entre uma coisa e outra, em segundos
const PAUSA = [2, 6];

const M = {
  palco, papel, folhas, lama, boca: new Boca(),
  mouse: { x: 0, y: 0, quando: -Infinity, fresco: () => performance.now() - M.mouse.quando < MOUSE_VELHO },
  fazer(p, nome, gerador) { largar(p); p.mente.fazer(nome, gerador); },
  /** alguém à toa que não seja p */
  companhia(p, serve = () => true) {
    const l = [...atores.values()].filter(q => q !== p && M.livre(q) && serve(q));
    return l.length ? sorteia(l) : null;
  },
  todos: () => [...atores.values()].filter(q => q.raiz.visible),
  livre: q => atores.has(q.quem) && A_TOA.has(q.mente.fazendo) && !papel.falando(q) && q.alt <= 0,
  /** alguém que larga o que estiver fazendo, porque foi a pessoa que pediu */
  qualquer(p) {
    const q = [...atores.values()].find(q => q !== p && q !== pegada?.p && !['chegar', 'partir'].includes(q.mente.fazendo) && q.raiz.visible);
    if (q) papel.calar(q);
    return q ?? null;
  },
  nome: p => FAMILIA[p.quem].nome,
  bola: null,
  /** traz alguém agora: `quem`, só para uma ponta (de `seg` segundos, se disser), ou o próximo da vez. Devolve o ator, ou
   *  null se não pode vir. */
  visita(quem, seg) {
    const vem = turnos.visita(quem, seg);
    if (vem) trazer(vem);
    return atores.get(vem) ?? null;
  },
  /** a foto precisa do Hud: um dos dois, ou lá fora e podendo vir */
  temFotografo: (...dupla) => dupla.some(p => p.quem === 'hud') || (turnos.podem.includes('hud') && !atores.has('hud')),
  chamar: (q, p) => M.fazer(q, 'acompanhar', faz.acompanhar(q, p)),
  /** p se esborrachou: se for um dos pequenos, a Picolla larga o que estiver fazendo e vem */
  socorro(p) {
    const mana = atores.get('picolla');
    if (!mana || !maisNovo(p.quem, 'picolla') || mana.alt > 0 || NAO_SOCORRE.has(mana.mente.fazendo)) return;
    papel.calar(mana); mandar(mana, 'acudir', p);
  },
  segurar: q => M.fazer(q, 'emCena', faz.emCena()),
  junto: q => q.mente.fazendo === 'acompanhar' || q.mente.fazendo === 'emCena',
  dispensar: q => { if (M.junto(q)) largar(q); },
  /** uma folha que ainda fica um tempo na tela, e uma que está torta */
  folha: () => folhas.achar(f => f.falta > 15),
  torta: () => folhas.achar(f => f.falta > 15 && Math.abs(f.giro) > 1),
  /** o botão de um aviso manda o dono dele, se ainda estiver por aqui */
  /** a versão nova que ninguém anunciou ainda, ou null */
  novidade: null,
  baixar: () => ponte.baixar(),
  pedir(quem, rotina) { const p = atores.get(quem); if (p && p !== pegada?.p) { papel.calar(p); mandar(p, rotina); } },
  fechou(quem) { const p = atores.get(quem); if (p && (A_TOA.has(p.mente.fazendo) || p.mente.fazendo === 'recado')) { papel.calar(p); mandar(p, 'reclamar'); } },
  tirar(p) { papel.calar(p); p.sair(); atores.delete(p.quem); turnos.saiu(p.quem); },
};
const faz = criarComportamentos(M);
const pode = {
  perseguirMouse: () => M.mouse.fresco(),
  manha: () => M.boca.pais,
  morder: p => M.companhia(p, q => q.quem !== 'luma'),
  recado: () => folhas.quantas() < 2,
  alinhar: () => M.torta(), baguncar: () => M.folha(), roubar: () => M.folha(),
};

function largar(p) {
  p.mente.parar();
  p.largarCarona(); p.parar(); p.pose = null; p.colo = p.colado = false; p.pausa = rnd(...PAUSA);
}
const mandar = (p, nome, ...resto) => M.fazer(p, nome, faz[nome](p, ...resto));

function decidir(p) {
  if (turnos.podeIr(p.quem)) { mandar(p, 'partir'); return; }
  if (batizar) { batizar = false; mandar(p, 'batizado'); return; }
  if (M.novidade) { const versao = M.novidade; M.novidade = null; mandar(p, 'novidade', versao); return; }
  const q = M.companhia(p), cenas = q && cenasDe(p.quem, q.quem);
  if (cenas && !M.temFotografo(p, q)) delete cenas.foto;
  const gostos = gostosDe(p.quem, new Date().getHours(), cenas);
  for (const [k, f] of Object.entries(pode)) if (gostos[k] && !f(p)) gostos[k] = 0;
  const escolha = sorteiaPeso(gostos);
  if (cenas && escolha in cenas) mandar(p, escolha, q); else mandar(p, escolha);
}

// ----- quem está na tela (quem pode vir, e quantos por vez, vêm da bandeja)
function trazer(quem) {
  const p = criarAtor(palco, quem);
  p.mente = new Mente();
  p.colocar(...palco.fora(Math.random() < 0.5 ? -1 : 1, palco.lugar()[1]));
  atores.set(quem, p);
  mandar(p, 'chegar');
}
ponte.receber('familia', familia => {
  turnos.configurar(familia);
  for (const p of atores.values()) if (!familia.podem.includes(p.quem) && p.mente.fazendo !== 'partir') mandar(p, 'partir');
});
// quem está na tela comenta o nome novo; se estão todos chegando ou indo, o primeiro que ficar livre
let batizar = false;
ponte.receber('voce', voce => {
  M.boca.definir(voce);
  batizar = M.boca.voce.tipo !== 'nenhum' && atores.size > 0;
  const p = batizar && M.qualquer();
  if (p) { batizar = false; mandar(p, 'batizado'); }
});
ponte.receber('novidade', versao => { M.novidade = versao; });
ponte.receber('mouse', ({ x, y }) => Object.assign(M.mouse, { x, y, quando: performance.now() }));
ponte.receber('nanar', () => { for (const p of atores.values()) mandar(p, 'nanar'); });
ponte.receber('chamar', () => {
  turnos.festa().forEach(trazer);
  const l = [...atores.values()], passo = Math.min(130, (palco.tam.w - 200) / l.length);
  l.forEach((p, i) => mandar(p, 'reunir', palco.paraChao(palco.tam.w / 2 + (i - (l.length - 1) / 2) * passo, palco.tam.h * 0.62), i));
});

// ----- o mouse: passar por cima chama a atenção, esfregar faz cócegas, clicar faz carinho (dois cliques, um truque;
// cliques demais, bravo), arrastar pega no colo e solta com o impulso da mão, e o botão direito abre o menu
const ALTO_PEGO = 0.35, ARRASTO = 5;
const DOIS_CLIQUES = 350, CLIQUES_DEMAIS = { quantos: 6, em: 4000 };
const ESFREGAR = { vaivens: 4, em: 1100, minimo: 12 };
const ATENCAO = { depois: 0.7, outraVez: 25 };
const TROMBADA = 80; // em pixels, entre os pés dos dois
const ARREMESSO = 500; // em pixels por segundo; mais devagar que isso é só soltar
const EM_CIMA = 0.9; // em ladrilhos: soltar um tão perto assim do outro é juntar os dois
let pegada = null;
const ponteiro = { x: 0, y: 0, dentro: false, em: null, tempo: 0, virou: 0, rumo: 0, vaivens: [] };

function quemEm(x, y) {
  let achado = null;
  for (const p of atores.values()) {
    const c = p.caixa(), folga = 12;
    const dentro = x > c.x + folga && x < c.x + c.width - folga && y > c.y + folga && y < c.y + c.height - folga;
    if (dentro && p.raiz.visible && (!achado || p.pos.y > achado.pos.y)) achado = p;
  }
  return achado;
}
// na captura, antes das folhas: quem está na frente delas é o porquinho
addEventListener('pointerdown', e => {
  if (e.button === 0 && !menu.em(e.clientX, e.clientY) && M.bola?.em(e.clientX, e.clientY)) {
    e.stopPropagation(); e.preventDefault();
    document.documentElement.setPointerCapture(e.pointerId);
    M.bola.pegar();
    pegada = { bola: M.bola, arrastou: true, rastro: [] };
    return;
  }
  const p = !menu.em(e.clientX, e.clientY) && quemEm(e.clientX, e.clientY);
  if (!p || (e.button !== 0 && e.button !== 2)) return;
  e.stopPropagation(); e.preventDefault();
  if (e.button === 2) { papel.calar(p); largar(p); p.olharFrente(); menu.abrir(p, e.clientX, e.clientY); return; }
  document.documentElement.setPointerCapture(e.pointerId);
  const pe = palco.paraTela(p.pos.x, p.pos.y, p.alt);
  pegada = { p, x: e.clientX, y: e.clientY, dx: pe.x - e.clientX, dy: pe.y - e.clientY, arrastou: false, rastro: [] };
}, true);
addEventListener('pointermove', e => {
  Object.assign(ponteiro, { dentro: true, x: e.clientX, y: e.clientY });
  Object.assign(M.mouse, { x: e.clientX, y: e.clientY, quando: performance.now() });
  if (!pegada) { if (!e.buttons) esfregar(e); return; }
  const { p, bola, x, y, dx, dy, rastro } = pegada;
  if (!pegada.arrastou) {
    if (Math.hypot(e.clientX - x, e.clientY - y) < ARRASTO) return;
    pegada.arrastou = true;
    papel.calar(p); mandar(p, 'pego');
    p.alt = ALTO_PEGO; p.queda = 0;
    voz(p.quem);
  }
  rastro.push({ x: e.clientX, y: e.clientY, t: e.timeStamp });
  // fica um ponto de antes dos 100 ms: se a tela engasga no meio do gesto, sem ele não sobra de onde tirar a velocidade
  while (rastro[1]?.t < e.timeStamp - 100) rastro.shift();
  if (bola) { bola.levar(e.clientX, e.clientY); return; }
  const alto = palco.paraTela(0, 0).y - palco.paraTela(0, 0, ALTO_PEGO).y;
  p.colocar(...palco.paraChao(e.clientX + dx, e.clientY + dy + alto));
});
document.documentElement.addEventListener('pointerleave', () => { ponteiro.dentro = false; });

/** a do mouse ao soltar, em pixels por segundo; parado na mão antes disso, não é arremesso */
function velocidade(rastro, agora) {
  const a = rastro[0], b = rastro.at(-1), dt = a ? (b.t - a.t) / 1000 : 0;
  return dt > 0.015 && agora - b.t < 60 ? [(b.x - a.x) / dt, (b.y - a.y) / dt] : [0, 0];
}
function soltar(e) {
  if (!pegada) return;
  const { p, bola, arrastou, rastro } = pegada;
  pegada = null;
  if (bola) { bola.soltar(...velocidade(rastro, e.timeStamp)); return; }
  // ele pode ter saído da tela pela bandeja com o botão ainda apertado
  if (!atores.has(p.quem)) return;
  papel.calar(p);
  if (!arrastou) { clicar(p, e.timeStamp); return; }
  const [vx, vy] = velocidade(rastro, e.timeStamp), voou = Math.hypot(vx, vy) > ARREMESSO;
  mandar(p, 'solto', voou, voou ? null : M.companhia(p, q => p.perto(q) < EM_CIMA));
  if (voou) p.lancar(vx, vy);
}
addEventListener('pointerup', soltar);
addEventListener('pointercancel', soltar);

function clicar(p, agora) {
  if (p.mente.fazendo === 'bravo') return;
  const antes = p.cliques?.at(-1) ?? -Infinity;
  p.cliques = [...(p.cliques ?? []).filter(t => agora - t < CLIQUES_DEMAIS.em), agora];
  voz(p.quem);
  if (p.cliques.length >= CLIQUES_DEMAIS.quantos) { p.cliques = []; mandar(p, 'bravo'); } else mandar(p, agora - antes < DOIS_CLIQUES ? 'truque' : 'carinho');
}
function esfregar(e) {
  const d = e.clientX - ponteiro.virou, rumo = Math.sign(d);
  if (rumo === ponteiro.rumo) ponteiro.virou = e.clientX;
  if (rumo === ponteiro.rumo || Math.abs(d) < ESFREGAR.minimo) return;
  ponteiro.rumo = rumo; ponteiro.virou = e.clientX;
  ponteiro.vaivens = [...ponteiro.vaivens.filter(t => e.timeStamp - t < ESFREGAR.em), e.timeStamp];
  const p = ponteiro.em;
  if (!p || ponteiro.vaivens.length < ESFREGAR.vaivens) return;
  p.cocega = 0.9;
  if (p.mente.fazendo !== 'cocegas') { voz(p.quem); mandar(p, 'cocegas'); }
}
/** quem está embaixo do mouse olha para ele e, se ele ficar, puxa assunto */
function atencao(dt) {
  const p = ponteiro.dentro && !pegada && !menu.em(ponteiro.x, ponteiro.y) ? quemEm(ponteiro.x, ponteiro.y) : null;
  if (p !== ponteiro.em) Object.assign(ponteiro, { em: p, tempo: 0, vaivens: [] });
  for (const q of atores.values()) if (menu.de(q)) q.pausa = Math.max(q.pausa, 1);
  if (!p) return;
  ponteiro.tempo += dt;
  const { fazendo } = p.mente;
  if (fazendo === null) { p.pausa = Math.max(p.pausa, 0.8); p.angAlvo = Math.max(-0.8, Math.min(0.8, (ponteiro.x - palco.paraTela(p.pos.x, 0).x) / 60)); }
  const agora = performance.now() / 1000;
  if (ponteiro.tempo < ATENCAO.depois || menu.de(p) || !A_TOA.has(fazendo) || papel.falando(p) || agora - (p.reparou ?? -Infinity) < ATENCAO.outraVez) return;
  p.reparou = agora;
  mandar(p, 'reparou');
}

// ----- onde a janela existe para o mouse
// No Linux a página diz em que áreas o clique pega (entrada-x11.js), porque pelo XWayland não dá para saber que o mouse
// chegou perto. No Windows dá (M.mouse): a janela é transparente ao clique, e só pega o mouse quando ele está em cima de
// alguém.
const GRADE = 16, RECORTE_A_CADA = 0.05;
let faltaRecorte = 0, formaAntes = '', pegaAntes = false;
function areaInteira(a) {
  const x = Math.max(0, Math.floor(a.x / GRADE) * GRADE), y = Math.max(0, Math.floor(a.y / GRADE) * GRADE);
  const x1 = Math.min(palco.tam.w, Math.ceil((a.x + a.width) / GRADE) * GRADE), y1 = Math.min(palco.tam.h, Math.ceil((a.y + a.height) / GRADE) * GRADE);
  return x1 > x && y1 > y ? { x, y, width: x1 - x, height: y1 - y } : null;
}
function recortar() {
  if (!ponte.linux) {
    const { x, y } = M.mouse, pega = !!pegada || !!quemEm(x, y) || M.bola?.em(x, y) || folhas.em(x, y) || menu.em(x, y);
    if (pega !== pegaAntes) ponte.pegarMouse(pegaAntes = pega);
    return;
  }
  const areas = [];
  // arrastando, a janela inteira, para o mouse não escapar de quem ficou para trás
  if (pegada?.arrastou) areas.push({ x: 0, y: 0, width: palco.tam.w, height: palco.tam.h });
  else {
    for (const p of atores.values()) if (p.raiz.visible) areas.push(p.caixa());
    areas.push(...folhas.areas(), ...menu.areas(), ...(M.bola?.areas() ?? []));
  }
  const forma = areas.map(areaInteira).filter(Boolean);
  const texto = JSON.stringify(forma);
  if (texto !== formaAntes) ponte.forma(forma);
  formaAntes = texto;
}

// ----- a lama em quem anda: dentro da poça, chapinha; fora, quem está molhado pinga e deixa pegadas, e seco, esfarela
const PASSO_LAMA = 0.17;
function pingar(p, dt) {
  if (p.lama <= 0 || !p.raiz.visible || (!p.molhado && !p.esfarelando) || Math.random() > dt * (p.esfarelando ? 5 : 3.2) * p.sujo) return;
  const a = rnd(0, 2 * Math.PI);
  lama.gota({ x: p.pos.x + Math.cos(a) * p.raio * 0.6, y: p.alt + rnd(0.15, 0.6) * p.altura, z: p.pos.y + Math.abs(Math.sin(a)) * p.raio * 0.6, tam: rnd(0.014, 0.026), fica: p.esfarelando ? 2 : 6, seca: p.esfarelando });
}
function pisar(p) {
  p.naPoca = !!lama.em(p.pos.x, p.pos.y);
  if (p.estado !== 'andando' || (!p.naPoca && !p.molhado)) return;
  const u = p.ultimaPegada;
  if (u && Math.hypot(p.pos.x - u.x, p.pos.y - u.y) < PASSO_LAMA) return;
  p.pe = -(p.pe || 1);
  p.ultimaPegada = p.pos.clone();
  if (p.naPoca) {
    p.sujar(0.3);
    lama.em(p.pos.x, p.pos.y).onda(p.pos.x, p.pos.y, 0.45);
    lama.coroa(p.pos.x, p.pos.y, { n: 4, forca: 0.35, raio: p.raio * 0.5 });
    return;
  }
  const m = new THREE.Mesh(PEGADA.geometria, PEGADA.material);
  m.position.y = 0.003;
  palco.por(m, { x: p.pos.x + Math.cos(p.ang) * 0.08 * p.pe, z: p.pos.y - Math.sin(p.ang) * 0.08 * p.pe, raio: 0.045, alto: 0, folga: 2 }).sumir(12);
}

// dois porquinhos não ocupam o mesmo lugar: quem está perto demais escorrega para o lado
function separar(dt) {
  const l = [...atores.values()].filter(p => !p.puxado && !p.colado && p.raiz.visible);
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
    const a = l[i], b = l[j], dx = b.pos.x - a.pos.x, dz = b.pos.y - a.pos.y, d = Math.hypot(dx, dz) || 0.01, falta = (a.raio + b.raio) * 0.8 - d;
    if (falta <= 0) continue;
    const k = Math.min(falta, dt) / d / 2;
    a.pos.x -= dx * k; a.pos.y -= dz * k; b.pos.x += dx * k; b.pos.y += dz * k;
  }
}

// quem foi arremessado em cima de outro derruba ele também
function trombar() {
  for (const p of atores.values()) {
    if (Math.abs(p.impulso) < 2) continue;
    for (const q of atores.values()) {
      if (q === p || q.puxado || q.impulso || q.montado || !q.raiz.visible) continue;
      // pelo que se vê: quem voa pode estar bem mais à frente no chão e mesmo assim passar em cima do outro na tela
      const a = palco.paraTela(p.pos.x, p.pos.y, p.alt), b = palco.paraTela(q.pos.x, q.pos.y, q.alt);
      if (Math.hypot(a.x - b.x, a.y - b.y) > TROMBADA) continue;
      const empurrao = p.impulso * 0.7;
      papel.calar(q); mandar(q, 'solto', true);
      q.impulso = empurrao; q.alt = 0.01; q.queda = -2.4;
      p.impulso *= -0.35;
    }
  }
}

// cada quadro custa a tela inteira para quem junta as janelas: com todo mundo parado no lugar, 30 por segundo bastam;
// andando (ou na mão), 30 dão trancos
const FPS = 30, FPS_ANDANDO = 60;
let mexendo = true, lugarAntes = 0;
function alguemSaiuDoLugar() {
  let soma = 0;
  for (const p of atores.values()) soma += p.pos.x * 7 + p.pos.y + p.alt * 3;
  for (const { objeto: { position: o } } of palco.coisas) soma += o.x * 7 + o.z + o.y * 3;
  const saiu = soma !== lugarAntes;
  lugarAntes = soma;
  return saiu || [...palco.coisas, ...atores.values()].some(c => c.ligeiro);
}
let antes = performance.now(), escondida = false;
ponte.receber('escondida', sim => { escondida = sim; });
function quadro(agora) {
  // primeiro, para um erro num comportamento não congelar os outros
  requestAnimationFrame(quadro);
  if (escondida || agora - antes < 1000 / (pegada || mexendo ? FPS_ANDANDO : FPS) - 2) return;
  const dt = Math.min(0.05, (agora - antes) / 1000);
  antes = agora;
  const chega = turnos.passo(dt);
  if (chega) trazer(chega);
  for (const p of [...atores.values()]) {
    if (p.mente.fazendo) p.mente.avancar(dt);
    else if (!papel.falando(p) && (p.pausa -= dt) <= 0) decidir(p);
  }
  trombar(); separar(dt); M.bola?.passo(dt);
  for (const p of atores.values()) { p.atualizar(dt); p.secar(dt); pisar(p); pingar(p, dt); }
  atencao(dt);
  papel.passo(dt); folhas.passo(dt); menu.passo(dt);
  palco.desenhar(dt, [...atores.values()].filter(p => p.raiz.visible).map(p => p.caixa()));
  mexendo = alguemSaiuDoLugar();
  if ((faltaRecorte -= dt) <= 0) { faltaRecorte = RECORTE_A_CADA; recortar(); }
}
requestAnimationFrame(quadro);
ponte.pronta();

// para experimentar pelo console (README): joli.mandar('ed', 'horta')
window.joli = { atores, turnos, TURNO, M, menu, ponteiro, mandar: (quem, nome) => mandar(atores.get(quem), nome) };
