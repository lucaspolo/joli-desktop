// O que eles fazem e dizem quando há dois na tela: que cena serve para cada dupla, como um chama o outro e as conversas
// que só aquela dupla tem. As cenas em si estão em src/tela/a-dois.js.
import { CASAL, FAMILIA, maisNovo } from './familia.js';

/** `peso` como em FAMILIA; `luma: false` é o que precisa de mão, e `casal: true`, o que só o Popo e a Popi fazem */
export const A_DOIS = {
  conversar: { peso: 5, luma: true },
  cochicho: { peso: 2, luma: true },
  jokenpo: { peso: 2, luma: false },
  bola: { peso: 2, luma: false },
  abraco: { peso: 3, luma: true },
  pegaPega: { peso: 3, luma: true },
  corrida: { peso: 2, luma: true },
  danca: { peso: 3, luma: true },
  susto: { peso: 2, luma: true },
  dividir: { peso: 2, luma: true },
  // quem tira é o Hud: se ele não é da dupla, vem de fora só para isso
  foto: { peso: 3, luma: true },
  carona: { peso: 4, luma: true },
  namorar: { peso: 9, luma: true, casal: true },
};

const LEVES = ['lucia', 'hud', 'luma'], FORTES = ['picoca', 'picolla', 'dani'];
/** quem vai nas costas de quem, ou null se nessa dupla ninguém aguenta ninguém */
export function carona(a, b) {
  const leve = LEVES.find(q => q === a || q === b);
  if (leve) return { leve, forte: leve === a ? b : a };
  const [forte, outro] = FORTES.filter(q => q === a || q === b);
  return forte && !outro ? { leve: forte === a ? b : a, forte } : null;
}
/** quem cabe no sidecar da motinha do Popo */
export const cabeNoSidecar = quem => !FORTES.includes(quem);
export function serve(cena, a, b) {
  const { luma, casal } = A_DOIS[cena];
  if (casal) return CASAL.includes(a) && CASAL.includes(b);
  return (luma || (a !== 'luma' && b !== 'luma')) && (cena !== 'carona' || !!carona(a, b));
}

/** os pesos das cenas que servem para a dupla */
export const cenasDe = (a, b) => Object.fromEntries(Object.entries(A_DOIS).filter(([k]) => serve(k, a, b)).map(([k, { peso }]) => [k, peso]));

const APELIDOS = {
  picoca: { ed: 'Edinho', luma: 'bebé' },
  picolla: { ed: 'Edinho', dani: 'bambinone', hud: 'piccolino', luma: 'bambina', lucia: 'piccolina', picoca: 'sorella', popi: 'sorella', maurinho: 'fratello', patrinho: 'fratello', popo: 'fratello' },
  popo: { popi: 'benzinho' }, popi: { popo: 'meu bem', luma: 'Lumazinha' },
  // desde que chegou na fazenda: o focinho dele tem dois furinhos
  lucia: { ed: 'tomada' },
};
/** como `quem` chama o outro */
export function apelido(quem, outro) {
  const { nome } = FAMILIA[outro], dele = APELIDOS[quem]?.[outro];
  if (dele) return dele;
  if (quem === 'picolla') return maisNovo(outro, quem) ? 'bambino' : nome;
  if (quem === 'lucia' || outro === 'lucia') return nome;
  if (outro === 'picoca' || outro === 'picolla') return quem === 'luma' || quem === 'picoca' ? 'hermana' : 'mana';
  if (outro === 'luma') return 'neném';
  if (quem === 'beto') return outro === 'popi' ? 'maninha' : 'maninho';
  if (CASAL.includes(quem)) return 'maninho';
  if (quem === 'patrinho' && !CASAL.includes(outro)) return 'irmãozinho';
  return nome;
}
export const comNome = (fala, quem, outro) => {
  const n = apelido(quem, outro);
  return fala.replaceAll('{n}', n).replaceAll('{N}', n[0].toUpperCase() + n.slice(1));
};

export const ENCONTRO = ['{N}! Você por aqui!', 'Olha quem tá na tela: {n}!', '{N}! Que saudade!', 'Oi, {n}! Cheguei na hora certa?'];
export const ATE_LOGO = ['Tchau, {n}!', 'Até mais, {n}! Volta logo!', 'Vai com cuidado, {n}!'];
export const CHAMA_IRMAO = ['Ô {n}! Vem cá!', '{N}! Corre aqui!', 'Cadê você, {n}?'];

export const ABRACO = { pede: ['Vem cá, {n}!', 'Abraço apertado!', '{N}, me dá um abraço?'], recebe: ['Ownn!', 'Aperta, mas não esmaga!', 'Que abraço bom!'] };
export const PEGA = { comeca: ['Tá com você, {n}!', 'Pega-pega! Conto até três!', 'Duvido você me pegar, {n}!'], pegou: ['Peguei!', 'Agora tá com você!', 'Te peguei, {n}!'], fim: ['Ufa! Empate?', 'Cansei... ganhei, né?'] };
export const DANCA = { chama: ['Essa é a nossa música, {n}!', 'Bora dançar, {n}?', 'Olha o passinho!'], fim: ['Arrasamos!', 'Que par! Oinc!', 'De novo! De novo!'] };
export const JOKENPO = { chama: ['Jokenpô, {n}? Quem perder rega a horta!', 'Melhor de uma, {n}!'], ganha: ['Ganhei! Aoooa!', 'Eu li o seu pensamento!'], perde: ['Revanche!', 'Você demorou pra mostrar!'], empata: ['Empate! De novo!'] };
export const SUSTO = { vai: ['Shhh...', 'Shhh... não conta nada.'], grita: ['BU!', 'BUUU!'], leva: ['AOOOOA!', 'SOCORRO!', 'QUE ISSO?!'], ri: ['Hahaha! A sua cara!', 'Caiu direitinho, {n}!'], reclama: ['Vou contar pra todo mundo!', 'Meu coraçãozinho, {n}!'] };
export const SUSTO_DO_KEVIN = {
  grita: ['BUUU!', 'RÓÓÓNC! Te peguei!', 'BU-BU-BU!', 'Olha o lobisomem!'], leva: ['AAAH! Kevin!', 'Uiii! Kevin, seu arteiro!', 'Ai! Meu coração saiu pela boca!', 'De novo, Kevin?!'],
  ri: ['Você tinha que ver a sua cara!', 'Caiu de novo, {n}!', 'Hahaha! Melhor susto do dia!', 'Placar: Kevin 1, {n} 0!'],
};
export const BOLA = { chama: ['Pensa rápido, {n}!', 'Bola, {n}?'], erra: ['Ai! Na testa não!', 'Opa... tava olhando a tela.'], ri: ['Hahaha! Desculpa!', 'Era pra usar a mão, {n}!'] };
export const CARONA = { pede: ['{N}, me leva nas costas?', 'Cavalinho, {n}! Cavalinho!'], leva: ['Segura firme!', 'Sobe aí! Próxima parada: a lixeira.'], anda: ['Upa, upa!', 'Mais rápido!', 'Daqui eu vejo a tela toda!'], desce: ['Ufa... você tá comendo bem, hein?', 'Fim da linha!'] };
// o fotógrafo é o Hud: as falas dele sobre as fotos vêm da v1 (FALAS_HUD_FOTO, 055-recanto-fundo-mata.js)
export const FOTO = {
  chama: ['Hud! Vem tirar uma foto da gente!', 'Cadê o fotógrafo da família? Huuud!'], chega: ['Hud fotógrafo na área!', 'Deixa comigo, eu sei o que é um bom enquadramento!', 'Câmera no peito, chapéu na cabeça!'],
  pede: ['Faz uma pose, {n}!', 'Paradinho aí, {n}! Essa luz tá linda.', 'Olha o passarinho, {n}!'], pedeDois: ['Junta mais! Mais! Aí!', 'Todo mundo olhando pro passarinho!'],
  conta: '3... 2... 1...', xis: ['Xiiis!', 'Digo xis ou digo abóbora?', 'Pega o meu lado bom!'],
  gostou: ['Que pose! Parece que sabia da câmera.', 'Pegou certinho!', 'Essa vai pra parede do quarto!', 'Essa ficou um pouco tremida, mas vale!', 'Que orgulho dessa foto!', 'Essa vai pra capa da revista!'],
  vocePede: ['E você aí? Faz uma pose!', 'Mexe a setinha pra eu fotografar!'], setinha: ['Uau, que flagra de setinha!', 'A setinha nem percebeu a câmera!'],
};
export const COCHICHO = { fala: ['Psst... psst psst psst.', 'Psst! Olha lá quem tá na frente da tela...'], ouve: ['Não acredito!', 'E a pessoa sabe disso?!', 'Hihihi! Jura?'], fim: ['Nada não! Pode trabalhar.', 'A gente? Falando? Imagina!'] };
export const CORRIDA = { chama: ['Quem chegar por último é ovo podre, {n}!', 'Até a outra beirada, {n}! Valendo!'], ganha: ['Ganhei! Ganhei!', 'Comi poeira? Não, foi você!'], perde: ['Eu deixei, tá?', 'Escorreguei num pixel!'] };
export const DIVIDIR = { chama: ['Metade pra mim, metade pra você, {n}!', 'Sobrou lanche. Quer, {n}?'], come: ['Nhoc nhoc...', 'Dividido é mais gostoso!'] };

/** o fim de tarde do Popo e da Popi: ele chama, e depois os dois conversam (as falas são as da v1) */
export const POR_DO_SOL = {
  chama: ['Vem ver o pôr do sol comigo, {n}?', 'Olha só esse céu, {n}! Senta aqui.'], bombom: ['Trouxe um bombom pra você. Fui eu que fiz!'], prova: ['Obrigada, {n}! Tá uma delícia.', 'Que cheirinho de cacau, Popo! Hehe.'],
  conversa: [
    [['popo', 'O céu tá da cor da sua jardineira.'], ['popi', 'Olha as nuvens, parecem algodão-doce.']],
    [['popo', 'Lembra do nosso primeiro passeio de moto?'], ['popi', 'Lembro sim! Eu segurava o chapéu com as duas mãos.']],
    [['popi', 'Hoje saíram doze bolos! A Vovó ia ficar orgulhosa.'], ['popo', 'Você é a melhor confeiteira do mundo, benzinho.']],
    [['popo', 'Olha lá, a primeira estrela!'], ['popi', 'Essa primeira estrela é nossa!']],
    [['popo', 'Que tal um passeio de moto no domingo?'], ['popi', 'Já tô dentro! Do sidecar.']],
    [['popi', 'Amanhã eu faço aquele pão que você gosta.'], ['popo', 'E eu conserto aquele forno que tá rangendo.']],
  ],
};

/** as conversas de cada dupla: [quem fala, o quê], na ordem. A chave são os dois nomes em ordem alfabética. */
export const ENTRE = {
  'ed+kevin': [
    [['ed', 'Kevin, cadê o lençol do varal?'], ['kevin', 'Que lençol?'], ['ed', 'Esse que tá no seu rabicó.']],
    [['kevin', 'Ed, olha atrás de você!'], ['ed', 'Não caio mais nessa.'], ['kevin', 'Então tá. A Luma que se vire com a abóbora.'], ['ed', 'LUMA!']],
  ],
  'hud+kevin': [
    [['hud', 'Me ensina a dar susto?'], ['kevin', 'Regra um: não avisa antes.'], ['hud', 'Vou te assustar, tá?'], ['kevin', 'Hud.']],
  ],
  'kevin+milton': [
    [['kevin', 'Dá pra dar susto do avião?'], ['milton', 'Negativo. Passageiro gritando é contra o manual.'], ['kevin', 'E piloto gritando?']],
  ],
  'beto+kevin': [
    [['beto', 'Maninho, quanto quer pra não assustar a freguesia?'], ['kevin', 'Dois bombons.'], ['beto', 'Um e meio.'], ['kevin', 'BU!'], ['beto', 'Dois! Dois!']],
  ],
  'kevin+pelucio': [
    [['kevin', 'Um café bem forte!'], ['pelucio', 'Pra você, irmão, só camomila.'], ['kevin', 'Buuu...']],
  ],
  'kevin+patrinho': [
    [['patrinho', 'Quem deu um susto na minha panqueca?'], ['kevin', 'Como você sabe?'], ['patrinho', 'Ela pulou e não voltou.']],
  ],
  'kevin+maurinho': [
    [['maurinho', 'Kevin, o seu esconderijo tá fora do projeto.'], ['kevin', 'É esconderijo! Não era pra você achar!'], ['maurinho', 'Tava torto. Eu senti.']],
  ],
  'kevin+picoca': [
    [['kevin', 'BU!'], ['picoca', 'Kevin, alpaca asustada escupe.'], ['kevin', '...Bom dia, mana.']],
  ],
  'dani+kevin': [
    [['kevin', 'BU!'], ['dani', 'Oi, Kevin.'], ['kevin', 'Nem um pulinho?'], ['dani', 'Da última vez eu pulei e rachou o chão.']],
  ],
  'kevin+luma': [
    [['kevin', 'BU!'], ['luma', '¡GUAU!'], ['kevin', 'AAAH! Tá, um a um.']],
  ],
  'dani+ed': [
    [['ed', 'Dani, cuidado com a cabeça!'], ['dani', 'Com o quê? (poc)'], ['ed', 'Com isso.']],
    [['dani', 'Ed, sobrou almoço?'], ['ed', 'Você acabou de almoçar, grandão!'], ['dani', 'Aquilo era o almoço?']],
  ],
  'dani+hud': [
    [['hud', 'Eu sou mais velho que você!'], ['dani', 'É sim, maninho. Quer que eu pegue o biscoito lá em cima?'], ['hud', '...Quero.']],
    [['dani', 'Hud, cadê você?'], ['hud', 'Aqui embaixo!'], ['dani', 'Opa. Achei que era uma semente.']],
  ],
  'dani+milton': [
    [['dani', 'Milton, me leva no teco-teco?'], ['milton', 'O avião ou você. Os dois não sobem.'], ['dani', 'E se eu encolher a barriga?']],
  ],
  'beto+dani': [
    [['beto', 'Maninho, carrega essa caixa pra mim?'], ['dani', 'Só uma? Me dá as dez.'], ['beto', 'E o frete?'], ['dani', 'Uma melancia.']],
  ],
  'dani+pelucio': [
    [['pelucio', 'Um cafezinho, irmão?'], ['dani', 'Tem no balde?'], ['pelucio', 'Tem na xícara.'], ['dani', 'Então me vê dez.']],
  ],
  'dani+patrinho': [
    [['patrinho', 'Sobrou panqueca, irmãozinho?'], ['dani', 'Sobrou o prato.'], ['patrinho', 'Então tava boa!']],
  ],
  'dani+maurinho': [
    [['maurinho', 'Dani, fiz uma porta do seu tamanho.'], ['dani', 'Que emoção! Cadê?'], ['maurinho', 'Não passou pela porta.']],
  ],
  'dani+picoca': [
    [['dani', 'Mana, a gente tá do mesmo tamanho!'], ['picoca', 'Sin contar el topete, corazón.'], ['dani', 'E com o topete?'], ['picoca', 'Con el topete, gano yo.']],
  ],
  'dani+luma': [
    [['dani', 'Cadê a Luma? Tava aqui agora!'], ['luma', '¡Acá abajo, grandote!'], ['dani', 'Opa! Olha o meu pé, hein?']],
  ],
  'ed+picoca': [
    [['picoca', 'Edinho, ¿guardó la primera abóbora de la huerta?'], ['ed', 'Guardei, mana! Na barriga.'], ['picoca', '¡Era para el museo!']],
    [['ed', 'Mana, olha a minha horta nova!'], ['picoca', '¡Qué orgullo! ¿Puedo pasar saltando?'], ['ed', 'Por cima não, mana!']],
  ],
  'ed+hud': [
    [['hud', 'Ed, já reguei tudo!'], ['ed', 'Hud... você regou o teclado.'], ['hud', 'Ele tava com sede!']],
    [['hud', 'Cadê a minha mesada?'], ['ed', 'Cadê o serviço?'], ['hud', 'Tá... empatou.']],
  ],
  'ed+milton': [
    [['milton', 'Ed, dá pra pousar na sua horta?'], ['ed', 'Só se você colher o que amassar.'], ['milton', 'Torre negou o pouso. Entendido.']],
  ],
  'beto+ed': [
    [['beto', 'Maninho, te dou R$ 12 nessa abóbora.'], ['ed', 'Ela vale uns cem!'], ['beto', 'R$ 12 e um abraço.'], ['ed', 'Fechado!']],
  ],
  'ed+pelucio': [
    [['pelucio', 'Irmão, esse seu café tá especial!'], ['ed', 'Fui eu que sequei no terreiro!'], ['pelucio', 'Dá pra sentir o gosto do chinelo.']],
  ],
  'ed+patrinho': [
    [['patrinho', 'Irmãozinho, preciso de uma abóbora bonita.'], ['ed', 'Pra enfeitar o Bistrô?'], ['patrinho', 'Pra virar sopa. Não conta pra ela.']],
  ],
  'ed+maurinho': [
    [['maurinho', 'Ed, a sua horta tá dois graus torta.'], ['ed', 'A cenoura cresce do mesmo jeito!'], ['maurinho', 'Cresce torta, Ed. Torta!']],
  ],
  'ed+luma': [
    [['ed', 'Luma, cadê o meu chinelo?'], ['luma', '¿Chinelo? No conozco a ese señor.'], ['ed', 'Luma. O chinelo.']],
    [['ed', 'Quem é a menina mais bonita da fazenda?'], ['luma', '¡Yo! ¡Yo! ¡YOOO!']],
  ],
  'hud+picoca': [
    [['hud', 'Mana, me ensina a pular?'], ['picoca', '¡Salte como si el piso fuera cappuccino!'], ['hud', 'Quente?!']],
  ],
  'hud+milton': [
    [['hud', 'Milton, deixa eu pilotar?'], ['milton', 'Quando o seu pé alcançar o pedal.'], ['hud', 'E se eu levar uma caixa?'], ['milton', 'Aí a gente conversa.']],
  ],
  'beto+hud': [
    [['beto', 'Maninho, quer trabalhar no mercado?'], ['hud', 'Eu ganho bala?'], ['beto', 'Ganha desconto em bala.'], ['hud', 'Vou falar com o meu advogado.']],
  ],
  'hud+pelucio': [
    [['hud', 'Quero um café!'], ['pelucio', 'Pra você, leite com espuma.'], ['hud', 'Com coraçãozinho?'], ['pelucio', 'Com dois.']],
  ],
  'hud+patrinho': [
    [['patrinho', 'Provou a sopa, irmãozinho?'], ['hud', 'Provei! Tem brócolis escondido.'], ['patrinho', 'Escondido é a receita.']],
  ],
  'hud+maurinho': [
    [['hud', 'Fiz uma casinha na árvore!'], ['maurinho', 'Cadê o projeto?'], ['hud', 'Cadê a árvore?']],
  ],
  'hud+luma': [
    [['hud', 'Senta, Luma!'], ['luma', '¿Por qué? Estoy bien de pie.'], ['hud', 'Então eu sento.']],
  ],
  'milton+picoca': [
    [['milton', 'Mana, quer voar comigo?'], ['picoca', 'Yo ya salto. Volar es exagero.'], ['milton', 'É o mesmo pulo, só que mais comprido.']],
  ],
  'beto+milton': [
    [['beto', 'Maninho, leva uma encomenda por cima?'], ['milton', 'Frete aéreo é dois lanches.'], ['beto', 'Um lanche e meio.'], ['milton', 'Decolando!']],
  ],
  'milton+pelucio': [
    [['milton', 'Um café pra viagem!'], ['pelucio', 'Com tampa. Lembra da última vez.'], ['milton', 'O looping foi sem querer.']],
  ],
  'milton+patrinho': [
    [['patrinho', 'Quem comeu o lanche de bordo?'], ['milton', 'Turbulência.'], ['patrinho', 'Tem migalha no seu bigode.'], ['milton', 'Turbulência forte.']],
  ],
  'maurinho+milton': [
    [['maurinho', 'Essa pista tá curta, Milton.'], ['milton', 'Eu freio com fé.'], ['maurinho', 'Vou projetar uma parede macia.']],
  ],
  'luma+milton': [
    [['milton', 'Copiloto Luma, pronta?'], ['luma', '¡Listísima! ¿Dónde está el volante?'], ['milton', 'Em avião é manche, copiloto.']],
  ],
  'beto+picoca': [
    [['picoca', 'Beto, ¿ese precio es justo?'], ['beto', 'Pra você tem desconto, mana!'], ['picoca', 'Yo pregunté para la freguesía.']],
  ],
  'beto+pelucio': [
    [['beto', 'Maninho, vendo o seu café por R$ 20!'], ['pelucio', 'E eu ganho quanto?'], ['beto', 'A minha gratidão.']],
  ],
  'beto+patrinho': [
    [['patrinho', 'Tem tomate maduro, irmãozinho?'], ['beto', 'Maduro, quase maduro e filósofo.'], ['patrinho', 'Me vê dois filósofos.']],
  ],
  'beto+maurinho': [
    [['maurinho', 'A sua placa tá torta, Beto.'], ['beto', 'É que o preço tá caindo, maninho!']],
  ],
  'beto+luma': [
    [['beto', 'Sumiu uma linguiça do balcão...'], ['luma', 'Qué misterio, ¿no? (lambe o focinho)'], ['beto', 'Vou anotar na sua conta.']],
  ],
  'pelucio+picoca': [
    [['picoca', 'Pelúcio, ¿abrió la cafetería en el horario?'], ['pelucio', 'Abri, mana! Quase no horário.'], ['picoca', 'Socio, casi es atrasado.']],
    [['pelucio', 'Mana, prova esse grão novo.'], ['picoca', 'Si es malo, yo escupo.'], ['pelucio', '...'], ['picoca', '¡Está una delicia!']],
  ],
  'patrinho+pelucio': [
    [['patrinho', 'Café combina com trufa?'], ['pelucio', 'Combina com tudo, irmão.'], ['patrinho', 'Então o Bistrô e a Joli Coffee são vizinhos!']],
  ],
  'maurinho+pelucio': [
    [['maurinho', 'A espuma passou três milímetros da borda.'], ['pelucio', 'Isso se chama carinho, Maurinho.']],
  ],
  'luma+pelucio': [
    [['pelucio', 'Café não é pra cachorro, Luma.'], ['luma', '¿Ni una espumita, por favorcito? (olhão)'], ['pelucio', 'Tá. Só a espuminha.']],
  ],
  'patrinho+picoca': [
    [['patrinho', 'Mana, prova o risoto.'], ['picoca', 'Faltó un poquitito de sal.'], ['patrinho', 'Faltou?!'], ['picoca', 'Y sobró amor. Repítame el plato.']],
  ],
  'maurinho+patrinho': [
    [['maurinho', 'Essa torre de panqueca precisa de viga.'], ['patrinho', 'Precisa é de calda, irmãozinho.']],
  ],
  'luma+patrinho': [
    [['patrinho', 'Luma, quem cheirou a minha trufa?'], ['luma', 'Yo no fui. Y estaba riquísima.'], ['patrinho', 'LUMA!']],
  ],
  'maurinho+picoca': [
    [['maurinho', 'Mana, projetei o seu museu!'], ['picoca', '¡Qué lindo! ¿Y el baño?'], ['maurinho', '...Volto já.']],
  ],
  'luma+maurinho': [
    [['maurinho', 'Luma, solta a trena.'], ['luma', 'Rrr... ¡es mi serpiente!'], ['maurinho', 'Deu nove metros de cachorro.']],
  ],
  'luma+picoca': [
    [['picoca', 'Luma, ¿usted tomó baño?'], ['luma', '¿Baño? No hablo español.'], ['picoca', 'Yo tampoco. ¡Al baño!']],
  ],
  'beto+picolla': [
    [['picolla', 'Beto, cadê o seu casaco?'], ['beto', 'Vendi, mana. Foi um bom negócio.'], ['picolla', 'Ma come, vendeu?! Fui io que tricotei!']],
  ],
  'dani+picolla': [
    [['picolla', 'Mangia, bambinone, mangia!'], ['dani', 'Já comi três pratos, mana.'], ['picolla', 'Ma isso é a entrada!']],
    [['dani', 'Mana, eu já sou grande.'], ['picolla', 'Grande é a geladeira. Você é o meu bambino.'], ['dani', 'Então... me dá colo?'], ['picolla', 'Madonna. Melhor io sentar no seu.']],
  ],
  'ed+picolla': [
    [['picolla', 'Edinho, almoçou hoje?'], ['ed', 'Almocei, mana! Duas cenouras.'], ['picolla', 'Cenoura é enfeite! Senta que io fiz lasanha.']],
    [['ed', 'Mana, olha a minha horta nova!'], ['picolla', 'Ma che bella! Passou protetor?'], ['ed', 'Na abóbora ou em mim?']],
  ],
  'hud+picolla': [
    [['picolla', 'Hud, sorvete non é almoço.'], ['hud', 'E dois sorvetes?'], ['picolla', 'Hud.'], ['hud', 'Tá bom, mana...']],
    [['picolla', 'Bota o casaco, piccolino.'], ['hud', 'Mas eu tô correndo, mana!'], ['picolla', 'Então corre de casaco!']],
  ],
  'kevin+picolla': [
    [['picolla', 'Kevin, você assustou o Hud de novo?'], ['kevin', 'Só um pouquinho.'], ['picolla', 'Pede desculpa. E baixinho!'], ['kevin', 'bu... digo, desculpa.']],
  ],
  'luma+picolla': [
    [['picolla', 'Quem é a bambina da casa?'], ['luma', '¡Yo! ¡Guau! ¡La bebé soy yo!'], ['picolla', 'Então vem, che bambina toma banho.'], ['luma', 'Pensándolo mejor, ya soy adulta.']],
  ],
  'maurinho+picolla': [
    [['maurinho', 'Mana, a sua cozinha precisa de mais luz.'], ['picolla', 'Precisa é de mais panela, fratello!'], ['maurinho', 'Anotei: panela com vista.']],
  ],
  'milton+picolla': [
    [['picolla', 'Milton, avisou a torre?'], ['milton', 'Avisei, mana!'], ['picolla', 'E levou casaco? Lá em cima venta!'], ['milton', 'Torre... pede pra ela parar.']],
  ],
  'patrinho+picolla': [
    [['patrinho', 'A minha polenta ou a sua, mana?'], ['picolla', 'A sua é bonita. A minha é boa.'], ['patrinho', 'Empate, então?'], ['picolla', 'Non.']],
  ],
  'pelucio+picolla': [
    [['picolla', 'Pelúcio, quantos cafés hoje?'], ['pelucio', 'Um, mana.'], ['picolla', 'Un bule non é un café!']],
  ],
  'picoca+picolla': [
    [['picoca', '¿Quién es la mayor de nosotras?'], ['picolla', 'A gente tem a mesma idade, sorella!'], ['picoca', 'Pero yo soy la más bonita.'], ['picolla', 'Ma se a gente é igual!']],
    [['picolla', 'Você comeu, sorella?'], ['picoca', 'Un cappuccino.'], ['picolla', 'Isso é bebida, Madonna!'], ['picoca', 'Tenía espuma.']],
  ],
  'ed+popo': [
    [['popo', 'Maninho, essa enxada tá rangendo.'], ['ed', 'É o meu joelho, Popo.'], ['popo', 'Então senta, que eu pego a graxa.']],
    [['ed', 'Popo, me leva de motinha?'], ['popo', 'O sidecar é da Popi, maninho.'], ['ed', 'E no porta-malas?'], ['popo', 'Que porta-malas?']],
  ],
  'ed+popi': [
    [['popi', 'Que orgulho do nosso irmãozinho!'], ['ed', 'Da horta?'], ['popi', 'De você ter lavado a mão antes do bolo.']],
    [['ed', 'Popi, e se acabar o fubá?'], ['popi', 'Acaba o bolo, maninho.'], ['ed', 'Vou plantar mais milho. Agora.']],
  ],
  'hud+popo': [
    [['hud', 'Popo, deixa eu buzinar?'], ['popo', 'Uma vezinha só.'], ['hud', 'BI BI BI BI BI!'], ['popo', 'Isso foram cinco, maninho.']],
  ],
  'hud+popi': [
    [['hud', 'Posso lamber a colher?'], ['popi', 'Pode, maninho.'], ['hud', 'E a tigela?'], ['popi', 'Hud, cadê a massa?']],
  ],
  'milton+popo': [
    [['milton', 'A sua motinha voa?'], ['popo', 'Só na lombada.'], ['milton', 'Já é meia decolagem!']],
  ],
  'milton+popi': [
    [['popi', 'Milton, cadê o bolo que tava esfriando?'], ['milton', 'Virou lanche de bordo.'], ['popi', 'Inteiro?!'], ['milton', 'Câmbio, desligo.']],
  ],
  'beto+popo': [
    [['beto', 'Maninho, te vendo um pneu seminovo!'], ['popo', 'Esse pneu é meu, Beto.'], ['beto', 'Por isso o desconto!']],
  ],
  'beto+popi': [
    [['beto', 'Maninha, botei o seu bolo na vitrine!'], ['popi', 'E vendeu?'], ['beto', 'Não deu tempo. Eu moro perto da vitrine.']],
  ],
  'pelucio+popo': [
    [['popo', 'Bombom e café: a melhor dupla que existe.'], ['pelucio', 'Melhor que você e a Popi, irmão?'], ['popo', '...A segunda melhor.']],
  ],
  'pelucio+popi': [
    [['popi', 'Pelúcio, esse café pede um bolo.'], ['pelucio', 'E esse bolo pede um café.'], ['popi', 'Então senta, que eles já se acertaram.']],
  ],
  'patrinho+popo': [
    [['patrinho', 'O truque do chocolate era segredo, hein?'], ['popo', 'Eu só contei pro Ed.'], ['patrinho', 'E o Ed?'], ['popo', 'Contou pra fazenda.']],
  ],
  'patrinho+popi': [
    [['patrinho', 'A Vovó punha duas pitadas de sal.'], ['popi', 'Uma! E mexia pra direita.'], ['patrinho', 'Só provando pra saber.'], ['popi', 'Já tá no forno.']],
  ],
  'maurinho+popo': [
    [['popo', 'Maurinho, a nossa casinha ficou uma beleza!'], ['maurinho', 'Veneziana azul na sua janela, rosa na dela.'], ['popo', 'E a garagem?'], ['maurinho', 'A motinha dorme melhor que você.']],
  ],
  'maurinho+popi': [
    [['maurinho', 'Popi, esse bolo tá inclinado três graus.'], ['popi', 'É pra calda escorrer, Maurinho.'], ['maurinho', '...Genial. Vou usar no telhado.']],
  ],
  'picoca+popo': [
    [['popo', 'Mana, quer uma volta no sidecar?'], ['picoca', '¿Y mi topete, con ese viento?'], ['popo', 'Tem capacete!'], ['picoca', '¡¿Capacete en este topete?! ¡Jamás!']],
  ],
  'picoca+popi': [
    [['picoca', 'Popi, ¿ese glaseado rosa combina con mi collar?'], ['popi', 'Combina, mana! Por quê?'], ['picoca', 'Porque ya me lo puse.']],
  ],
  'picolla+popo': [
    [['picolla', 'Popo, chocolate non é janta!'], ['popo', 'E dois bombons?'], ['picolla', 'Ecco! Agora io sei quem ensinou o Hud!']],
  ],
  'picolla+popi': [
    [['popi', 'Você dá a janta e eu dou a sobremesa.'], ['picolla', 'Perfetto, sorella! E quem dá o banho?'], ['popi', '...O Popo.']],
  ],
  'dani+popo': [
    [['dani', 'Popo, eu caibo no sidecar?'], ['popo', 'Cabe o seu pé, Dani.'], ['dani', 'Só o pé já serve!']],
  ],
  'dani+popi': [
    [['popi', 'Dani, o bolo tava na janela. Cadê?'], ['dani', 'Que bolo? (de boca cheia)'], ['popi', 'Na próxima eu faço dois.'], ['dani', 'Faz três. Um é seu.']],
  ],
  'kevin+popo': [
    [['popo', 'Ei! Meu bombom!'], ['kevin', 'Que bombom?'], ['popo', 'O que tá na sua bochecha, Kevin.'], ['kevin', 'Ah. Esse bombom.']],
    [['popo', 'Volta aqui, Kevin!'], ['kevin', 'Você não me pega!'], ['popo', 'Ufa... igualzinho a mim quando era pequeno.']],
  ],
  'kevin+popi': [
    [['kevin', 'BU!'], ['popi', 'Kevin! O bolo murchou de susto!'], ['kevin', 'Deixa que eu dou um jeito nele. Nhoc.'], ['popi', 'Então era isso.']],
  ],
  'luma+popo': [
    [['luma', '¿Eso es chocolate? ¡Quiero!'], ['popo', 'Chocolate não é pra cachorro, Luma.'], ['luma', '¿Y si hoy yo soy gato?']],
  ],
  'luma+popi': [
    [['popi', 'Dá a patinha, Lumazinha? Isso! Um biscoito.'], ['luma', '¿Y la otra patita?'], ['popi', 'Outro biscoito.'], ['luma', 'Tengo cuatro. Haga las cuentas.']],
  ],
  'popi+popo': [
    [['popi', 'Popo, você comeu os bombons do pedido?'], ['popo', 'Provei pra ver se tavam bons.'], ['popi', 'Os doze?'], ['popo', 'O décimo segundo tava ótimo.']],
    [['popo', 'Lembra quando a motinha quebrou na serra?'], ['popi', 'Você consertou com um grampo do meu cabelo.'], ['popo', 'Ele ainda tá lá, benzinho.']],
    [['popi', 'Você é o melhor borracheiro do mundo.'], ['popo', 'E você, a melhor confeiteira.'], ['popi', 'Então, se furar um pneu ou um bolo...'], ['popo', 'A gente resolve!']],
  ],
  'ed+lucia': [
    [['lucia', 'E aí, tomada, tudo na paz?'], ['ed', 'Oi, Lúcia! Veio pagar o aluguel?'], ['lucia', 'Vim ver se você gastou o outro em semente.'], ['ed', '...Só quase tudo.']],
    [['ed', 'Lúcia, por que você me chama de tomada?'], ['lucia', 'Já viu o seu focinho no espelho?'], ['ed', 'Dois furinhos... Aoooa!']],
  ],
  'hud+lucia': [
    [['lucia', 'Hud! Finalmente alguém quase do meu tamanho!'], ['hud', 'Quase? Eu sou umas dez de você!'], ['lucia', 'Shhh. Deixa eu aproveitar.']],
    [['lucia', 'Me tira uma foto pro hostel?'], ['hud', 'Sorria! Pronto, saiu um pontinho amarelo.'], ['lucia', 'Peguei o meu lado bom!']],
  ],
  'lucia+milton': [
    [['lucia', 'O meu foguete voa mais alto que o seu avião!'], ['milton', 'Mas o meu volta inteiro, né?'], ['lucia', 'Detalhes, piloto. Detalhes.']],
  ],
  'beto+lucia': [
    [['beto', 'Lúcia, quanto é a diária no hostel?'], ['lucia', 'Uma migalha. Duas com vista.'], ['beto', 'Fecho por uma e meia.'], ['lucia', 'Então você vê metade da vista.']],
  ],
  'lucia+pelucio': [
    [['lucia', 'Pelúcio! Tem café tamanho nano?'], ['pelucio', 'Tem: uma gota. Com ou sem açúcar?'], ['lucia', 'Com um grão. De açúcar.']],
  ],
  'lucia+patrinho': [
    [['patrinho', 'Lúcia, provou o risoto?'], ['lucia', 'Comi um grão inteiro!'], ['patrinho', 'E gostou?'], ['lucia', 'Tô cheia até quinta-feira.']],
  ],
  'lucia+maurinho': [
    [['maurinho', 'Medi o Nano Hostel. Tudo no prumo!'], ['lucia', 'Claro! Fui eu que construí.'], ['maurinho', 'Com que régua?'], ['lucia', 'Um palito de picolé.']],
  ],
  'lucia+picoca': [
    [['lucia', 'Picoça, me empresta um pompom?'], ['picoca', '¿Para qué, chiquitita?'], ['lucia', 'Pra fazer um sofá.']],
  ],
  'lucia+picolla': [
    [['picolla', 'Piccolina, descalça nesse chão frio?'], ['lucia', 'Eu sou uma nano muito responsável!'], ['picolla', 'Responsável e descalça. Tó una meia.'], ['lucia', 'Uma meia?! Dá pra morar aqui dentro!']],
  ],
  'dani+lucia': [
    [['lucia', 'Dani, daí de cima dá pra ver o hostel?'], ['dani', 'Dá! Um pontinho com bandeirinha.'], ['lucia', 'Então não pisa no pontinho!']],
  ],
  'kevin+lucia': [
    [['kevin', 'BU!'], ['lucia', 'BUUUUUUU! (no megafone)'], ['kevin', 'AAAH! De megafone não vale!']],
  ],
  'lucia+luma': [
    [['lucia', 'Esquerda, Luma! Esquerda!'], ['luma', '¿Cuál es la izquierda?'], ['lucia', 'A do biscoito!'], ['luma', '¡Ah, esa yo conozco!']],
  ],
  'lucia+popo': [
    [['lucia', 'Popo! Me leva na motinha?'], ['popo', 'Levo! De capacete de tampinha.'], ['lucia', 'Tenho três. Qual combina com o sidecar?']],
  ],
  'lucia+popi': [
    [['lucia', 'Popi, sobrou migalha de bolo pro hostel?'], ['popi', 'Separei uma pra cada nano.'], ['lucia', 'Somos vinte e duas.'], ['popi', 'Então leva a fatia!']],
  ],
};
export const parDe = (a, b) => [a, b].sort().join('+');
