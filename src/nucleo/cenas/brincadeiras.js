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
    ['Bravissimo!', 'Ma che par bello!'],
    { jaca: ['Que par! Não pisei em ninguém!', 'De novo! Agora com o rabo!'], lucia: ['Que par! Ninguém me pisou!', 'De novo! Agora eu conduzo!'] }),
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

export const GANGORRA = {
  chama: emTres(['{N}, sobe do outro lado!', 'Gangorra, {n}? Eu começo embaixo!'],
    ['¡{N}, suba del otro lado!', '¡Sube y baja, {n}! ¡Yo primero!'],
    ['{N}, senta lá na outra ponta! Segura firme!', 'Gangorra, {n}? Ma devagar, eh!']),
  presoNoAlto: emTres(['Ô {n}... me desce daqui?', '{N}, dá pra ver a lixeira daqui. Desce?'],
    ['¡{N}, bájeme de aquí!', '¡{N}! ¡Las patitas no llegan al piso!'],
    ['{N}! Io fiquei aqui em cima! Madonna!']),
  pesado: emTres(['Ué, travou?', 'Deve ser a ferrugem.', 'Foi só um lanchinho, {n}!'],
    ['¿Se trabó? ¡Qué raro!', 'Es pura lana, {n}. ¡Lo juro!'],
    ['É o molho, {n}. Só o molho.', 'Ma io comi só duas lasanhas!']),
  voou: emTres(['De novo! DE NOVO!', 'Eu vi a minha casa lá de cima!'],
    ['¡Otra vez! ¡Yo volé!', '¡Vi a Dios, {n}! ¡Muy simpático!'],
    ['Mamma mia! Io vi Roma!']),
  fim: emTres(['Ufa! O chão é bom também.', 'Tô vendo duas telas, {n}.'],
    ['¡Ay, qué mareo lindo!', '¡Otra, {n}! ¡Otra!'],
    ['Ecco! Agora senta un pouco, {n}.']),
};
export const CABO_DE_GUERRA = {
  chama: emTres(['Cabo de guerra, {n}! Segura aí!', 'Quero ver quem é mais forte, {n}!'],
    ['¡A tirar de la cuerda, {n}!', '¡{N}, agarre esa punta!'],
    ['{N}, pega a corda! Ma dobra o joelho, eh!']),
  forca: emTres(['Hnnnng!', 'Puxaaaa!', 'Não... vou... soltar!'],
    ['¡Hnnnng!', '¡Rrrrr!', '¡Yo... no... suelto!'],
    ['Hnnnng! Mamma...', 'Forza! Forzaaa!']),
  ganha: emTres(['Ganhei! Sente esse muque!', 'É feijão, {n}. Muito feijão.'],
    ['¡Gané! ¡Puro músculo!', '¡Yo hago pilates, {n}!'],
    ['Vittoria! Isso é força de abrir massa!']),
  perde: emTres(['Escorreguei! Valeu não!', 'A corda que me soltou!', 'Comi grama, {n}...'],
    ['¡La cuerda me traicionó!', '¡Resbalé! ¡No valió!'],
    ['Ma a corda tava con manteiga!', 'Ai! Cadê o meu fôlego?']),
};
export const ESCONDE = {
  chama: emTres(['Esconde-esconde! Eu conto, {n}!', 'Vai se esconder, {n}! Sem espiar, prometo.'],
    ['¡Escondidas! ¡Yo cuento, {n}!', '¡Escóndase, {n}! Yo no espío. (espia)'],
    ['Se esconde, {n}! Ma non vai longe, eh!']),
  conta: emTres(['Um... dois... três... dez!', 'Um... dois... quase três... três!'],
    ['Uno... dos... tres... ¡diez!', '¡Uno, dos, dieciocho!'],
    ['Uno... due... tre...']),
  procura: emTres(['Será que tá aqui?', 'Essa moita tem cara de {n}.'],
    ['¿Será que está aquí?', 'Snif, snif... huele a {n}.'],
    ['{N}? Tá na hora do lanche, eh!', 'Será che é aqui?']),
  errou: emTres(['Não. Só uma minhoca. Bom dia, minhoca.', 'Aqui não! Ué.'],
    ['Nada. Sólo una lombriz muy educada.', '¡Aquí no hay nadie!'],
    ['Niente. Só un caracol. Magrinho, coitado.']),
  achou: emTres(['ACHEI! Moita não dá risada, {n}!', 'Te achei, {n}! A sua orelha não coube.'],
    { luma: ['¡Guau, digo, AJÁ! ¡{N}!', '¡Lo encontré, {n}! ¡Mi nariz no falla!'], picoca: ['¡Lo encontré, {n}! ¡Las moitas no se ríen!', '¡Ajá! ¡Esa oreja es suya, {n}!'] },
    ['Ecco! Te achei, {n}! Tá con folha no cabelo!']),
  achado: emTres(['Aaah! Eu tava quase virando planta!', 'Foi um espirro, não vale!'],
    ['¡Ay! ¡Yo ya era casi una planta!', '¡Eso no vale, {n}! ¡Usted espió!'],
    ['Ma como você me achou? Foi o perfume de alho?']),
};
export const BOLHAS = {
  chama: emTres(['Bolha de sabão, {n}! Estoura!', 'Olha o que sobrou do banho, {n}!'],
    ['¡Burbujas, {n}! ¡Agárrelas!', '¡Pompas de jabón, {n}! ¡A saltar!'],
    ['Bolinhas, {n}! Cheiro de roupa limpa!']),
  estoura: emTres(['Poc!', 'Peguei!', 'Mais uma!'], ['¡Poc!', '¡Ñac! ¡Guácala, jabón!', '¡Otra!'], ['Poc!', 'Ecco! Mais una!']),
  grande: emTres(['Agora... a GIGANTE!', 'Essa eu tava guardando. Fffffff!'],
    ['Y ahora... ¡la GIGANTE!', '¡Fffffffff! ¡Esta es de campeonato!'],
    ['Agora una GRANDISSIMA! Fffff!']),
  dentro: emTres(['Eu tô VOANDO! Não espirra ninguém!', 'Tá tudo redondo aqui dentro!'],
    ['¡Estoy VOLANDO! ¡Nadie respire!', '¡Aquí adentro todo es redondo!'],
    ['Madonna! Io sou un raviòli!']),
  fim: emTres(['Que banho gostoso, {n}!', 'Aterrissagem perfeita. Só o bumbum doeu.'],
    ['¡Quedé limpito, {n}!', '¡Más! ¡Más burbujas!'],
    ['Ai! Ma que lindo! De novo, {n}?']),
};
export const ESTATUA = {
  chama: emTres(['Brincar de estátua, {n}! Quem mexer, perde!', 'Dança, {n}! Mas presta atenção!'],
    ['¡A las estatuas, {n}! ¡Quien se mueve, pierde!'],
    ['Estátua, {n}! Quem mexer lava a louça!']),
  para: emTres(['ESTÁTUA!', 'PAROU! Estátua!'], ['¡ESTATUA!', '¡QUIETOS! ¡ESTATUA!'], ['STATUA! Ninguém mexe!']),
  disfarca: emTres(['(nem pisca)', '(prende a respiração)', '(coça o nariz com o pensamento)'],
    { luma: ['(nem pisca)', '(o rabo mexe sozinho)'], picoca: ['(nem pisca)', '(o topete prende a respiração)'] },
    ['(nem pisca)', '(pensa no molho no fogo)']),
  mexeu: emTres(['Aaatchim!', 'Foi a brisa!', 'Tinha uma coceira!'],
    ['¡Aaachís!', '¡Fue el viento!', '¡Una mosca! ¡Había una mosca!'],
    ['Aaatchim! Madonna!', 'O molho! O molho tá no fogo!']),
  ganha: emTres(['Mexeu! Eu vi, {n}! Ganhei!', 'Eu sou uma estátua profissional!'],
    ['¡Se movió, {n}! ¡Yo lo vi!', '¡Gané! Yo poso para museos.'],
    ['Mexeu, {n}! A Picolla vê tudo!']),
};
export const PULA_SELA = {
  chama: emTres(['Pula-sela, {n}! Abaixa aí!', '{N}, vira banquinho!'],
    ['¡Salte, {n}! ¡Yo me agacho!', '¡{N}, agáchese, que yo salto!'],
    ['Pula-sela, {n}! Ma alonga primeiro!']),
  pula: emTres(['Upa!', 'Lá vai!', 'Olé!'], ['¡Upa!', '¡Olé!', '¡Allá voy!'], ['Upa!', 'Oplà!']),
  trombou: emTres(['Você levantou, {n}!', 'Ai! Faltou um pixel!'],
    ['¡Ay! ¡Usted creció, {n}!', '¡Casi, casi! ¡Faltó un píxel!'],
    ['Ai, as minhas costas! Scusa, {n}!']),
  ri: emTres(['Hahaha! Parecia um saco de batata!', 'Tô bem! Tô achatado, mas tô bem!'],
    ['¡Jajaja! ¡Parecíamos una empanada!'],
    ['Hahaha! Viramos lasanha, {n}!']),
};
/** um mostra o truque dele (src/tela/truques.js), e o outro dá a nota */
export const PLATEIA = {
  chama: emTres(['Senta aí, {n}, que eu vou me exibir!', '{N}, você vai ser o meu público!'],
    ['¡Siéntese, {n}! ¡Empieza el show!', '¡{N}, usted es el jurado!'],
    ['Senta, {n}! A Picolla vai se apresentar!']),
  assiste: emTres(['Ooooh!', 'Isso eu quero ver.', 'Cuidado, hein?'], ['¡Ooooh!', '¡Eso yo quiero ver!'], ['Madonna, cuidado!', 'Ooooh!']),
  aplaude: emTres(['Nota dez! Dez e meio!', 'Bravo, {n}! Eu quase pisquei!', 'Nove. O dez é só quando eu faço.'],
    { luma: ['¡Diez! ¡Once! ¡No sé contar más!', '¡Bravo, {n}! ¡Guau, guau!'], picoca: ['¡Bravo, {n}! ¡Otra, otra!', 'Nueve y medio. Faltó glamour.'] },
    ['Bravissimo, {n}! Dez! E un prato de massa!', 'Dez, {n}! Ma non repete, que o meu coração para.']),
  consola: emTres(['Nota dez pela queda!', 'A parte em que deu errado foi a melhor!'],
    ['¡La caída fue de diez, {n}!', '¡Yo aplaudo igual, {n}!'],
    ['Machucou, {n}? Dez pela coragem!']),
  minhaVez: emTres(['Agora é a minha vez!', 'Segura o meu lanche, {n}.'],
    ['¡Ahora me toca a mí!', '¡Mire y aprenda, {n}!'],
    ['Agora olha questa, {n}!']),
};
