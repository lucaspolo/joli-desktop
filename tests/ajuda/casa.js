// A casa deles sem página nem placa de vídeo: a vida, os atores e o chão são os do app; os balões e as folhas são de
// mentira, e guardam o que foi dito.
import { Scene } from 'three';
import { FAMILIA } from '../../src/nucleo/familia.js';
import { tempoDeLeitura } from '../../src/nucleo/falas.js';
import { criarChao } from '../../src/tela/chao.js';
import { criarLama } from '../../src/tela/lama.js';
import { criarVida } from '../../src/tela/vida.js';

export const TODOS = Object.keys(FAMILIA);
export const DT = 1 / 20;

function criarPapelFalso() {
  const baloes = new Map(), faixa = { w: 200, por() {}, tirar() {} };
  return {
    /** [ator, texto] de tudo o que já foi dito */
    ditas: [],
    falar(p, texto, seg = tempoDeLeitura(texto)) { baloes.set(p, seg); this.ditas.push([p, texto]); return seg; },
    calar: p => baloes.delete(p), falando: p => baloes.has(p),
    coracao() {}, clarao() {}, sujarVidro() {},
    criarDica: () => faixa, criarFaixa: () => faixa, criarTrena: () => ({ esticar() {}, tirar() {} }),
    passo(dt) { for (const [p, t] of baloes) if (t <= dt) baloes.delete(p); else baloes.set(p, t - dt); },
  };
}

function criarFolhasFalsas() {
  const folha = () => ({ x: 0, y: 0, w: 220, h: 160, giro: 0, falta: 60, aberta: true, por() {}, girar() {}, caber() {}, fechar() {}, app: { pronto: true, comecar() {} } });
  return { criarBilhete: folha, criarFoto: folha, criarApp: folha, quantas: () => 0, achar: () => null, tremer() {} };
}

/** uma casa com `quem` já parado no meio da tela */
export function abrirCasa(...quem) {
  const palco = { ...criarChao(new Scene(), { w: 1920, h: 1080 }), retratar: (_, pronto) => pronto({}) };
  const papel = criarPapelFalso(), vida = criarVida({ palco, papel, folhas: criarFolhasFalsas(), lama: criarLama(palco) });
  const { atores, turnos, trazer, largar } = vida;
  // a vida fica parada: só acontece o que o teste mandar
  turnos.configurar({ podem: TODOS, quantos: TODOS.length }); turnos.espera = Infinity;
  const casa = {
    ...vida, palco, papel,
    andar(dt = DT) { vida.passo(dt); papel.passo(dt); palco.passo(dt); },
    /** anda até p acabar o que está fazendo; devolve quantos segundos levou, ou `limite` se não acabou */
    ate(p, limite) { let t = 0; for (; p.mente.fazendo && t < limite; t += DT) { for (const q of atores.values()) q.pausa = 99; casa.andar(); } return t; },
  };
  casa.gente = quem.map((q, i) => {
    trazer(q); turnos.entrou(q, 9e9);
    const p = atores.get(q);
    largar(p);
    p.colocar(...palco.paraChao(760 + i * 260, 640)); p.ang = p.angAlvo = 0; p.pausa = 99;
    return p;
  });
  turnos.espera = Infinity;
  return casa;
}
