// A vida na tela: quem está nela, o que cada um resolve fazer e o que acontece quando dois se encostam. Não sabe da página
// nem do mouse (tela.js), e por isso roda também nos testes.
import * as THREE from 'three';
import { A_DOIS, cenasDe } from '../nucleo/entre-eles.js';
import { FAMILIA, gostosDe, maisNovo } from '../nucleo/familia.js';
import { Mente, rnd, sorteia, sorteiaPeso } from '../nucleo/roteiro.js';
import { Turnos } from '../nucleo/turnos.js';
import { Boca } from '../nucleo/voce.js';
import { PEGADA, RITMO, criarAtor } from './atores.js';
import { criarComportamentos } from './comportamentos.js';

const MOUSE_VELHO = 3000;
const NAO_SOCORRE = new Set(['pego', 'solto', 'chegar', 'partir', 'acudir']);
// um porquinho só entra na conversa ou leva mordida se estiver à toa
const A_TOA = new Set([null, 'passear', 'reparar', 'pular', 'cumprimentar']);
const TROMBADA = 80; // em pixels, entre os pés dos dois
// o respiro entre uma coisa e outra, em segundos
const PAUSA = [2, 6];
const PASSO_LAMA = 0.17;

/** `baixar` é o que acontece quando a pessoa aceita a versão nova */
export function criarVida({ palco, papel, folhas, lama, baixar = () => {} }) {
  const atores = new Map(), turnos = new Turnos();
  const M = {
    palco, papel, folhas, lama, boca: new Boca(),
    /** quem a pessoa está segurando, ou null */
    naMao: null,
    mouse: { x: 0, y: 0, quando: -Infinity, fresco: () => performance.now() - M.mouse.quando < MOUSE_VELHO },
    fazer(p, nome, gerador) { largar(p); p.mente.fazer(nome, gerador); },
    /** alguém à toa que não seja p */
    companhia(p, serve = () => true) {
      const l = [...atores.values()].filter(q => q !== p && M.livre(q) && serve(q));
      return l.length ? sorteia(l) : null;
    },
    /** todos os que estão à toa, menos p, do mais perto ao mais longe */
    livres: p => [...atores.values()].filter(q => q !== p && M.livre(q)).sort((a, b) => p.perto(a) - p.perto(b)),
    todos: () => [...atores.values()].filter(q => q.raiz.visible),
    livre: q => atores.has(q.quem) && A_TOA.has(q.mente.fazendo) && !papel.falando(q) && q.alt <= 0,
    /** alguém que larga o que estiver fazendo, porque foi a pessoa que pediu */
    qualquer(p, serve = () => true) {
      const q = [...atores.values()].find(q => q !== p && serve(q) && q !== M.naMao && !['chegar', 'partir'].includes(q.mente.fazendo) && q.raiz.visible);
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
    /** a versão nova que ninguém anunciou ainda, ou null */
    novidade: null,
    /** a pessoa escolheu como quer ser chamada, e ninguém comentou ainda */
    batizar: false,
    baixar,
    /** o botão de um aviso manda o dono dele, se ainda estiver por aqui */
    pedir(quem, rotina) { const p = atores.get(quem); if (p && p !== M.naMao) { papel.calar(p); mandar(p, rotina); } },
    fechou(quem) { const p = atores.get(quem); if (p && (A_TOA.has(p.mente.fazendo) || p.mente.fazendo === 'recado')) { papel.calar(p); mandar(p, 'reclamar'); } },
    tirar(p) { papel.calar(p); p.sair(); atores.delete(p.quem); turnos.saiu(p.quem); },
  };
  const faz = criarComportamentos(M);
  const pode = {
    perseguirMouse: () => M.mouse.fresco(),
    manha: p => M.boca.pais(p.quem),
    morder: p => M.companhia(p, q => q.quem !== 'luma'),
    recado: () => folhas.quantas() < 2,
    alinhar: () => M.torta(), baguncar: () => M.folha(), roubar: () => M.folha(),
  };

  function largar(p) {
    p.mente.parar();
    p.largarCarona(); p.parar(); p.endireitar(); p.pose = null; p.ritmo = RITMO.anda; p.colo = p.colado = false; p.pausa = rnd(...PAUSA);
  }
  const mandar = (p, nome, ...resto) => M.fazer(p, nome, faz[nome](p, ...resto));

  function decidir(p) {
    if (turnos.podeIr(p.quem)) { mandar(p, 'partir'); return; }
    if (M.batizar && M.boca.comenta(p.quem)) { M.batizar = false; mandar(p, 'batizado'); return; }
    if (M.novidade) { const versao = M.novidade; M.novidade = null; mandar(p, 'novidade', versao); return; }
    const q = M.companhia(p), cenas = q && cenasDe(p.quem, q.quem, M.livres(p).length + 1);
    if (cenas && !M.temFotografo(p, q)) delete cenas.foto;
    const gostos = gostosDe(p.quem, new Date().getHours(), cenas);
    for (const [k, f] of Object.entries(pode)) if (gostos[k] && !f(p)) gostos[k] = 0;
    const escolha = sorteiaPeso(gostos);
    if (cenas && escolha in A_DOIS) mandar(p, escolha, q); else mandar(p, escolha);
  }

  function trazer(quem) {
    const p = criarAtor(palco, quem);
    p.mente = new Mente();
    p.colocar(...palco.fora(Math.random() < 0.5 ? -1 : 1, palco.lugar()[1]));
    atores.set(quem, p);
    mandar(p, 'chegar');
  }

  // ----- a lama em quem anda: dentro da poça, chapinha; fora, quem está molhado pinga e deixa pegadas, e seco, esfarela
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
    const l = [...atores.values()].filter(p => !p.puxado && !p.suspenso && !p.colado && p.raiz.visible);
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
        if (q === p || q.puxado || q.suspenso || q.impulso || q.montado || !q.raiz.visible) continue;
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

  /** anda a vida de todos em `dt` segundos */
  function passo(dt) {
    const chega = turnos.passo(dt);
    if (chega) trazer(chega);
    for (const p of [...atores.values()]) {
      if (p.mente.fazendo) p.mente.avancar(dt);
      else if (!papel.falando(p) && (p.pausa -= dt) <= 0) decidir(p);
    }
    trombar(); separar(dt); M.bola?.passo(dt);
    for (const p of atores.values()) { p.atualizar(dt); p.secar(dt); pisar(p); pingar(p, dt); }
  }

  return { M, faz, atores, turnos, mandar, largar, trazer, passo, estaAToa: p => A_TOA.has(p.mente.fazendo) };
}
