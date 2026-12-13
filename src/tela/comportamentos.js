// O que eles fazem sozinhos. Cada comportamento é um gerador (src/nucleo/roteiro.js) e pode ser largado em qualquer
// `yield`: o que ele põe na tela ou na mão de alguém sai num `finally`.
import * as THREE from 'three';
import { VI, vSolo, vAboboraEd, vRamaAbobora, vTrufa, vTecoTeco, vHelice } from '../joli-farm/render/modelos.js';
import { vBiscoito, vOsso, vCaneca, vCanecaJoli } from '../joli-farm/render/bonecos.js';
import { ate, esperar, rnd, sorteia, sorteiaPeso } from '../nucleo/roteiro.js';
import * as E from '../nucleo/entre-eles.js';
import { maisNovo } from '../nucleo/familia.js';
import * as F from '../nucleo/falas.js';
import { linguaDe } from '../nucleo/linguas.js';
import { FAIXAS, RECADOS, avisoDaVersao } from '../nucleo/recados.js';
import { BATISMO } from '../nucleo/voce.js';
import { RITMO, coisa, vCaixote, vFumaca, vMacarrao, vMelanciona, vPrato, vTerrinha } from './atores.js';
import { criarADois } from './a-dois.js';
import { criarBola } from './bola.js';
import { criarDisco } from './disco.js';

const PRODUTOS = ['tomate', 'cenoura', 'milho', 'abobora', 'morango', 'alface', 'ovo', 'leite'];
const LADO_A_LADO = 0.85;
// quantos segundos a Luma espera alguém jogar a bolinha
const ESPERA_JOGADA = 14;
// de onde ele corre para pular na poça, e até onde a lama espirra, em ladrilhos
const DISTANCIA = 1.45, RESPINGO = 1.7;
const porquinho = q => q.quem !== 'luma';
const LANCHES = { ed: 'abobora', hud: 'morango', milton: 'milho', beto: 'tomate', pelucio: 'cenoura', patrinho: 'trufa', maurinho: 'ovo', picoca: 'alface', picolla: 'tomate', dani: 'melancia', kevin: 'milho', luma: 'biscoito' };

export function criarComportamentos(M) {
  const { palco, papel, folhas } = M;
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

  /** vai lá fora buscar a folha que `criar` devolve e traz arrastando; fala no caminho */
  function* puxar(p, falas, criar) {
    const lado = beirada(p);
    let f;
    try {
      yield* irLaFora(p, lado, 1.2, () => { f = criar(); });
      p.pose = 'puxando'; p.ritmo = 0.32;
      const largura = f.w + 110 + rnd(40, 260);
      p.ir([palco.dentro(...palco.paraChao(lado < 0 ? largura : palco.tam.w - largura, Math.max(f.h * 0.75, palco.paraTela(0, p.pos.y).y)))]);
      yield* diz(p, falas);
      while (p.estado === 'andando') {
        const t = palco.paraTela(p.pos.x, p.pos.y);
        f.por(lado < 0 ? t.x - f.w - 30 : t.x + 30, t.y - f.h * 0.75);
        yield;
      }
    } finally { p.pose = null; p.ritmo = RITMO.anda; f?.caber(); }
    return { f, lado };
  }
  /** busca o aplicativo que `criar` devolve e digita nele; devolve false se a pessoa o fechou antes do fim */
  function* escrever(p, falas, criar) {
    const { f, lado } = yield* puxar(p, falas, criar);
    f.girar(rnd(1.5, 4) * (Math.random() < 0.5 ? -1 : 1));
    f.app.comecar();
    p.angAlvo = lado * 0.8;
    try {
      if (p.trabalhar) p.trabalhar(Infinity, null); else p.pose = 'farejando';
      yield* ate(() => !f.aberta || f.app.pronto);
    } finally { p.pose = null; p.parar(); }
    if (!f.aberta) return false;
    p.olharFrente(); p.pulo = 0.45;
    return true;
  }
  /** para ao lado da folha; devolve false se ela sumiu no caminho */
  function* irAte(p, f, corre) {
    const meio = f.x + f.w / 2, lado = palco.paraTela(p.pos.x, 0).x < meio ? -1 : 1;
    const cabe = x => x > 60 && x < palco.tam.w - 60, perto = l => meio + l * (f.w / 2 + 34);
    const l = cabe(perto(lado)) ? lado : -lado;
    yield* andar(p, palco.dentro(...palco.paraChao(perto(l), f.y + f.h * 0.8)), corre);
    p.angAlvo = -l * 0.8;
    return f.aberta;
  }
  /** alguém à toa que p trate como pequeno */
  const umMenor = p => M.companhia(p, q => maisNovo(q.quem, p.quem));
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
  // ----- a lama
  const cairNaLama = (p, n, forca) => { M.lama.coroa(p.pos.x, p.pos.y, { n, forca, raio: p.raio * 0.8 }); M.lama.em(p.pos.x, p.pos.y)?.onda(p.pos.x, p.pos.y, forca); };
  /** o pulo em arco até (x, z), de pernas para a frente */
  function* saltar(p, x, z) {
    const { x: x0, y: z0 } = p.pos, seg = 0.62;
    p.puxado = true; p.pose = 'bomba';
    try {
      for (let t = 0; t < seg; t += yield) {
        const k = t / seg;
        p.colocar(x0 + (x - x0) * k, z0 + (z - z0) * k); p.alt = Math.sin(k * Math.PI) * 0.75;
      }
      p.colocar(x, z);
    } finally { p.puxado = false; p.alt = 0; p.pose = null; }
  }
  /** rola e esperneia por `seg` segundos, espirrando lama e se sujando até `sujo` */
  function* chafurdar(p, seg, sujo) {
    while (seg > 0) {
      const espera = rnd(0.22, 0.4);
      yield* esperar(espera);
      seg -= espera;
      p.sujar(p.sujeira + (sujo - p.sujeira) * 0.35);
      const dx = rnd(-0.5, 0.5) * p.altura;
      M.lama.coroa(p.pos.x + dx, p.pos.y, { n: Math.round(rnd(3, 7)), forca: rnd(0.35, 0.6), raio: 0.2 });
      M.lama.em(p.pos.x, p.pos.y)?.onda(p.pos.x + dx, p.pos.y + rnd(-0.15, 0.15), 0.5);
    }
  }
  /** sacode a lama como cachorro molhado: voa gota para todo lado, em quem estiver perto e no vidro da tela */
  function* sacudir(p) {
    p.pose = 'sacudindo';
    try {
      for (let t = 0, vidros = 0, gotas = 0; t < 1.15;) {
        const dt = yield;
        t += dt;
        for (gotas += 75 * dt; gotas > 1; gotas--) {
          const a = rnd(0, 2 * Math.PI), v = rnd(0.9, 2.5);
          M.lama.gota({ x: p.pos.x + Math.cos(a) * p.raio * 0.8, y: rnd(0.2, 0.9) * p.altura, z: p.pos.y + Math.sin(a) * p.raio * 0.6, vx: Math.cos(a) * v, vy: rnd(0.4, 2.2), vz: Math.sin(a) * v * 0.8, tam: rnd(0.016, 0.042) });
        }
        if (vidros < 3 && t > 0.2 + vidros * 0.3) { vidros++; const s = palco.paraTela(p.pos.x, p.pos.y, p.altura * 0.6); papel.sujarVidro(s.x + sinal(rnd(70, 170)), s.y + rnd(-90, 30)); }
      }
      p.limpar(0.42); respingar(p);
    } finally { p.pose = null; }
  }
  const sinal = v => (Math.random() < 0.5 ? -v : v);
  /** quem está perto leva as sobras e reclama */
  function respingar(p) {
    for (const q of M.todos()) {
      if (q === p || q.alt > 0 || p.perto(q) > RESPINGO) continue;
      q.sujar(0.36);
      if (M.livre(q)) M.fazer(q, 'respingado', comportamentos.respingado(q, p));
    }
  }

  const comportamentos = {
  *respingado(p, quem) {
    p.conversarCom(quem); p.pulo = 0.45;
    yield* dizer(p, F.deQuem(F.RESPINGO, p.quem));
    yield* sacudir(p);
  },
  *passear(p) {
    for (let n = Math.ceil(rnd(0, 2)); n > 0; n--) {
      yield* andar(p, palco.lugar(), Math.random() < 0.15);
      yield* esperar(rnd(0.3, 1.5));
    }
    if (Math.random() < 0.35) { p.olharFrente(); yield* dizer(p, F.TELA[p.quem]); }
  },
  *reparar(p) {
    p.pose = Math.random() < 0.5 ? 'sentado' : null;
    try {
      if (M.mouse.fresco()) {
        for (let t = 0; t < 4; t += yield) p.olhar(...palco.paraChao(M.mouse.x, M.mouse.y));
      } else for (const ang of [-0.9, 0.9, 0]) { p.angAlvo = ang; yield* esperar(rnd(0.7, 1.3)); }
      if (Math.random() < 0.5) { p.olharFrente(); yield* dizer(p, F.TELA[p.quem]); }
    } finally { p.pose = null; }
  },
  *cumprimentar(p) {
    p.olharFrente();
    yield* esperar(0.3);
    p.acenar(2.2);
    yield* dizer(p, F.OI[p.quem]);
  },
  *pular(p) {
    p.olharFrente();
    for (let i = 0; i < 3; i++) { p.pulo = 0.45; yield* esperar(0.55); }
  },
  *lama(p) {
    const [x, z] = M.lama.lugar(p.pos.x, p.pos.y), poca = M.lama.abrir(x, z);
    try {
      p.olhar(x, z);
      yield* esperar(0.7);
      for (let i = 0; i < 2; i++) { p.pulo = 0.45; yield* esperar(0.5); }
      yield* diz(p, F.LAMA.acha);
      yield* esperar(2.4);
      // toma distância, abaixa e pula de bomba
      const lado = p.pos.x < x ? -1 : 1;
      yield* andar(p, [x + lado * DISTANCIA, z], true);
      p.olhar(x, z);
      yield* posar(p, 'agachado', 0.4);
      yield* saltar(p, x, z);
      cairNaLama(p, 46, 1); p.sujar(0.45); p.amassar(0.42); respingar(p);
      p.olharFrente();
      yield* posar(p, 'sentado', 1.1);
      const rola = yield* diz(p, F.LAMA.rola);
      p.deLado(); p.pose = 'rolando';
      yield* esperar(0.3);
      cairNaLama(p, 18, 0.6);
      yield* chafurdar(p, 3.4, 0.54);
      p.pose = 'barriga';
      yield* chafurdar(p, 2.6, 0.58);
      p.pose = 'rolando';
      yield* chafurdar(p, Math.max(1.9, rola - 6.3), 0.62);
      p.pose = null;
      p.olharFrente();
      cairNaLama(p, 10, 0.45);
      yield* esperar(0.7);
      yield* sacudir(p);
      p.olharFrente(); p.pulo = 0.45;
      yield* dizer(p, F.LAMA.sai);
    } finally { p.pose = null; poca.secar(2.5); }
    yield* andar(p, palco.lugar());
  },
  *bilhete(p) {
    yield* puxar(p, F.BILHETE.traz, () => folhas.criarBilhete(texto(p, F.BILHETES[p.quem])));
    p.olharFrente();
    yield* dizer(p, F.BILHETE.entrega);
  },
  /** traz um aplicativo de mentira e escreve nele na frente da pessoa */
  *recado(p) {
    const falas = F.RECADO[p.quem] || F.RECADO, { quem } = p;
    if (yield* escrever(p, falas.traz, () => {
      const f = folhas.criarApp(M.boca.escolher(quem, RECADOS[quem]), quem, rotina => M.pedir(quem, rotina));
      f.aoFechar = () => M.fechou(quem);
      return f;
    })) yield* dizer(p, falas.pronto);
  },
  /** a versão nova do app; fechar no × vale por "agora não" */
  *novidade(p, versao) {
    let avisou = false;
    try {
      yield* escrever(p, F.NOVIDADE.traz, () => {
        avisou = true;
        return folhas.criarApp(avisoDaVersao(linguaDe(p.quem), versao), p.quem, rotina => { if (rotina === 'baixar') { M.baixar(); M.pedir(p.quem, 'baixou'); } });
      });
    } finally { if (!avisou) M.novidade = versao; } // largou antes de o papel aparecer: fica para o próximo
  },
  *baixou(p) {
    p.olharFrente(); p.pulo = 0.45; papel.coracao(p);
    yield* dizer(p, F.NOVIDADE.baixa);
  },
  *perseguirMouse(p) {
    const falas = F.MOUSE[p.quem] || F.MOUSE;
    yield* diz(p, falas.corre);
    p.ritmo = RITMO.corre;
    try {
      for (let t = 0; t < 8;) {
        const alvo = palco.dentro(...palco.paraChao(M.mouse.x, M.mouse.y));
        if (Math.hypot(alvo[0] - p.pos.x, alvo[1] - p.pos.y) < 0.3) {
          p.parar(); p.olharFrente(); p.pulo = 0.45;
          yield* dizer(p, falas.pegou);
          return;
        }
        p.ir([alvo]);
        t += yield;
      }
      p.parar(); p.olharFrente();
      yield* dizer(p, falas.fugiu);
    } finally { p.ritmo = RITMO.anda; }
  },
  *nanar(p) {
    p.olharFrente();
    yield* dizer(p, F.deQuem(F.SONO, p.quem));
    p.pose = 'dormindo';
    try {
      for (let n = Math.round(rnd(3, 6)); n > 0; n--) { yield* esperar(1.6); papel.falar(p, 'Zzz...', 2.6); yield* esperar(3.4); }
    } finally { p.pose = null; }
    p.pulo = 0.45;
    yield* dizer(p, F.deQuem(F.ACORDA, p.quem));
  },

  // o Ed: uma abóbora, da semente à colheita
  *horta(p) {
    const [x, z] = palco.lugar();
    yield* andar(p, palco.dentro(x, z - 0.6));
    const terra = coisa('solo', () => vSolo(false), 21, [8, 0, 8]), solo = palco.por(terra, { x: p.pos.x, z: p.pos.y + 0.6, raio: 0.4, alto: 0.1 });
    const vaso = { x: terra.position.x, z: terra.position.z };
    const abobora = coisa('abobora', vAboboraEd, 58);
    let rama, pe;
    try {
      p.olharFrente();
      terra.scale.setScalar(0.05);
      yield* diz(p, F.HORTA.cava);
      p.trabalhar(2.6, 'enxada');
      yield* crescer(terra, 2.6);
      rama = palco.por(coisa('rama', vRamaAbobora, 48), { ...vaso, raio: 0.35, alto: 0.2 });
      rama.objeto.position.y = 0.05;
      p.trabalhar(2.4, 'regador');
      yield* crescer(rama.objeto, 2.4, 0.05, 0.7);
      terra.geometry = coisa('soloMolhado', () => vSolo(true), 21, [8, 0, 8]).geometry;
      yield* diz(p, F.HORTA.rega);
      pe = palco.por(abobora, { ...vaso, raio: 0.3, alto: 0.45 });
      abobora.position.y = 0.05;
      p.trabalhar(7, 'regador');
      yield* crescer(abobora, 7, 0.1);
      p.parar(); p.pulo = 0.45;
      yield* dizer(p, F.HORTA.colhe);
      pe.tirar(); pe = null; solo.sumir(); rama.sumir();
      abobora.position.set(0, -0.1, 0.1);
      const [fx, fz] = palco.lugar();
      yield* carregar(p, abobora, [fx, fz]);
      palco.por(abobora, { x: fx, z: fz + 0.5, raio: 0.3, alto: 0.4 }).sumir(25);
      abobora.position.y = 0;
      p.olharFrente();
    } finally { solo.sumir(); rama?.sumir(); pe?.sumir(); }
  },

  // o Hud: corre até cansar, e aí dorme
  *correria(p) {
    yield* diz(p, F.CORRERIA.vai);
    for (let n = 0; n < 6; n++) yield* andar(p, palco.lugar(), true);
    p.olharFrente();
    yield* dizer(p, F.CORRERIA.cansa);
    yield* comportamentos.nanar(p);
  },

  // o Milton: sai a pé, passa duas vezes de teco-teco e volta
  *aviao(p) {
    p.olharFrente();
    yield* dizer(p, F.AVIAO.sai);
    let lado = beirada(p);
    yield* andar(p, palco.fora(lado, p.pos.y), true);
    p.mostrar(false);
    const voo = new THREE.Group(), teco = coisa('teco', vTecoTeco, 38, [8, 0, 0.5]), helice = coisa('helice', vHelice, 38);
    helice.position.set(17.6 / 38, 5.5 / 38, 0); teco.add(helice);
    const sombra = p.sombra.clone(); sombra.visible = true; sombra.position.set(0, 0.004, 0); sombra.scale.set(0.5, 1, 0.3);
    voo.add(teco, sombra);
    const aviao = palco.por(voo, { x: 0, z: 0, raio: 0.75, alto: 1.75, folga: 40 });
    const piloto = { pos: new THREE.Vector2(), alto: 1.6 };
    try {
      for (let volta = 0; volta < 2; volta++, lado = -lado) {
        // mais para baixo na tela, para o avião e o balão caberem no alto
        const z = palco.paraChao(0, rnd(330, palco.tam.h - 40))[1], de = palco.fora(lado, z)[0] + lado * 1.2;
        voo.rotation.y = lado < 0 ? 0 : Math.PI;
        let t = 0, falou = false;
        // na segunda passada, em vez de falar, puxa uma faixa; o voo só acaba quando ela também saiu da tela
        const faixa = volta ? papel.criarFaixa(texto(p, FAIXAS)) : null, fim = -de - lado * (faixa ? palco.impulso(faixa.w, 0)[0] : 0);
        try { for (let x = de; (x - fim) * lado > 0;) {
          const dt = yield;
          t += dt; x -= lado * 1.9 * dt;
          voo.position.set(x, 0, z);
          teco.position.y = 1.1 + Math.sin(t * 2.2) * 0.12; teco.rotation.set(Math.sin(t * 1.7) * 0.16, 0, Math.cos(t * 2.2) * 0.06);
          helice.rotation.x += dt * 40;
          piloto.pos.set(x, z);
          if (faixa) { const c = palco.paraTela(x + lado * 0.75, z, teco.position.y + 0.15); faixa.por(c.x, c.y, lado, t); }
          else if (!falou && Math.abs(x) < Math.abs(de) * 0.8) { falou = true; papel.falar(piloto, texto(p, F.AVIAO.voa)); }
        } } finally { faixa?.tirar(); }
        papel.calar(piloto);
        yield* esperar(1.5);
      }
      p.colocar(...palco.fora(lado, p.pos.y));
    } finally { papel.calar(piloto); aviao.tirar(); p.mostrar(true); }
    yield* andar(p, palco.lugar());
    p.olharFrente(); p.acenar(2);
    yield* dizer(p, F.AVIAO.volta);
  },

  // o Beto: traz um caixote do Joli Market
  *entrega(p) {
    p.olharFrente();
    yield* dizer(p, F.ENTREGA.sai);
    yield* irLaFora(p, beirada(p), 1.5);
    const caixote = coisa('caixote', vCaixote, 34), [x, z] = palco.lugar();
    caixote.position.set(0, -0.1, 0.05);
    yield* carregar(p, caixote, [x, z]);
    p.olharFrente();
    const chao = palco.por(caixote, { x, z: z + 0.5, raio: 0.35, alto: 0.3 });
    caixote.position.y = 0;
    try {
      yield* diz(p, F.ENTREGA.chega);
      for (let i = 0; i < 4; i++) {
        const nome = sorteia(PRODUTOS), produto = palco.por(coisa('produto' + nome, VI[nome], 42), { x, z: z + 0.5, raio: 0.2, alto: 0.7 });
        const a = Math.PI * (0.1 + 0.27 * i);
        try {
          produto.objeto.position.y = 0.2;
          yield* arremessar(produto.objeto, x + Math.cos(a) * 0.75, z + 0.5 + Math.sin(a) * 0.55, 0.55);
        } finally { produto.sumir(20 + i); }
      }
      yield* esperar(0.6);
      yield* dizer(p, F.ENTREGA.fim);
    } finally { chao.sumir(); }
  },

  // o Pelúcio e a Picoça: um café para um irmão, ou para quem está do outro lado da tela
  *cafe(p) {
    const caneca = p.quem === 'picoca' ? coisa('canecaJoli', vCanecaJoli, 26) : coisa('caneca', vCaneca, 30), q = M.companhia(p, porquinho);
    caneca.position.y = -0.05;
    p.mao.add(caneca);
    try {
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      yield* dizer(p, q ? F.CAFE.oferece : F.CAFE.sozinho, q);
      const x = q ? (p.pos.x + q.pos.x) / 2 : p.pos.x, z = p.pos.y + 0.35;
      const posta = palco.por(caneca, { x, z, raio: 0.15, alto: 0.6 });
      caneca.position.y = 0;
      posta.sumir(20);
      if (q && M.junto(q)) { q.pulo = 0.45; yield* diz(q, F.CAFE.agradece, p); }
      yield* fumegar(x, z, 8);
    } finally { p.mao.remove(caneca); if (q) M.dispensar(q); }
  },

  // o Patrinho: fareja, cava e acha uma trufa
  *trufa(p) {
    for (let i = 0; i < 3; i++) {
      p.pose = 'farejando'; p.ritmo = 0.3;
      p.ir([palco.dentro(p.pos.x + rnd(-1.3, 1.3), p.pos.y + rnd(-1, 1))]);
      if (i !== 1) yield* diz(p, F.TRUFA.fareja);
      try { yield* ate(() => p.estado !== 'andando'); yield* esperar(0.4); } finally { p.pose = null; p.ritmo = RITMO.anda; }
    }
    p.olharFrente();
    const [x, z] = [p.pos.x, p.pos.y + 0.5];
    const terra = palco.por(coisa('terrinha', vTerrinha, 30), { x, z, raio: 0.25, alto: 0.2 }), trufa = coisa('trufa', vTrufa, 30);
    try {
      const cavando = yield* diz(p, F.TRUFA.cava);
      p.trabalhar(cavando, 'pa');
      yield* crescer(terra.objeto, cavando, 0.2, 1.1);
      p.parar();
      trufa.position.y = -0.12;
      p.mao.add(trufa); p.pulo = 0.45;
      yield* posar(p, 'mostrando', yield* diz(p, F.TRUFA.acha));
      yield* andar(p, palco.lugar());
    } finally { p.mao.remove(trufa); terra.sumir(); }
  },

  // o Maurinho: passa a trena na tela inteira
  *medir(p) {
    const lado = beirada(p), z = palco.lugar()[1];
    yield* andar(p, palco.dentro(...palco.fora(lado, z)));
    yield* dizer(p, F.MEDIR.mede);
    const trena = papel.criarTrena(), { w } = palco.tam, de = lado < 0 ? 0 : w, y = palco.paraTela(0, p.pos.y).y + 14;
    try {
      p.ritmo = 0.7;
      p.ir([palco.dentro(...palco.fora(-lado, p.pos.y))]);
      while (p.estado === 'andando') { trena.esticar(de, palco.paraTela(p.pos.x, 0).x, y); yield; }
      trena.esticar(0, w, y);
      p.olharFrente();
      yield* dizer(p, F.MEDIR.conta(w));
    } finally { trena.tirar(); p.ritmo = RITMO.anda; }
  },

  // o Kevin: um susto em quem estiver por perto; sozinho, em quem está do outro lado da tela
  *assustar(p) {
    const q = M.companhia(p);
    if (q) { yield* comportamentos.susto(p, q); return; }
    p.olharFrente();
    yield* dizer(p, F.KEVIN.trama);
    const lado = beirada(p);
    yield* irLaFora(p, lado, 2.2);
    try {
      p.pose = 'espreita'; p.ritmo = 0.26;
      p.ir([palco.dentro(p.pos.x - lado * 2.6, p.pos.y + 0.6)]);
      yield* ate(() => p.estado !== 'andando', 20);
      p.olharFrente();
      yield* esperar(0.9);
      p.pose = 'buu'; p.pulo = 0.45;
      yield* esperar((yield* diz(p, F.KEVIN.buu)) * 0.6);
      papel.calar(p);
      p.pose = 'rindo';
      yield* dizer(p, F.KEVIN.ri);
    } finally { p.pose = null; p.ritmo = RITMO.anda; }
  },
  /** sai, volta de lençol e assombra a tela até alguém ver as patinhas */
  *assombrar(p) {
    try {
      yield* irLaFora(p, beirada(p), 1.6, () => p.fantasiar(true));
      for (let i = 0; i < 3; i++) { yield* diz(p, F.KEVIN.fantasma); yield* andar(p, palco.lugar()); yield* esperar(0.6); }
      const q = M.companhia(p);
      p.olharFrente();
      if (q) { q.conversarCom(p); yield* calado(p); yield* dizer(q, F.KEVIN.flagra); }
      yield* calado(p);
      p.pulo = 0.45; p.fantasiar(false);
      yield* esperar(0.4);
      p.pose = 'rindo';
      yield* dizer(p, F.KEVIN.revela);
    } finally { p.fantasiar(false); p.pose = null; }
  },
  // o Dani: uma melancia do tamanho dele, de lanche
  *melancia(p) {
    p.olharFrente();
    yield* dizer(p, F.MELANCIA.sai);
    yield* irLaFora(p, beirada(p), 1.5);
    const inteira = coisa('melanciona', vMelanciona, 57), [x, z] = palco.lugar();
    inteira.position.set(0, -0.12, 0.2);
    yield* carregar(p, inteira, [x, z]);
    p.olharFrente();
    const chao = palco.por(inteira, { x, z: z + 0.75, raio: 0.45, alto: 0.6 });
    inteira.position.y = 0;
    try {
      yield* dizer(p, F.MELANCIA.chega);
      p.olhar(x, z + 1);
      for (const corte of [7, 0, -7]) {
        yield* posar(p, 'farejando', 1.1);
        inteira.geometry = coisa('melanciona' + corte, () => vMelanciona(corte), 57, [0.5, 0, 0.5]).geometry;
        if (corte === 7) yield* diz(p, F.MELANCIA.come);
      }
      yield* posar(p, 'farejando', 1.1);
    } finally { chao.tirar(); }
    p.pulo = 0.45; papel.coracao(p);
    yield* dizer(p, F.MELANCIA.fim);
  },
  // a Picolla, e de vez em quando a Picoça: cuida de um mais novo, ou de quem está do outro lado da tela
  *cuidar(p) {
    const q = umMenor(p);
    try {
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      p.acenar(2);
      yield* dizer(p, F.deQuem(F.CUIDA.pergunta, p.quem));
      if (q) { if (!M.junto(q)) return; yield* dizer(q, F.CUIDA.resposta, p); }
      p.acenar(2);
      yield* dizer(p, F.deQuem(F.CUIDA.conselho, p.quem));
      papel.coracao(p);
    } finally { if (q) M.dispensar(q); }
  },
  // a Picolla: um prato de macarronada para um mais novo, ou para quem está do outro lado da tela
  *macarronada(p) {
    const jantar = new THREE.Group(), macarrao = coisa('macarrao', vMacarrao, 40);
    jantar.add(coisa('prato', vPrato, 40), macarrao);
    let q, mesa;
    try {
      p.olharFrente();
      yield* dizer(p, F.MACARRONADA.sai);
      jantar.position.set(0, -0.08, 0.12);
      yield* irLaFora(p, beirada(p), 1.5, () => p.mao.add(jantar));
      q = umMenor(p);
      if (q) { if (!(yield* chegarEm(p, q))) return; } else { yield* andar(p, palco.lugar()); p.olharFrente(); }
      const x = q ? (p.pos.x + q.pos.x) / 2 : p.pos.x, z = p.pos.y + 0.45;
      mesa = palco.por(jantar, { x, z, raio: 0.32, alto: 0.7 });
      jantar.position.y = 0;
      yield* dizer(p, q ? F.MACARRONADA.traz : F.MACARRONADA.sozinha, q);
      if (!q) { yield* fumegar(x, z, 8); return; }
      if (!M.junto(q)) return;
      M.segurar(q);
      q.olhar(x, z); q.pose = 'farejando';
      for (const resto of [0.85, 0.7, 0.5, 0.3, 0]) { yield* esperar(0.8); if (!M.junto(q)) return; if (resto) macarrao.scale.setScalar(resto); else jantar.remove(macarrao); }
      q.pose = null; q.conversarCom(p); q.pulo = 0.45;
      yield* dizer(q, F.MACARRONADA.come, p);
      papel.coracao(p);
      yield* dizer(p, F.MACARRONADA.fim, q);
    } finally { p.mao.remove(jantar); mesa?.sumir(q ? 1 : 25); if (q) { if (M.junto(q)) q.pose = null; M.dispensar(q); } }
  },
  /** a pessoa arremessou um mais novo (M.socorro): a Picolla corre para ver se machucou e dá a bronca */
  *acudir(p, q) {
    p.pulo = 0.45;
    papel.falar(p, texto(p, F.ACODE.corre, q));
    p.ritmo = RITMO.corre;
    try {
      for (let t = 0; t < 8 && p.perto(q) > 1; t += yield) p.ir([palco.dentro(q.pos.x + Math.sign(p.pos.x - q.pos.x || 1) * LADO_A_LADO, q.pos.y)]);
      p.parar(); p.conversarCom(q);
      yield* ate(() => M.livre(q), 6);
      if (M.livre(q)) M.chamar(q, p);
      papel.coracao(p);
      yield* dizer(p, F.ACODE.ve, q);
      if (M.junto(q)) yield* dizer(q, F.ACODE.resposta, p);
      p.olharFrente();
      yield* dizer(p, F.ACODE.bronca);
    } finally { p.ritmo = RITMO.anda; M.dispensar(q); }
  },
  *pulinhos(p) {
    yield* diz(p, F.PULINHOS);
    p.ir([palco.lugar()]);
    yield* ate(() => { if (p.pulo <= 0) p.pulo = 0.45; return p.estado !== 'andando'; });
    p.olharFrente();
  },

  // a Luma: larga a bolinha na frente da pessoa e vai buscar onde ela jogar; se ninguém joga, joga sozinha
  *bolinha(p) {
    const bola = criarBola(palco);
    let dica, solta;
    const naBoca = () => { bola.tirar(); bola.objeto.position.set(0, -0.08, 0); bola.objeto.rotation.set(0, 0, 0); p.mao.add(bola.objeto); };
    M.bola = bola;
    naBoca();
    try {
      for (let vez = 0; ; vez++) {
        p.olharFrente();
        bola.por(...palco.dentro(p.pos.x, p.pos.y + 0.6));
        if (!vez) dica = papel.criarDica('Arraste e solte para jogar');
        yield* diz(p, vez ? F.LUMA.traz : F.LUMA.joga);
        for (let t = 0; t < ESPERA_JOGADA && !bola.jogada; t += yield) {
          dica?.por(palco.paraTela(bola.x, bola.z));
          p.pose = bola.naMao ? null : 'sentado';
          if (bola.naMao) { t = 0; p.olhar(bola.x, bola.z); if (p.pulo <= 0) p.pulo = 0.45; }
        }
        p.pose = null;
        dica?.tirar(); dica = null;
        if (!bola.jogada) { if (!vez) break; yield* dizer(p, F.LUMA.guarda); return; }
        papel.calar(p);
        const volta = [p.pos.x, p.pos.y];
        p.ritmo = RITMO.corre;
        for (let t = 0; t < 12 && (Math.hypot(bola.x - p.pos.x, bola.z - p.pos.y) > 0.4 || bola.objeto.position.y > 0.45 || bola.naMao); t += yield) p.ir([[bola.x, bola.z]]);
        p.parar(); naBoca();
        yield* andar(p, volta, true);
      }
      naBoca();
      const [x, z] = palco.lugar();
      yield* diz(p, F.LUMA.sozinha);
      solta = palco.por(bola.objeto, { x: p.pos.x, z: p.pos.y, raio: 0.16, alto: 1 });
      bola.objeto.position.y = 0.3;
      p.ritmo = RITMO.corre; p.ir([[x, z]]);
      yield* arremessar(bola.objeto, x, z, 0.9, 0.8);
      yield* ate(() => p.estado !== 'andando');
      solta.tirar(); solta = null; naBoca();
      yield* posar(p, 'sentado', yield* diz(p, F.LUMA.traz));
    } finally { p.ritmo = RITMO.anda; p.pose = null; dica?.tirar(); solta?.tirar(); bola.tirar(); p.mao.remove(bola.objeto); M.bola = null; }
  },
  *morder(p) {
    const q = M.companhia(p, porquinho);
    if (!q) return;
    p.ritmo = RITMO.corre;
    try {
      for (let t = 0; t < 8; t += yield) {
        if (p.perto(q) < 0.72) { p.parar(); p.virarPara(q); M.fazer(q, 'mordido', comportamentos.mordido(q, p)); break; }
        p.ir([[q.pos.x - Math.sin(q.ang) * 0.5, q.pos.y - Math.cos(q.ang) * 0.5]]);
      }
    } finally { p.ritmo = RITMO.anda; }
    yield* posar(p, 'latindo', 1.6);
  },
  *cavar(p) {
    const terra = palco.por(coisa('terrinha', vTerrinha, 30), { x: p.pos.x + Math.sin(p.ang) * 0.5, z: p.pos.y + Math.cos(p.ang) * 0.5, raio: 0.25, alto: 0.2 });
    const achado = Math.random() < 0.5 ? coisa('osso', vOsso, 40) : coisa('cenouraBoca', VI.cenoura, 55);
    try {
      const cavando = yield* diz(p, F.LUMA.cava);
      p.pose = 'farejando';
      yield* crescer(terra.objeto, cavando, 0.2);
      p.pose = null;
      p.mao.add(achado);
      yield* dizer(p, F.LUMA.achou);
      yield* andar(p, palco.lugar(), true);
    } finally { p.pose = null; p.mao.remove(achado); terra.sumir(); }
  },
  *latir(p) {
    p.olharFrente();
    yield* posar(p, 'latindo', yield* diz(p, F.LUMA.late));
  },

  // o disco voador do ETzinho leva um porquinho para cima e devolve
  *disco(p) {
    const falas = F.DISCO[p.quem] || F.DISCO, { w, h } = palco.tam;
    // embaixo na tela, para o disco caber em cima dele
    yield* andar(p, palco.paraChao(rnd(260, w - 260), Math.max(h - 60, 0) - rnd(0, Math.max(0, h - 540))));
    const lado = Math.random() < 0.5 ? -1 : 1, disco = criarDisco(), { corpo } = disco;
    const voo = palco.por(corpo, { x: palco.fora(lado, 0)[0] + lado, z: p.pos.y, raio: 0.9, alto: 1.1 });
    function* voar(ate, seg) {
      const de = corpo.position.x;
      for (let t = 0; t < seg;) { const dt = yield; t += dt; const k = Math.min(1, t / seg); disco.passo(dt); corpo.position.x = de + (ate - de) * k * k * (3 - 2 * k); }
    }
    /** segura o disco no lugar enquanto o comportamento de dentro anda */
    function* pairando(g) { for (let r = g.next(); !r.done;) { const dt = yield; disco.passo(dt); r = g.next(dt); } }
    try {
      yield* voar(p.pos.x, 2.6);
      p.olharFrente();
      yield* pairando(dizer(p, falas.ve));
      disco.raio(true);
      p.puxado = true;
      const dura = yield* diz(p, falas.sobe);
      for (let t = 0; t < dura;) { const dt = yield; t += dt; disco.passo(dt); p.alt = 0.75 * Math.min(1, t / 2.5) + Math.sin(t * 2.4) * 0.04 * Math.min(1, t); p.angAlvo = t * 0.9; }
      disco.raio(false);
      p.puxado = false; p.queda = 0; p.olharFrente();
      yield* pairando(ate(() => p.alt <= 0, 3));
      yield* voar(palco.fora(-lado, 0)[0] - lado, 2.2);
    } finally { p.puxado = false; voo.tirar(); }
    yield* dizer(p, falas.volta);
  },

  // o Maurinho endireita a janela que ficou torta
  *alinhar(p) {
    const f = M.torta();
    if (!f || !(yield* irAte(p, f))) return;
    yield* dizer(p, F.ALINHAR.ve);
    const de = f.giro;
    p.trabalhar(1.8, null);
    for (let t = 0; t < 1.8; t += yield) f.girar(de * (1 - t / 1.8));
    f.girar(0);
    p.olharFrente();
    yield* dizer(p, F.ALINHAR.fim);
  },

  // o Hud muda a janela de lugar, e ela fica torta
  *baguncar(p) {
    const f = M.folha();
    if (!f || !(yield* irAte(p, f, true))) return;
    yield* dizer(p, F.BAGUNCAR.ve);
    const { x, y, giro } = f, paraX = x + rnd(120, 260) * (x > palco.tam.w / 2 ? -1 : 1), paraY = y + rnd(-60, 60), paraGiro = rnd(3, 7) * (Math.random() < 0.5 ? -1 : 1);
    const dx = palco.paraTela(p.pos.x, 0).x - x, dy = palco.paraTela(0, p.pos.y).y - y;
    p.pose = 'puxando';
    try {
      for (let t = 0; t < 2.4 && f.aberta; t += yield) {
        const k = t / 2.4;
        f.giro = giro + (paraGiro - giro) * k;
        f.por(x + (paraX - x) * k, y + (paraY - y) * k + Math.sin(t * 14) * 3);
        p.colocar(...palco.dentro(...palco.paraChao(f.x + dx, f.y + dy)));
      }
    } finally { p.pose = null; if (f.aberta) f.caber(); }
    p.olharFrente(); p.pulo = 0.45;
    yield* dizer(p, F.BAGUNCAR.fim);
  },

  // a Luma foge com um papel (ou uma janela) na boca
  *roubar(p) {
    const f = M.folha();
    if (!f || !(yield* irAte(p, f, true))) return;
    yield* dizer(p, F.ROUBAR.ve);
    if (!f.aberta) return;
    yield* diz(p, F.ROUBAR.foge);
    const lado = beirada(p);
    p.ritmo = 0.8;
    p.ir([palco.fora(lado, p.pos.y)]);
    try {
      while (f.aberta && (f.x + f.w > 0 && f.x < palco.tam.w)) {
        const t = palco.paraTela(p.pos.x, p.pos.y, p.altura * 0.6);
        f.por(lado < 0 ? t.x + 20 : t.x - f.w - 20, t.y - f.h * 0.5);
        if (p.estado !== 'andando') p.ir([[p.pos.x + lado * 3, p.pos.y]]);
        yield;
      }
    } finally { p.ritmo = RITMO.anda; if (f.x + f.w <= 0 || f.x >= palco.tam.w) f.fechar(); else f.caber(); }
    yield* andar(p, palco.lugar());
  },

  // os que ninguém escolhe sozinho: vêm do mouse, do menu, da bandeja ou de outro comportamento
  *reparou(p) {
    p.acenar(1.8);
    yield* dizer(p, F.REPAROU[p.quem]);
  },
  /** ri enquanto a pessoa esfrega o mouse nele (`p.cocega`, em segundos, que o mouse renova) */
  *cocegas(p) {
    p.olharFrente(); p.pose = 'cocegas';
    papel.falar(p, texto(p, F.deQuem(F.COCEGAS, p.quem)));
    try {
      for (let t = 0, proximo = 0; p.cocega > 0 || t < 1.2;) {
        if (t >= proximo) { papel.coracao(p); proximo += 0.6; }
        const dt = yield;
        t += dt; p.cocega -= dt;
      }
    } finally { p.pose = null; }
  },
  *truque(p) {
    p.olharFrente();
    if (p.quem === 'luma') { yield* posar(p, 'sentado', yield* diz(p, F.TRUQUE.luma)); return; }
    for (let i = 0; i < 2; i++) { p.pulo = 0.45; yield* posar(p, 'girando', 0.5); }
    p.pose = 'mostrando';
    try { yield* dizer(p, F.TRUQUE[p.quem]); } finally { p.pose = null; }
  },
  *bravo(p) {
    p.olharFrente(); p.pulo = 0.45;
    yield* dizer(p, F.deQuem(F.BRAVO, p.quem));
    const { x } = palco.paraTela(p.pos.x, 0), { w } = palco.tam;
    yield* andar(p, [palco.paraChao(x < w / 2 ? rnd(w * 0.65, w - 100) : rnd(100, w * 0.35), 0)[0], palco.lugar()[1]], true);
  },
  *reclamar(p) {
    p.olharFrente(); p.pulo = 0.45;
    yield* dizer(p, (F.RECADO[p.quem] || F.RECADO).fechou);
  },
  /** cai uma comida do lado dele, e ele come em três mordidas */
  *lanche(p) {
    const falas = F.LANCHE[p.quem] || {}, nome = LANCHES[p.quem], modelo = { trufa: vTrufa, biscoito: vBiscoito }[nome] ?? VI[nome];
    const [x, z] = palco.dentro(p.pos.x + (beirada(p) < 0 ? 0.9 : -0.9), p.pos.y + 0.1);
    const comida = palco.por(coisa('lanche' + nome, modelo, 34), { x, z, raio: 0.25, alto: 0.5 }), { objeto } = comida;
    try {
      p.olhar(x, z);
      for (let y = 1.8, v = 0; y > 0;) { const dt = yield; v += 9 * dt; y -= v * dt; objeto.position.y = Math.max(0, y); }
      yield* dizer(p, falas.ve ?? F.LANCHE.ve);
      yield* andar(p, [x - Math.sign(x - p.pos.x) * 0.5, z], true);
      p.olhar(x, z);
      for (const resto of [0.7, 0.4, 0]) { yield* posar(p, 'farejando', 0.8); if (resto) objeto.scale.setScalar(resto); else comida.tirar(); }
    } finally { comida.tirar(); }
    p.olharFrente(); papel.coracao(p); p.pulo = 0.45;
    yield* dizer(p, falas.come ?? F.LANCHE.come);
  },
  *chegar(p) {
    yield* andar(p, palco.lugar());
    yield* comportamentos.cumprimentar(p);
    const q = M.companhia(p);
    if (q) yield* comportamentos.encontrar(p, q);
  },
  /** chegou e já tinha alguém: corre para o irmão, e os dois emendam numa cena */
  *encontrar(p, q) {
    try {
      if (!(yield* chegarEm(p, q, true))) return;
      p.pulo = q.pulo = 0.45;
      yield* esperar(papel.falar(p, texto(p, E.ENCONTRO, q)) + 0.3);
    } finally { M.dispensar(q); }
    yield* comportamentos.brincar(p, q);
  },
  /** uma cena qualquer das que servem para a dupla */
  *brincar(p, com) {
    const q = com ?? M.companhia(p) ?? M.qualquer(p);
    if (!q) return;
    const cenas = E.cenasDe(p.quem, q.quem);
    if (!M.temFotografo(p, q)) delete cenas.foto;
    yield* comportamentos[sorteiaPeso(cenas)](p, q);
  },
  *chamarIrmao(p) {
    const vem = M.visita();
    p.olharFrente();
    if (vem) yield* dizer(p, E.CHAMA_IRMAO, vem);
  },
  *partir(p) {
    p.olharFrente(); p.acenar(2.5);
    yield* dizer(p, F.TCHAU[p.quem]);
    const q = M.companhia(p);
    if (q) { q.conversarCom(p); q.acenar(2.5); papel.falar(q, texto(q, E.ATE_LOGO, p)); }
    yield* andar(p, palco.fora(beirada(p), p.pos.y));
    M.tirar(p);
  },
  *acompanhar(q, p) { for (let t = 0; t < 25; t += yield) if (p.perto(q) < 4) q.conversarCom(p); },
  /** fica por conta de quem conduz a cena (a-dois.js), que larga ele no fim; o limite é para o caso de ela falhar */
  *emCena() { yield* esperar(120); },
  *mordido(p, luma) {
    papel.calar(p); p.pulo = 0.45;
    yield* diz(p, F.LUMA.mordida);
    const d = Math.sign(p.pos.x - luma.pos.x) || 1;
    yield* esperar(0.5);
    yield* andar(p, palco.dentro(p.pos.x + d * 1.6, p.pos.y + rnd(-0.6, 0.6)), true);
    p.virarPara(luma);
    yield* esperar(1);
  },
  *carinho(p) {
    p.olharFrente(); p.pulo = 0.45;
    papel.coracao(p);
    yield* dizer(p, F.CARINHO[p.quem]);
  },
  *pego(p) {
    p.puxado = true; p.olharFrente();
    yield* diz(p, F.deQuem(F.PEGO, p.quem));
    try { yield* ate(() => false); } finally { p.puxado = false; }
  },
  /** `com` é o irmão em cima de quem a pessoa soltou ele */
  *solto(p, voou, com) {
    yield* ate(() => p.alt <= 0, 6);
    if (com && M.livre(com)) { yield* comportamentos.abraco(p, com); return; }
    const lugar = palco.dentro(p.pos.x, p.pos.y);
    if (Math.hypot(lugar[0] - p.pos.x, lugar[1] - p.pos.y) > 0.05) yield* andar(p, lugar, true);
    p.olharFrente();
    if (voou) { M.socorro(p); yield* posar(p, 'tonto', (yield* diz(p, F.deQuem(F.TONTO, p.quem)))); return; }
    yield* dizer(p, F.deQuem(F.SOLTO, p.quem));
  },
  /** chama a mamãe ou o papai para nada, ou quase: uma fala atrás da outra, cada uma com o seu gesto */
  *manha(p) {
    p.olharFrente();
    try {
      for (const [fala, gesto] of M.boca.manha(p.quem)) {
        yield* calado(p);
        p.pose = null;
        if (gesto === 'pulo') p.pulo = 0.45; else if (gesto) p.pose = gesto;
        yield* esperar(papel.falar(p, fala) + 0.3);
      }
    } finally { p.pose = null; }
    papel.coracao(p);
  },
  /** a pessoa acabou de escolher como quer ser chamada */
  *batizado(p) {
    p.olharFrente(); p.pulo = 0.45; papel.coracao(p);
    yield* dizer(p, BATISMO);
  },
  /** um ao lado do outro; só um em cada três fala, para os balões vizinhos não se taparem */
  *reunir(p, lugar, vez) {
    yield* andar(p, lugar, true);
    p.olharFrente(); p.acenar(2.5); p.pulo = 0.45;
    if (vez % 3 === 0) yield* dizer(p, F.CHAMADO); else yield* esperar(5);
  },
  };
  return Object.assign(comportamentos, criarADois(M, { calado, texto, andar, posar, arremessar, chegarEm, LANCHES }));
}
