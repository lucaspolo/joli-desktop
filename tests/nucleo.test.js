import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONVERSAS, QUALQUER_DUPLA, QUALQUER_TRIO, conversasDe, rodasDe } from '../src/nucleo/conversas/index.js';
import { lerConversas } from '../src/nucleo/conversas/ler.js';
import * as ENTRE from '../src/nucleo/entre-eles.js';
import { Gotas } from '../src/nucleo/gotas.js';
import { DE_FORA, FAMILIA, eFilho, gostosDe, maisNovo } from '../src/nucleo/familia.js';
import { Mente, esperar, ate, sorteia, sorteiaPeso } from '../src/nucleo/roteiro.js';
import * as FALAS from '../src/nucleo/falas.js';
import { MAMAE, MANHA, NOME, PAPAI, SOBRE } from '../src/nucleo/mamae-papai.js';
import { LINGUAS, linguaDe, naLingua } from '../src/nucleo/linguas.js';
import { FAIXAS, RECADOS, avisoDaVersao } from '../src/nucleo/recados.js';
import { TURNO, Turnos } from '../src/nucleo/turnos.js';
import { versaoNova } from '../src/nucleo/versao.js';
import { BATISMO, Boca, NOME_MAX, arrumarVoce, listaEm } from '../src/nucleo/voce.js';
import { lerSenha, pedidoDosRetangulos } from '../src/principal/entrada-x11.js';

test('esperar conta os segundos dos quadros, e não quantos quadros foram', () => {
  for (const dt of [0.1, 0.25]) {
    const c = new Mente();
    c.fazer('espera', esperar(1));
    let t = 0;
    while (c.fazendo) { c.avancar(dt); t += dt; }
    assert.ok(t >= 1 && t < 1 + 2 * dt, `com dt ${dt} levou ${t}`);
  }
});

test('ate desiste no limite de tempo', () => {
  const c = new Mente();
  c.fazer('nunca', ate(() => false, 1));
  for (let i = 0; i < 12; i++) c.avancar(0.1);
  assert.equal(c.fazendo, null);
});

test('largar um comportamento no meio recolhe o que ele pôs na tela, também o de dentro', () => {
  const c = new Mente(), tela = new Set();
  function* dentro() { tela.add('abóbora'); try { yield* esperar(10); } finally { tela.delete('abóbora'); } }
  function* horta() { tela.add('terra'); try { yield* dentro(); } finally { tela.delete('terra'); } }
  c.fazer('horta', horta());
  c.avancar(0.1);
  assert.deepEqual([...tela], ['terra', 'abóbora']);
  c.parar();
  assert.equal(tela.size, 0);
  assert.equal(c.fazendo, null);
});

test('fazer outra coisa larga a de antes primeiro', () => {
  const c = new Mente(), ordem = [];
  function* a() { try { yield* esperar(10); } finally { ordem.push('fim de a'); } }
  function* b() { ordem.push('começo de b'); yield* esperar(1); }
  c.fazer('a', a()); c.fazer('b', b());
  assert.deepEqual(ordem, ['fim de a', 'começo de b']);
  assert.equal(c.fazendo, 'b');
});

test('sorteiaPeso respeita os pesos e pula os zerados', () => {
  const p = { a: 1, b: 0, c: 3 };
  assert.equal(sorteiaPeso(p, 0), 'a');
  assert.equal(sorteiaPeso(p, 0.24), 'a');
  assert.equal(sorteiaPeso(p, 0.26), 'c');
  assert.equal(sorteiaPeso(p, 0.999), 'c');
  assert.equal(sorteiaPeso({ a: 0 }), null);
});

test('sorteia nunca repete a fala de antes', () => {
  const l = ['a', 'b', 'c'];
  for (let i = 0, antes = null; i < 200; i++) { const x = sorteia(l); assert.notEqual(x, antes); antes = x; }
});

test('de noite todo mundo tem mais sono', () => {
  assert.ok(gostosDe('ed', 23).nanar > gostosDe('ed', 15).nanar);
  assert.ok(gostosDe('ed', 3).nanar > gostosDe('ed', 15).nanar);
  assert.equal(FAMILIA.ed.gosta.nanar, gostosDe('ed', 15).nanar);
});

const TODOS = Object.keys(FAMILIA), DUPLAS = TODOS.flatMap((a, i) => TODOS.slice(i + 1).map(b => [a, b]));

test('o pôr do sol é só do Popo e da Popi, e os dois vêm um atrás do outro', () => {
  for (const [a, b] of DUPLAS) assert.equal(ENTRE.serve('namorar', a, b), a === 'popo' && b === 'popi', `${a} e ${b}`);
  for (let i = 0; i < 40; i++) {
    const t = new Turnos(), vieram = [];
    t.configurar({ podem: TODOS, quantos: 1 });
    while (vieram.length < TODOS.length) vieram.push(t.proximo());
    assert.deepEqual([...vieram].sort(), [...TODOS].sort());
    assert.equal(Math.abs(vieram.indexOf('popo') - vieram.indexOf('popi')), 1, vieram.join());
  }
});

test('toda dupla tem três conversas ou mais, e quem fala nelas existe', () => {
  for (const dupla of DUPLAS) assert.ok(conversasDe(...dupla).length >= 3, `${dupla.join(' e ')} têm ${conversasDe(...dupla).length}`);
  // conversa pronta não passa por Boca.tratar: um {n} sairia escrito assim no balão
  for (const conversa of CONVERSAS) for (const [quem, fala] of conversa) { assert.ok(quem in FAMILIA, `${quem}: ${fala}`); assert.doesNotMatch(fala, /[{}[\]]/); }
  assert.deepEqual(conversasDe('popo', 'ed'), conversasDe('ed', 'popo'));
});

test('a roda chama quem tem conversa escrita com ele, e só quem está na tela', () => {
  assert.deepEqual(rodasDe('ed', ['hud', 'dani', 'beto']), [['dani', 'hud']]);
  assert.deepEqual(rodasDe('ed', ['hud', 'beto']), []);
  for (const quem of TODOS) for (const roda of rodasDe(quem, TODOS)) assert.ok(!roda.includes(quem) && conversasDe(quem, ...roda).length, `${quem} com ${roda}`);
});

test('uma conversa é um parágrafo, com os gestos entre colchetes', () => {
  const lida = lerConversas('\n# Ed e Hud\ned: Oi!\nhud [pulo ♥]: Oi: tudo bem?\n\n# só um comentário\n\nhud: Tchau.\n');
  assert.deepEqual(lida, [[['ed', 'Oi!', []], ['hud', 'Oi: tudo bem?', ['pulo', '♥']]], [['hud', 'Tchau.', []]]]);
  assert.throws(() => lerConversas('ed: Oi!\ntudo bem?'), /tudo bem/);
});

test('a cena escolhida serve para a dupla, na ordem que for', () => {
  for (const [a, b] of DUPLAS) assert.deepEqual(ENTRE.cenasDe(a, b), ENTRE.cenasDe(b, a));
  assert.ok(!('jokenpo' in ENTRE.cenasDe('ed', 'luma')));
  assert.ok(!('carona' in ENTRE.cenasDe('ed', 'beto')));
  assert.deepEqual(ENTRE.carona('ed', 'hud'), { leve: 'hud', forte: 'ed' });
  assert.deepEqual(ENTRE.carona('picoca', 'ed'), { leve: 'ed', forte: 'picoca' });
  assert.deepEqual(ENTRE.carona('beto', 'dani'), { leve: 'beto', forte: 'dani' });
  assert.equal(ENTRE.carona('dani', 'picoca'), null);
});

test('com um irmão do lado, as cenas de dois pesam mais que as de um só', () => {
  const cenas = ENTRE.cenasDe('ed', 'hud'), g = gostosDe('ed', 15, cenas), soma = l => l.reduce((s, k) => s + g[k], 0);
  assert.ok(soma(Object.keys(cenas)) > 2 * soma(Object.keys(g).filter(k => !(k in cenas))));
});

test('todo mundo tem as próprias falas de oi, de tela e de carinho, e todo porquinho tem bilhete', () => {
  for (const quem of Object.keys(FAMILIA)) {
    for (const l of ['OI', 'TCHAU', 'TELA', 'CARINHO', 'REPAROU', 'TRUQUE.chama', 'TRUQUE.fim']) assert.ok(listaEm(l, quem)?.length, `${l} de ${quem}`);
    if (quem !== 'luma') assert.ok(FALAS.BILHETES[quem]?.length, `bilhete de ${quem}`);
  }
});

// anda o relógio dos turnos; quem já pode ir vai na hora. Devolve a ordem de chegada e o máximo na tela ao mesmo tempo.
function andar(turnos, seg) {
  const chegaram = [];
  let juntos = 0;
  for (let t = 0; t < seg; t++) {
    const q = turnos.passo(1);
    if (q) chegaram.push(q);
    juntos = Math.max(juntos, turnos.naTela.size);
    for (const k of [...turnos.naTela.keys()]) if (turnos.podeIr(k)) turnos.saiu(k);
  }
  return { chegaram, juntos };
}

test('vem um de cada vez, o próximo chega antes de o outro ir, e todo mundo vem antes de alguém repetir', () => {
  const t = new Turnos(), todos = Object.keys(FAMILIA);
  t.configurar({ podem: todos, quantos: 1 });
  const { chegaram, juntos } = andar(t, 3600 * 3);
  assert.equal(juntos, 2);
  assert.deepEqual([...chegaram.slice(0, todos.length)].sort(), [...todos].sort());
  chegaram.forEach((q, i) => assert.notEqual(q, chegaram[i - 1]));
});

test('com mais de um por vez, eles chegam aos poucos', () => {
  const t = new Turnos();
  t.configurar({ podem: Object.keys(FAMILIA), quantos: 3 });
  assert.equal(andar(t, TURNO.primeira + TURNO.intervalo[0]).juntos, 1);
  assert.ok(andar(t, 1200).juntos >= 3);
});

test('sozinho na lista, ele não vai embora', () => {
  const t = new Turnos();
  t.configurar({ podem: ['ed'], quantos: 1 });
  assert.deepEqual(andar(t, 3600).chegaram, ['ed']);
  t.configurar({ podem: [], quantos: 1 });
  assert.ok(t.podeIr('ed'));
});

test('depois de chamar todo mundo, a tela volta ao limite', () => {
  const t = new Turnos(), todos = Object.keys(FAMILIA);
  t.configurar({ podem: todos, quantos: 1 });
  andar(t, 10);
  assert.equal(t.festa().length, todos.length - 1);
  assert.equal(t.naTela.size, todos.length);
  andar(t, TURNO.festa[1] + 1);
  assert.ok(t.naTela.size <= 1);
});

test('fala comprida fica mais tempo, e nenhuma some em menos de 4 segundos', () => {
  assert.ok(FALAS.tempoDeLeitura('Oinc!') >= 4);
  assert.ok(FALAS.tempoDeLeitura('x'.repeat(40)) > FALAS.tempoDeLeitura('x'.repeat(20)));
});

test('a senha do servidor X é a da tela certa', () => {
  const campo = c => { const b = Buffer.from(c), n = Buffer.alloc(2); n.writeUInt16BE(b.length); return Buffer.concat([n, b]); };
  const entrada = (tela, nome, senha) => Buffer.concat([Buffer.from([1, 0]), campo('maquina'), campo(tela), campo(nome), campo(senha)]);
  const arquivo = Buffer.concat([entrada('9', 'MIT-MAGIC-COOKIE-1', 'nove'), entrada('0', 'OUTRO', 'x'), entrada('0', 'MIT-MAGIC-COOKIE-1', 'zero')]);
  assert.equal(lerSenha(arquivo, '0').toString(), 'zero');
  assert.equal(lerSenha(arquivo, '3'), null);
  assert.equal(lerSenha(Buffer.concat([entrada('', 'MIT-MAGIC-COOKIE-1', 'todas')]), '3').toString(), 'todas');
});

test('o pedido da área do clique sai como o protocolo SHAPE pede', () => {
  const b = pedidoDosRetangulos(129, 0xa00003, [{ x: 16, y: 32, width: 160, height: 96 }]);
  assert.deepEqual([...b], [129, 1, 6, 0, 0, 2, 0, 0, 3, 0, 160, 0, 0, 0, 0, 0, 16, 0, 32, 0, 160, 0, 96, 0]);
  assert.equal(pedidoDosRetangulos(129, 1, []).length, 16);
});

test('todo mundo tem recado, e todo recado tem quem o desenhe', () => {
  const codigo = readFileSync(new URL('../src/tela/apps.js', import.meta.url), 'utf8');
  for (const quem of Object.keys(FAMILIA)) {
    assert.ok(RECADOS[quem]?.length >= 3, `recados de ${quem}`);
    for (const { tipo, titulo } of RECADOS[quem]) { assert.ok(titulo); assert.match(codigo, new RegExp(`^  ${tipo}(\\(|:)`, 'm'), tipo); }
  }
  assert.ok(FAIXAS.length);
});

test('a gota cai, vira respingo no chão e seca; a que cai na poça some nela', () => {
  const g = new Gotas(), naPoca = x => x < 0;
  g.coroa(0, 0, { n: 20 }, () => 0.5);
  assert.equal(g.voando.length, 20);
  for (let t = 0; t < 2; t += 0.02) g.passo(0.02, naPoca);
  assert.equal(g.voando.length, 0);
  assert.ok(g.chao.length > 5 && g.chao.length < 15);
  assert.ok(g.chao.every(r => r.x >= 0));
  for (let t = 0; t < 9; t += 0.02) g.passo(0.02, naPoca);
  assert.equal(g.quantas, 0);
  assert.equal(g.limites(), null);
});

test('os limites cobrem todas as gotas, e elas nunca passam do máximo', () => {
  const g = new Gotas();
  for (let i = 0; i < 40; i++) { g.coroa(i / 10, 0, { n: 20 }); g.passo(0.05); }
  assert.ok(g.quantas <= 220);
  const { x, z, raio, alto } = g.limites();
  for (const p of [...g.voando, ...g.chao]) assert.ok(Math.abs(p.x - x) <= raio && Math.abs(p.z - z) <= raio && (p.y ?? 0) <= alto);
});

// ----- como eles chamam a pessoa
const textos = x => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(textos) : []);
const bocaDe = voce => { const b = new Boca(); b.definir(voce); return b; };
const JEITOS = [{ tipo: 'nenhum' }, { tipo: 'nome', nome: 'Zé da Silva' }, { tipo: 'mamae' }, { tipo: 'papai' }];
/** as listas que são de todos, no formato [caminho, lista]: o que é de um só fica sob o nome dele, e em `conversa` já se diz quem fala */
const DE_TODOS = (modulo, caminho = '') => Object.entries(modulo).filter(([k]) => !(k in FAMILIA) && k !== 'conversa').flatMap(([k, v]) => (Array.isArray(v) ? [[caminho + k, v]] : v && typeof v === 'object' ? DE_TODOS(v, `${caminho}${k}.`) : []));

/** as falas que estão sob o nome de `quem`, em qualquer altura */
const SOB_O_NOME = (modulo, quem) => Object.entries(modulo).flatMap(([k, v]) => (k === quem ? textos(v) : v && typeof v === 'object' && !Array.isArray(v) && k !== 'conversa' ? SOB_O_NOME(v, quem) : []));

test('o que vem do arquivo ou da janelinha vira um jeito de chamar que serve', () => {
  for (const lixo of [undefined, null, 3, 'mamae', {}, { tipo: 'rei' }, { tipo: 'nome' }, { tipo: 'nome', nome: '  ' }, { tipo: 'toString' }]) assert.deepEqual(arrumarVoce(lixo), { tipo: 'nenhum', nome: '' });
  assert.deepEqual(arrumarVoce({ tipo: 'nome', nome: ' Ana\n  {v}Clara ' }), { tipo: 'nome', nome: 'Ana v Clara' });
  assert.equal(arrumarVoce({ tipo: 'nome', nome: 'x'.repeat(99) }).nome.length, NOME_MAX);
  assert.deepEqual(arrumarVoce({ tipo: 'nome', nome: 'Mãe' }), { tipo: 'mamae', nome: '' });
  assert.deepEqual(arrumarVoce({ tipo: 'nome', nome: 'PAPAI' }), { tipo: 'papai', nome: '' });
});

test('seja como for que eles chamem a pessoa, a fala sai inteira', () => {
  const inteira = (fala, onde) => { assert.doesNotMatch(fala, /\{v\}|undefined|^[,.!? ]|, ?[,.!?]|¡[,! ]/i, onde); };
  for (const voce of JEITOS) for (const quem of TODOS) {
    const b = bocaDe(voce), onde = `${quem}, ${voce.tipo}`;
    for (const modulo of [FALAS, { RECADOS, FAIXAS }]) for (const v of Object.values(modulo)) textos(b.tratar(quem, v[quem])).forEach(f => inteira(f, onde));
    for (const falas of b.aMais(quem).values()) textos(b.tratar(quem, falas)).forEach(f => inteira(f, onde));
  }
});

test('fala de todo mundo não chama a pessoa de nada: sem nome escolhido, quase ninguém tem como', () => {
  const DE_UM_SO = ['ENTREGA', 'LUMA', 'ACODE', 'MACARRONADA', 'MOTO', 'ALUGUEL', 'PRESENTE', 'PERDIDO'];
  for (const [k, lista] of [...DE_TODOS(FALAS), ...DE_TODOS(ENTRE)]) if (!DE_UM_SO.includes(k.split('.')[0])) textos(lista).forEach(f => assert.doesNotMatch(f, /\{v\}/i, k));
});

test('uma fala com um nome esquisito sai com ele como a pessoa escreveu', () => {
  const b = bocaDe({ tipo: 'nome', nome: '$& édson' });
  assert.equal(b.tratar('beto', 'Oi, {v}! {V}?'), 'Oi, $& édson! $& édson?');
});

test('as falas a mais entram em listas que existem', () => {
  for (const grupo of [NOME, MAMAE, PAPAI]) for (const [chave, listas] of Object.entries(grupo)) {
    const deles = LINGUAS.includes(chave) ? TODOS.filter(q => linguaDe(q) === chave) : [chave];
    for (const caminho of Object.keys(listas)) assert.ok(deles.some(q => listaEm(caminho, q)), `${chave}: ${caminho}`);
  }
});

test('todo filho tem o que dizer só para a mamãe e só para o papai', () => {
  for (const [tipo, grupo, deles, dooutro] of [['mamae', MAMAE, /mamãe|mami|mamma/i, /papai|papi|pap[áà]/i], ['papai', PAPAI, /papai|papi|pap[áà]/i, /mamãe|mami|mamma(?! mia)/i]]) {
    for (const quem of TODOS.filter(eFilho)) {
      for (const l of ['OI', 'TELA', 'CARINHO']) assert.ok(grupo[quem][l]?.length, `${tipo}: ${l} de ${quem}`);
      if (quem !== 'luma') assert.ok(grupo[quem].BILHETES?.length, `${tipo}: bilhete de ${quem}`);
      const b = bocaDe({ tipo }), dele = new Set(Array.from({ length: 300 }, () => b.escolher(quem, FALAS.OI[quem])));
      assert.ok([...dele].some(f => deles.test(f)) && [...dele].some(f => FALAS.OI[quem].map(x => b.tratar(quem, x)).includes(f)), `${tipo}: ${quem} mistura as falas`);
      assert.match(b.escolher(quem, BATISMO), deles);
      assert.match(b.manha(quem).map(([f]) => f).join(' '), deles);
    }
    // quem só tem mãe, ou só pai, ou dois de um, não ouve falar do outro
    for (const f of textos([grupo, MANHA[tipo], SOBRE[tipo]])) assert.doesNotMatch(f, dooutro);
  }
});

test('o Jaca e a Lúcia são da casa, mas não são filhos: com eles a pessoa nunca é mamãe nem papai', () => {
  const DE_FILHO = /(?<!\p{L})(mamãe|mãe|manhê+|mami|mamma(?! mia)|papai|pai|papi|pap[áà])(?!\p{L})/iu;
  assert.deepEqual(TODOS.filter(q => !eFilho(q)).sort(), ['jaca', 'lucia']);
  for (const quem of DE_FORA) {
    assert.ok(!FAMILIA[quem].gosta.manha && !MAMAE[quem] && !PAPAI[quem]);
    for (const tipo of ['mamae', 'papai']) {
      const b = bocaDe({ tipo });
      assert.equal(b.chama(quem), bocaDe().chama(quem));
      assert.equal(b.aMais(quem).size, 0);
      assert.ok(!b.pais(quem) && !b.pais('beto', quem) && b.pais('beto', 'ed'));
      assert.ok(!b.comenta(quem) && b.comenta('beto'));
      for (const modulo of [FALAS, { RECADOS }]) for (const v of Object.values(modulo)) textos(b.tratar(quem, v?.[quem])).forEach(f => assert.doesNotMatch(f, DE_FILHO));
      for (const [k, lista] of [...DE_TODOS(FALAS), ...DE_TODOS(ENTRE)]) textos(naLingua(quem, lista)).forEach(f => assert.doesNotMatch(f, DE_FILHO, k));
      // nem eles conversam sobre a mamãe ou o papai, nem um filho com eles
      for (const dupla of [[quem, 'beto'], ['ed', quem]]) for (let i = 0; i < 60; i++) {
        const falas = b.conversa(...dupla, true);
        assert.ok(QUALQUER_DUPLA.some(c => c.every((par, j) => par[0] === falas[j]?.[1])), falas.join());
      }
    }
    // pelo nome, eles chamam como todo mundo
    const ana = bocaDe({ tipo: 'nome', nome: 'Ana' });
    assert.equal(ana.chama(quem), 'Ana');
    assert.match(ana.escolher(quem, BATISMO), /Ana/);
  }
});

test('quem não é irmão se chama pelo nome, e o Beto e o Jaca, de sócio', () => {
  const PARENTE = /man[ao]|maninh[ao]|irmão|irmãozinho|hermana|sorella|fratello/i;
  for (const quem of DE_FORA) for (const q of TODOS) if (q !== quem) { assert.doesNotMatch(ENTRE.apelido(quem, q), PARENTE, `${quem} e ${q}`); assert.doesNotMatch(ENTRE.apelido(q, quem), PARENTE, `${q} e ${quem}`); }
  assert.equal(ENTRE.apelido('beto', 'jaca'), 'sócio');
  assert.equal(ENTRE.apelido('jaca', 'beto'), 'sócio');
  for (const [q, f] of CONVERSAS.flat()) if (DE_FORA.includes(q)) assert.doesNotMatch(f, /maninh|irmã/i, f);
});

test('o Jaca e a Lúcia não são porquinhos: não fazem oinc, nem têm rabicó', () => {
  const DE_PORCO = /oinc|rabicó|porquinh|(reunião|fam[ií]lia) d[ea] família/i;
  for (const quem of DE_FORA) {
    for (const v of [...Object.values(FALAS), RECADOS]) textos(v?.[quem]).forEach(f => assert.doesNotMatch(f, DE_PORCO));
    for (const [k, lista] of DE_TODOS(ENTRE)) textos(naLingua(quem, lista)).forEach(f => assert.doesNotMatch(f, DE_PORCO, k));
    for (const k of ['CHAMADO', 'LUMA.mordida', 'BILHETE.traz', 'BILHETE.entrega', 'CAFE.agradece', 'CUIDA.resposta', 'MACARRONADA.come', 'ACODE.resposta', 'MOTO.aceita', 'MOTO.agradece', 'BOMBOM.agradece', 'ASSAR.come', 'MEGAFONE.ouve', 'KEVIN.flagra', 'NOVIDADE.traz', 'NOVIDADE.baixa', 'TRUQUE.erguido']) naLingua(quem, listaEm(k, 'ninguém')).forEach(f => assert.doesNotMatch(f, DE_PORCO, k));
    // as de `todos`, e as de quem não tem as suas, são de porquinho: onde elas existem, eles precisam das deles
    for (const [k, v] of Object.entries(FALAS)) if (v?.todos) assert.ok(v[quem], k);
    for (const k of ['MOUSE', 'LANCHE', 'RECADO']) assert.ok(FALAS[k][quem], k);
  }
  for (const par of QUALQUER_DUPLA.flat()) assert.doesNotMatch(par[0], DE_PORCO);
});

test('o gesto de cada fala é uma pose que existe', () => {
  const codigo = readFileSync(new URL('../src/tela/atores.js', import.meta.url), 'utf8');
  const daManha = Object.values(MANHA).flatMap(m => LINGUAS.flatMap(l => m[l])).flat().map(([, gesto]) => gesto), dasConversas = [...CONVERSAS, ...QUALQUER_TRIO].flat().flatMap(([, , gestos]) => gestos ?? []);
  const SINAIS = ['pulo', '♥', '★', '♪', '!', '?'];
  for (const gesto of [...daManha, ...dasConversas]) if (gesto && !SINAIS.includes(gesto)) assert.ok(codigo.includes(`'${gesto}'`) || new RegExp(`\\b${gesto}\\b`).test(codigo), gesto);
});

test('a Luma e a Picoça falam portunhol em tudo, e os outros nunca', () => {
  // uma ou outra palavra em português é o que faz ser portunhol; estas aqui entregam a frase inteira. O que fica entre
  // parênteses é do narrador.
  const PORTUGUES = /(?<!\p{L})(você|não|tá|tô|meu|minha|bem|muito|olha|obrigad[oa]|uma?|com)(?!\p{L})/iu, dita = f => f.replace(/\([^)]*\)/g, '').replace(/¿tá\?/g, '');
  const delas = (quem, f, onde) => assert.doesNotMatch(dita(f), PORTUGUES, `${onde} de ${quem}: ${f}`);
  for (const quem of ['luma', 'picoca']) {
    for (const [k, v] of Object.entries(FALAS)) textos(v?.[quem]).forEach(f => delas(quem, f, k));
    for (const conversa of CONVERSAS) for (const [q, f] of conversa) if (q === quem) delas(quem, f, 'conversa');
    for (const f of [...QUALQUER_DUPLA.flat(), ...QUALQUER_TRIO.flat().map(([, fala]) => fala)]) delas(quem, f[1], 'conversa de qualquer um');
    for (const f of SOB_O_NOME(ENTRE, quem)) delas(quem, f, 'cena');
    for (const r of RECADOS[quem]) textos([r.texto, r.legenda]).forEach(f => delas(quem, f, 'recado'));
    for (const g of [NOME, MAMAE, PAPAI]) for (const chave of ['portunhol', quem]) for (const [k, l] of Object.entries(g[chave] ?? {})) if (k !== 'RECADOS') textos(l).forEach(f => delas(quem, f, k));
  }
  for (const [k, l] of [['CUIDA.pergunta', FALAS.CUIDA.pergunta.picoca], ['CUIDA.conselho', FALAS.CUIDA.conselho.picoca], ['PULINHOS', FALAS.PULINHOS], ...Object.entries(FALAS.LUMA).filter(([k]) => k !== 'mordida'), ...Object.entries(FALAS.ROUBAR)]) l.forEach(f => delas('luma', f, k));
  // o que só o Hud, o Kevin, o Popo e a Popi dizem não precisa de versão
  const DE_UM_SO = /^(FOTO\.(chega|pede|pedeDois|conta|gostou|vocePede|setinha)|SUSTO_DO_KEVIN\.(grita|ri)|POR_DO_SOL\..*)$/;
  const deDois = DE_TODOS(ENTRE).filter(([k]) => !DE_UM_SO.test(k));
  const comuns = [...deDois, ...['BILHETE.traz', 'BILHETE.entrega', 'CAFE.oferece', 'CAFE.agradece', 'CAFE.sozinho', 'LUMA.mordida', 'KEVIN.flagra', 'CHAMADO', 'CUIDA.resposta', 'MACARRONADA.come', 'ACODE.resposta', 'MOTO.aceita', 'MOTO.agradece', 'PRESENTE.abre', 'PERDIDO.aponta', 'ASSAR.come', 'MEGAFONE.ouve', 'NOVIDADE.traz', 'NOVIDADE.baixa'].map(k => [k, listaEm(k, 'ed')])];
  assert.ok(deDois.length > 30);
  for (const [k, lista] of comuns) for (const quem of ['luma', 'picoca']) {
    const l = naLingua(quem, lista);
    assert.notEqual(l, lista, `falta ${k} em portunhol`);
    l.forEach(f => delas(quem, f, k));
    assert.equal(naLingua('ed', lista), lista);
  }
});

test('a Picolla fala português com sotaque em tudo', () => {
  // é por estas quatro que se reconhece o sotaque: ela diz non, un, una e con. Entre parênteses fala o narrador.
  const SEM_SOTAQUE = /(?<!\p{L})(não|um|uma|com)(?!\p{L})/iu, dela = (f, onde) => assert.doesNotMatch(f.replace(/\([^)]*\)/g, ''), SEM_SOTAQUE, `${onde}: ${f}`);
  for (const modulo of [FALAS, NOME, MAMAE, PAPAI, FALAS.CUIDA]) for (const [k, v] of Object.entries(modulo)) textos(v?.picolla).forEach(f => dela(f, k));
  for (const g of [NOME, MAMAE, PAPAI, ...Object.values(MANHA)]) textos(g.italiano).forEach(f => dela(f, 'italiano'));
  for (const [k, v] of [...Object.entries(FALAS.MACARRONADA).filter(([k]) => k !== 'come'), ...Object.entries(FALAS.ACODE).filter(([k]) => k !== 'resposta')]) v.forEach(f => dela(f, k));
  for (const conversa of CONVERSAS) for (const [q, f] of conversa) if (q === 'picolla') dela(f, 'conversa');
  for (const f of SOB_O_NOME(ENTRE, 'picolla')) dela(f, 'cena');
  for (const conversa of [...QUALQUER_DUPLA, ...QUALQUER_TRIO.map(c => c.map(([, fala]) => fala)), ...Object.values(SOBRE).flat()]) for (const fala of conversa) { assert.equal(fala.length, LINGUAS.length, fala[0]); dela(fala[2], 'conversa'); }
  for (const r of RECADOS.picolla) textos([r.texto, r.linhas, r.falas?.filter(([de]) => de === 'Picolla')]).forEach(f => dela(f, 'recado'));
  const so_dos_outros = /^(FOTO\.(chega|pede|pedeDois|conta|gostou|vocePede|setinha)|SUSTO_DO_KEVIN\.(grita|ri)|POR_DO_SOL\..*)$/;
  for (const [k, lista] of [...DE_TODOS(ENTRE).filter(([k]) => !so_dos_outros.test(k)), ...['BILHETE.traz', 'BILHETE.entrega', 'CAFE.agradece', 'LUMA.mordida', 'KEVIN.flagra', 'CHAMADO', 'MOTO.aceita', 'MOTO.agradece', 'BOMBOM.agradece', 'PRESENTE.abre', 'PERDIDO.aponta', 'ASSAR.come', 'MEGAFONE.ouve', 'NOVIDADE.traz', 'NOVIDADE.baixa'].map(k => [k, listaEm(k, 'ed')])]) {
    const l = naLingua('picolla', lista);
    assert.notEqual(l, lista, `falta ${k} em italiano`);
    l.forEach(f => dela(f, k));
  }
});

test('só avisa de versão mais nova que a instalada', () => {
  for (const [publicada, instalada, espera] of [
    ['v0.2.0', '0.1.0', '0.2.0'], ['v0.1.1', '0.1.0', '0.1.1'], ['v1.0.0', '0.9.9', '1.0.0'],
    ['v0.10.0', '0.9.0', '0.10.0'], // como texto, 0.10 viria antes de 0.9
    ['v0.1.0', '0.1.0', null], ['v0.1.9', '0.2.0', null],
    [undefined, '0.1.0', null], ['', '0.1.0', null], ['v0.2.0-beta', '0.1.0', null], ['<b>9.9.9</b>', '0.1.0', null],
  ]) assert.equal(versaoNova(publicada, instalada), espera, `${publicada} com ${instalada}`);
});

test('o aviso de versão nova diz qual é, em todas as línguas', () => {
  for (const lingua of LINGUAS) {
    const { texto, titulo, botoes } = avisoDaVersao(lingua, '0.2.0');
    assert.match(texto, /0\.2\.0/); assert.ok(titulo);
    assert.deepEqual(botoes.map(([, rotina]) => rotina), ['baixar', 'depois']);
  }
});

test('a ordem de idade é a da família, e a Luma é a neném', () => {
  const ordem = ['popo', 'maurinho', 'kevin', 'pelucio', 'milton', 'ed', 'beto', 'hud', 'dani', 'lucia', 'luma'];
  ordem.forEach((q, i) => ordem.forEach((r, j) => assert.equal(maisNovo(q, r), i > j, `${q} e ${r}`)));
  for (const iguais of [['popo', 'popi'], ['maurinho', 'patrinho'], ['kevin', 'picolla'], ['picoca', 'picolla']]) assert.ok(!maisNovo(...iguais) && !maisNovo(...iguais.reverse()));
  assert.deepEqual(TODOS.filter(q => maisNovo(q, 'picolla')).sort(), ['beto', 'dani', 'ed', 'hud', 'jaca', 'lucia', 'luma', 'milton', 'pelucio']);
  assert.ok(!maisNovo('jaca', 'beto') && !maisNovo('beto', 'jaca'));
  // quem entrar na família sem idade seria mais velho que todo mundo sem ninguém notar
  for (const q of TODOS) assert.ok(maisNovo(q, 'ninguém'), q);
});

test('na conversa, cada um fala a sua língua, e só se fala da mamãe com quem é a mamãe', () => {
  const b = bocaDe({ tipo: 'mamae' });
  for (let i = 0; i < 60; i++) {
    const falas = b.conversa('ed', 'luma', true);
    falas.forEach(([quem, f], j) => { assert.equal(quem, j % 2 ? 'luma' : 'ed'); assert.ok(SOBRE.mamae.flat().some(par => par[j % 2] === f)); });
    assert.ok(bocaDe({ tipo: 'nome', nome: 'Bia' }).conversa('ed', 'hud', true).every(([, f]) => QUALQUER_DUPLA.flat().some(par => par[0] === f)));
  }
});
