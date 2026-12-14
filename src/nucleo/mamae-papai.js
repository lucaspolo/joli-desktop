// O que eles dizem a mais conforme a pessoa é chamada (voce.js): pelo nome, mamãe ou papai. A chave é o caminho da lista
// em falas.js, entre-eles.js ou recados.js; o nome de uma
// das LINGUAS (linguas.js) vale para todos que a falam.
// A família pode ter só mãe, só pai ou dois de um: nenhuma fala daqui conta com o outro.
import { DO_FAVORITO, DO_FAVORITO_PORTUNHOL, DO_FAVORITO_ITALIANO, DA_MESADA, DA_MESADA_PORTUNHOL, DA_MESADA_ITALIANO, desenhoDoHud } from './recados.js';

export const NOME = {
  portugues: {
    OI: ['Oi, {v}! Senti sua falta!', '{V}! Cheguei!'], TCHAU: ['Tchau, {v}! Já volto.'], TELA: ['{V}, já fez uma pausa hoje?', 'O que você tá fazendo, {v}?'],
    CARINHO: ['Ownn, {v}!', 'Essa é a melhor mão da tela, {v}.'], REPAROU: ['Fala, {v}!', 'Oi, {v}. Tô de olho em você.'], SONO: ['Boa noite, {v}...'],
    BATISMO: ['{V}! Que nome bonito!', 'Prazer, {v}! Agora eu vou te chamar o dia inteiro.'],
  },
  portunhol: {
    OI: ['¡{V}! ¡Qué saudade de usted!'], TCHAU: ['¡Chau, {v}! ¡Besitos!'], TELA: ['{V}, ¿ya hizo una pausa hoy?'],
    CARINHO: ['¡Ay, {v}! ¡Qué cariño!'], REPAROU: ['¿Sí, {v}?'], SONO: ['Buenas noches, {v}...'],
    BATISMO: ['¡{V}! ¡Qué nombre lindo!', '¡Mucho gusto, {v}!'],
  },
  italiano: {
    OI: ['{V}! Ma che saudade!'], TCHAU: ['Ciao, {v}! Baci!'], TELA: ['{V}, já comeu hoje?'], CARINHO: ['Ah, {v}... che carinho!'], REPAROU: ['Fala, {v}!'], SONO: ['Buona notte, {v}...'],
    BATISMO: ['{V}! Ma che nome bello!', 'Piacere, {v}! Já almoçou?'],
  },
};

export const MAMAE = {
  portugues: {
    OI: ['Mamãe! Cheguei!', 'Mamãe, senti saudade!'],
    TCHAU: ['Tchau, mamãe! Eu levei o casaco.', 'Beijo, mamãe! Volto já!'],
    TELA: ['Mamãe, já acabou? E agora?', 'Mamãe, posso apertar um botão? Só um?'],
    CARINHO: ['Carinho de mamãe é o melhor!', 'Mais cinco minutinhos, mamãe.'],
    REPAROU: ['Que foi, mamãe? Eu não fiz nada!', 'Oi, mamãe!'],
    PEGO: ['Colo de mamãe!', 'Mamãe, me segura direitinho!'],
    SOLTO: ['Já? Eu queria mais colo, mamãe.'],
    TONTO: ['Manhêêê! De novo!'],
    BRAVO: ['Mamãe! Para! Tá todo mundo olhando!'],
    COCEGAS: ['HAHAHA! Mamãe! Para! HAHAHA!'],
    SONO: ['Mamãe, me conta uma história?', 'Boa noite, mamãe. Deixa a tela acesa?'],
    ACORDA: ['Mamãe, sonhei com você!'],
    'TRUQUE.fim': ['Viu, mamãe? VIU?'],
    'SUSTO.reclama': ['Vou contar pra mamãe!'],
    'COCHICHO.ouve': ['E a mamãe sabe disso?!'],
    'NOVIDADE.traz': ['Mamãe, saiu versão nova! Posso? Posso?'],
    BATISMO: ['Mamãe! É a mamãe!', 'Eu sabia que era você, mamãe!'],
    RECADOS: [DO_FAVORITO],
  },
  portunhol: {
    TCHAU: ['¡Chau, mami! ¡Besitos!'], REPAROU: ['¿Sí, mami?'], PEGO: ['¡Ay, el colo de mami!'], SOLTO: ['¿Ya? Quería más colo, mami.'],
    COCEGAS: ['¡Jajaja! ¡Mami! ¡Para!'], SONO: ['Buenas noches, mami. ¿Me cuenta una historia?'], ACORDA: ['Mami, ¡soñé con usted!'],
    'SUSTO.reclama': ['¡Le voy a contar a mami!'], 'COCHICHO.ouve': ['¿Y mami sabe de eso?'],
    'NOVIDADE.traz': ['¡Mami, salió versión nueva! ¿Puedo? ¿Puedo?'],
    BATISMO: ['¡Mami! ¡Es mami!', '¡Yo sabía que era usted, mami!'], RECADOS: [DO_FAVORITO_PORTUNHOL],
  },
  italiano: {
    TCHAU: ['Ciao, mamma! Baci!'], REPAROU: ['Fala, mamma!'], PEGO: ['Ah, colo de mamma!'], SOLTO: ['Já? Io queria mais colo, mamma.'],
    COCEGAS: ['HAHAHA! Basta, mamma! Basta!'], SONO: ['Buona notte, mamma. Io olho os pequenos.'], ACORDA: ['Mamma, sonhei con a sua lasanha!'],
    'SUSTO.reclama': ['Vou contar pra mamma!'], 'COCHICHO.ouve': ['E a mamma sabe disso?!'],
    'NOVIDADE.traz': ['Mamma, saiu versão nova! Vieni ver!'],
    BATISMO: ['Mamma! É a mamma!', 'Io sabia que era você, mamma!'], RECADOS: [DO_FAVORITO_ITALIANO],
  },
  ed: {
    OI: ['Mamãe, vem ver a minha horta!'], TELA: ['Mamãe, você já bebeu água hoje? As plantinhas já.'], CARINHO: ['Assim eu viro porquinho de colo, mamãe.'],
    'HORTA.colhe': ['Essa abóbora é pra você, mamãe!'], BILHETES: ['Mamãe,\n\nplantei uma flor pra você.\nA Luma desenterrou.\nPlantei outra.\n\nEd'],
  },
  hud: {
    OI: ['Mamãe! MAMÃE! Olha eu!'], TELA: ['Mamãe, de onde vêm os pixels?'], CARINHO: ['Eu sou o seu bebê? Mentira, eu já sou grande.'],
    'CORRERIA.vai': ['Mamãe, conta quanto tempo eu levo!'], BILHETES: ['MAMÃE EU TE AMO\ndeste tamanho ->\n(não coube na folha)\n\nHud'],
    RECADOS: [desenhoDoHud('a mamãe e eu. ela é a mais bonita', '#e0408a')],
  },
  milton: {
    OI: ['Mamãe na escuta? Milton na área!'], TCHAU: ['Decolando, mamãe! Sim, tô de cinto.'], TELA: ['Mamãe, olha! Sem as mãos!'], CARINHO: ['Câmbio, mamãe! Pode continuar.'],
    'AVIAO.voa': ['Mamãe, olha eu aqui em cima!'], FAIXAS: ['MAMÃE, OLHA EU AQUI!', 'EU AMO A MAMÃE. CÂMBIO!'], BILHETES: ['Mamãe,\n\no barulho que você vai ouvir\nnão fui eu.\n\nMilton'],
  },
  beto: {
    OI: ['Mamãe, pra você é preço de custo!'], TELA: ['Mamãe, me empresta R$ 5? Devolvo R$ 6. Um dia.'], CARINHO: ['Mamãe, carinho é por conta da casa, né?'],
    'ENTREGA.chega': ['Entrega pra melhor mãe do bairro!'], BILHETES: ['RECIBO\n\nDevo pra mamãe: 1 abraço.\nPrazo: hoje.\n\nBeto'],
  },
  pelucio: {
    OI: ['Mamãe, trouxe o seu café. Do jeitinho que você gosta.'], TELA: ['Mamãe, larga isso e vem tomar um café comigo.'], CARINHO: ['Mais quentinho que café, mamãe.'],
    'CAFE.sozinho': ['Esse é o da mamãe. Cuidado, tá quente!'], BILHETES: ['JOLI COFFEE\n\nPra mamãe: café grátis.\nValidade: pra sempre.\n\nPelúcio'],
  },
  patrinho: {
    OI: ['Mamãe, já almoçou? Eu fiz a sua receita!'], TELA: ['Mamãe, por que o meu bolo não fica igual ao seu?'], CARINHO: ['Então era esse o tempero secreto, mamãe!'],
    'TRUFA.acha': ['Achei! Essa é da mamãe.'], BILHETES: ['Receita da mamãe:\n1 beijo\n2 abraços\nAmor a gosto.\nNunca sobra.\n\nPatrinho'],
  },
  maurinho: {
    OI: ['Mamãe, projetei uma casa pra você! Com três cozinhas.'], TELA: ['Mamãe, quem aprovou essa cadeira?'], CARINHO: ['Mamãe, os óculos! Eu acabei de alinhar.'],
    'MEDIR.mede': ['Mamãe, segura a ponta da trena?'], BILHETES: ['PROJETO: quarto da mamãe\n\nVista: pra horta.\nBarulho: nenhum.\nFilhos: do outro lado da casa.\n\nMaurinho'],
  },
  dani: {
    OI: ['Mamãe, eu cresci mais um pouquinho!'], TELA: ['Mamãe, eu ainda caibo no seu colo?'], CARINHO: ['Eu ainda sou o seu bebezão, né, mamãe?'], PEGO: ['Viu, mamãe? Ainda dá colo!'],
    'MELANCIA.fim': ['Guardei um pedaço pra você, mamãe. Olha, uma semente!'], BILHETES: ['Mamãe,\n\na melancia da geladeira sumiu.\nVou te ajudar a procurar.\n\nDani (de boca cheia)'],
  },
  kevin: {
    OI: ['Mamãe! O que o Ed te contar é mentira!'], TELA: ['Mamãe, não olha embaixo da cama. Por nada.'], CARINHO: ['Então eu não tô mais de castigo, mamãe?'],
    'KEVIN.ri': ['Assustei a mamãe! Assustei a mamãe!'], BILHETES: ['Mamãe,\n\no lençol já tava furado\nquando eu achei.\nDois furos.\nBem na altura dos olhos.\n\nKevin'],
  },
  picoca: {
    OI: ['¡Mami! ¡Mire qué linda estoy hoy!', '¡Mami! Le traje un cappuccino. Tomé un poquito.'], TELA: ['Mami, ¿me presta sus aros? Combinan con mi collar.'], CARINHO: ['Ay, mami... así vuelvo a ser chiquita.'],
    'CUIDA.conselho': ['¡Usted también descanse, mami!'], BILHETES: ['Mami,\n\nle dejé un cappuccino.\nBueno, la espuma.\nBueno, el vaso.\n\nPicoça'],
  },
  picolla: {
    OI: ['Mamma! Os pequenos já comeram. Agora é a sua vez!', 'Mamma! Ajudei con os bambini. Mereço un beijo?'], TELA: ['Mamma, descansa! Dos pequenos cuido io.'], CARINHO: ['Ah, mamma... quem cuida também precisa de colo.'],
    'CUIDA.conselho': ['E quem cuida da mamma? A Picolla!'], 'MACARRONADA.sozinha': ['Fiz a sua receita, mamma! Ma faltou a sua mão.'], 'ACODE.bronca': ['Mamma! Piano con os pequenos, eh?'],
    BILHETES: ['Mamma,\n\nHud: banho tomado.\nDani: comeu. Duas vezes.\nLuma: fugiu do banho.\n\nPicolla'],
  },
  popo: {
    OI: ['Mamãe! Trouxe a motinha e a roupa suja de graxa.'], TELA: ['Mamãe, esse computador tá com um barulhinho. Posso abrir?'], CARINHO: ['A gente cresce, casa, e carinho de mamãe continua o melhor.'],
    'MOTO.sozinho': ['Mamãe, vem no sidecar! Eu vou devagar, juro!'], BILHETES: ['Mamãe,\n\nlimpei a graxa da mão\nna toalha branca.\nNão tem mais toalha branca.\n\nPopo'],
  },
  popi: {
    OI: ['Mamãe! Fiz o bolo igual ao seu. Quase igual.'], TELA: ['Mamãe, qual é o segredinho do seu bolo? Conta, vai!'], CARINHO: ['Filha mais velha também quer colo, mamãe.'],
    'ASSAR.sozinha': ['O primeiro pedaço é da mamãe!'], BILHETES: ['Mamãe,\n\nlavei a louça.\nGuardei a louça.\nAgora senta.\n\nPopi'],
  },
  lucia: {
    OI: ['Mamãe! As nanos votaram: você é a mamãe do hostel!'], TELA: ['Mamãe, você é a única gigante que olha onde pisa.'], CARINHO: ['Um dedinho de mamãe já me abraça inteira!'],
    'ALUGUEL.entrega': ['Aluguel da mamãe: um beijo nano. Deu pra sentir?'], 'MEGAFONE.anuncio': ['A MAMÃE MAIS LINDA DA TELA TÁ SENTADA AÍ NA FRENTE!'], BILHETES: ['Mamãe,\n\no seu café na cama tá pronto.\nÉ uma gota.\nNão derrama.\n\nLúcia'],
  },
  luma: {
    OI: ['¡Mami! ¡Mami! ¡Mamiii! ¡Guau!', '¡Mi mamita linda! ¿Trajo biscoito?'], TELA: ['Mami, ¿esa pantalla es más bonita que yo?'], CARINHO: ['Yo soy la hija favorita, ¿verdad, mami?'],
    'LUMA.joga': ['¡Mami, tira la pelotita! ¡Porfi, porfi!'], 'LUMA.achou': ['¡Mami, mira! ¡Un regalo para usted! Está un poco babado.'],
  },
};

export const PAPAI = {
  portugues: {
    OI: ['Papai! Cheguei!', 'Papai! Papai! Olha eu aqui!'],
    TCHAU: ['Tchau, papai! Sim, eu apaguei a luz.', 'Fui, papai! Você me busca?'],
    TELA: ['Papai, falta muito?', 'Papai, isso aí é trabalho ou é joguinho?'],
    CARINHO: ['Carinho de papai vale por dois!', 'Papai, bagunça a minha orelha de novo!'],
    REPAROU: ['Fala, papai! Ninguém quebrou nada. Por quê?', 'Oi, papai!'],
    PEGO: ['Aviãozinho, papai! Aviãozinho!', 'Mais alto, papai!'],
    SOLTO: ['De novo, papai! De novo!'],
    TONTO: ['Papai, esse foi o melhor aviãozinho de todos!'],
    BRAVO: ['Papai! Eu já tô grande pra isso!'],
    COCEGAS: ['HAHAHA! Eu me rendo, papai!'],
    SONO: ['Papai, olha se não tem bicho embaixo da tela?', 'Eu não tô com sono, papai. (bocejo)'],
    ACORDA: ['Papai, sonhei que você fazia panqueca!'],
    'TRUQUE.fim': ['Papai, aposto que você não faz igual!'],
    'SUSTO.reclama': ['Vou contar pro papai!'],
    'COCHICHO.ouve': ['E o papai sabe disso?!'],
    'NOVIDADE.traz': ['Papai, saiu versão nova! Você instala pra gente?'],
    BATISMO: ['Papai! É o papai!', 'Eu sabia que era você, papai!'],
    RECADOS: [DA_MESADA],
  },
  portunhol: {
    TCHAU: ['¡Chau, papi! ¡Besitos!'], REPAROU: ['¿Sí, papi?'], PEGO: ['¡Avioncito, papi! ¡Avioncito!'], SOLTO: ['¡De nuevo, papi! Pero más despacito.'],
    COCEGAS: ['¡Jajaja! ¡Papi, me rindo!'], SONO: ['Papi, ¿mira si hay un bicho abajo de la pantalla?'], ACORDA: ['Papi, ¡soñé con panqueca!'],
    'SUSTO.reclama': ['¡Le voy a contar a papi!'], 'COCHICHO.ouve': ['¿Y papi sabe de eso?'],
    'NOVIDADE.traz': ['¡Papi, salió versión nueva! ¿La instala para nosotros?'],
    BATISMO: ['¡Papi! ¡Es papi!', '¡Yo sabía que era usted, papi!'], RECADOS: [DA_MESADA_PORTUNHOL],
  },
  italiano: {
    TCHAU: ['Ciao, papà! Dirige piano, eh?'], REPAROU: ['Fala, papà!'], PEGO: ['Piano, papà! Piano!'], SOLTO: ['Ufa! Agora leva os pequenos, papà!'],
    COCEGAS: ['HAHAHA! Basta, papà!'], SONO: ['Buona notte, papà. Fechou o gás?'], ACORDA: ['Papà, sonhei que você lavava a louça!'],
    'SUSTO.reclama': ['Vou contar pro papà!'], 'COCHICHO.ouve': ['E o papà sabe disso?!'],
    'NOVIDADE.traz': ['Papà, saiu versão nova! Você che entende, instala?'],
    BATISMO: ['Papà! É o papà!', 'Io sabia que era você, papà!'], RECADOS: [DA_MESADA_ITALIANO],
  },
  ed: {
    OI: ['Papai, vem me ajudar na horta?'], TELA: ['Papai, me ensina a consertar a cerca?'], CARINHO: ['Tô ficando forte igual a você, papai?'],
    'HORTA.colhe': ['Olha o tamanho, papai! Fui eu que plantei!'], BILHETES: ['Papai,\n\na pá quebrou.\nEla já tava quebrada.\nEu só usei ela bastante.\n\nEd'],
  },
  hud: {
    OI: ['Papai! Me põe no ombro!'], TELA: ['Papai, quem ganha: você ou um trator?'], CARINHO: ['Papai, aperta o meu muque! Viu?'],
    'CORRERIA.vai': ['Papai, aposto que eu ganho de você!'], BILHETES: ['PAPAI VOCÊ É O MAIS FORTE\ndepois de mim\n\nHud'],
    RECADOS: [desenhoDoHud('o papai e eu. ele é quase do meu tamanho', '#3a7fc0')],
  },
  milton: {
    OI: ['Comandante papai! Milton se apresentando!'], TCHAU: ['Papai, vou dar uma volta. De avião.'], TELA: ['Papai, já posso dirigir o carro? O avião eu já dirijo.'], CARINHO: ['Pouso aprovado pelo comandante papai!'],
    'AVIAO.voa': ['Olha, papai! Sem rodinha!'], FAIXAS: ['PAPAI, OLHA EU AQUI!', 'PAPAI É O COMANDANTE!'], BILHETES: ['Papai,\n\ncombustível: acabou.\nLanche: acabou.\nMesada: acabou também.\nCâmbio.\n\nMilton'],
  },
  beto: {
    OI: ['Papai, vamos falar de negócios? Mesada, por exemplo.'], TELA: ['Papai, já pensou na mesada como investimento?'], CARINHO: ['Papai, esse carinho é adiantamento?'],
    'ENTREGA.chega': ['Entrega pro papai! Assina aqui. E aqui. E no cheque.'], BILHETES: ['CONTRATO\n\nO papai concorda em dar\n1 sorvete por dia.\nQuem cala, assina.\n\nBeto'],
  },
  pelucio: {
    OI: ['Papai, um coado bem forte, do jeito que você gosta?'], TELA: ['Papai, conta de novo a piada do pavê.'], CARINHO: ['Isso acorda mais que café, papai.'],
    'CAFE.sozinho': ['O do papai é sem açúcar. Eu lembro.'], BILHETES: ['JOLI COFFEE\n\nPro papai: 1 café, 1 cadeira\ne 10 minutos de silêncio.\n\nPelúcio'],
  },
  patrinho: {
    OI: ['Papai, hoje a panqueca é comigo!'], TELA: ['Papai, prova o meu molho? Com sinceridade. Mas não muita.'], CARINHO: ['Nota dez, papai. Com louvor.'],
    'TRUFA.acha': ['Achei, papai! Puxei o seu focinho!'], BILHETES: ['Papai,\n\nnão fui eu que salguei o feijão.\nÉ um jeito novo de fazer feijão.\n\nPatrinho'],
  },
  maurinho: {
    OI: ['Papai, trouxe a trena! O que a gente vai medir?'], TELA: ['Papai, me empresta a furadeira? É um projeto pequeno. De dois andares.'], CARINHO: ['Papai, os óculos! Puxei a sua miopia.'],
    'MEDIR.mede': ['Papai, confere a conta comigo?'], BILHETES: ['ORÇAMENTO: casa na árvore\n\nMadeira: 12 tábuas.\nPregos: muitos.\nMão de obra: papai.\n\nMaurinho'],
  },
  dani: {
    OI: ['Papai, eu já tô maior que você?'], TELA: ['Papai, mede a minha altura de novo?'], CARINHO: ['Cabe um grandão no seu colo, papai?'], PEGO: ['Cuidado com as costas, papai!'],
    'MELANCIA.fim': ['Papai, o que tem de almoço? E depois do almoço?'], BILHETES: ['Papai,\n\na rede arrebentou.\nEu só sentei.\nDevagar.\n\nDani'],
  },
  kevin: {
    OI: ['Papai! Se a luz apagar, não fui eu.'], TELA: ['Papai, me ensina aquela sua cara de bravo? É pra dar susto.'], CARINHO: ['Você não tá bravo, papai? Então tem mais uma coisa...'],
    'KEVIN.ri': ['Até o papai pulou! Placar: Kevin 1, papai 0!'], BILHETES: ['Papai,\n\nse ouvir um BU de noite,\né o vento.\nO vento sabe falar.\n\nKevin'],
  },
  picoca: {
    OI: ['¡Papi! ¡Llegó su bailarina!', '¡Papi! ¿Vio mi salto nuevo?'], TELA: ['Papi, ¿me lleva al museo? ¿Y después un helado?'], CARINHO: ['Ay, papi... ¡me despeina el topete!'],
    'CUIDA.conselho': ['Papá también almuerza, ¿viu?'], BILHETES: ['Papi,\n\nlos lentes están en su cabeza.\nLas llaves, en la heladera.\nNo pregunte.\n\nPicoça'],
  },
  picolla: {
    OI: ['Papà! Bolacha non é almoço, eh!', 'Papà! Os bambini tão esperando o aviãozinho!'], TELA: ['Papà, a mesa tá posta. O computador espera.'], CARINHO: ['Ah, papà... assim o molho queima!'],
    'CUIDA.conselho': ['Papà também põe casaco!'], 'MACARRONADA.sozinha': ['Papà, fiz con bastante queijo, do jeito que você gosta!'], 'ACODE.bronca': ['Papà! Aviãozinho é con mais cuidado, eh?'],
    BILHETES: ['Papà,\n\nfiz o seu prato.\nO Dani comeu.\nFiz outro.\nNon demora.\n\nPicolla'],
  },
  popo: {
    OI: ['Papai! Vim ver o óleo do seu carro.'], TELA: ['Papai, me empresta a chave de boca? A sua é melhor que a minha.'], CARINHO: ['Papai, cuidado! Tô de graxa até a orelha!'],
    'MOTO.sozinho': ['Papai, sobe no sidecar! Agora quem dirige sou eu!'], BILHETES: ['Papai,\n\nconsertei a sua bicicleta.\nSobraram três peças.\nGuardei pra você.\n\nPopo'],
  },
  popi: {
    OI: ['Papai! Trouxe o pedaço da beiradinha, o seu preferido.'], TELA: ['Papai, isso pode esperar. Bolo quente, não.'], CARINHO: ['Ai, papai! Agora você também tá de farinha!'],
    'ASSAR.sozinha': ['Papai, esse é o seu. Esconde do Dani!'], BILHETES: ['Papai,\n\no bolo da geladeira é da festa.\nNão adianta virar\no lado comido pra parede.\n\nPopi'],
  },
  lucia: {
    OI: ['Papai! Me põe no ombro? Eu peso menos que uma pena!'], TELA: ['Papai, esse teclado dá um campo de futebol!'], CARINHO: ['Papai, esse seu dedão é do tamanho do meu sofá!'],
    'ALUGUEL.entrega': ['Papai, tá aqui o aluguel. Dá pra descontar da mesada?'], 'MEGAFONE.anuncio': ['O PAPAI PROMETEU SORVETE! TENHO TESTEMUNHAS!'], BILHETES: ['Papai,\n\npeguei a sua tampinha de garrafa.\nAgora é a piscina do hostel.\nPode nadar. Um dedo.\n\nLúcia'],
  },
  luma: {
    OI: ['¡Papi! ¡Papi! ¡Papiii! ¡Guau!', '¡Llegó la princesa de papi!'], TELA: ['Papi, ¿cuándo vamos a pasear?'], CARINHO: ['Papi decía que no quería perrito. ¡Y mírelo ahora!'],
    'LUMA.joga': ['¡Papi, tírala bien lejos! ¡Como un campeón!'], 'LUMA.achou': ['¡Papi, mira! ¡Hallé su chinelo! Estaba en mi boca.'],
  },
};

// Um fala sozinho com a pessoa: [fala, gesto], uma depois da outra. O gesto é uma pose de atores.js, ou 'pulo'.
export const MANHA = {
  mamae: {
    portugues: [
      [['Mamãe!', 'pulo'], ['Mamãe?'], ['Manhêêê!', 'pulo'], ['Nada não. Só queria te ver.']],
      [['Mamãe, olha o que eu sei fazer!'], ['Olha! Olha!', 'girando'], ['Você olhou, mamãe?', 'mostrando']],
      [['Mamãe, posso comer um biscoito?'], ['Você não falou que não...'], ['Nhoc. Tava uma delícia.']],
      [['Mamãe, você tá trabalhando?'], ['Eu fico quietinho aqui do lado.', 'sentado'], ['...', 'sentado'], ['Já acabou?', 'pulo']],
      [['Mamãe, sabe quem é a mamãe mais legal do mundo?'], ['É você!', 'pulo'], ['Agora posso dormir mais tarde?']],
    ],
    portunhol: [
      [['¡Mami!', 'pulo'], ['¿Mami?'], ['¡Mamiii!', 'pulo'], ['Nada, mi vida. Sólo quería verla.']],
      [['Mami, ¿puedo comer un biscoito?'], ['Perdón. Pregunté tarde.']],
      [['Mami, ¿quién es la más linda de la casa?'], ['Después de usted, claro.'], ['¡Soy yo! ¡Yo lo sabía!', 'pulo']],
    ],
    italiano: [
      [['Mamma!', 'pulo'], ['Mamma?'], ['Mammaaa!', 'pulo'], ['Non é nada. Só queria saber se você comeu.']],
      [['Mamma, descansa un pouquinho.'], ['Dos pequenos cuido io.', 'sentado'], ['...HUD! DESCE DAÍ!', 'pulo']],
    ],
  },
  papai: {
    portugues: [
      [['Papai!', 'pulo'], ['Papai?'], ['Paiêêê!', 'pulo'], ['Esqueci. Mas era importante.']],
      [['Papai, olha o meu muque!', 'mostrando'], ['Não, esse tá descansando. Olha o outro.', 'mostrando']],
      [['Papai, conta a piada do pavê?'], ['HAHAHA!', 'cocegas'], ['Não entendi. Conta de novo?']],
      [['Papai, falta muito?'], ['E agora?'], ['E agora?', 'pulo'], ['Pode deixar. Eu pergunto de novo daqui a pouco.']],
      [['Papai, faz aviãozinho comigo?'], ['É só me pegar com o mouse e me soltar no embalo!', 'pulo']],
    ],
    portunhol: [
      [['¡Papi!', 'pulo'], ['¿Papi?'], ['¡Papiii!', 'pulo'], ['Se me olvidó. Pero era importante.']],
      [['Papi, ¿yo soy su favorita?'], ['No se preocupe, no le cuento a nadie.'], ['¡ED! ¡PAPI DIJO QUE SOY YO!', 'pulo']],
      [['Papi, ¿falta mucho?'], ['¿Y ahora?'], ['Está bien. Yo espero. Un minutito.', 'sentado']],
    ],
    italiano: [
      [['Papà!', 'pulo'], ['Papà?'], ['Papààà!', 'pulo'], ['Esqueci. Ma leva un casaco.']],
      [['Papà, prova o molho?'], ['Tá bom? De verdade?'], ['Io sabia!', 'pulo']],
    ],
  },
};

/** conversas dos filhos sobre a pessoa, uma fala de cada um, nas três LINGUAS */
export const SOBRE = {
  mamae: [
    [['A mamãe gosta mais de mim.', 'Mami me quiere más a mí.', 'A mamma gosta mais de mim.'], ['Ela disse que gosta igual de todo mundo.', 'Ella dijo que quiere igual a todos.', 'Ela gosta igual de todos. Io perguntei.'], ['Disse isso pra você não chorar.', 'Lo dijo para que usted no llore.', 'Ela disse isso pra você non chorar.']],
    [['Quem quebrou o vaso da mamãe?', '¿Quién quebró el florero de mami?', 'Quem quebrou o vaso da mamma?'], ['Que vaso?', '¿Qué florero?', 'Che vaso?'], ['Esse que tá embaixo do tapete.', 'Ese que está abajo de la alfombra.', 'Esse embaixo do tapete, Madonna!']],
    [['Shhh! A mamãe tá trabalhando!', '¡Shhh! ¡Mami está trabajando!', 'Shhh! A mamma tá trabalhando!'], ['EU TÔ FALANDO BAIXO!', '¡YO ESTOY HABLANDO BAJITO!', 'IO TÔ FALANDO BAIXO!']],
    [['Pede você. Pra você a mamãe deixa.', 'Pida usted. A usted mami le deja.', 'Pede você. Pra você a mamma deixa.'], ['Eu pedi ontem. Hoje é a sua vez.', 'Yo pedí ayer. Hoy es su turno.', 'Io pedi ontem. Hoje é a sua vez.'], ['Então faz a cara de fofinho comigo.', 'Entonces haga la carita tierna conmigo.', 'Então faz carinha de fome comigo.']],
    [['O que a gente vai dar pra mamãe?', '¿Qué le vamos a dar a mami?', 'Che a gente vai dar pra mamma?'], ['Cinco minutos sem chamar ela.', 'Cinco minutos sin llamarla.', 'Cinco minutos sem chamar ela.'], ['...Um desenho, então.', '...Entonces, un dibujo.', '...Una lasanha, então.']],
  ],
  papai: [
    [['O papai é o mais forte do mundo.', 'Papi es el más fuerte del mundo.', 'O papà é o mais forte do mundo.'], ['Ele abriu o pote de azeitona?', '¿Abrió el frasco de aceitunas?', 'Ele abriu o pote de azeitona?'], ['Com uma mão só.', 'Con una sola mano.', 'Con una mão só!']],
    [['O papai dormiu no sofá.', 'Papi se durmió en el sofá.', 'O papà dormiu no sofá.'], ['Ele disse que só tava descansando os olhos.', 'Él dijo que sólo descansaba los ojos.', 'Ele disse que só tava descansando os olhos.'], ['E os olhos dele roncam?', '¿Y sus ojos roncan?', 'E os olhos dele roncam?']],
    [['Shhh! O papai tá trabalhando!', '¡Shhh! ¡Papi está trabajando!', 'Shhh! O papà tá trabalhando!'], ['EU TÔ FALANDO BAIXO!', '¡YO ESTOY HABLANDO BAJITO!', 'IO TÔ FALANDO BAIXO!']],
    [['Pedi sorvete pro papai.', 'Le pedí helado a papi.', 'Pedi sorvete pro papà.'], ['E ele?', '¿Y él?', 'E ele?'], ['Disse "vamos ver".', 'Dijo "vamos a ver".', 'Disse "vamos ver".'], ['Então é sim!', '¡Entonces es sí!', 'Então é depois do almoço!']],
    [['Quem perdeu a trena do papai?', '¿Quién perdió la cinta métrica de papi?', 'Quem perdeu a trena do papà?'], ['Tá no lugar onde ele deixou.', 'Está en el lugar donde él la dejó.', 'Tá no lugar onde ele deixou.'], ['E onde é?', '¿Y dónde es?', 'E onde é?'], ['Ninguém sabe. Nem ele.', 'Nadie sabe. Ni él.', 'Ninguém sabe. Nem ele.']],
  ],
};
