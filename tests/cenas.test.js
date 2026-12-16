import { test } from 'node:test';
import assert from 'node:assert/strict';
import { A_DOIS, EM_GRUPO, serve } from '../src/nucleo/entre-eles.js';
import { DE_FORA, FAMILIA, PEDIDOS } from '../src/nucleo/familia.js';
import { linguaDe } from '../src/nucleo/linguas.js';
import { MAMAE, PAPAI } from '../src/nucleo/mamae-papai.js';
import { RECADOS } from '../src/nucleo/recados.js';
import { DT, TODOS, abrirCasa } from './ajuda/casa.js';

const ACABA_EM = 240, GRUDADO = ['mao', 'frente'];
const faz = () => abrirCasa().faz;

test('todo gosto, pedido do menu, botão de aviso e cena existe', () => {
  const rotinas = faz(), existe = (k, onde) => assert.equal(typeof rotinas[k], 'function', `${onde}: falta ${k}`);
  for (const [quem, { gosta, mania, outra = mania }] of Object.entries(FAMILIA)) {
    for (const k of [...Object.keys(gosta), mania[1], outra[1]]) existe(k, quem);
    for (const { botoes = [] } of RECADOS[quem]) for (const [, rotina] of botoes) existe(rotina, quem);
  }
  for (const { botoes = [] } of [MAMAE, PAPAI].flatMap(g => Object.values(g).flatMap(x => x.RECADOS ?? []))) for (const [, rotina] of botoes) existe(rotina, 'recado de mamãe e papai');
  for (const [, rotina] of PEDIDOS) existe(rotina, 'menu');
  for (const cena of Object.keys({ ...A_DOIS, ...EM_GRUPO })) existe(cena, 'cena');
});

/** o que cada um tinha antes de a cena começar: tem de estar igual depois dela */
const bagagem = p => GRUDADO.map(k => p[k]?.children.length ?? 0);
function conferirLimpo(casa, antes, onde) {
  for (const p of casa.gente) {
    const { pose, alt, puxado, colado, colo, montado, ritmo, tomba, suspenso } = p;
    assert.deepEqual({ pose, alt, puxado: !!puxado, colado: !!colado, colo: !!colo, montado: !!montado, ritmo, tomba, suspenso }, { pose: null, alt: 0, puxado: false, colado: false, colo: false, montado: false, ritmo: 0.5, tomba: 0, suspenso: false }, `${onde}: ${p.quem} ficou com a pose da cena`);
    assert.ok(p.raiz.visible, `${onde}: ${p.quem} sumiu`);
    assert.ok(Number.isFinite(p.pos.x + p.pos.y), `${onde}: ${p.quem} foi parar em lugar nenhum`);
    assert.deepEqual(bagagem(p), antes.get(p), `${onde}: ${p.quem} ficou com uma coisa na mão`);
  }
  for (const c of casa.palco.coisas) assert.ok(c.some, `${onde}: sobrou uma coisa no chão`);
}
/** a rotina até o fim, ou largada (por quem conduz ou por quem foi chamado) depois de `corta` segundos. Com `sozinho`, o
 *  segundo só está por perto. */
function rodar(quem, rotina, { corta, quemLarga = 0, sozinho = false } = {}) {
  const casa = abrirCasa(...quem), [p, q] = casa.gente, antes = new Map(casa.gente.map(a => [a, bagagem(a)]));
  const onde = `${rotina} de ${quem.join(' e ')}${corta === undefined ? '' : `, largada em ${corta.toFixed(1)} s`}`;
  casa.mandar(p, rotina, ...(rotina in EM_GRUPO ? [casa.gente.slice(1)] : q && !sozinho ? [q] : []));
  const levou = casa.ate(p, corta ?? ACABA_EM);
  if (corta === undefined) assert.ok(levou < ACABA_EM, `${onde} não acaba`);
  // a pessoa pega um deles e depois solta
  else if (p.mente.fazendo) { casa.largar(casa.gente[quemLarga]); casa.ate(p, 30); for (const a of casa.gente) casa.largar(a); }
  // o que caiu ou pulou ainda tem de chegar ao chão
  for (let t = 0; t < 4; t += DT) { for (const a of casa.atores.values()) a.pausa = 99; casa.andar(); }
  conferirLimpo(casa, antes, onde);
  return { casa, levou, onde };
}

// uma ou outra palavra em português é o que faz ser portunhol; estas aqui entregam a frase inteira. O que fica entre
// parênteses é do narrador.
const PORTUGUES = /(?<!\p{L})(você|não|tá|tô|meu|minha|bem|muito|olha|obrigad[oa]|uma?|com)(?!\p{L})/iu;
const SEM_SOTAQUE = /(?<!\p{L})(não|um|uma|com)(?!\p{L})/iu;
const limpa = f => f.replace(/\([^)]*\)/g, '').replace(/¿tá\?/g, '');
function conferirFalas({ casa, onde }) {
  for (const [p, texto] of casa.papel.ditas) {
    assert.doesNotMatch(texto, /\{[nv]\}|undefined/i, onde);
    if (linguaDe(p.quem) === 'portunhol') assert.doesNotMatch(limpa(texto), PORTUGUES, `${onde}: ${p.quem} falou português`);
    if (linguaDe(p.quem) === 'italiano') assert.doesNotMatch(texto, SEM_SOTAQUE, `${onde}: a Picolla falou sem sotaque`);
  }
}

// cada cena com quem muda o jeito de ela acontecer: um porquinho com outro, a Luma, o Kevin, as alpacas e a Lúcia, nos dois papéis
const PARES = [['ed', 'hud'], ['ed', 'luma'], ['luma', 'beto'], ['kevin', 'picoca'], ['picolla', 'dani'], ['lucia', 'picolla'], ['picoca', 'lucia'], ['dani', 'kevin'], ['popo', 'popi'], ['popi', 'popo'], ['luma', 'picolla'], ['jaca', 'luma'], ['ed', 'jaca']];
for (const cena of Object.keys(A_DOIS)) {
  const quem = [...PARES, ...TODOS.flatMap(a => TODOS.map(b => [a, b]))].filter(([a, b]) => a !== b && serve(cena, a, b)).slice(0, PARES.length);
  test(`a cena ${cena} acaba, e não deixa nada para trás`, () => { for (const par of quem) conferirFalas(rodar(par, cena)); });
  test(`a cena ${cena} pode ser interrompida a qualquer momento`, () => {
    for (const par of quem.slice(0, 4)) {
      const { levou } = rodar(par, cena);
      for (let i = 1; i <= 8; i++) rodar(par, cena, { corta: levou * i / 9, quemLarga: i % 2 });
    }
  });
}

// as de grupo: só porquinhos, as línguas todas na mesma roda, e a roda cheia
const RODAS = [['ed', 'hud', 'beto'], ['luma', 'picoca', 'picolla'], ['picolla', 'dani', 'lucia', 'kevin'], ['hud', 'luma', 'popo', 'popi', 'milton', 'ed'], ['jaca', 'beto', 'luma', 'ed']];
for (const [cena, { max }] of Object.entries(EM_GRUPO)) {
  const rodas = RODAS.map(r => r.slice(0, max));
  test(`a cena ${cena} acaba, e não deixa nada para trás`, () => { for (const roda of rodas) for (let i = 0; i < 5; i++) conferirFalas(rodar(roda, cena)); });
  test(`a cena ${cena} pode ser interrompida a qualquer momento`, () => {
    for (const roda of rodas) {
      const { levou } = rodar(roda, cena);
      for (let i = 1; i <= 8; i++) rodar(roda, cena, { corta: levou * i / 9, quemLarga: i % roda.length });
    }
  });
}

for (const mania of [FAMILIA.jaca.mania[1], FAMILIA.jaca.outra[1]]) test(`a mania ${mania}, do Jaca, acaba, e não deixa nada para trás`, () => {
  for (const quem of [['jaca'], ['jaca', 'beto'], ['jaca', 'luma'], ['jaca', 'picolla']]) {
    conferirFalas(rodar(quem, mania, { sozinho: true }));
    const { levou } = rodar(quem, mania, { sozinho: true });
    for (let i = 1; i <= 10; i++) rodar(quem, mania, { corta: levou * i / 11, quemLarga: i % quem.length, sozinho: true });
  }
});

for (const quem of DE_FORA) test(`a pessoa virou papai: ${quem} não comenta nem faz manha, e deixa isso para um filho`, () => {
  const casa = abrirCasa(quem), [hospede] = casa.gente, { M, atores, papel } = casa, fez = new Set(), mandado = M.fazer;
  M.boca.definir({ tipo: 'papai' }); M.batizar = true;
  M.fazer = (p, nome, g) => { if (p === hospede) fez.add(nome); mandado(p, nome, g); };
  for (let i = 0; i < 400; i++) { casa.largar(hospede); papel.calar(hospede); hospede.pausa = 0; casa.andar(); }
  assert.ok(fez.size > 5 && !fez.has('batizado') && !fez.has('manha'), [...fez].join());
  assert.ok(M.batizar);
  casa.trazer('beto');
  const beto = atores.get('beto');
  casa.largar(beto); papel.calar(beto); beto.pausa = 0; hospede.pausa = 99; casa.andar();
  assert.equal(beto.mente.fazendo, 'batizado');
  assert.ok(!M.batizar);
});

for (const quem of TODOS) {
  test(`o truque de ${quem} acaba, e não deixa nada para trás`, () => {
    // com e sem companhia, e vezes o bastante para sair o que dá certo, o que dá errado e cada um da lista
    for (let i = 0; i < 12; i++) conferirFalas(rodar(i % 2 ? [quem, quem === 'ed' ? 'luma' : 'ed'] : [quem], 'truque', { sozinho: true }));
    const { levou } = rodar([quem], 'truque');
    assert.ok(levou > 4 && levou < 30, `o truque de ${quem} leva ${levou} s`);
    for (let i = 1; i <= 14; i++) rodar(i % 3 ? [quem] : [quem, quem === 'ed' ? 'hud' : 'ed'], 'truque', { corta: levou * i / 15, quemLarga: i % 3 ? 0 : 1, sozinho: true });
  });
}
