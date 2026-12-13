import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as ENTRE from '../src/nucleo/entre-eles.js';
import { Gotas } from '../src/nucleo/gotas.js';
import { FAMILIA, PEDIDOS, gostosDe } from '../src/nucleo/familia.js';
import { Mente, esperar, ate, sorteia, sorteiaPeso } from '../src/nucleo/roteiro.js';
import * as FALAS from '../src/nucleo/falas.js';
import { FAIXAS, RECADOS } from '../src/nucleo/recados.js';
import { TURNO, Turnos } from '../src/nucleo/turnos.js';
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

// comportamentos.js importa o three.js e mexe na página; aqui basta saber que nomes ele define
test('todo gosto, pedido do menu e botão de aviso existe', () => {
  const codigo = ['comportamentos', 'a-dois'].map(n => readFileSync(new URL(`../src/tela/${n}.js`, import.meta.url), 'utf8')).join('\n');
  const existe = (k, quem) => assert.ok(new RegExp(`^  \\*${k}\\(`, 'm').test(codigo), `${quem}: falta ${k}`);
  for (const [quem, { gosta, mania }] of Object.entries(FAMILIA)) {
    for (const k of [...Object.keys(gosta), mania[1]]) existe(k, quem);
    for (const { botoes = [] } of RECADOS[quem]) for (const [, rotina] of botoes) existe(rotina, quem);
  }
  for (const [, rotina] of PEDIDOS) existe(rotina, 'menu');
});

const TODOS = Object.keys(FAMILIA), DUPLAS = TODOS.flatMap((a, i) => TODOS.slice(i + 1).map(b => [a, b]));

test('toda cena de dois existe em a-dois.js', () => {
  const codigo = readFileSync(new URL('../src/tela/a-dois.js', import.meta.url), 'utf8');
  for (const k of Object.keys(ENTRE.A_DOIS)) assert.match(codigo, new RegExp(`^  ${k}: cena\\('${k}'`, 'm'), k);
});

test('toda dupla tem conversa própria, só com as falas dos dois', () => {
  for (const [a, b] of DUPLAS) {
    const conversas = ENTRE.ENTRE[ENTRE.parDe(a, b)];
    assert.ok(conversas?.length, `conversa de ${a} e ${b}`);
    for (const [quem] of conversas.flat()) assert.ok(quem === a || quem === b, `${quem} na conversa de ${a} e ${b}`);
  }
  assert.equal(Object.keys(ENTRE.ENTRE).length, DUPLAS.length);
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
    for (const l of ['OI', 'TCHAU', 'TELA', 'CARINHO', 'REPAROU', 'TRUQUE']) assert.ok(FALAS[l][quem]?.length, `${l} de ${quem}`);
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
