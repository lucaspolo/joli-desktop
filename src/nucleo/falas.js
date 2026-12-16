// As falas. As de bordão ("Milton na área!", "Cansei! Vou tirar uma soneca.") vêm da Joli Farm (src/jogo/falas.js); as
// que falam da tela, do mouse e das janelas são daqui. {v} é como ele chama a pessoa (voce.js), e {n}, o outro com quem
// ele fala (entre-eles.js).
import { emTres } from './linguas.js';

export const OI = {
  kevin: ['RÓÓÓNC! Assustei?', 'Hehehe, sou eu, o Kevin!', 'Cheguei! Escondam os rabicós!', 'Tô só passeando... hehe.'],
  dani: ['Dani na área! Por onde eu começo?', 'Cheguei! Pode deixar o pesado comigo.', 'Cheguei! Com essas pernas eu alcanço tudo.', 'Ajudante grandão a postos!'],
  picoca: ['¡Hola, {v}! ¡Llegó la alegría de la casa!', '¡Llegué! Pelúcio quedó cuidando de la cafetería.', '¡Llegué! Vine pulando de alegría, literalmente.'],
  picolla: ['Ciao, {v}! A Picolla chegou! Quem tá con fome?', 'Mamma mia, che saudade! Deixa io ver se você comeu.', 'Buongiorno! Cadê os meus bambini?'],
  ed: ['Oinc!', 'Aoooa! Que tela bonita!', 'Oi! Aqui dá uma horta boa.', 'Oinc oinc! Bora trabalhar!'],
  hud: ['Hud na área!', 'Hud fotógrafo na área!', 'Cheguei! Por onde eu começo?', 'Eu sou pequeno mas sou rápido!', 'Ajudante a postos!'],
  milton: ['Milton na área!', 'Milton na área! Sentiu a minha falta?', 'Torre, aqui é o Milton. Câmbio!'],
  beto: ['Oi, {v}! Bora fazer negócio?', 'Oinc! O Joli Market tá cheio de cliente.', 'Cheguei! O que tem pra hoje?'],
  jaca: ['Oi, {v}! Eu sou o Jaca, o melhor amigo e sócio do Beto!', 'Cheguei! Dirigi com cuidadinho, viu?', 'Oi oi! Estacionei direitinho. Eu acho.', 'O Beto ficou no caixa, então vim eu!', 'Oi, {v}! Fiz um dashboard da nossa amizade. Só sobe!'],
  pelucio: ['Oi, {v}! Aceita um café?', 'A Joli Coffee mandou um abraço!', 'Esse café aí do lado é meu?'],
  patrinho: ['Olá, {v}! Já almoçou?', 'Que cheirinho bom tem por aqui!', 'O chef do Joli Bistrô chegou!'],
  maurinho: ['Primeiro a gente mede, depois a gente elogia!', 'Passei para dar uma olhadinha na obra!', 'Óculos no rosto, prancheta na mão!'],
  popo: ['Bibi! Popo na pista!', 'Cheguei! Tem alguma coisa pra apertar com a chave de boca?', 'Oi, {v}! A motinha tá ali fora, descansando.', 'O irmão mais velho chegou! Quem aprontou?'],
  popi: ['Oi, {v}! Trouxe cheirinho de bolo.', 'Cheguei! Avental no lugar e mãos na massa.', 'Oi, oi! Quem aí tá com cara de fome?'],
  lucia: ['E aí, {v}, tudo na paz?', 'Lúcia na escuta! Aqui embaixo. Mais embaixo.', 'Oi! Sou a Lúcia, a dona do Nano Hostel!', 'A comandante chegou! Descansar.'],
  luma: ['¡Guau guau! ¡Llegué, mi gente!', '¡Llegó la bebé de la familia! No pregunte mi edad.', '¡Hola, {v}! ¿Me extrañó? ¡Yo sí, mucho mucho!', '¡Guau! ¿Quién quiere jogar la pelotita?'],
};
export const TCHAU = {
  kevin: ['Fui! Amanhã tem mais susto.', 'Tchau! Olha atrás de você... brincadeira!'],
  dani: ['Tchau! Vou tirar um cochilo. Até o grandão cansa.', 'Fui! Me chama quando precisar.'],
  picoca: ['¡Chau, {v}! La cafetería me llama.', '¡Hasta luego! Me voy pulando.', '¡Besitos! Guarde un lugar para mí en la pantalla.'],
  picolla: ['Ciao, {v}! Leva o casaco, eh? Non discute.', 'Arrivederci! Tem molho no fogo!', 'Baci, baci! Qualquer coisa, io volto correndo.'],
  ed: ['A horta me chama. Tchau!', 'Vou regar as plantinhas. Já volto!', 'Oinc! Até mais!'],
  hud: ['Fui! Me chama de novo depois.', 'Tchau! Vou contar a mesada.'],
  milton: ['Hora de decolar. Câmbio, desligo!', 'Próximo destino: lanche. Tchau!'],
  beto: ['Fui! O mercado não abre sozinho.', 'Até mais, {v}!'],
  jaca: ['Tchau, {v}! Vou dirigindo devagarinho.', 'Fui! Cinto afivelado e olho na estrada.', 'Até a próxima! A saída é... pra lá?'],
  pelucio: ['Vou abrir a cafeteria. Tchau, {v}!', 'Deixei a água no fogo! Fui!'],
  patrinho: ['Tenho panela no fogo. Até mais!', 'O Bistrô me espera, {v}!'],
  maurinho: ['Tenho outra obra pra ver. Até!', 'Tudo no prumo por aqui. Tchau!'],
  popo: ['Segura as pontas que a gente volta!', 'Fui! A motinha não gosta de esperar.', 'Tchau, {v}! Se furar um pneu, me grita.'],
  popi: ['Tchau, {v}! Tem bolo no forno me chamando.', 'Até breve! Guardei um pedaço pra você.', 'Tchauzinho! E sobremesa é só depois do almoço.'],
  lucia: ['Até logo, {v}!', 'Tenho reunião no hostel. Tchau!', 'Fui! Manda um oi pro tomada!', 'Tchau! E cuidado onde pisa!'],
  luma: ['¡Chau chau, {v}! Voy a buscar mi pelotita en casa.', '¡Guau! ¡Hasta lueguito!'],
};
export const TELA = {
  kevin: ['Hehe, que tela boa pra dar susto!', 'Atrás de qual janela eu me escondo?', 'Não tô aprontando nada, juro!', 'Shhh! Tô numa missão.', 'Tem um lençol sobrando aí?'],
  dani: ['Ai! Bati a cabeça na barra de cima.', 'Essa janela encolheu ou eu cresci?', 'Cabe um grandão aqui no cantinho?', 'Esse ícone de pasta tem lanche dentro?'],
  picoca: ['Nossa... ¡cuánta ventana!', '¿Qué tal mi collar en esta luz, {v}?', 'Todo esto merecía un museo.'],
  picolla: ['Ma che tanta janela! E o almoço?', 'Fica retinho, {v}. Olha essa coluna, Madonna!', 'Algum bambino passou por aqui sem casaco?', 'Questa tela tá fria. Quer una mantinha?'],
  ed: ['Quanta janela aberta! Vai entrar mosquito.', 'Já salvou esse arquivo?', 'Bebeu água hoje? As plantinhas já.', 'Que tanto você digita aí?'],
  hud: ['Esse papel de parede tem um bom enquadramento!', 'O que é isso? Posso mexer?', 'Deixa que eu faço!', 'Posso apertar esse botão?', 'Tô ajudando! Tô ajudando!'],
  milton: ['Vista boa daqui de cima!', 'Essa barra aí dá uma bela pista de pouso.', 'Nuvem? Eu voo em cima dela!'],
  beto: ['Isso aí tá à venda?', 'Se sobrar janela, eu levo pro mercado.', '{V}, quanto custa esse ícone?'],
  jaca: ['Eu já passei por essa janela umas três vezes hoje.', 'Essa tela tinha que ter placa.', 'Dá pra estacionar um caminhão nessa barra?', 'Que tela caprichada! Nem um ícone amassado.', 'A lixeira é pra que lado?', 'Isso aí é uma planilha? Posso congelar a primeira linha?', 'Essa tela pedia um gráfico de pizza.', 'Isso dá pra fazer em Python, sabia?'],
  pelucio: ['Isso pede uma pausa pro café.', 'Reunião? Vai precisar de um coado.', 'Trabalhando até essa hora? Vou passar um café.'],
  patrinho: ['Tem cookie nesse navegador?', 'Faltou sal nesse código.', 'Deixa cozinhar mais um pouquinho.'],
  maurinho: ['Essa janela tá torta.', 'Quem alinhou esses ícones?', 'Aqui cabia uma varanda.'],
  popo: ['Essa ventoinha tá pedindo uma graxa.', 'Tá travando? Às vezes é só um parafuso.', 'Tem cheiro de chocolate nesse teclado?', 'Quantos quilômetros tem essa tela?'],
  popi: ['Faltou açúcar de confeiteiro nessa tela.', 'Quanto tempo de forno leva esse arquivo?', 'Massa boa descansa. Você também.', 'Que bandeja comprida aí embaixo! Cabe uns vinte biscoitos.'],
  lucia: ['Essa janela dá uns vinte quartos de hostel!', 'Essa setinha é maior que a minha cama.', 'Vistoria da tela: nota oito e meio.', 'O Nano Hostel fica atrás da sua lixeira. Não conta pro tomada.', 'Quantas nanos cabem nesse ícone?'],
  luma: ['¿Qué es esto? ¿Se come? (cheira a janela)', '¡Guau! ¡Una setinha! ¿Es para mí?', 'Mucho trabajo y poca pelotita, {v}.'],
};
export const CARINHO = {
  kevin: ['Oinc! Me pegou!', 'Hehe... atrás da orelha, atrás da orelha!', 'Assim eu esqueço o susto que eu ia dar.'],
  dani: ['Grandão também gosta de carinho!', 'Hehe! Mais pra cima... mais... aí!', 'Ownn! Eu sou o caçula, sabia?'],
  picoca: ['¡Ay, qué cariño bueno! Cuidado con los pompones.', '¡Que me despeina el topete, {v}!', '¡Qué amor! Así me derrito toda.'],
  picolla: ['Ma che mão boa, {v}! Grazie!', 'Ah, che bom! Agora é a minha vez de fazer em você.', 'Cuidado con os pompons, eh? Fui io que fiz.'],
  ed: ['Oinc! Faz cócegas!', 'Aoooa! Que carinho bom!', 'Hihi! No rabicó não!'],
  hud: ['Hihihi! De novo!', 'Eba! Carinho!', 'Para! Não para!'],
  milton: ['Câmbio! Carinho recebido!', 'Hehe! Cuidado com o moletom.', 'Pouso suave, essa mão.'],
  beto: ['Ô {v}, assim eu dou desconto!', 'Oinc! Esse é por conta da casa.'],
  jaca: ['Hihi! Cuidado com as cristas!', 'Ô mão boa! Vou contar pro Beto.', 'Jacaré também gosta de carinho, sabia?'],
  pelucio: ['Que mão quentinha! Parece caneca.', 'Oinc! Melhor que espuma de leite.'],
  patrinho: ['Hmm! Carinho no ponto.', 'Oinc! Tempero de carinho é o melhor.'],
  maurinho: ['Ei! Vai entortar os óculos!', 'Carinho com simetria, por favor.'],
  popo: ['Ô mão boa! Assim o motor esquenta!', 'Oinc! Irmão mais velho também gosta.', 'Cuidado, que eu tô de graxa!'],
  popi: ['Que carinho fofinho! Cresceu no ponto.', 'Oinc! Assim eu derreto que nem manteiga.', 'Ai, que amor! Ganhou um biscoito.'],
  lucia: ['Cuidado com as chuquinhas!', 'Um dedo só já basta, viu? Você é enorme!', 'Hihi! Carinho tamanho gigante!'],
  luma: ['¡Ay, sí, sí! ¡En la barriguita!', '¡Guau guau! ¡Más, más, más!', 'Te quiero muchito, {v}. (lambe a sua mão)'],
};
export const PEGO = {
  kevin: ['Ei! Eu não fiz nada! Ainda.', 'Foi o Hud! Foi o Hud!', 'RÓÓÓNC! Me põe no chão!'],
  dani: ['Você conseguiu me levantar?!', 'Cuidado com a coluna!', 'Uaaau! É assim que o Hud se sente?'],
  picoca: ['¡Ei! ¡Respeto con los mayores!', '¡Me pone en el chão, por favor!', '¡Ay, mis cuatro patitas!'],
  picolla: ['Mamma mia! Me põe no chão!', 'Piano, piano! Io tenho bambini pra cuidar!', 'Madonna! Che altura!'],
  todos: ['AOOOA! Tô subindo!', 'Ei! Me solta!', 'Oinc?! Meus pés saíram do chão!', 'Socorro! Alguém segura meu rabicó!'],
  milton: ['Decolagem sem autorização!', 'Torre! Torre! Perdi o controle!'],
  jaca: ['Ei! Caminhão não voa!', 'Opa! O meu rabo ficou lá embaixo!', 'Isso é atalho?'],
  maurinho: ['Meus óculos!', 'Isso não estava na planta!'],
  popo: ['Opa! Isso é guincho?', 'Sem capacete?! Me põe no chão!'],
  popi: ['Ai! Assim o bolo vai solar!', 'Cuidado! Frágil! Este lado pra cima!'],
  lucia: ['Ei! Nano não é peteca!', 'Uhuuu! Que vista!', 'Os meus óculos! Cadê os meus óculos?'],
  luma: ['¡Ay, ay, ay! ¡Qué alto!', '¡Socorro! ¡Soy muy chiquita para volar!'],
};
export const SOLTO = {
  kevin: ['Hehe, escapei!', 'Anotado: vou assustar você primeiro.'],
  dani: ['Opa! Tremeu tudo aí?', 'Foi mal, o chão é que é fininho.'],
  picoca: ['¡Ufa! No le cuente a nadie, ¿tá?', '¡Conmigo no se brinca de avión!'],
  picolla: ['Ufa! Terra, bella terra!', 'Os bambini viram isso? Non viram, né?'],
  todos: ['Ufa! Terra firme.', 'Mais avisado da próxima, hein?', 'Oinc! De novo não!', 'Aoooa! Que friozinho na barriga!'],
  milton: ['Pouso perfeito!', 'Já pousei pior.'],
  jaca: ['Ufa! Entrega feita, e nada amassado.', 'Cheguei! Onde é que eu tô?'],
  popo: ['Ufa! Suspensão aprovada.', 'Pouso nas quatro rodas. Digo, nos dois pés.'],
  popi: ['Ufa! Não desandei.', 'Tudo no lugar? Avental, orelhas, dignidade?'],
  lucia: ['Ufa! Inteirinha. Confere as duas chuquinhas.', 'De novo! Mas mais devagar!'],
  luma: ['¡Ufa! ¡Tierra firme, te amo!', 'Rrr... la próxima yo muerdo, ¿eh? Despacito.'],
};
export const ACORDA = {
  dani: ['Uaaah! Bati a mão no teto!', 'Acordei com fome de melancia!', 'Dormi que nem um tronco!'],
  jaca: ['Uaaah! Sonhei com um trem!', 'Acordei! Já passou a minha parada?', 'Dormi contando dormente. Dormi no duzentos.', 'Sonhei com uma tabela dinâmica!'],
  picoca: ['Ahh... dormí temprano, acordé nuevita.', '¡Buen día! ¿Ya tomó café, {v}?'],
  picolla: ['Ahh, che soninho bom. Os bambini já comeram?', 'Buongiorno! Vou botar a água do macarrão.'],
  todos: ['Uaaah! Que soninho bom!', 'Acordei novinho em folha!', 'Oinc! Dormi feito um porquinho!', 'Já é amanhã?'],
  popo: ['Uaaah! Dormi que nem pneu murcho!', 'Acordei! Já pode dar a partida.'],
  popi: ['Acordei com cheirinho de pão. Era sonho?', 'Primeiro o café, depois o forno.'],
  lucia: ['Uaaah! Bom dia, gigantes!', 'Acordei! Já saiu o café da manhã do hostel?'],
  luma: ['¡Uaaah! Soñé con una pelotita gigante.', '¿Ya es hora de jogar? ¡Guau!'],
};
export const SONO = {
  dani: ['Sono de grandão é sono grande!', 'Eu tô com sono desde o almoço.', 'Só não ocupa a minha cama, que ela já é pequena.'],
  jaca: ['Motorista bom para pra descansar.', 'Pisca-alerta ligado. Boa noite!', 'Só um cochilo no acostamento...'],
  picoca: ['Hora de dormir. La belleza pide ocho horas.', 'Una siestita y vuelvo más linda.'],
  picolla: ['Só fecho un olho. O outro fica nos bambini.', 'Buona notte, {v}. Já escovou os dentes?'],
  todos: ['Aoooa... (bocejo) Hora de nanar.', 'Meus olhinhos tão fechando sozinhos.', 'Só cinco minutinhos...'],
  popo: ['Desligando o motor... boa noite.', 'Quem ronca é a motinha, tá? Eu só ajudo.'],
  popi: ['Fechando a cozinha por hoje. Boa noite!', 'Vou sonhar com bolo.'],
  lucia: ['Hora de recolher, nanos! Boa noite!', 'Alguém apaga a luz do corredor?'],
  luma: ['Auuu... la chiquita está con sueñito.', 'Sólo una siestita... (gira três vezes no lugar)'],
};
export const LAMA = {
  acha: ['Lama! LAMA!', 'Olha que poça linda!', 'Aoooa! Spa de porquinho!'], rola: ['Oinc oinc oinc!', 'Que delícia de lama!', 'Melhor que banho!'], sai: ['Prontinho. Tô limpo!', 'Ops... sujei a sua tela.', 'Eu limpo depois. Juro.'],
  jaca: { acha: ['Um brejinho! Igual ao de casa!', 'Lama! Agora eu me achei.'], rola: ['Jacaré no seco não é jacaré!', 'Ahhh... que brejo gostoso!'], sai: ['Prontinho! Verde de novo. Quase.', 'Ops... deixei um rastro. Assim eu sei voltar!'] },
};
export const RESPINGO = {
  kevin: ['Hehe! Agora eu sou o monstro da lama!', 'RÓNC! Guerra de lama!'],
  todos: ['Ei! Respingou em mim!', 'Eca! Hihihi!', 'Avisa antes, né?', 'Agora eu também tô de lama!'],
  popo: ['Opa! Lama no escapamento!'],
  jaca: ['Opa! Logo hoje que eu lavei o caminhão!', 'No meu lencinho do mercado!'],
  popi: ['No meu avental limpinho!'],
  lucia: ['A minha jardineira amarela!', 'Pra você é um respingo. Pra mim é uma piscina!'],
  luma: ['¡Guau! ¡En mi naricita, no!'], picoca: ['¡Ay, mi pelo! ¡Recién escovado!'], picolla: ['Ma che sujeira! Todo mundo pro banho! Subito!'], maurinho: ['Nos óculos! NOS ÓCULOS!'], patrinho: ['Cuidado com o meu suéter, irmãozinho!'],
  hud: ['Eba! Joga mais!'], dani: ['Pegou em mim inteiro. É muito Dani.'],
};
export const MOUSE = {
  corre: ['Volta aqui, setinha!', 'Pega! Pega!', 'Ei, setinha, me espera!'], pegou: ['Peguei! Oinc!', 'É minha agora!', 'Rá! Te peguei!'], fugiu: ['Ufa... ela é rápida.', 'Deixa, eu nem queria.', 'Cansei da setinha.'],
  jaca: { corre: ['Espera, setinha! Você sabe o caminho?', 'Siga aquela setinha!'], pegou: ['Cheguei! Era aqui?', 'Peguei! Com todo cuidado.'], fugiu: ['Perdi ela na curva.', 'Ela não deu seta. Que feio, setinha.'] },
  lucia: { corre: ['Para essa seta, em nome do hostel!', 'Setinha! Me dá uma carona!'], pegou: ['Capturada! Tá hospedada.', 'Peguei! Ela é maior que eu!'], fugiu: ['Fugiu sem pagar a diária!', 'Perna curta, seta comprida.'] },
  luma: { corre: ['¡Ven acá, setinha! ¡Guau guau!'], pegou: ['¡Ñac! ¡Te agarré!'], fugiu: ['Ufa... esa setinha corre mucho.'] },
};
export const HORTA = { cava: ['Aqui a terra é boa!', 'Vou plantar só uma aboborinha...'], rega: ['Mais um pouquinho de água, abóbora!', 'Cresce, abóbora!'], colhe: ['Aoooa! Que abóbora pesada!', 'Colhida! Essa foi feita com carinho.', 'Mais uma da horta do Ed!'] };
export const CORRERIA = { vai: ['Eu sou rápido, você vai ver!', 'Corre, corre, corre!', 'Quem chegar por último é ovo podre!'], cansa: ['Cansei! Vou tirar uma soneca.', 'Ufa! Minhas perninhas pediram arrego.', 'A minha energia acabou!'] };
export const AVIAO = { sai: ['PIG-MTP pedindo autorização pra decolar!', 'Vou buscar o avião. Já volto!'], voa: ['Milton na área!', 'Milton na área! O céu tá lindo hoje.', 'Rasante! Segura o chapéu!'], volta: ['Pouso perfeito! Sentiu a minha falta?', 'Teco-teco firme e forte. Câmbio!'] };
export const ENTREGA = { sai: ['Vou ali no caminhão, {v}.', 'Deixa eu buscar sua encomenda.'], chega: ['Entrega do Joli Market!', 'Tá fresquinho, {v}! Pode pegar.'], fim: ['Qualquer coisa, é só ligar!', 'A freguesia adorou essa remessa.'] };
/** o Jaca e o presentinho que ele sempre traz: `abre` é de quem ganha */
export const PRESENTE = {
  sai: ['Deixei uma coisinha no caminhão. Já volto!', 'Esqueci o presente! Um minutinho.'], traz: ['Com licença! Presente frágil passando!', 'Devagarinho... pra não amassar o laço...'],
  oferece: ['Toma, {n}! Eu sempre trago um presentinho.', 'É pra você, {n}! Eu que fiz o laço.'],
  abre: emTres(['Pra mim?! Valeu, {n}!', 'Uau! Como é que você adivinhou, {n}?', 'Adorei, {n}! O que é?'],
    ['¡¿Para mí?! ¡Gracias, {n}!', '¡Qué sorpresa linda, {n}!'],
    ['Pra mim?! Grazie, {n}!', 'Ma che presente bello, {n}!']),
  fim: ['Foi de coração! E de caminhão.', 'Que bom que gostou! Nem amassou.'], sozinho: ['Esse é pra você, {v}! Toma!', 'Trouxe um presentinho pra você aí do outro lado.'],
};
/** o Jaca procura o caminho: `aponta` é de quem ele achou para perguntar, e `outro`, para onde ele vai mesmo assim */
export const PERDIDO = {
  anda: ['Jacaré não se perde. Só demora pra chegar.', 'Eu sei o caminho. É... pra lá. Eu acho.'], volta: ['Ué! Eu já vi esse ícone umas três vezes hoje.', 'Essa lixeira não me é estranha.'],
  pergunta: ['{N}, a porteira é pra que lado?', '{N}! Que alívio! Onde é que eu tô?'],
  aponta: emTres(['É pra lá, {n}! Não tem erro.', 'Reto toda a vida, {n}!'],
    ['¡Es para allá, {n}!', '¡Todo derecho, {n}! Es facilito.'],
    ['É pra lá, {n}! Ma come alguma coisa antes!', 'Sempre dritto, {n}! Leva un lanche!']),
  outro: ['Entendi tudinho! Valeu! (vai pro outro lado)', 'Deixa comigo! (vai pro outro lado)'], placa: ['Pronto! Com placa ninguém se perde.', 'Placa no lugar! Agora é só lembrar o que ela quer dizer.'],
  sozinho: ['{V}, se alguém perguntar, é pra lá.', 'Cheguei! Era aqui que eu queria ir. Eu acho.'],
};
export const CAFE = {
  oferece: emTres(['Cafezinho da Joli Coffee! Coado na hora.', 'Toma, {n}! Tá quentinho.', 'Pausa pro café, gente!'],
    ['¡Un cafecito de la Joli Coffee!', 'Toma, {n}. Está calentito.']),
  agradece: emTres(['Hmm, que cheirinho bom!', 'Valeu, {n}! Salvou o dia.', 'Ahh... nada como uma pausa.'],
    ['Hmm, ¡qué cheirito bueno!', '¡Gracias, {n}! Me salvó el día.'],
    ['Grazie, {n}! Ma já almoçou?', 'Ah, un espresso! Che perfume!']),
  sozinho: emTres(['Esse é pra você aí do outro lado.', 'Deixei um café aqui, tá?'],
    ['Este es para usted, del otro lado de la pantalla.', 'Dejé un cappuccino aquí, ¿tá?']),
};
export const CUIDA = {
  pergunta: {
    picoca: ['¿Todo bien por aquí?', '¿Ya bebió água hoy?'],
    picolla: ['Já comeu hoje? De verdade?', 'Tá dormindo direito? Olha essa carinha!', 'Cadê o casaco? Tá un frio, Madonna!', 'Bebeu água? Refrigerante non conta!'],
  },
  conselho: {
    picoca: ['Una pausa y volvemos al trabajo, ¿tá?', 'Si necesita más que eso, Picolla viene corriendo.'],
    picolla: ['Barriga cheia, cabeça boa! Capisce?', 'Cinco minutinhos de pausa. A Picolla deixa.', 'Piano piano se vai longe.', 'Io tô orgulhosa de você. Molto!'],
  },
  resposta: emTres(['Ai, {n}... tô sim!', 'Tô, {n}! Juro!', 'Mais ou menos, {n}...'],
    ['¡Comí dos veces, {n}!', 'Sí, {n}. Casi. (olha pro lado)']),
};
/** a macarronada da Picolla: `come` é de quem ganha o prato */
export const MACARRONADA = {
  sai: ['Un attimo! Io vou na cozinha e já volto!', 'Io ouvi una barriga roncando. Já volto!'], traz: ['Ecco, {n}! Mangia, mangia!', 'Assopra que tá quente, {n}!'],
  come: emTres(['Nhoc nhoc... que delícia, {n}!', 'Tem mais, {n}?', 'Hmm! Esse molho é mágico!'],
    ['¡Ñac ñac! ¡Qué rico, {n}!', '¿Hay más, {n}? ¿Y un huesito?']),
  fim: ['Comeu tudinho! Che orgulho!', 'Ecco! Agora aguenta até o jantar.'],
  sozinha: ['Questo é pra você, {v}! Mangia!', 'Deixei un pratinho aqui. Non deixa esfriar!'],
};
/** o Popo e a motinha: `aceita` e `agradece` são de quem vai no sidecar, e a Popi tem os dela */
export const MOTO = {
  busca: ['Vou ali buscar a motinha. Já volto!', 'Ouviu? É a motinha me chamando.'], chega: ['Bibi! Motinha calibrada!', 'Pneu cheio, tanque cheio. Bora!'],
  convida: ['Sobe no sidecar, {n}!', 'Tem lugar aqui do lado, {n}!'], sozinho: ['O sidecar tá vazio. Cabe você, {v}?', 'Quer uma carona, {v}? Eu vou devagar!'],
  aceita: emTres(['Eba! Vou na janelinha!', 'Vrum vrum!', 'Cabe eu e o meu lanche?'],
    { luma: ['¡Guau! ¡La cabeza va para afuera!', '¡Vrum vrum! ¡Más rápido!'], picoca: ['¡Ay, mi topete! ¡Despacito!'] },
    ['Piano, {n}! Piano! Tem capacete?', 'Mamma mia, che vento!']),
  passeia: ['Olha a curva!', 'Sente só o vento no focinho!', 'Lombada! Segura!'],
  desce: ['Fim da linha, {n}! Gostou?', 'Chegamos, {n}! E sem furar pneu.'], agradece: emTres(['De novo! De novo!', 'Valeu, {n}! Passou voando.'],
    ['¡De nuevo! ¡De nuevo!', '¡Gracias, {n}! ¡Qué aventura!'],
    ['Ufa! Ma che bella volta, {n}!', 'Grazie, {n}! Na próxima io levo o casaco.']),
  popi: { aceita: ['Devagar, meu bem! O meu chapéu!', 'Que saudade desse ventinho no focinho!'], agradece: ['Igual ao nosso primeiro passeio!', 'Domingo tem de novo, né?'] },
};
export const BOMBOM = {
  oferece: ['Toma, {n}! Um bombom pra dar energia.', 'Bombom da chocolateria, {n}! Fui eu que fiz.'],
  agradece: emTres(['Hmm! Derrete na boca!', 'Valeu, {n}! Só tem um?'],
    ['¡Qué delicia, {n}! ¿Hay otro?', 'Hmm... ¡se derrite en la boca!'],
    ['Hmm! Delizioso, {n}! Ma e o almoço?', 'Che buono! Guardo metade pros bambini.']),
  sozinho: ['Esse é o mais caprichado da caixa. É seu!', 'Deixei um bombom aqui. Come antes que o Kevin apareça!'],
};
/** o bolo da Popi: `come` é de quem ganha. Para a Luma, em vez de bolo, é um `biscoito` */
export const ASSAR = {
  comeca: ['Mãos à massa! Hoje tem bolo.', 'Bolo de fubá, receita da Vovó!'], forno: ['Agora é com o forno.', 'Cheirinho de bolo no ar!', 'Não pode abrir antes da hora, hein?'], pronto: ['Plim! Saiu do forno!', 'Tcharam! Ficou lindo!'],
  traz: ['Toma, {n}! Bolo quentinho.', 'Come tudo, {n}, que dá energia!', 'Fiz pensando em você, {n}.'], come: emTres(['Nhoc nhoc... melhor bolo do mundo!', 'Acabou? Tem outro no forno?', 'Hmm! Tem gosto de domingo!'],
    ['¡Ñom ñom! ¡El mejor pastel del mundo!', '¿Ya se acabó? ¿Hay otro en el horno?'],
    ['Hmm! Bravissima! Che bolo!', 'Ma que massa fofinha! Me ensina?']),
  fim: ['Comeu tudo! Que orgulho!', 'A Vovó ia aprovar!'], sozinha: ['Esse é pra você aí do outro lado. Cuidado, tá quente!', 'Deixei um bolo aqui. Esconde do Dani!'],
  biscoito: { traz: ['Só um, hein, {n}? Biscoito de aveia, que cachorro pode.', 'Dá a patinha, {n}? Isso! Toma o biscoito.'], come: ['¡Ñac! ¡Qué rico! ¿Hay otro?', '¡Guau! ¡El mejor biscoito de la pantalla!'], fim: ['Boa menina!', 'Mas não conta pro Kevin, hein?'] },
};
/** a Lúcia paga o aluguel: `tomada` é para o Ed, e `ed`, a resposta dele */
export const ALUGUEL = {
  sai: ['Dia de aluguel! Já volto!', 'Deixei o envelope no hostel. Um minutinho!'], traz: ['Com licença! Envelope passando!', 'Ufa! Dinheiro pesa, hein?'],
  entrega: ['Aluguel entregue! Até a próxima, {v}!', 'Pago em dia! Sou uma nano muito responsável!', 'O hostel fica atrás da sua lixeira. Tá aqui o aluguel!'],
  tomada: ['Aluguel entregue, {n}! Pode conferir.', 'Aluguel na porta, {n}! Não gasta tudo em semente!'], ed: ['Aoooa! Aluguel de nano!', 'Obrigado, {n}! Esse já vai virar semente.'],
  achado: { moeda: ['E achei uma moedinha no caminho! É sua.'], semente: ['E olha o que eu achei no passeio: uma semente!'], cereja: ['E trouxe uma cereja! Rolei ela até aqui.'] },
};
export const MEGAFONE = {
  alo: ['ALÔ, ALÔ! SOM! TESTANDO!', 'ATENÇÃO! AQUI É A LÚCIA!'], ouve: emTres(['Ai, meus ouvidos!', 'Que voz enorme pra uma coisinha!', 'Sim, comandante!'],
    ['¡Ay, mis orejitas!', '¡Cuánta voz para una cosita tan chiquita!', '¡Sí, comandante!'],
    ['Mamma mia, che pulmão!', 'Piccolina, vai ficar rouca! Quer mel?']),
  fim: ['Pronto. Falei baixinho, né?', 'A comandante agradece a atenção.'],
  anuncio: ['HORA DA PAUSA! ISSO É UMA ORDEM!', 'QUEM DEIXOU TANTA ABA ABERTA?', 'A COMANDANTE MANDA: BEBAM ÁGUA!', 'HOJE TEM GINCANA! O PRÊMIO É UMA TAMPINHA!', 'PROCURA-SE O DONO DE UMA SETINHA BRANCA!', 'VAGAS NO NANO HOSTEL! CAFÉ DA MANHÃ INCLUÍDO!'],
};
export const FOGUETE = {
  monta: ['Missão NANO! Preparar o foguete!', 'Garrafa, papelão e coragem. Tudo pronto!'], sobe: ['FOGO!', 'SUBIU! SUBIU!'], estoura: ['Ih. Estourou de novo.', 'Era pra chegar na Lua...'],
  pousa: ['Todo mundo inteiro? Missão cumprida!', 'Pouso perfeito! Mais ou menos.'],
};
/** quando a pessoa arremessa um mais novo, a Picolla corre para ver: `bronca` é para a pessoa */
export const ACODE = {
  corre: ['Mamma mia! {N}!', 'Madonna! Machucou, {n}?!'], ve: ['Deixa io ver... Nem un arranhão. Ufa!', 'Un beijinho e passa. Ecco!'],
  resposta: emTres(['Tô bem, {n}!', 'Foi legal, {n}! Juro!'],
    ['¡Estoy bien, {n}!', '¡De nuevo! Digo... ¡ay, ay!']),
  bronca: ['E você, {v}... piano con os bambini, eh?', 'Cuidado con eles, {v}! São pequenininhos!'],
};
export const KEVIN = {
  trama: ['Hehehe... já volto.', 'Deixa eu ver uma coisa ali fora. Juro que é só isso.', 'Fica aí trabalhando, tá? Nem olha pra cá.'],
  buu: ['BUUU!', 'BU! Olha o lobisomem!', 'RÓÓÓNC! Te peguei!', 'Ataque do porco-fantasma!'],
  ri: ['Você tinha que ver a sua cara!', 'Placar: Kevin 1, você 0!', 'Hahaha! Ai, minha barriga!', 'Hihihi, essa foi boa!'],
  fantasma: ['Uuuuuuh...', 'Uuuh, eu sou o fantasma da lixeira!', 'Uuuh, cadê os seus arquivos?', 'Ninguém salva nada hoje! Uuuh!', 'Uuuh, o lençol tá meio curto...'],
  flagra: emTres(['Kevin, eu tô vendo as suas patinhas.', 'Que fantasma mais rosado...', 'Kevin, devolve o lençol do varal!'],
    ['Kevin, estoy viendo sus patitas.', 'Qué fantasma más rosado...', '¡Kevin, devuelve la sábana!'],
    ['Kevin, esse lençol io acabei de passar!', 'Ma che fantasma magrinho. Já comeu?']),
  revela: ['Hehehe! Era eu!', 'Assustei? Nem um pouquinho?', 'Sou o fantasma mais rosa do mundo!'],
};
export const MELANCIA = { sai: ['Deu uma fominha. Já volto!', 'Vou ali buscar um lanchinho.'], chega: ['Olha! Essa é do meu tamanho!', 'Sonhei com ela a noite inteira!'], come: ['Nhoc nhoc nhoc!', 'Nhoc! Até a semente!'], fim: ['Ufa! Foi a entrada.', 'Que delícia! O que tem de almoço?', 'Guardei um pedaço pra você. Ops... guardei na barriga.'] };
export const PULINHOS = ['¡Salta, salta, salta!', '¡Alpaca feliz anda así!', '¡Vine pulando de alegría!'];
export const TRUFA = { fareja: ['Snif snif...', 'Hmm, tem trufa por aqui!', 'Opa, meu focinho apitou!'], cava: ['Devagar pra não estragar...', 'Focinho na terra!'], acha: ['Achei! Que perfume!', 'Trufa! Direto pro Bistrô.', 'Esse focinho vale ouro mesmo!'] };
export const MEDIR = { mede: ['Segura a ponta da trena aí!', 'Deixa eu medir isso direito.'], conta: w => [`Deu ${w} pixels certinho. Cabe uma horta!`, `${w} pixels! Dá pra fazer um celeiro.`, `${w} pixels de largura. Tudo no prumo!`] };
export const LUMA = {
  joga: ['¡Guau! ¡Tire la pelotita, {v}!', '¡La pelotita! ¡La pelotita! ¡Por favorcito!'],
  sozinha: ['Bueno... entonces juego yo solita.'],
  guarda: ['La pelotita es mía. (deita em cima dela)'],
  traz: ['¡Guau! ¡La traje! ¡De nuevo!', '¡Otra vez! ¡Otra vez!'],
  cava: ['¡Cava, cava, cava! ¡Aquí hay un tesoro!', 'Rrr... siento un cheirito bueno acá.'],
  achou: ['¡Un tesoro! ¡Soy rica, soy rica!', '¡Mire, mire lo que hallé!'],
  late: ['¡Guau! ¡Guau! ¿Quién anda ahí?', 'Rrrr... esa ventana me miró feo.'],
  mordida: emTres(['Ai! Luma!', 'Ui, meu rabicó!', 'Luma, sua sapeca!', 'Oinc! Meu rabicó não é petisco!'],
    ['¡Ay! ¡Luma!', '¡Mi rabito no es petisco, Luma!'],
    ['Ai! Bambina! Isso non se come!', 'Ma Luma! Io te dou biscoito!'],
    { jaca: ['Ai! O meu rabo, Luma!', 'Luma! Isso não é bolinha, é o meu rabo!'], lucia: ['Ei! Eu não sou petisco, Luma!', 'Luma! Solta a comandante!'] }),
};
export const CHAMADO = emTres(['Oba! Reunião de família!', 'Cheguei!', 'Todo mundo aqui? Oinc!', 'Quem chamou?'],
  ['¡Reunión de familia!', '¡Llegué! ¿Qué pasó?', '¿Quién llamó?'],
  ['Todos na mesa!', 'Cheguei! Quem falta? Un, due, tre...'],
  { jaca: ['Cheguei! É aqui, né?', 'Oba! Tá todo mundo aqui?', 'Quem chamou? Vim pelo caminho mais longo.'], lucia: ['Comandante na área!', 'Quem chamou? Tô aqui embaixo!', 'Cheguei! Vim pulando de ícone em ícone.'] });
export const BILHETE = {
  traz: emTres(['Chegou carta!', 'Uff... que papel pesado!', 'Olha o que eu achei lá fora!'],
    ['¡Llegó carta!', 'Uf... ¡qué papel pesado!'],
    ['Olha a carta!', 'Ma che papel pesado!']),
  entrega: emTres(['Prontinho! É pra você.', 'Li tudinho no caminho. Foi mal.', 'Pode ficar, eu trago outro.'],
    ['¡Listo! Es para usted.', 'Leí todo en el camino. Perdón.'],
    ['Ecco! É pra você.', 'Io non li. Tá bom, li un pedacinho.']),
};
export const BILHETES = {
  kevin: ['BU!\n\n(olha atrás de você)\n\nKevin', 'Lençol sumido do varal?\nNão sei de nada.\n\nKevin'],
  dani: ['Procura-se:\numa cama do meu tamanho.\n\nDani', 'Quem precisar alcançar\no que tá no alto, me chama.\n\nDani, o caçula'],
  picoca: ['Busco pompón azul.\nCayó en algún lugar\nde esta pantalla.\n\nPicoça', 'Vale 1 cappuccino\ncon corazoncito en la espuma.'],
  picolla: ['Tem lasanha na geladeira.\nÉ só esquentar.\nNon come fria, eh!\n\nPicolla', 'Lista da Picolla:\n[x] casaco do Hud\n[x] lanche do Dani\n[x] banho da Luma\n[ ] sentar un pouquinho'],
  popo: ['OFICINA DO POPO\nPneu furado: 1 abraço\nCalibragem: grátis', 'Vale 1 volta de motinha.\n(capacete por conta\nda casa)', 'Popi,\ntem um bombom na sua gaveta.\nFui eu que fiz.\n\nPopo'],
  popi: ['PADARIA DA POPI\nBolo de fubá: saiu agora.\nBolo de ontem: perguntem\npro Dani.', 'Quem comeu a massa crua\nvai lavar a tigela.\n\nPopi', 'Popo,\ncome alguma coisa\nque não seja chocolate.\n\nPopi'],
  lucia: ['NANO HOSTEL\nQuarto com vista pra lixeira.\nDiária: 1 migalha', 'Bilhete na porta, tomada!\nAs nanos querem bolo de fubá.\nPago bem.\n\nLúcia', 'ACHADO:\num pixel perdido.\nO dono pode procurar a Lúcia.'],
  ed: ['Lista do Ed:\n1. Regar a horta\n2. Regar de novo\n3. Beber água também', 'Vale uma abóbora.\n(não aceitamos troco)', 'Plantei uma cenoura atrás da sua janela. Não conta pra ninguém.'],
  hud: ['EU QUE ESCREVI SOZINHO\nass: Hud', 'O Ed ronca.\nass: ninguém', 'Vale 1 ajuda\n(validade: até a soneca)'],
  milton: ['PLANO DE VOO\nDaqui até ali.\nDepois a gente vê.', 'Aviso aos passageiros: o lanche de bordo acabou.\nFui eu.'],
  beto: ['JOLI MARKET\nLeve 3, pague 3!', 'Fiado só amanhã, {v}.'],
  jaca: ['COMO CHEGAR:\n1. Siga reto\n2. Vire\n3. Pergunte\n\nJaca', 'Deixei um presentinho\nem algum lugar daqui.\nQuem achar me fala onde é.\n\nJaca', 'JOLI MARKET\nEntregas com carinho.\n(com calma também)', 'Fiz uma planilha\ncom as minhas planilhas.\nSão catorze.\n\nJaca', 'amigo = "você"\nwhile True:\n    abraçar(amigo)\n\nJaca'],
  pelucio: ['JOLI COFFEE\nCafé: 1 carinho\nCafé com bolo: 2 carinhos', 'Volto já.\nFui moer uns grãos.'],
  patrinho: ['Receita do dia:\n1 pausa\n1 copo d\'água\n1 alongada\nMisture bem.', 'JOLI BISTRÔ\nPrato do dia: o de ontem.'],
  maurinho: ['Laudo técnico:\na sua área de trabalho precisa de uma arrumação.', 'Projeto: ponte entre a lixeira e o navegador.\nSituação: aprovado por mim.'],
};

export const RECADO = {
  picoca: { traz: ['Déjeme anotar una cosita.'], pronto: ['¡Anotado! Con mi mejor letra.'], fechou: ['¿Ah, es? Voy a escribir más grande la próxima.'] },
  picolla: { traz: ['Un attimo! Vou deixar una coisa escrita.'], pronto: ['Ecco! Lê direitinho, eh?'], fechou: ['Ma come?! Nem leu! Io escrevo de novo.'] },
  traz: ['Abri um programa aqui, tá?', 'Deixa eu escrever um negócio.', 'Licença... vou usar um cantinho.'],
  pronto: ['Pronto! Pode ler com calma.', 'Salvei! Eu acho.', 'Escrevi tudo com o focinho.', 'Ficou bonito, né?'],
  fechou: ['Ei! Eu não tinha salvado!', 'Nossa, nem leu!', 'Tá bom... depois eu escrevo outro.'],
  jaca: { traz: ['Trouxe uma coisinha pra você ler!', 'Só uma planilha. Rapidinho!', 'Espera, que isso merece um dashboard!', 'Vou fazer um programinha em Python. Dois minutos!'], pronto: ['Pronto! Confere pra mim?', 'Escrevi devagarinho, pra não amassar.', 'Olha que gráfico bonito!', 'Rodou de primeira! Na décima vez.'], fechou: ['Ei! Essa entrega era pra você!', 'Tudo bem. Eu trago outro, com mais cuidado.'] },
  lucia: { traz: ['Comunicado do Nano Hostel!', 'Vou anotar isso na prancheta!'], pronto: ['Escrevi pulando nas teclas. Uma por uma.', 'Relatório pronto! Nota... oito e meio.'], fechou: ['Ei! Eu levei meia hora pulando nessas teclas!'] },
  luma: { traz: ['¡Guau! ¡Encontré el teclado!'], pronto: ['¡Listo! Soy una escritora.'], fechou: ['¿Cómo? ¡Era mi obra-prima!'] },
};
/** saiu versão nova do app: `baixa` é quando a pessoa aceita */
export const NOVIDADE = {
  traz: emTres(['Extra! Extra! Saiu versão nova!', 'Chegou coisa nova pra gente!'],
    ['¡Extra! ¡Extra! ¡Salió versión nueva!', '¡Llegó cosa nueva para nosotros!'],
    ['Mamma mia, saiu versão nova!', 'Ecco! Novidade fresquinha, saiu do forno agora!']),
  baixa: emTres(['Oba! Te espero lá!', 'Eba! Será que vem lanche junto?'],
    ['¡Viva! ¡La espero allá!', '¡Qué alegría! ¿Y viene con merienda?'],
    ['Bravissimo! Te espero lá!', 'Che bom! Enquanto baixa, come alguma coisa.']),
};
/** quando o mouse passa por cima e fica */
export const REPAROU = {
  kevin: ['Psiu! Finge que não me viu!', 'Fala baixo, que o Ed tá perto!'],
  dani: ['Oi, pequenininha!', 'Essa setinha é de comer?'],
  picoca: ['¡Hola, {v}! ¿Un cappuccino?', '¿Me llamó? Aquí estoy.'],
  picolla: ['Fala, {v}! Tá con fome?', 'Che foi, {v}? Quer un abraço?'],
  ed: ['Oinc? Tá me olhando?', 'Oi, setinha!'], hud: ['Eu vi você aí!', 'Vai me fazer carinho?'], milton: ['Contato visual confirmado!', 'Setinha na área!'],
  beto: ['Pois não, {v}?', 'Tá só olhando ou vai levar?'], pelucio: ['Oi, {v}. Cafezinho?', 'Pode chegar mais perto.'], patrinho: ['Com fome, {v}?', 'Quer provar alguma coisa?'],
  jaca: ['Oi, {v}! Sabe onde fica a saída?', 'Fala, {v}! Eu não tô perdido, não.'],
  popo: ['Fala, {v}! Quer que eu dê uma olhada no motor?', 'Oi! Vai um bombom?'],
  popi: ['Oi, {v}! Doce ou salgado?', 'Quer lamber a colher?'],
  lucia: ['Tô aqui embaixo, {v}!', 'Fala! Mas baixinho, que a sua voz é um trovão.'],
  maurinho: ['Essa setinha tá torta.', 'Cuidado com a obra!'], luma: ['¿Sí, {v}? (orelhinha em pé)', '¿Cariño? ¿Es cariño?'],
};
export const COCEGAS = {
  kevin: ['RÓNC RÓNC! Hahaha!', 'Hihihi! Na barriga não vale!'],
  dani: ['HAHAHA! Cuidado que eu caio em cima de você!', 'Hahaha! Eu sou grande, demora mais!'],
  picoca: ['¡Jajaja! ¡Pare, que yo escupo!', '¡Jijiji! ¡En el pescoço no!'],
  picolla: ['HAHAHA! Basta! Basta!', 'Ma che coisa! Hihihi! No pescoço non!'],
  todos: ['HAHAHA! Cócegas não!', 'Hihihi! Para! Para!', 'Oinc oinc oinc! No sovaco não!', 'AOOOA! Hahaha!'],
  popo: ['HAHAHA! Para, que eu solto um parafuso!'],
  jaca: ['HAHAHA! No rabo não! No rabo não!', 'Hihihi! Para, que eu perco a direção!'],
  popi: ['Hihihi! Para! Vou derrubar a farinha!'],
  lucia: ['Hihihi! Um dedo seu é cócega no corpo inteiro!', 'HAHAHA! Socorro, nanos!'],
  luma: ['¡Jajaja guau jaja!', '¡Jijiji! ¡La patita no, la patita no!'],
};
/** O truque de cada um (src/tela/truques.js): `chama` enquanto ele prepara, `fim` quando dá certo e `erra`, de quem às
 *  vezes não consegue. */
export const TRUQUE = {
  chama: {
    ed: ['Olha o malabarismo da horta!', 'Três legumes, duas mãos. Vai dar certo.'],
    hud: ['Olha eu! Olha eu! OLHA EU!', 'Sem as mãos! Digo... só com as mãos!'],
    milton: ['Torre, pedindo autorização pra um looping!', 'Apertem os cintos!'],
    beto: ['Cadê o tomate? Fica de olho na caixa, {v}!', 'Três caixotes, um tomate. Quem acha, leva!'],
    jaca: ['Atenção, plataforma! Piuííí!', 'Um trem com três vagões! O maquinista sou eu.'],
    pelucio: ['Cinco canecas, nenhuma gota no chão.', 'Esse eu aprendi lavando louça.'],
    patrinho: ['Atenção: panqueca no ar!', 'O segredo tá no punho, {v}.'],
    maurinho: ['Estrutura simples: um tijolo de cada vez.', 'Primeiro a fundação. Depois, eu.'],
    dani: ['Melhor segurar os ícones!', 'Vou pular só um pouquinho.'],
    kevin: ['E agora... o Kevin some!', 'Hocus pocus, RÓNC pocus!'],
    picoca: ['¡Mire este pescoço, {v}!', '¡Un bambolê es poco!'],
    picolla: ['Olha a massa! Vai no alto, eh?', 'Receita da nonna: jogar pra cima e rezar.'],
    popo: ['Segura, que lá vem cavalo de pau!', 'Pneu bom é pneu que canta.'],
    popi: ['Bolo de quatro andares, sem mesa!', 'Que venham as camadas!'],
    lucia: ['Vocês acham que nano é fraquinha?', 'Abram espaço! Comandante fazendo força!'],
    luma: ['¡Mire, mire, mire! ¡Sin manos!', '¡Guau! ¡La artista va a empezar!'],
  },
  fim: {
    ed: ['Aoooa! Nenhum amassado!', 'Malabarismo e lanche, tudo junto!'],
    hud: ['Viu? VIU? Olha eu!', 'Três estrelinhas! Eu contei!'],
    milton: ['Looping completo! Milton na área!', 'Dois loopings e o lanche continua no lugar.'],
    beto: ['Tava aqui o tempo todo! Esse truque é brinde, {v}.', 'Na cabeça! Literalmente.'],
    jaca: ['Estação final! Nem um vagão amassado.', 'Chegou no horário! E no lugar certo!'],
    pelucio: ['Nem uma gota!', 'E ainda dá pra servir cinco cafés.'],
    patrinho: ['Virada perfeita! Dourada dos dois lados.', 'Nota dez! Falo como chef.'],
    maurinho: ['No prumo do começo ao fim!', 'Vista excelente. Estrutura aprovada.'],
    dani: ['Foi mal! Caiu algum ícone?', 'Eu avisei que era só um pouquinho.'],
    kevin: ['Tchanram! Fantasma nenhum faz isso!', 'Sentiu a minha falta? Foram três segundos!'],
    picoca: ['¡A mi edad! ¿Vio sólo?', '¡Y el topete ni se movió!'],
    picolla: ['Ecco! Una pizza! Quem quer?', 'Perfetta! A nonna ia chorar.'],
    popo: ['Viu só? E a motinha nem tossiu!', 'Só não conta pra Popi que eu risquei o chão.'],
    popi: ['Nem um moranguinho fora do lugar!', 'Quatro andares e nenhum elevador!'],
    lucia: ['Tcharam! Nota dez! Eu sou a juíza.', 'Pesava mil vezes eu! Eu fiz a conta.'],
    luma: ['¡Guau! ¿Y mi biscoito?', 'Soy una artista. (faz reverência)'],
  },
  erra: {
    ed: ['Ai! Ai! Ai! Um, dois, três. Contei certinho.', 'Era pra ser assim. Quase.'],
    hud: ['Eu caí de propósito!', 'Ai... conta só a parte boa, tá?'],
    patrinho: ['Chapéu de panqueca. É a moda no Bistrô.', 'Caiu na cabeça do chef. Continua gostosa.'],
    jaca: ['Ué. Saí com três vagões.', 'Esse vagão quis conhecer outro lugar.'],
    popi: ['Ops! Agora é bolo de três andares.', 'Esse andar era o da Luma, então.'],
  },
  /** quem a Lúcia levanta */
  erguido: emTres(['Ei! Como é que você aguenta?!', 'Me põe no chão, {n}! Que vergonha!'],
    ['¡Ay! ¡¿Cómo hace eso, {n}?!', '¡Más despacito, {n}! ¡Qué fuerza!'],
    ['Mamma mia, {n}! Che força!', 'Piano, {n}! Piano!']),
};
/** depois de cliques demais */
export const BRAVO = {
  kevin: ['Cuidado, hein? Eu sei onde você clica.', 'GRRRUNF! Chega!'],
  dani: ['Ei! Eu sou grande, mas sou sensível!'],
  picoca: ['¡Mire que alpaca escupe, eh!', '¡Más respeto con mi lana!'],
  picolla: ['Basta! Mamma mia, che dedo nervoso!', 'Ma io tenho cara de botão?!'],
  todos: ['Ei! Eu não sou botão!', 'Chega de cutucar! Oinc!', 'Vou cutucar você também, hein?'],
  popo: ['Ei! Isso não é buzina!', 'Assim gasta o pneu, {v}!'],
  jaca: ['Ei, {v}! Buzinar assim assusta as galinhas!', 'Olha que eu tenho uns dentinhos, hein?'],
  popi: ['Chega! Massa não se cutuca tanto!'],
  lucia: ['EI! EU SOU PEQUENA, MAS TENHO MEGAFONE!', 'Vou cobrar multa, hein?'],
  hud: ['Vou contar pro Ed!'], beto: ['Cada cutucão é R$ 2, {v}!'], maurinho: ['Isso não é campainha!'], luma: ['Rrrr... ¡GUAU! ¡Basta ya!'],
};
export const LANCHE = {
  kevin: { ve: ['RÓNC! Cheiro de comida!', 'Ninguém viu nada, hein?'], come: ['Nhoc! Roubado era mais gostoso.', 'Rapidinho que nem um raio!'] },
  dani: { ve: ['Oba! É só uma?', 'Comida! O dia melhorou.'], come: ['Nhoc! Foi a entrada, né?', 'Delícia! E agora, o almoço?'] },
  picoca: { ve: ['¿Para mí? ¡Qué elegancia!'], come: ['Ñom... ¡está una delicia!', 'Si fuera malo, yo escupía. ¡Está óptimo!'] },
  picolla: { ve: ['Pra mim? Os bambini já comeram?'], come: ['Hmm! Delizioso!', 'Bravissimo! Só faltou manjericão.'] },
  ve: ['Isso é pra mim?!', 'Opa! Comida!', 'Meu focinho sentiu!'],
  come: ['Nhoc nhoc... que delícia!', 'Nhoc! Tem mais?', 'Oinc! Melhor lanche do dia.'],
  patrinho: { ve: ['Hmm! Deixa o chef provar.'], come: ['Textura ótima. Nota dez!'] },
  popo: { ve: ['Chocolate? Deixa que eu provo!'], come: ['Nhoc! Só provei pra ver se tava bom.'] },
  jaca: { ve: ['Doce! Deixa que eu provo!', 'Um bombom? Eu provo tudo, prometo!'], come: ['Nhac! Provado e aprovado.', 'Nhac! Melhor provar mais um, pra ter certeza.'] },
  popi: { ve: ['Um bolo! Será que é dos meus?'], come: ['Hmm! Uma pitadinha de sal realça o doce.'] },
  lucia: { ve: ['Um morango! Dá pro hostel inteiro!'], come: ['Ufa... comi um morango do meu tamanho!', 'Guardei as sementinhas pro travesseiro.'] },
  luma: { ve: ['¡Guau! ¿Es biscoito? ¡Es biscoito!'], come: ['¡Ñac ñac! ¿Hay más? ¿Hay?'] },
};
export const TONTO = {
  kevin: ['Uuuh... agora eu que levei um susto.', 'RÓÓNC! De novo! De novo!'],
  dani: ['Uaaau... o grandão voou!', 'Aterrissei. Alguém confere o chão?'],
  picoca: ['¡Ay, mi presión!', 'Vi estrellitas. Y a Milton.'],
  picolla: ['Mamma mia... tô vendo dois Dani. Vai faltar macarrão!', 'Ma che giro!'],
  todos: ['Uaaau... tá tudo girando.', 'De novo! Não, pera. Não.', 'Quem apagou o chão?'],
  popo: ['Rodei mais que pneu!', 'Tô vendo duas Popis. Que sorte!'],
  jaca: ['Uaaau... o mapa tá girando!', 'Essa lombada eu não vi.'],
  popi: ['Ai... quem bateu essa massa com tanta força?', 'Tô vendo estrelinhas de açúcar.'],
  lucia: ['Nano voadora! Quem precisa de foguete?', 'Tô vendo três de você. Três gigantes!'],
  milton: ['Pouso forçado! Mas pousei.', 'Voei sem avião!'], hud: ['DE NOVO! DE NOVO!'], luma: ['Ay... ¿por qué hay dos pantallas?'],
};
export const DISCO = {
  kevin: { ve: ['Aquilo ali é assombração?!'], sobe: ['AAAH! Agora é sério!'], volta: ['Dei um BU no ETzinho. Ele gritou em outra língua.'] },
  dani: { ve: ['ETzinho, eu não caibo aí.'], sobe: ['Cuidado, que eu sou pesado!'], volta: ['Bati a cabeça no teto do disco.', 'Ele pediu pra eu descer. Faltou força.'] },
  picoca: { ve: ['ETzinho, ¿estas son horas?'], sobe: ['¡Suélteme, niño! ¡Cuidado con el collar!'], volta: ['Le di una bronca. Y un cappuccino.'] },
  picolla: { ve: ['ETzinho! Já jantou, bambino verde?'], sobe: ['Mamma miaaa! O fogão tá ligado!'], volta: ['Ensinei o ETzinho a fazer nhoque. Ele volta domingo.'] },
  ve: ['Aquilo ali é um avião?', 'Que luz é essa?', 'O ETzinho voltou!'], sobe: ['AOOOOA! Tô subindo!', 'De novo não, ETzinho!', 'Socorro! Alguém avisa o Ed!'],
  volta: ['Ele só queria dar um oi.', 'Tinha lanche lá dentro.', 'Aterrissei! Sentiu a minha falta?'],
  popo: { ve: ['Esse disco tá com barulho de correia.'], sobe: ['Opa! Guincho pra cima eu nunca vi!'], volta: ['Troquei o óleo do disco. De nada, ETzinho.'] },
  jaca: { ve: ['Aquilo ali é um caminhão voando?'], sobe: ['Ei! Eu tava indo pro outro lado!'], volta: ['O ETzinho também se perdeu. A gente riu muito.', 'Lá de cima eu vi o caminho! Já esqueci.'] },
  popi: { ve: ['Uma fôrma de pudim voando?'], sobe: ['Ai! Deixei o forno ligado!'], volta: ['O ETzinho pediu a receita. Dei a errada. A certa é da Vovó.'] },
  lucia: { ve: ['Isso aí é maior que o meu foguete!'], sobe: ['Espaço sem gastar combustível! Uhuuu!'], volta: ['Cheguei no espaço antes do meu foguete!', 'O ETzinho quer um quarto no hostel. Com vista.'] },
  luma: { ve: ['¿Eso es un plato volador? ¿Tiene comida?'], sobe: ['¡Auuuu! ¡Mis patitaaas!'], volta: ['Lamí al ETzinho. Tiene gusto de estrella.'] },
};
export const ALINHAR = { ve: ['Essa janela tá torta!', 'Assim não dá. Cadê o prumo?'], fim: ['Agora sim. No prumo!', 'Noventa graus. Que alívio.'] };
export const BAGUNCAR = { ve: ['Deixa que eu arrumo essa janela!', 'Isso aí tá no lugar errado!'], fim: ['Prontinho! Ajudei!', 'Ficou melhor, né?'] };
export const ROUBAR = { ve: ['Ese papel es mío. Él todavía no sabe.', 'Rrr... ¡qué papelito más sabroso!'], foge: ['¡Ñac! ¡Adiós, muchachos!', 'Hmmpf hmmpf! (boca cheia)'] };

/** a lista de quem, ou a de todos quando ele não tem uma só dele */
export const deQuem = (falas, quem) => falas[quem] || falas.todos;

/** quantos segundos a fala fica no balão. Bem mais que na fazenda: aqui a pessoa está olhando para outra coisa. */
export const tempoDeLeitura = texto => Math.min(11, Math.max(4.5, 3 + texto.length * 0.1));
