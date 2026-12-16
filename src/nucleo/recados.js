// Os recados que eles escrevem nos aplicativos de mentira (src/tela/apps.js desenha cada `tipo`). São só de brincadeira:
// o título e o texto têm sempre cara de porquinho, para ninguém confundir com um programa ou um aviso de verdade.

/** um porquinho desenhado a lápis, com a cabeça em (x, y) e de raio r */
const porquinho = (x, y, r, roupa) => [
  { d: `M${x - r} ${y} a${r} ${r * 0.94} 0 1 0 ${2 * r} 0 a${r} ${r * 0.94} 0 1 0 ${-2 * r} 0`, cor: '#e89a86' },
  { d: `M${x - r * 0.8} ${y - r * 0.6} l${-r * 0.1} ${-r * 0.7} l${r * 0.55} ${r * 0.35} M${x + r * 0.8} ${y - r * 0.6} l${r * 0.1} ${-r * 0.7} l${-r * 0.55} ${r * 0.35}`, cor: '#e89a86' },
  { d: `M${x - r * 0.4} ${y + r * 0.2} a${r * 0.4} ${r * 0.28} 0 1 0 ${r * 0.8} 0 a${r * 0.4} ${r * 0.28} 0 1 0 ${-r * 0.8} 0 M${x - r * 0.12} ${y + r * 0.15} v${r * 0.12} M${x + r * 0.12} ${y + r * 0.15} v${r * 0.12}`, cor: '#e0408a' },
  { d: `M${x - r * 0.45} ${y - r * 0.2} v${r * 0.1} M${x + r * 0.45} ${y - r * 0.2} v${r * 0.1}`, cor: '#3b2a20', grosso: 4 },
  { d: `M${x - r * 0.6} ${y + r * 0.85} q${-r * 0.5} ${r * 1.3} ${r * 0.1} ${r * 1.5} h${r} q${r * 0.6} ${-r * 0.2} ${r * 0.1} ${-r * 1.5} M${x - r * 0.3} ${y + r * 2.35} v${r * 0.35} M${x + r * 0.3} ${y + r * 2.35} v${r * 0.35}`, cor: roupa },
];
const patinha = (x, y) => [{ d: `M${x} ${y} a9 7 0 1 0 18 0 a9 7 0 1 0 -18 0 M${x - 2} ${y - 12} v3 M${x + 5} ${y - 17} v3 M${x + 13} ${y - 17} v3 M${x + 20} ${y - 12} v3`, cor: '#b5622a', grosso: 5 }];

// Cada botão de um `aviso` manda o dono fazer uma rotina de comportamentos.js (um teste confere os nomes).
export const RECADOS = {
  ed: [
    { tipo: 'notas', titulo: 'recado do ed.txt', texto: 'Oi! Aqui é o Ed.\n\nHoje eu reguei a horta,\na lixeira e o seu ícone de música.\n\nO ícone não cresceu.\nAmanhã eu tento de novo.' },
    { tipo: 'notas', titulo: 'diário da horta.txt', texto: 'Dia 1: plantei.\nDia 2: nada.\nDia 3: nada.\nDia 4: lembrei de regar.\nDia 5: AOOOOA!' },
    { tipo: 'notas', titulo: 'lembrete.txt', texto: 'Planta precisa de:\n[x] água\n[x] sol\n[x] descanso\n\nGente também.\nJá bebeu água hoje?' },
    { tipo: 'planilha', titulo: 'safra.porco', linhas: [['Cultura', 'Plantei', 'Comi'], ['Abóbora', '4', '3'], ['Cenoura', '12', '12'], ['Morango', '20', '31']] },
  ],
  hud: [
    { tipo: 'desenho', titulo: 'eu e o ed.desenho', tracos: [{ d: 'M8 148 q60 -14 130 -4 t134 -2', cor: '#5aa04a', grosso: 5 }, { d: 'M236 30 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M251 6 v-4 M251 54 v6 M226 30 h-6 M276 30 h4', cor: '#f0a020', grosso: 4 }, ...porquinho(90, 62, 30, '#e0b020'), ...porquinho(185, 92, 19, '#e0b020')], legenda: 'o grande é o ed. o bonito sou eu' },
    { tipo: 'terminal', titulo: 'hud@joli', comandos: [['ajudar --muito', 'ajudando...\najudando...'], ['sudo soneca', 'hud não está na lista de adultos.\nEste incidente será contado pro Ed.'], ['soneca', 'zzz']] },
    { tipo: 'notas', titulo: 'MEU CURRICULO.txt', texto: 'NOME: Hud\nIDADE: pequeno\n\nEXPERIÊNCIA:\n- ajudar\n- correr\n- ajudar correndo\n\nPRETENSÃO: 1 mesada' },
  ],
  milton: [
    { tipo: 'radar', titulo: 'torre de controle', texto: 'PIG-MTP na escuta.\nVisibilidade: 3 janelas.\nVento: do ventilador.\nPouso autorizado na barra de tarefas. Câmbio!' },
    { tipo: 'notas', titulo: 'diário de bordo.txt', texto: 'DIÁRIO DE BORDO\n\n08h00  decolagem\n08h01  lanche\n08h02  turbulência (era eu)\n08h03  outro lanche\n08h04  pouso perfeito\n\nMilton na área!' },
    { tipo: 'aviso', titulo: 'Aviso aos passageiros', texto: 'O próximo voo sai em 5 minutos.\nOu quando eu acabar o lanche.', botoes: [['Embarcar', 'aviao'], ['Mandar mais lanche', 'lanche']] },
  ],
  beto: [
    { tipo: 'planilha', titulo: 'joli market.porco', linhas: [['Produto', 'Preço', 'Pra você'], ['Tomate', 'R$ 12', 'R$ 12'], ['Ovo', 'R$ 15', 'R$ 15'], ['Conselho', 'grátis', 'R$ 2']] },
    { tipo: 'conversa', titulo: 'Beto e Jaca', falas: [['Jaca', 'Beto, o caminhão não pega.'], ['Beto', 'Já tentou virar a chave?'], ['Jaca', 'Que chave?'], ['Beto', 'Tô indo aí.']] },
    { tipo: 'aviso', titulo: 'Promoção do Joli Market', texto: 'Parabéns, {v}!\nVocê é o visitante número 3 de hoje.', botoes: [['Quero a entrega', 'entrega'], ['Fica com o troco', 'carinho']] },
  ],
  jaca: [
    { tipo: 'notas', titulo: 'como voltar pra casa.txt', texto: 'COMO VOLTAR PRA CASA\n\n1. Sair pela porteira\n2. Virar na árvore\n3. Não, na outra árvore\n4. Ligar pro Beto\n\nObs.: levar lanche.' },
    { tipo: 'conversa', titulo: 'Jaca e Beto', falas: [['Jaca', 'Sócio, achei a chave!'], ['Beto', 'Boa! Onde tava?'], ['Jaca', 'No caminhão. Ligada.'], ['Beto', 'E o caminhão?'], ['Jaca', 'Já te ligo.']] },
    { tipo: 'planilha', titulo: 'entregas.jacare', linhas: [['Entrega', 'Chegou', 'Onde'], ['Ovos', 'todos', 'na galinha'], ['Café', 'quente', 'na Luma'], ['Bombons', 'alguns', 'em mim']] },
    { tipo: 'aviso', titulo: 'Recalculando a rota', texto: 'Você chegou ao seu destino.\nSe não chegou, chega já.', botoes: [['Por ali!', 'perdido'], ['Trouxe presente?', 'presente']] },
    { tipo: 'painel', titulo: 'Painel do Joli Market', numeros: [['Entregas', '12'], ['No prazo', '3'], ['Com laço', '12']], barras: [['seg', 35], ['ter', 55], ['qua', 45], ['qui', 80], ['sex', 100]], legenda: 'Abraços por dia. Sexta tem promoção.' },
    { tipo: 'painel', titulo: 'Onde foram os bombons?', numeros: [['Saíram', '20'], ['Chegaram', '6'], ['Suspeitos', '1']], barras: [['Jaca', 100], ['Dani', 30], ['Beto', 15], ['buraco', 5]], legenda: 'Os dados não mentem. Desculpa, sócio.' },
    { tipo: 'planilha', titulo: 'caminhos.jacare', linhas: [['Caminho', 'Vezes', 'Cheguei?'], ['Reto', '4', 'no lago'], ['Atalho', '9', 'no lago'], ['=SOMA(B2:B3)', '13', 'molhado']] },
    { tipo: 'terminal', titulo: 'jaca@joli', comandos: [['python caminho.py --ate casa', 'CasaNotFoundError:\na casa tava aqui ontem'], ['python caminho.py --com-calma', 'recalculando...\nrecalculando...\nchegou! (no lago)']] },
    { tipo: 'terminal', titulo: 'jaca@joli', comandos: [['python', 'Python 3, de três vagões'], ['"piuí" * 3', "'piuípiuípiuí'"], ['import amigos', 'Beto: ok\n{v}: ok']] },
  ],
  pelucio: [
    { tipo: 'aviso', titulo: 'Nível de café baixo', texto: 'Restam 4% de café.\nConecte uma caneca.', botoes: [['Aceitar um café', 'cafe'], ['Tirar uma soneca', 'nanar']] },
    { tipo: 'conversa', titulo: 'Joli Coffee', falas: [['Picoça', 'Pelúcio, ¿está durmiendo direito?'], ['Pelúcio', 'Tô, mana!'], ['Picoça', 'Son las 3 de la mañana.'], ['Pelúcio', 'Descafeinado, mana. Juro.']] },
    { tipo: 'terminal', titulo: 'cafeteira', comandos: [['café --coado --forte', 'moendo os grãos...\nesquentando a água...\npronto: 1 xícara'], ['café --de-novo', '{v}... é a quinta.']] },
  ],
  patrinho: [
    { tipo: 'site', titulo: 'Joli Bistrô', endereco: 'joli://bistro/receita-do-dia', chamada: 'Pausa ao forno', texto: 'Rendimento: 1 pessoa\n\n1. Levante da cadeira.\n2. Estique os braços até dourar.\n3. Regue com um copo d\'água.\n4. Sirva-se de 5 minutos.\n\nDica do chef: não pule a etapa 1.' },
    { tipo: 'planilha', titulo: 'cardápio.porco', linhas: [['Prato', 'Nota', 'Quem deu'], ['Risoto de trufa', '10', 'Eu'], ['Sopa de ontem', '9', 'Eu'], ['Trufa pura', '11', 'Meu focinho']] },
    { tipo: 'notas', titulo: 'crítica gastronômica.txt', texto: 'Provei o seu papel de parede.\n\nTextura: lisa.\nTempero: faltou.\nNota: 2 focinhos de 5.\n\nVolto para a sobremesa.' },
  ],
  maurinho: [
    { tipo: 'planta', titulo: 'reforma da sua tela', tracos: [{ d: 'M20 20 H262 V142 H20 Z', grosso: 3 }, { d: 'M20 34 H262' }, { d: 'M96 34 V142 M96 92 H180 V142 M180 34 V70' }, { d: 'M180 92 a22 22 0 0 1 22 -22 V92' }, { texto: 'horta', x: 40, y: 94 }, { texto: 'varanda', x: 112, y: 68 }, { texto: 'rede', x: 124, y: 122 }, { texto: 'ícones', x: 208, y: 118 }, { d: 'M20 156 H262 M20 151 v10 M262 151 v10' }], legenda: 'Escala: 1 pixel para 1 porquinho' },
    { tipo: 'aviso', titulo: 'Vistoria da obra', texto: 'Encontrei 3 ícones fora do prumo.\nPosso derrubar uma parede?', botoes: [['Pode medir', 'medir'], ['Parede não', 'pular']] },
    { tipo: 'notas', titulo: 'laudo.txt', texto: 'LAUDO TÉCNICO\n\nJanelas: muitas.\nPortas: nenhuma.\nComo é que vocês saem daí?\n\nAss.: Maurinho, arquiteto' },
  ],
  picoca: [
    { tipo: 'notas', titulo: 'mi museo.txt', texto: 'MUSEO DE LA FAMILIA\n\n1. El primer regador de Ed\n2. Una rueda del teco-teco\n3. El chinelo que Luma no comió\n\nEntrada: 1 cappuccino.' },
    { tipo: 'aviso', titulo: 'Joli Coffee informa', texto: '¿Cappuccino con corazoncito\no con más corazoncito?', botoes: [['Com coraçãozinho', 'cafe'], ['Prefiro os pulinhos', 'pulinhos']] },
    { tipo: 'conversa', titulo: 'Picoça e Picolla', falas: [['Picoça', '¿Quién agarró mi collar?'], ['Picolla', 'Esse é o meu, sorella. É igual.'], ['Picoça', 'El mío es más lindo.'], ['Picolla', 'É IGUAL!']] },
  ],
  picolla: [
    { tipo: 'notas', titulo: 'receita secreta.txt', texto: 'MACARRONADA DA PICOLLA\n\n1 kg de macarrão\n1 panelão de molho\nqueijo até dizer basta\n\nServe 6 bambini.\nOu 1 Dani.' },
    { tipo: 'planilha', titulo: 'bambini.porco', linhas: [['Bambino', 'Comeu', 'Casaco'], ['Hud', '2 vezes', 'fugiu'], ['Dani', '9 vezes', 'non serve'], ['Luma', '1 chinelo', 'tem pelo']] },
    { tipo: 'conversa', titulo: 'Os pequenos', falas: [['Picolla', 'Quem deixou a verdura no prato?'], ['Hud', 'o dani'], ['Dani', 'Eu nunca deixei nada no prato.'], ['Picolla', 'Hud.']] },
    { tipo: 'aviso', titulo: 'Barriga vazia encontrada', texto: 'Foi vista nesta cadeira.\nMangia?', botoes: [['Quero macarronada', 'macarronada'], ['Já comi, juro', 'cuidar']] },
  ],
  dani: [
    { tipo: 'notas', titulo: 'lista de compras.txt', texto: 'LISTA DE COMPRAS\n\n[x] melancia\n[x] outra melancia\n[ ] uma melancia pro Ed\n[x] a melancia do Ed\n\nDesculpa, Ed.' },
    { tipo: 'aviso', titulo: 'Barriga quase vazia', texto: 'Restam 2% de almoço.\nO Dani pode parar a qualquer momento.', botoes: [['Dar um lanche', 'lanche'], ['Trazer a melancia', 'melancia']] },
    { tipo: 'desenho', titulo: 'eu.desenho', tracos: [...porquinho(105, 78, 46, '#a98ad6'), ...porquinho(226, 104, 17, '#e0b020')], legenda: 'eu e o hud. eu não coube na folha' },
  ],
  kevin: [
    { tipo: 'notas', titulo: 'nao leia.txt', texto: 'EU DISSE PRA NÃO LER\n\nJá que leu:\nolha devagar\npra trás da cadeira.\n\n...\n\nBU!\n\nKevin' },
    { tipo: 'planilha', titulo: 'placar dos sustos.porco', linhas: [['Quem', 'Pulou', 'Gritou'], ['Ed', '14', '14'], ['Hud', '9', 'de alegria'], ['Dani', '1', 'rachou o chão']] },
    { tipo: 'aviso', titulo: 'Assombração encontrada', texto: 'Um fantasma muito rosa\nfoi visto nesta tela.', botoes: [['Que medo!', 'assombrar'], ['Kevin, é você?', 'assustar']] },
  ],
  popo: [
    { tipo: 'planilha', titulo: 'oficina.porco', linhas: [['Serviço', 'Preço', 'Tempo'], ['Pneu', '1 abraço', '1 minuto'], ['Buzina', '2 abraços', 'bibi'], ['Barulhinho', 'R$ 3', 'era o Kevin']] },
    { tipo: 'aviso', titulo: 'Luz do painel acesa', texto: 'A motinha quer passear.\nTem um lugar no sidecar.', botoes: [['Bora passear', 'moto'], ['Prefiro um bombom', 'bombom']] },
    { tipo: 'conversa', titulo: 'Popo e Popi', falas: [['Popo', 'Benzinho, o que tem de janta?'], ['Popi', 'Cadê os doze bombons do pedido?'], ['Popo', 'Que doze?'], ['Popi', 'Salada. Tem salada.']] },
  ],
  popi: [
    { tipo: 'notas', titulo: 'caderninho de receitas.txt', texto: 'BOLO DE FUBÁ DA VOVÓ\n\n2 xícaras de fubá\n3 ovos\n1 segredinho\n\nAssar até o Dani\naparecer na janela.' },
    { tipo: 'planilha', titulo: 'encomendas.porco', linhas: [['Quem', 'Pediu', 'Levou'], ['Dani', '1 bolo', '5 bolos'], ['Luma', '1 biscoito', 'o pote'], ['Lúcia', '1 migalha', '1 migalha']] },
    { tipo: 'aviso', titulo: 'Forno quente', texto: 'A massa tá pronta.\nQuer um bolo?', botoes: [['Quero!', 'assar'], ['Só um carinho', 'carinho']] },
  ],
  lucia: [
    { tipo: 'site', titulo: 'Nano Hostel', endereco: 'joli://nano-hostel/reservas', chamada: 'Durma atrás da lixeira', texto: '★★★★★ "A minha mala de caixa de fósforo coube!"\n\n- Café da manhã: 1 migalha\n- Piscina de tampinha\n- Nano Metrô na porta\n\nGigantes, só no quintal.' },
    { tipo: 'aviso', titulo: 'Missão NANO', texto: 'Foguete: garrafa PET.\nCombustível: coragem.\nPosso lançar daqui?', botoes: [['Pode lançar!', 'foguete'], ['E o aluguel?', 'aluguel']] },
    { tipo: 'conversa', titulo: 'Lúcia e Ed', falas: [['Lúcia', 'E aí, tomada, achou o envelope?'], ['Ed', 'Achei! Tinha R$ 3 e uma migalha.'], ['Lúcia', 'A migalha é gorjeta.']] },
    { tipo: 'notas', titulo: 'vistoria.txt', texto: 'VISTORIA DA TELA\n\nÍcones: muitos.\nPoeira: um pouco.\nGigantes: 1, na cadeira.\n\nNota: oito e meio.\nAss.: a comandante' },
  ],
  luma: [
    { tipo: 'notas', titulo: 'mi diario.txt', texto: 'Querido diario:\n\nhoy comí un chinelo.\nEd no sabe.\n\npelotita pelotita pelotitaaaaaaa\n\nguau.' },
    { tipo: 'desenho', titulo: 'patinhas.desenho', tracos: [...patinha(40, 120), ...patinha(90, 90), ...patinha(140, 112), ...patinha(190, 74), ...patinha(232, 100)], legenda: 'mis patitas. soy una artista' },
    { tipo: 'conversa', titulo: 'Luma e Ed', falas: [['Ed', 'Luma, cadê o meu chinelo?'], ['Luma', 'qué chinelo'], ['Ed', 'Luma.'], ['Luma', 'está en un lugar mejor']] },
  ],
};

/** o que se lê na faixa que o teco-teco do Milton puxa */
export const FAIXAS = ['MILTON NA ÁREA!', 'BEBA ÁGUA. CÂMBIO!', 'JOLI MARKET: LEVE 3, PAGUE 3', 'OLHA PRA CIMA! OI!', 'PAUSA PRO CAFÉ?'];

// Os de quem é chamado de mamãe ou de papai (mamae-papai.js). Os botões são a resposta da pessoa, em português.
export const DO_FAVORITO = { tipo: 'aviso', titulo: 'Pesquisa rápida', texto: 'Mamãe, quem é\no seu filho favorito?', botoes: [['Você, claro!', 'carinho'], ['Amo todos igual', 'truque']] };
export const DO_FAVORITO_PORTUNHOL = { tipo: 'aviso', titulo: 'Encuesta rapidita', texto: 'Mami, ¿quién es\nsu hija favorita?', botoes: [['Você, claro!', 'carinho'], ['Amo todos igual', 'truque']] };
const DA_VERSAO = {
  portugues: { titulo: 'Novidade na fazenda', texto: 'Saiu a versão {}!\nQuer baixar?' },
  portunhol: { titulo: 'Novedad en la granja', texto: '¡Salió la versión {}!\n¿Quiere bajarla?' },
  italiano: { titulo: 'Novidade, bambini!', texto: 'Saiu a versão {}!\nVuoi baixar?' },
};
/** o aviso de versão nova, na língua de quem traz; os botões são a fala da pessoa, em português */
export function avisoDaVersao(lingua, versao) {
  const { titulo, texto } = DA_VERSAO[lingua];
  return { tipo: 'aviso', titulo, texto: texto.replace('{}', versao), botoes: [['Baixar', 'baixar'], ['Agora não', 'depois']] };
}
export const DO_FAVORITO_ITALIANO = { tipo: 'aviso', titulo: 'Só una perguntinha', texto: 'Mamma, quem é\na sua filha favorita?', botoes: [['Você, claro!', 'carinho'], ['Amo todos igual', 'truque']] };
export const DA_MESADA = { tipo: 'aviso', titulo: 'Pedido de mesada', texto: 'Papai, quero um aumento.\nMotivo: motivos.', botoes: [['Aprovado!', 'carinho'], ['Vamos ver...', 'truque']] };
export const DA_MESADA_PORTUNHOL = { tipo: 'aviso', titulo: 'Pedido de mesada', texto: 'Papi, quiero un aumento.\nEn biscoitos, por favor.', botoes: [['Aprovado!', 'carinho'], ['Vamos ver...', 'truque']] };
export const DA_MESADA_ITALIANO = { tipo: 'aviso', titulo: 'Pedido de mesada', texto: 'Papà, os bambini precisam\nde casaco novo. E io, de panela.', botoes: [['Aprovado!', 'carinho'], ['Vamos ver...', 'truque']] };
const coracao = (x, y) => ({ d: `M${x} ${y + 18} C${x - 30} ${y - 4} ${x - 12} ${y - 22} ${x} ${y - 6} C${x + 12} ${y - 22} ${x + 30} ${y - 4} ${x} ${y + 18}`, cor: '#e0408a', grosso: 4 });
export const desenhoDoHud = (legenda, roupa) => ({ tipo: 'desenho', titulo: 'nos dois.desenho', tracos: [{ d: 'M8 148 q60 -14 130 -4 t134 -2', cor: '#5aa04a', grosso: 5 }, ...porquinho(84, 58, 32, roupa), ...porquinho(196, 94, 18, '#e0b020'), coracao(142, 52)], legenda });
