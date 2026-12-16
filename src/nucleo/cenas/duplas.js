// As falas das cenas que só acontecem com alguém certo: a viola do Ed, o freguês do Beto, os chefs, o Milton com a Lúcia, o Ed
// com a Luma, o Kevin com a Picolla e o Beto com o Jaca. O que é sempre da mesma pessoa fica sob o nome dela, já no jeito dela falar; o resto é de
// qualquer um, com `emTres`.
import { lerConversas } from '../conversas/ler.js';
import { emTres } from '../linguas.js';

export const VIOLA = {
  ed: {
    chama: ['Senta, {n}, que hoje tem moda de viola!', 'Afinei a viola, {n}. Mais ou menos.'],
    // uma estrofe, em duas partes
    modas: [
      ['♪ Plantei uma abobrinha, nasceu um abobrão... ♪', '♪ Fui colher de carriola, voltei de caminhão! ♪'],
      ['♪ O meu focinho é tomada, quem me disse foi a nano... ♪', '♪ Se faltar luz na fazenda, é só ligar o piano! ♪'],
      ['♪ A Luma enterrou meu chinelo no pé do jatobá... ♪', '♪ Reguei por uma semana pra ver se um par vai dar! ♪'],
      ['♪ Cenoura que nasce torta o Maurinho quer medir... ♪', '♪ Eu prefiro a que nasce doce e só me faz sorrir! ♪'],
      ['♪ Sete e trinta da manhã, o galo perdeu a hora... ♪', '♪ Quem acordou a fazenda foi o Dani indo embora! ♪'],
      ['♪ Quem trabalha nessa tela merece um pão de queijo... ♪', '♪ Se não tiver pão de queijo, a gente manda um beijo! ♪'],
    ],
    fim: ['Aoooa! Obrigado, obrigado!', 'A próxima é sobre chuchu.'],
  },
  aplaude: emTres(['Modão! Chorei, {n}!', 'Mais uma! Mais uma!', 'Essa vai tocar na rádio da roça!'],
    { luma: ['¡Auuuuu! ¡Otra! ¡Otra!', '¡Yo canto la segunda voz! ¡Auuuu!'], picoca: ['¡Bravo, Edinho! ¡Lloré!', '¡Otra! ¡Otra!'] },
    ['Bravissimo, Edinho! Parece ópera con milho!']),
};
export const PECHINCHA = {
  beto: {
    oferece: ['{N}! Só hoje: de R$ 100 por R$ 99!', 'Produto importado, {n}! Veio lá do outro canto da tela!'],
    baixa: ['Pra você, R$ 50. Eu tô chorando por dentro.', 'R$ 20, e eu jogo o caixote junto!'],
    fecha: ['FECHADO! ...Espera, eu saí perdendo?', 'Vendido! Você é duro na queda, {n}.'],
  },
  desdenha: emTres(['Tá caro, {n}!', 'Dou R$ 2 e um botão.', 'Na horta é de graça!'],
    { luma: ['¡Qué caro, {n}!', 'Le doy dos pesos y una lambida.'], picoca: ['¡Qué caro, {n}!', '¡Por ese precio, que venga masajeado!'] },
    ['Ma che caro! Por questo preço io faço dez!', 'Dou R$ 2 e un prato de sopa.']),
  insiste: emTres(['R$ 2. E o botão é bonito.', 'Hmmm... R$ 3 e não se fala mais nisso.'],
    { luma: ['Dos pesos. Y la lambida es buena.'], picoca: ['Tres, y usted sonríe.', 'Dos pesos y un pompón usado.'] },
    ['R$ 3 e dois pratos de sopa. Última oferta!']),
  leva: emTres(['Adoro fazer compras!', 'O que é que eu comprei mesmo?'],
    ['¡Qué buen negocio! ¿Qué es?', '¡Compré! ¡Compré! ¡No sé qué, pero compré!'],
    ['Ecco! Bom negócio! Agora vem tomar a sopa!']),
};
/** o Beto, o Jaca e o caminhão do Joli Market, que não pega */
export const CAMINHAO = {
  beto: {
    chama: ['{N}, o caminhão tá carregado! Bora pra feira!', 'Dia de entrega, {n}! Liga o caminhão!'],
    chave: ['Você virou a chave, {n}?', '{N}... e a chave?'],
    empurra: ['Deixa. Empurra que pega! Hnnng!', 'No três, {n}! Um, dois... hnnng!'],
    quem: ['{N}... quem é que tá dirigindo?', 'Ué. Se você tá aqui, {n}...'],
    corre: ['VOLTA AQUI! Os tomates são meus!', 'PEGA O CAMINHÃO! Ele tá com o troco!'],
  },
  jaca: {
    liga: ['Deixa comigo, {n}! Vrum... vrum...', 'Cinto, espelho, sorriso... e liga!'],
    chave: ['Que chave?', 'Ah, isso é uma chave? Eu usava de chaveiro.'],
    pegou: ['PEGOU! PEGOU! Ué, pra onde ele vai?', 'Aêêê! Ele andou! Ele... ele tá andando!'],
    quem: ['Eu achei que era você, {n}!', 'Ninguém, {n}. Por isso que ele tá indo tão bem.'],
  },
};
/** os dois cozinham ao mesmo tempo, e a pessoa é quem julga */
export const DUELO = {
  desafia: {
    patrinho: ['{N}, hoje a gente resolve quem cozinha melhor!', 'Panela na mão, {n}! É duelo!'],
    popi: ['{N}, eu te desafio! De avental e tudo!', 'Duelo, {n}! Quem perder lava a louça!'],
    picolla: ['{N}! Alle pentole! Questo é un duelo!', 'Hoje a nonna vai saber quem é a melhor, {n}!'],
  },
  aceita: {
    patrinho: ['O chef nunca foge do fogão!', 'Que vença o melhor molho!'],
    popi: ['Prepara o babador, {n}!', 'Aceito! E com cobertura!'],
    picolla: ['Va bene! Ma depois non chora!', 'Io nasci con una colher na mão!'],
  },
  cozinha: {
    patrinho: ['Uma trufa aqui... duas ali...', 'Mexe, mexe, e vira!'],
    popi: ['Duas pitadas de carinho!', 'O açúcar é segredo. Muito açúcar.'],
    picolla: ['Alho! Mais alho! Bellissimo!', 'O molho tem de cantar!'],
  },
  mostra: {
    patrinho: ['Prova aí, {v}! Trufa do Bistrô!', 'Com vocês: o prato da noite!'],
    popi: ['Pronto, {v}! Fofinho, com glacê!', 'Prova o meu primeiro, {v}!'],
    picolla: ['Ecco, {v}! Macarronada da nonna!', 'Prova a minha, {v}! E raspa o prato!'],
  },
  empata: {
    patrinho: ['Tá bom, {n}... empatou. Me passa a receita?', 'Hmm. O seu tá quase tão bom. Quase.'],
    popi: ['Empate! Mas a louça é sua, {n}.', 'Delícia, {n}! Vamos abrir um restaurante?'],
    picolla: ['Tá buono, {n}. Non conta pra nonna.', 'Empate! Agora todo mundo come os dois!'],
  },
};
/** o Milton no ar, e a Lúcia na torre (ela é a torre) */
export const POUSO = {
  milton: {
    pousa: ['Trem de pouso: pés!', 'Senhores passageiros, segurem o lanche!'],
    fim: ['Todo pouso em que dá pra rir é um pouso bom!', 'Câmbio... desligo... (tonto)'],
  },
  lucia: {
    nota: ['Pouso nota sete. Você quicou, piloto!', 'Pista fechada pra limpeza. De dignidade.', 'Nota dez! Só perdeu um botão!'],
  },
  conversa: lerConversas(`
milton: Torre Lúcia, pedindo pista!
lucia: Pista livre! Desvia do bule!
milton: Que bule?!
lucia: O da direita! A OUTRA direita!

milton: Torre, o combustível tá no finalzinho!
lucia: O seu combustível é pão de queijo, Milton!
milton: Então. Acabou.
lucia: Pouso de emergência! Todo mundo pra baixo da mesa!

lucia: Alô, Milton! Aqui é da torre! Qual a sua posição?
milton: De barriga pra baixo!
lucia: Eu quis dizer ONDE!
milton: Ah. Em cima de você!
`),
};
/** a Luma leva a cenoura do Ed */
export const CENOURA = {
  ed: {
    mostra: ['Olha que cenoura linda, Luma! Colhi agora!', 'Essa vai ganhar o concurso da roça!'],
    percebe: ['LUMA! Volta aqui com o meu concurso!', 'Ei! Cachorro nem come cenoura!'],
    cansa: ['Ufa... tá bom, Luma... ganhou...', 'Eu planto outra... (senta)'],
    fim: ['Ô, neném... não dá pra ficar bravo.', 'Tá toda babada. Agora é sua mesmo.'],
  },
  luma: {
    rouba: ['¡Ñac! ¡Gracias, {n}!', '¡Mía! ¡MÍA! ¡Guau!'],
    foge: ['¡No me agarra! ¡No me agarra!', '¡Es dieta, {n}! ¡Estoy a dieta!'],
    devolve: ['Tome, {n}. Está mordidita, pero es de corazón.', '¿Mitad y mitad? Yo me quedo la mitad grande.'],
  },
};
/** o Kevin de fantasma encontra a Picolla em dia de lavar roupa */
export const LENCOL = {
  kevin: {
    assusta: ['Buuuu! Eu sou o fantasma da área de trabalho!', 'BUUUU! Passa o lanche!'],
    frio: ['Ei! Tá ventando no fantasma!', 'Mana! Eu tava trabalhando!'],
    fim: ['Bu... buzinho?', 'Agora eu sou um guardanapo do além.', 'Quem vai ter medo de um lencinho, mana?!'],
  },
  picolla: {
    percebe: ['Fantasma, non. Isso é o MEU lençol! E tá imundo!', 'Un fantasma con mancha de bombom?! Vergogna!'],
    tira: ['Vai já pra lavar! Esfrega, esfrega, esfrega!', 'Água quente, sabão e una bronca!'],
    devolve: ['Ecco! Limpinho! ...Ops. Encolheu un pouco.', 'Pronto, cheiroso! Ma ficou tamanho bebê.'],
  },
};
