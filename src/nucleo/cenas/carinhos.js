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
