// As falas das cenas em que eles só falam (o que eles conversam está em ../conversas/).
import { emTres } from '../linguas.js';

export const COCHICHO = {
  fala: emTres(['Psst... psst psst psst.', 'Psst! Olha lá quem tá na frente da tela...'],
    ['Psst... psst psst, ¿sabía?', 'Psst... mire quién está en frente de la pantalla...'],
    ['Psst... io acho que a pessoa non almoçou.', 'Psst... psst psst, capisce?']),
  ouve: emTres(['Não acredito!', 'E a pessoa sabe disso?!', 'Hihihi! Jura?'],
    ['¡No le creo!', '¡Jijiji! ¿En serio?'],
    ['Ma non me diga!', 'Madonna! E depois?']),
  fim: emTres(['Nada não! Pode trabalhar.', 'A gente? Falando? Imagina!'],
    ['¡Nada, nada! Puede trabajar.', '¿Nosotros? ¿Hablando? ¡Imagina!'],
    ['Niente, niente! Pode trabalhar.', 'A gente tava falando do almoço. Só isso.']),
};
