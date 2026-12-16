// As falas das cenas de três ou mais.
import { emTres } from '../linguas.js';

/** quem puxa a cena chama os outros */
export const RODA = emTres(['Gente! Chega mais!', 'Reunião da família! Todo mundo aqui!'],
  ['¡Gente! ¡Vengan todos!', '¡Reunión de familia!'],
  ['Famiglia! Tutti aqui!', 'Vieni qua, todo mundo! Já lavaram a mão?'],
  { jaca: ['Gente! Chega mais! Eu tô aqui!', 'Todo mundo aqui! Assim ninguém se perde.'], lucia: ['Assembleia do Nano Hostel! Todo mundo aqui!', 'Gigantes! Reunião! Cuidado onde pisam!'] });
/** o recado vai de um para o outro, e chega torto */
export const TELEFONE = {
  chama: emTres(['Telefone sem fio! Passa adiante!'], ['¡Teléfono descompuesto! ¡Pásela!'], ['Telefone sem fio! Ma fala baixinho!']),
  comeco: emTres(['Não foi NADA disso que eu falei!', 'Como é que chegou nisso?!'], ['¡Yo no dije eso! ¡Jajaja!', '¡Pero qué orejas!'], ['Ma non foi isso! Hahaha!']),
};
/** `sai` e `chega` vêm nas LINGUAS (linguas.js), porque qualquer um pode ser o primeiro ou o último da fila */
export const RECADOS_DO_TELEFONE = {
  conversa: [
    { sai: ['O Ed plantou uma abóbora.', 'El Ed plantó una abóbora.', 'O Ed plantou una abóbora.'], passa: ['O Ed jantou uma abóbora.', 'O Ed namorou uma abóbora.'],
      chega: ['O ED CASOU COM UMA ABÓBORA?!', '¡¿EL ED SE CASÓ CON UNA ABÓBORA?!', 'O ED CASOU CON UNA ABÓBORA?! E NON ME CHAMOU?!'] },
    { sai: ['Amanhã tem bolo da Popi.', 'Mañana hay pastel de la Popi.', 'Amanhã tem bolo da Popi.'], passa: ['Amanhã tem boi na pia.', 'A maçã tem bota e pia.'],
      chega: ['O BOI TÁ DE BOTA NA PIA!', '¡EL BUEY ESTÁ DE BOTAS EN LA PILETA!', 'O BOI TÁ DE BOTA NA MINHA PIA?!'] },
    { sai: ['O Beto baixou o preço.', 'El Beto bajó el precio.', 'O Beto baixou o preço.'], passa: ['O Beto achou um terço.', 'O Beto mora num berço.'],
      chega: ['O BETO AINDA DORME NO BERÇO!', '¡EL BETO TODAVÍA DUERME EN LA CUNA!', 'O BETO DORME NO BERÇO! CHE CARINO!'] },
    { sai: ['O Milton pousou na horta.', 'El Milton aterrizó en la huerta.', 'O Milton pousou na horta.'], passa: ['O Milton bateu na porta.', 'O Milton comeu a torta.'],
      chega: ['CADÊ A MINHA TORTA, MILTON?!', '¡¿DÓNDE ESTÁ MI TORTA, MILTON?!', 'MILTON! QUEM COMEU A TORTA?!'] },
    { sai: ['A Luma quer um biscoito.', 'La Luma quiere un biscoito.', 'A Luma quer un biscoito.'], passa: ['A Luma tem dezoito.', 'A lua tem dezoito.'],
      chega: ['A LUA FEZ DEZOITO ANOS!', '¡LA LUNA CUMPLIÓ DIECIOCHO!', 'A LUA FEZ DEZOITO ANOS! AUGURI!'] },
    { sai: ['A pessoa salvou o arquivo.', 'La persona guardó el archivo.', 'A pessoa salvou o arquivo.'], passa: ['A pessoa lavou o arquivo.', 'A pessoa levou um quibe.'],
      chega: ['TEM QUIBE?! ONDE?!', '¡¿HAY QUIBE?! ¡¿DÓNDE?!', 'TEM QUIBE?! E NINGUÉM ME AJUDOU A FRITAR?!'] },
  ],
  // no meio da fila, elas passam o recado do jeito delas
  luma: ['Psst... ¡guau! (repetiu tudo, só que latindo)'], picoca: ['Psst... dicen por ahí que... (conta do jeito dela)'], picolla: ['Psst... a nonna contou che... (aumentou un pouco)'],
};
export const CIRANDA = {
  chama: emTres(['Ciranda! Todo mundo de mão dada!', 'Faz a roda, gente!'], ['¡A la ronda! ¡Dense las patitas!'], ['Giro giro tondo! Tutti de mão dada!']),
  canta: emTres(['♪ Ciranda, cirandinha... ♪', '♪ Vamos todos cirandar! ♪', '♪ Vamos dar a meia-volta... ♪', '♪ Volta e meia vamos dar! ♪'],
    ['♪ A la rueda, rueda... ♪', '♪ ¡De pan y canela! ♪'], ['♪ Giro giro tondo... ♪', '♪ Casca il mondo! ♪']),
  caiu: emTres(['Todo mundo no chão!', 'Quem puxou?! Hahaha!'], ['¡Todos al suelo!', '¡Jajaja! ¡Qué desastre!'], ['Tutti giù per terra!']),
};
export const TRENZINHO = {
  chama: emTres(['Trenzinho! Segura na cintura!', 'Piuííí! Embarque imediato!'], ['¡El trencito! ¡Piuííí!'], ['Il trenino! Segura firme, eh!']),
  anda: emTres(['Piuííí!', 'Tchu-tchu-tchu!', 'Café com pão, café com pão!', 'Olha a curva!'], ['¡Piuííí!', '¡Chu-chu-chu!', '¡Cuidado, curva!'], ['Ciuf ciuf!', 'Piano na curva!']),
  fim: emTres(['Estação final! Cuidado com o vão.', 'Fim da linha! Quem tá com o bilhete?'], ['¡Última estación! ¡Todos abajo!'], ['Capolinea! Ninguém esqueceu nada?']),
};
export const BATATA = {
  chama: emTres(['Batata quente! Passa logo!', 'Saiu do forno agora! Segura!'], ['¡Papa caliente! ¡Agarre!'], ['Batata quente! Ma non queima a mão, eh!']),
  passa: emTres(['Ai!', 'Quente!', 'Toma!', 'Ui, ui, ui!'], ['¡Ay!', '¡Quema!', '¡Tome!'], ['Ai, ai!', 'Scotta!', 'Toma!']),
  queimou: emTres(['Queimou! Queimou!', 'Ficou com você!'], ['¡Quemó! ¡Se quemó!'], ['Bruciata! Queimou!']),
  ficou: emTres(['Bom, já que é minha... nhoc!', 'Alguém trouxe manteiga?'], ['Ñam. ¿Perdí? Yo gané una papa.'], ['Batata non se joga fora! Nhoc!']),
};
