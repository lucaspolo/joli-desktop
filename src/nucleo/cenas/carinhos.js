// As falas das cenas em que eles se cuidam.
import { lerConversas } from '../conversas/ler.js';
import { emTres } from '../linguas.js';

export const ABRACO = {
  pede: emTres(['Vem cá, {n}!', 'Abraço apertado!', '{N}, me dá um abraço?'],
    { luma: ['¡Abrazo! ¡Abrazo! ¡Guau!', '¡{N}, dame un abrazo!'], picoca: ['Ven acá, {n}.', '{N}, ¿un abracito?'] },
    ['Vieni qua, {n}! Un abraço!', 'Ma vem cá, {n}, che io te aperto!']),
  recebe: emTres(['Ownn!', 'Aperta, mas não esmaga!', 'Que abraço bom!'],
    { luma: ['¡Ay, qué rico! (lambe a orelha inteira)', '¡Más fuerte! ¡Guau!'], picoca: ['¡Ay, qué abrazo bueno!', 'Cuidado con los pompones, ¿viu?'] },
    ['Ah, che abraço bom!', 'Aperta mais! Io non quebro!']),
};

export const DIVIDIR = {
  chama: emTres(['Metade pra mim, metade pra você, {n}!', 'Sobrou lanche. Quer, {n}?'],
    ['¡Mitad para mí, mitad para usted, {n}!', 'Sobró merienda. ¿Quiere, {n}?'],
    ['Metade pra mim, e a maior pra você, {n}!', 'Un pedacinho, {n}! Mangia!']),
  come: emTres(['Nhoc nhoc...', 'Dividido é mais gostoso!'],
    { luma: ['¡Ñac! (comeu a dela e a sua)'], picoca: ['Ñom ñom...', '¡Compartido es más rico!'] },
    ['Hmm! Delizioso!', 'Dividido alimenta mais!']),
};

export const CARONA = {
  pede: emTres(['{N}, me leva nas costas?', 'Cavalinho, {n}! Cavalinho!'],
    { luma: ['¡Upa! ¡Quiero upa, {n}!', '{N}, ¿me lleva? Tengo las patitas cortas.'], picoca: ['{N}, ¿me lleva un poquito?'] },
    ['Me leva un pouquinho, {n}?']),
  leva: emTres(['Segura firme!', 'Sobe aí! Próxima parada: a lixeira.'],
    ['¡Agárrese firme!', '¡Suba! Próxima parada: la lixeira.'],
    ['Sobe, {n}! E segura firme, eh!', 'Cinto de segurança, {n}! Andiamo!']),
  anda: emTres(['Upa, upa!', 'Mais rápido!', 'Daqui eu vejo a tela toda!'],
    { luma: ['¡Más rápido! ¡Arriba, arriba!', '¡Guau! (orelhas no vento)'], picoca: ['¡Despacito, {n}!'] },
    ['Piano, {n}! Piano!']),
  desce: emTres(['Ufa... você tá comendo bem, hein?', 'Fim da linha!'],
    ['¡Fin de la línea!', 'Ufa... usted está comiendo bien, ¿eh?'],
    ['Ecco! Chegamos. Ninguém enjoou?', 'Ufa... tá comendo bem, {n}! Io fico feliz.']),
};

/** o fim de tarde do Popo e da Popi: ele chama, e depois os dois conversam (as falas são as da v1) */
export const POR_DO_SOL = {
  chama: ['Vem ver o pôr do sol comigo, {n}?', 'Olha só esse céu, {n}! Senta aqui.'], bombom: ['Trouxe um bombom pra você. Fui eu que fiz!'], prova: ['Obrigada, {n}! Tá uma delícia.', 'Que cheirinho de cacau, Popo! Hehe.'],
  conversa: lerConversas(`
popo: O céu tá da cor da sua jardineira.
popi: Olha as nuvens, parecem algodão-doce.

popo: Lembra do nosso primeiro passeio de moto?
popi: Lembro sim! Eu segurava o chapéu com as duas mãos.

popi: Hoje saíram doze bolos! A Vovó ia ficar orgulhosa.
popo: Você é a melhor confeiteira do mundo, benzinho.

popo: Olha lá, a primeira estrela!
popi: Essa primeira estrela é nossa!

popo: Que tal um passeio de moto no domingo?
popi: Já tô dentro! Do sidecar.

popi: Amanhã eu faço aquele pão que você gosta.
popo: E eu conserto aquele forno que tá rangendo.
`),
};

export const CHUVA = {
  molhou: emTres(['Ué. Tá chovendo só em mim?', 'Ei! Eu já tomei banho esse mês!'],
    ['¡¿Llueve sólo en mí?!', '¡Ay, no! ¡Baño sorpresa!'],
    ['Ma che?! Só em cima de mim?!']),
  traz: emTres(['Calma, {n}! Tem lugar pra dois!', 'Cheguei com o guarda-chuva, {n}!'],
    ['¡Venga, {n}! ¡Hay lugar para dos!', '¡Tranquilo todo, {n}! Traje paraguas.'],
    ['{N}! Vai pegar un resfriado! Vem aqui embaixo!']),
  agradece: emTres(['Você salvou o meu penteado, {n}.', 'Aqui embaixo é quentinho.'],
    ['¡Qué romántico, {n}! Digo, ¡qué seco!', 'Aquí abajo está calentito.'],
    ['Grazie, {n}! Que coração grande!']),
  arcoIris: emTres(['Olha, {n}! Um arco-íris!', 'Valeu a pena molhar o rabicó.'],
    ['¡Mire, {n}! ¡El arcoíris!', '¡Siete colores! ¡Y yo combino en todas!'],
    ['Guarda, {n}! Un arcobaleno! Che bello!'],
    { jaca: ['Olha, {n}! Um arco-íris!', 'No fim dele tem um caminho, {n}. Só não sei qual.'], lucia: ['Olha, {n}! Um arco-íris! Tamanho família!', 'Vou pôr no anúncio: hostel com vista pro arco-íris.'] }),
};
export const SONECA = {
  boceja: emTres(['Uaaaah... {n}, você também tá com sono?', 'Cinco minutinhos, {n}?'],
    ['Uaaaah... ¿una siestita, {n}?', '{N}... los ojitos se me cierran...'],
    ['Uaaah... un pisolino, {n}?']),
  topa: emTres(['Só se for agora...', 'Bocejo pega, sabia? Uaaah...'],
    ['Uaaah... eso se contagia...', 'Yo ya estoy dormida, {n}.'],
    ['Uaaah... ma só cinco minutos!']),
  sonha: emTres(['Não... essa abóbora é minha... zzz', 'Mais um pedaço... zzz', 'Cuidado com a lixeira... zzz'],
    { luma: ['Guau... el chinelo... zzz', 'Corre, pelotita, corre... zzz'], picoca: ['No... ese cappuccino es mío... zzz', 'Más brillo en el pompón... zzz'] },
    ['Mangia, mangia... zzz', 'Bota o casaco... zzz']),
  responde: emTres(['Então me dá metade... zzz', 'Pode ser com calda... zzz', 'Concordo plenamente... zzz'],
    ['La mitad para mí... zzz', 'Estoy de acuerdo... zzz'],
    ['Con queijo... zzz', 'Va bene... zzz']),
  acorda: emTres(['Hã?! Quem roncou?!', 'RÓNC! ...Ué. Fui eu?'],
    ['¡¿Eh?! ¡¿Quién roncó?!', '¡Ay! ¿Qué pasó?'],
    ['Ahn?! Queimou?! Ah, era sonho.']),
  culpa: emTres(['Foi você, {n}. A tela tremeu.', 'Eu que não fui. Eu ronco em outro tom.'],
    ['Fue usted, {n}. Se movieron los íconos.', 'Yo no ronco. Yo canto dormida.'],
    ['Foi você, {n}! Parecia una motocicletta!']),
};
export const PIQUENIQUE = {
  chama: emTres(['Trouxe a toalha xadrez, {n}! Piquenique!', 'Piquenique, {n}! Cuidado com as formigas.'],
    ['¡Picnic, {n}! ¡Traiga el hambre!', '¡{N}, a comer en el pasto!'],
    ['Piquenique, {n}! Io trouxe comida pra doze!']),
  fim: emTres(['Sobrou uma migalha. Quer dividir, {n}?', 'Ninguém levanta. A barriga não deixa.'],
    ['¡Qué rico todo, {n}! ¿Y el postre?', 'No me puedo mover. Qué felicidad.'],
    ['Só isso, {n}? Ma ninguém repetiu!', 'Ecco. Agora descansa, senão faz mal.']),
};
