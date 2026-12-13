// O que eles fazem e dizem quando há dois na tela: que cena serve para cada dupla, como um chama o outro e as conversas
// que só aquela dupla tem. As cenas em si estão em src/tela/a-dois.js.
import { FAMILIA } from './familia.js';

/** `peso` como em FAMILIA; `luma: false` é o que precisa de mão ou de conversa dos dois lados */
export const A_DOIS = {
  conversar: { peso: 5, luma: false },
  cochicho: { peso: 2, luma: false },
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
};

const LEVES = ['hud', 'luma'], FORTES = ['picoca', 'dani'];
/** quem vai nas costas de quem, ou null se nessa dupla ninguém aguenta ninguém */
export function carona(a, b) {
  const leve = LEVES.find(q => q === a || q === b);
  if (leve) return { leve, forte: leve === a ? b : a };
  const [forte, outro] = FORTES.filter(q => q === a || q === b);
  return forte && !outro ? { leve: forte === a ? b : a, forte } : null;
}
export const serve = (cena, a, b) => (A_DOIS[cena].luma || (a !== 'luma' && b !== 'luma')) && (cena !== 'carona' || !!carona(a, b));

/** os pesos das cenas que servem para a dupla */
export const cenasDe = (a, b) => Object.fromEntries(Object.entries(A_DOIS).filter(([k]) => serve(k, a, b)).map(([k, { peso }]) => [k, peso]));

/** como `quem` chama o outro */
export function apelido(quem, outro) {
  if (quem === 'picoca' && outro === 'ed') return 'Edinho';
  if (outro === 'picoca' && quem !== 'luma') return 'mana';
  if (quem === 'beto') return 'maninho';
  if (quem === 'patrinho') return 'irmãozinho';
  return FAMILIA[outro].nome;
}
export const comNome = (fala, quem, outro) => {
  const n = apelido(quem, outro);
  return fala.replaceAll('{n}', n).replaceAll('{N}', n[0].toUpperCase() + n.slice(1));
};

export const ENCONTRO = ['{N}! Você por aqui!', 'Olha quem tá na tela: {n}!', '{N}! Que saudade!', 'Oi, {n}! Cheguei na hora certa?'];
export const ENCONTRO_LUMA = ['Au! Au! Au! (reconheceu!)', 'Auuu! (pula na perna)'];
export const ATE_LOGO = ['Tchau, {n}!', 'Até mais, {n}! Volta logo!', 'Vai com cuidado, {n}!'];
export const CHAMA_IRMAO = ['Ô {n}! Vem cá!', '{N}! Corre aqui!', 'Cadê você, {n}?'];

export const ABRACO = { pede: ['Vem cá, {n}!', 'Abraço de irmão!', '{N}, me dá um abraço?'], recebe: ['Ownn!', 'Aperta, mas não esmaga!', 'Que abraço bom!'], luma: ['Au! (lambe a orelha inteira)'] };
export const PEGA = { comeca: ['Tá com você, {n}!', 'Pega-pega! Conto até três!', 'Duvido você me pegar, {n}!'], pegou: ['Peguei!', 'Agora tá com você!', 'Te peguei, {n}!'], fim: ['Ufa! Empate?', 'Cansei... ganhei, né?'], luma: ['Au! Au! (me pega!)'] };
export const DANCA = { chama: ['Essa é a nossa música, {n}!', 'Bora dançar, {n}?', 'Olha o passinho!'], fim: ['Arrasamos!', 'Que par! Oinc!', 'De novo! De novo!'] };
export const JOKENPO = { chama: ['Jokenpô, {n}? Quem perder rega a horta!', 'Melhor de uma, {n}!'], ganha: ['Ganhei! Aoooa!', 'Eu li o seu pensamento!'], perde: ['Revanche!', 'Você demorou pra mostrar!'], empata: ['Empate! De novo!'] };
export const SUSTO = { vai: ['Shhh...', 'Shhh... não conta nada.'], grita: ['BU!', 'BUUU!'], leva: ['AOOOOA!', 'SOCORRO!', 'QUE ISSO?!'], ri: ['Hahaha! A sua cara!', 'Caiu direitinho, {n}!'], reclama: ['Vou contar pra Picoça!', 'Meu coraçãozinho, {n}!'] };
export const SUSTO_DO_KEVIN = {
  grita: ['BUUU!', 'RÓÓÓNC! Te peguei!', 'BU-BU-BU!', 'Olha o lobisomem!'], leva: ['AAAH! Kevin!', 'Uiii! Kevin, seu arteiro!', 'Ai! Meu coração saiu pela boca!', 'De novo, Kevin?!'],
  ri: ['Você tinha que ver a sua cara!', 'Caiu de novo, {n}!', 'Hahaha! Melhor susto do dia!', 'Placar: Kevin 1, {n} 0!'],
};
export const BOLA = { chama: ['Pensa rápido, {n}!', 'Bola, {n}?'], erra: ['Ai! Na testa não!', 'Opa... tava olhando a tela.'], ri: ['Hahaha! Desculpa!', 'Era pra usar a mão, {n}!'] };
export const CARONA = { pede: ['{N}, me leva nas costas?', 'Cavalinho, {n}! Cavalinho!'], luma: ['Au! (quer colo)'], leva: ['Segura firme!', 'Sobe aí! Próxima parada: a lixeira.'], anda: ['Upa, upa!', 'Mais rápido!', 'Daqui eu vejo a tela toda!'], passeia: ['Au au! (orelhas no vento)'], desce: ['Ufa... você tá comendo bem, hein?', 'Fim da linha!'] };
// o fotógrafo é o Hud: as falas dele sobre as fotos vêm da v1 (FALAS_HUD_FOTO, 055-recanto-fundo-mata.js)
export const FOTO = {
  chama: ['Hud! Vem tirar uma foto da gente!', 'Cadê o fotógrafo da família? Huuud!'], chega: ['Hud fotógrafo na área!', 'Deixa comigo, eu sei o que é um bom enquadramento!', 'Câmera no peito, chapéu na cabeça!'],
  pede: ['Faz uma pose, {n}!', 'Paradinho aí, {n}! Essa luz tá linda.', 'Olha o passarinho, {n}!'], pedeDois: ['Junta mais! Mais! Aí!', 'Todo mundo olhando pro passarinho!'],
  conta: '3... 2... 1...', xis: ['Xiiis!', 'Digo xis ou digo abóbora?', 'Pega o meu lado bom!'], luma: ['Au! (pose de modelo)'],
  gostou: ['Que pose! Parece que sabia da câmera.', 'Pegou certinho!', 'Essa vai pra parede do quarto!', 'Essa ficou um pouco tremida, mas vale!', 'Que orgulho dessa foto!', 'Essa vai pra capa da revista!'],
  vocePede: ['E você aí? Faz uma pose!', 'Mexe a setinha pra eu fotografar!'], setinha: ['Uau, que flagra de setinha!', 'A setinha nem percebeu a câmera!'],
};
export const COCHICHO = { fala: ['Psst... psst psst psst.', 'Psst! Olha lá quem tá na frente da tela...'], ouve: ['Não acredito!', 'E a pessoa sabe disso?!', 'Hihihi! Jura?'], fim: ['Nada não! Pode trabalhar.', 'A gente? Falando? Imagina!'] };
export const CORRIDA = { chama: ['Quem chegar por último é ovo podre, {n}!', 'Até a outra beirada, {n}! Valendo!'], ganha: ['Ganhei! Ganhei!', 'Comi poeira? Não, foi você!'], perde: ['Eu deixei, tá?', 'Escorreguei num pixel!'], luma: ['Au au au! (ganhou a orelhada)'] };
export const DIVIDIR = { chama: ['Metade pra mim, metade pra você, {n}!', 'Sobrou lanche. Quer, {n}?'], come: ['Nhoc nhoc...', 'Dividido é mais gostoso!'], luma: ['Nhac! (comeu a dela e a sua)'] };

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
    [['picoca', 'Kevin, você pediu desculpa pro Hud?'], ['kevin', 'Pedi, mana! Bem alto.'], ['picoca', 'BU não é desculpa.']],
  ],
  'dani+kevin': [
    [['kevin', 'BU!'], ['dani', 'Oi, Kevin.'], ['kevin', 'Nem um pulinho?'], ['dani', 'Da última vez eu pulei e rachou o chão.']],
  ],
  'kevin+luma': [
    [['kevin', 'BU!'], ['luma', 'AU!'], ['kevin', 'AAAH! Tá, um a um.']],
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
    [['dani', 'Mana, a gente tá do mesmo tamanho!'], ['picoca', 'Sem contar o topete, meu bem.'], ['dani', 'Conta as orelhas?'], ['picoca', 'Conta se você comeu a salada.']],
  ],
  'dani+luma': [
    [['dani', 'Cadê a Luma? Tava aqui agora!'], ['luma', 'Au! (embaixo da barriga dele)'], ['dani', 'Opa! Olha o meu pé, hein?']],
  ],
  'ed+picoca': [
    [['picoca', 'Edinho, você almoçou hoje?'], ['ed', 'Almocei, mana! Duas cenouras.'], ['picoca', 'Isso é petisco. Senta que eu esquento.']],
    [['ed', 'Mana, olha a minha horta nova!'], ['picoca', 'Que orgulho! Passou protetor?'], ['ed', 'Na abóbora ou em mim?']],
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
    [['ed', 'Luma, cadê o meu chinelo?'], ['luma', 'Au... (olha pro outro lado)'], ['ed', 'Luma. O chinelo.']],
    [['ed', 'Quem é a menina mais bonita da fazenda?'], ['luma', 'Au! Au! (EU! EU!)']],
  ],
  'hud+picoca': [
    [['picoca', 'Hud, sorvete não é almoço.'], ['hud', 'E dois sorvetes?'], ['picoca', 'Hud.'], ['hud', 'Tá bom, mana...']],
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
    [['hud', 'Senta, Luma!'], ['luma', 'Au? (continua em pé)'], ['hud', 'Então eu sento.']],
  ],
  'milton+picoca': [
    [['picoca', 'Milton, você avisou a torre?'], ['milton', 'Avisei, mana!'], ['picoca', 'E levou casaco? Lá em cima venta.'], ['milton', 'Torre... pede pra ela parar.']],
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
    [['milton', 'Copiloto Luma, pronta?'], ['luma', 'Au! (cinto de segurança na boca)']],
  ],
  'beto+picoca': [
    [['picoca', 'Beto, esse preço tá justo?'], ['beto', 'Pra você tem desconto, mana!'], ['picoca', 'Eu perguntei pra freguesia.']],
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
    [['beto', 'Sumiu uma linguiça do balcão...'], ['luma', 'Au? (lambe o focinho)'], ['beto', 'Vou anotar na sua conta.']],
  ],
  'pelucio+picoca': [
    [['picoca', 'Pelúcio, abriu a cafeteria no horário?'], ['pelucio', 'Abri, mana! Quase no horário.'], ['picoca', 'Sócio, quase é atrasado.']],
    [['pelucio', 'Mana, prova esse grão novo.'], ['picoca', 'Se estiver ruim, eu cuspo.'], ['pelucio', '...'], ['picoca', 'Tá uma delícia!']],
  ],
  'patrinho+pelucio': [
    [['patrinho', 'Café combina com trufa?'], ['pelucio', 'Combina com tudo, irmão.'], ['patrinho', 'Então o Bistrô e a Joli Coffee são vizinhos!']],
  ],
  'maurinho+pelucio': [
    [['maurinho', 'A espuma passou três milímetros da borda.'], ['pelucio', 'Isso se chama carinho, Maurinho.']],
  ],
  'luma+pelucio': [
    [['pelucio', 'Café não é pra cachorro, Luma.'], ['luma', 'Auuu... (olhão)'], ['pelucio', 'Tá. Só a espuminha.']],
  ],
  'patrinho+picoca': [
    [['patrinho', 'Mana, prova o risoto.'], ['picoca', 'Faltou um tiquinho de sal.'], ['patrinho', 'Faltou?!'], ['picoca', 'E sobrou amor. Repete o meu prato.']],
  ],
  'maurinho+patrinho': [
    [['maurinho', 'Essa torre de panqueca precisa de viga.'], ['patrinho', 'Precisa é de calda, irmãozinho.']],
  ],
  'luma+patrinho': [
    [['patrinho', 'Luma, quem cheirou a minha trufa?'], ['luma', 'Snif... (nem chegou perto, jura)']],
  ],
  'maurinho+picoca': [
    [['maurinho', 'Mana, projetei o seu museu!'], ['picoca', 'Que lindo! E o banheiro?'], ['maurinho', '...Volto já.']],
  ],
  'luma+maurinho': [
    [['maurinho', 'Luma, solta a trena.'], ['luma', 'Rrr... (puxa a trena)'], ['maurinho', 'Deu nove metros de cachorro.']],
  ],
  'luma+picoca': [
    [['picoca', 'Luma, você tomou banho?'], ['luma', 'Au... (some devagarinho)'], ['picoca', 'Eu vi, hein?']],
  ],
};
export const parDe = (a, b) => [a, b].sort().join('+');
