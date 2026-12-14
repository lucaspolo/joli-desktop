// As falas das cenas em que eles brincam.
import { emTres } from '../linguas.js';

export const JOKENPO = {
  chama: emTres(['Jokenpô, {n}? Quem perder rega a horta!', 'Melhor de uma, {n}!'],
    ['¿Jokenpô, {n}? ¡Quien pierde lava los platos!', '¡Mejor de una, {n}!'],
    ['Jokenpô, {n}? Quem perde lava a louça!']),
  ganha: emTres(['Ganhei! Aoooa!', 'Eu li o seu pensamento!'],
    ['¡Gané! Es la experiencia, {n}.', '¡Yo leí su pensamiento!'],
    ['Vittoria! Ma você jogou muito bem!']),
  perde: emTres(['Revanche!', 'Você demorou pra mostrar!'],
    ['¡Revancha! ¡Revancha!', '¡Usted demoró para mostrar!'],
    ['Ma che azar! De novo!', 'Io deixei você ganhar, eh?']),
  empata: emTres(['Empate! De novo!'],
    ['¡Empate! ¡Otra vez!'],
    ['Empate! Ancora!']),
};

export const BOLA = {
  chama: emTres(['Pensa rápido, {n}!', 'Bola, {n}?'],
    ['¡Piense rápido, {n}!', '¿Pelota, {n}?'],
    ['Pega, {n}! Devagarinho!']),
  erra: emTres(['Ai! Na testa não!', 'Opa... tava olhando a tela.'],
    ['¡Ay! ¡En la testa no!', 'Opa... estaba mirando la pantalla.'],
    ['Ai! Bem no topete!']),
  ri: emTres(['Hahaha! Desculpa!', 'Era pra usar a mão, {n}!'],
    ['¡Jajaja! ¡Perdón, {n}!'],
    ['Hahaha! Scusa, {n}! Doeu?']),
};

export const PEGA = {
  comeca: emTres(['Tá com você, {n}!', 'Pega-pega! Conto até três!', 'Duvido você me pegar, {n}!'],
    ['¡A que no me agarra, {n}!', '¡Corre, {n}, corre!'],
    ['Corre, {n}! Ma non cai, eh!', 'Io te pego, {n}!']),
  pegou: emTres(['Peguei!', 'Agora tá com você!', 'Te peguei, {n}!'],
    ['¡Te agarré, {n}!', '¡Ahora es su turno!'],
    ['Te peguei, {n}! Tropeçou? Machucou?', 'Ecco! Peguei!']),
  fim: emTres(['Ufa! Empate?', 'Cansei... ganhei, né?'],
    ['¡Ufa! ¿Empate?', 'Cansé... yo gané, ¿no?'],
    ['Ufa! Agora todo mundo bebe água!', 'Basta! A Picolla cansou.']),
};

export const CORRIDA = {
  chama: emTres(['Quem chegar por último é ovo podre, {n}!', 'Até a outra beirada, {n}! Valendo!'],
    ['¡Hasta la otra punta, {n}! ¡Ya!', '¡El último es huevo podrido, {n}!'],
    ['Até a outra ponta, {n}! Ma olha pra frente!']),
  ganha: emTres(['Ganhei! Ganhei!', 'Comi poeira? Não, foi você!'],
    ['¡Gané! ¡Gané!', '¡Soy un relámpago!'],
    ['Vittoria! Quem quer água?', 'Ecco! Ganhou a alpaca!']),
  perde: emTres(['Eu deixei, tá?', 'Escorreguei num pixel!'],
    ['Yo dejé, ¿tá?', '¡Me resbalé en un píxel!'],
    ['Ma você corre, hein? Bravissimo!', 'Io parei pra ver a panela.']),
};

export const DANCA = {
  chama: emTres(['Essa é a nossa música, {n}!', 'Bora dançar, {n}?', 'Olha o passinho!'],
    ['¡Esta es nuestra música, {n}!', '¡A bailar, {n}!', '¡Mira el pasito!'],
    ['Tarantella, {n}! Andiamo!', 'Balla comigo, {n}!']),
  fim: emTres(['Arrasamos!', 'Que par! Oinc!', 'De novo! De novo!'],
    ['¡Arrasamos!', '¡Qué sabor! ¡De nuevo!'],
    ['Bravissimo!', 'Ma che par bello!']),
};

export const SUSTO = {
  vai: emTres(['Shhh...', 'Shhh... não conta nada.'],
    ['Shhh...', 'Shhh... no diga nada.'],
    ['Shhh... só un sustinho.']),
  grita: emTres(['BU!', 'BUUU!'],
    { luma: ['¡¡¡GUAU!!!'], picoca: ['¡BU!', '¡BUUU!'] },
    ['BU! Cadê o casaco?!', 'BU!']),
  leva: emTres(['AOOOOA!', 'SOCORRO!', 'QUE ISSO?!'],
    ['¡AY, DIOS MÍO!', '¡SOCORROOO!', '¡¿QUÉ ES ESTO?!'],
    ['MAMMA MIA!', 'MADONNA!']),
  ri: emTres(['Hahaha! A sua cara!', 'Caiu direitinho, {n}!'],
    ['¡Jajaja! ¡Su cara, {n}!', '¡Cayó direitinho, {n}!'],
    ['Hahaha! Scusa, {n}! Scusa!', 'Ma che carinha, {n}! Hahaha!']),
  reclama: emTres(['Vou contar pra todo mundo!', 'Meu coraçãozinho, {n}!'],
    { luma: ['¡Mi corazoncito, {n}!', '¡Eso no se hace con una chiquita!'], picoca: ['¡Ay, mi presión, {n}!', '¡Eso no se hace, {n}!'] },
    ['Ma che susto, {n}! O molho quase caiu!', 'O meu coração, {n}!']),
};

export const SUSTO_DO_KEVIN = {
  grita: ['BUUU!', 'RÓÓÓNC! Te peguei!', 'BU-BU-BU!', 'Olha o lobisomem!'], leva: emTres(['AAAH! Kevin!', 'Uiii! Kevin, seu arteiro!', 'Ai! Meu coração saiu pela boca!', 'De novo, Kevin?!'],
    ['¡AAAY! ¡Kevin!', '¡Kevin, sinvergüenza!', '¡Casi me muero, Kevin!'],
    ['MAMMA MIA, KEVIN!', 'Kevin! De castigo! Subito!']),
  ri: ['Você tinha que ver a sua cara!', 'Caiu de novo, {n}!', 'Hahaha! Melhor susto do dia!', 'Placar: Kevin 1, {n} 0!'],
};
