# Joli Desktop

Os porquinhos da Joli Farm (`../joli-farm`) na área de trabalho, no estilo do Desktop Goose. Uma janela transparente do tamanho da tela mostra quem está de visita; o clique fora deles passa para a janela de baixo. Roda no Ubuntu (GNOME com Wayland, pelo XWayland) e no Windows. O CI só confere que ele instala, abre e alguém entra; o mouse se testa à mão, e no Windows funcionou (dezembro de 2026). O que dá para fazer com eles está no `README.md`.

Glossário: **ator** é quem anda pela tela; **comportamento** é o que um ator faz agora (um gerador); **cena** é um comportamento de dois ou mais, e quem fica nela se diz que está na **roda**; **truque** é a gracinha que só um faz; **folha** é o que fica na tela e se arrasta (bilhete, aplicativo de mentira, foto); **palco** é o chão que cobre a tela, medido em ladrilhos da fazenda (140 pixels); **área** é um retângulo da janela em que o clique pega.

## Stack

| Peça | O quê |
|---|---|
| Ferramentas | Node pelo mise (`mise.toml`) |
| Janela | Electron 45, sem build: a página carrega os módulos de `src/` direto |
| 3D | three.js 0.187, com a luz da r128 copiada da Joli Farm |
| Testes | `node --test`, sem tela |
| Instaladores | electron-builder: `.deb` e NSIS |
| CI | GitHub Actions, com o git-cliff para a versão e as notas |

## Estrutura

```
src/principal/   o processo principal: a janela, a bandeja e a área do clique (entrada-x11.js fala com o servidor X)
src/nucleo/      puro, sem DOM nem three.js, com teste: quem existe, o que diz, quando vem, o motor dos comportamentos;
                 voce.js escolhe cada fala (a língua de quem fala e como ele chama a pessoa)
  entre-eles.js  as regras das cenas: quem pode, com quantos e com que peso
  cenas/         as falas das cenas
  conversas/     as conversas prontas: de cada dupla, e as que servem para qualquer dupla ou trio
src/tela/        a página: tela.js (o mouse, o menu e o laço), vida.js (quem está na tela e o que resolve fazer; roda sem
                 tela), palco.js, chao.js, atores.js, passos.js (andar, falar, esperar, pôr coisas no chão),
                 comportamentos.js, truques.js, popo-popi-lucia.js (as manias dos três), jaca.js (as dele), folhas.js, apps.js, lama.js (poça,
                 gotas e sujeira), objetos.js (o que eles trazem, usam e comem), aderecos.js (o que só aparece nos truques
                 e nas cenas), trajes.js, modelo-*.js; nome.html é a janelinha do nome
  cenas/         o que acontece em cada cena, em arquivos de mesmo nome que os das falas
src/joli-farm/   cópias da Joli Farm, sem mudança (de que versão, em "As cópias da Joli Farm")
tests/           node --test; ajuda/casa.js monta a casa sem tela, com o relógio na mão
instalador/      o ícone dos instaladores; o resto da receita está em electron-builder.yml
```

## As cópias da Joli Farm

- Os arquivos são do commit `d78a605` da Joli Farm (2 de dezembro de 2026), menos `render/lucia.js`, que é do `1fb394b` (dia 9). Copiou de novo, troque o commit aqui.
- ⚠️ A Joli Farm é um repositório privado, e este é público: copie só o desenho que for usar. Os arquivos de lá cresceram, e copiados inteiros publicariam a fazenda toda, além de puxar outros (`modelos.js` importa as quadras; `personagens.js`, o som).
- ⚠️ Antes de copiar ou de trazer alguém novo, atualize o clone com `git pull`. A Lúcia foi redesenhada lá em 4 de dezembro e entrou aqui com o desenho velho, porque o clone estava atrasado.

## Como um comportamento funciona

É um gerador: cada `yield` espera o próximo quadro e devolve o `dt` em segundos (`src/nucleo/roteiro.js`). `mandar(ator, nome)` larga o de antes e começa outro, a qualquer momento: a pessoa pode pegar o porquinho no meio de qualquer coisa.

- ⚠️ O que o comportamento põe na tela ou na mão de alguém sai num `finally`. Sem isso, a abóbora (ou o balde, ou a pose) fica para sempre quando ele é interrompido.
- ⚠️ Fala só com `diz` ou `dizer`, que esperam a anterior sair. Com `papel.falar` direto uma apaga a outra no meio da leitura; use só quando a cena precisa cortar.
- O que se põe no chão com `posta(objeto, x, z)`, nos truques e nas cenas, já sai sozinho, acabe como acabar.
- `tomba` inclina o ator, `suspenso` deixa a altura dele (`alt`) por conta da cena, sem gravidade nem trombada, e `teto` empurra o balão para cima do que ele segura no alto. Quem larga um ator zera os três (`endireitar`).
- Ir montado é `pegarCarona(x)`, e `x` é um ator ou qualquer coisa com `pos`, `ang`, `alt`, `fase` e `assento` (a `Moto` tem dois: ela e o `sidecar`).
- Quem não é irmão entra em `DE_FORA` (`familia.js`): os outros o chamam pelo nome, e ele nunca diz mamãe nem papai (`eFilho`).
- Personagem novo entra em `FAMILIA` e em `IDADES` e precisa das listas de fala, dos recados e de três conversas com cada um dos outros. Os testes dizem o que falta.

## Como acrescentar

- ⚠️ O nome vale para tudo: cena, truque e comportamento dividem a mesma lista, e dois com o mesmo nome dão erro ao abrir.

**Uma cena:**

1. A regra, em `src/nucleo/entre-eles.js`: uma linha em `A_DOIS` (`peso` e, se não for para todos, `serve(a, b)`; a Luma não tem mãos) ou em `EM_GRUPO` (`peso`, `min` e `max`, contando quem chama).
2. As falas, em `src/nucleo/cenas/`, com `emTres(português, portunhol, italiano)`. Fala que é só de uma pessoa fica sob a chave dela (`CENOURA.luma.rouba`): é por ali que os testes sabem em que língua ela tem de estar.
3. O que acontece, em `src/tela/cenas/`, no arquivo de mesmo nome: `cena('nome', function* (p, q, posta) { … })` ou `grupo('nome', function* (roda, posta) { … })`. `p` conduz e os outros ficam por conta dele; a cena já larga todos no fim e para tudo se a pessoa pegar um deles.

O sorteio e os testes a acham sozinhos. Os pesos só dizem **qual** cena: somadas, elas valem sempre o mesmo contra as manias de cada um (`TODAS_JUNTAS`), e uma a mais não tira tempo da horta nem do café.

**Uma conversa:** um bloco em `src/nucleo/conversas/`, no arquivo da dupla, separado dos outros por uma linha em branco. Uma dupla tem três ou mais, e os gestos são uma pose, um pulo ou um sinal que sobe da cabeça:

```
ed: Kevin, cadê o lençol do varal?
kevin [pulo ♥]: Que lençol?
```

Com três nomes no bloco, ela é de trio (`em-trio.js`): a conversa de roda prefere chamar quem tem uma escrita com quem começou. As que servem para qualquer um ficam em `qualquer-dupla.js` e `qualquer-trio.js`, nas três línguas, e não podem supor que são irmãos.

**Um truque:** mais um gerador na lista do artista, em `TRUQUES` (`src/tela/truques.js`). Ele devolve `false` se deu errado, e aí a fala é a de `TRUQUE.erra`. Quem tem mais de um sorteia.

Para ver: `joli.mandar('ed', 'gangorra', 'hud')`, `joli.mandar('ed', 'ciranda', ['hud', 'luma', 'beto'])` ou `joli.mandar('ed', 'truque')`, no console.

## Como uma fala é escolhida

`diz` e `dizer` recebem a **lista**, e não o texto: `Boca.escolher` (`voce.js`) troca a lista pela versão na língua de quem fala (`linguas.js`: portunhol da Luma e da Picoça, sotaque italiano da Picolla) e mistura as falas de mamãe, papai ou nome (`mamae-papai.js`).

- ⚠️ As trocas acham a lista pela identidade do array. Uma cópia (`[...F.OI.ed]`, `filter`) sai sempre em português puro e sem mamãe nem papai.
- `{v}` é como ele chama a pessoa, e `{n}` é o outro com quem ele fala; em maiúscula no começo da frase. Sem nome escolhido, só os de `JEITO` têm como chamar a pessoa: `{v}` na fala de outro sairia vazio.
- `{n}` pode ser qualquer um: nem todos são irmãos (a Lúcia não é de ninguém, e o Popo e a Popi são casados). Fala de todos não diz mana, maninho nem irmão.
- Lista que qualquer um usa se escreve nas três línguas, com `emTres`. O quarto argumento, `{ jaca: [...], lucia: [...] }`, é para quem fala português mas não diria aquilo: os dois não fazem oinc nem têm rabicó. O que é só de uma delas já se escreve na língua dela, no lugar. Entre parênteses fala o narrador, em português.
- A Picolla diz `non`, `un`, `una` e `con` no lugar de não, um, uma e com. É o que o teste procura para saber se a fala tem o sotaque.
- A família da pessoa pode ter só mãe, só pai ou dois de um: fala de mamãe não cita o papai, nem o contrário.

## Comandos

```sh
npm start                                  # abre; `npm start -- ed hud` limita quem vem
npm run check                              # lint e testes
npm start -- --remote-debugging-port=9333  # com o console: joli.mandar('ed', 'horta')
npm run instalador                         # em dist/, o instalador do sistema em que roda
```

Os testes fazem cada cena e cada truque até o fim e também os cortam no meio, para ver se sobrou alguma coisa no chão ou alguém torto, mas não abrem a tela: se ficou bonito, só olhando. Mudou desenho, mouse ou cena, abra o app e veja.

## Versões e releases

O CI (`.github/workflows/ci.yml`) roda `npm run check` no Ubuntu e no Windows em todo push e todo PR. Na `main`, se passar, ele calcula a versão pelos commits, gera o `.deb` e o `.exe`, instala e abre cada um no seu sistema (`scripts/conferir-instalado.js`) e só então cria a tag e o release.

| Commits desde a última tag | Versão |
|---|---|
| `feat`, ou qualquer um com `!` | 0.**X**.0 |
| `fix`, `perf`, `build` | 0.x.**Y** |
| só `docs`, `test`, `ci`, `chore`, `refactor` | não sai release |

- ⚠️ O assunto do commit vira a linha das notas do release. Fora do formato Conventional Commits, ele não conta para a versão nem aparece nelas.
- ⚠️ A versão é a tag. O `0.0.0` do `package.json` é de propósito: mudá-lo não faz nada, porque o CI passa a versão por cima.
- O app instalado compara a própria versão com a do último release ao abrir (`procurarVersao` em `main.js`) e entrega a novidade ao primeiro que ficar à toa. Do código (`npm start`) ele não pergunta: a versão ali é 0.0.0, e tudo pareceria novidade. Para ver o aviso, gere um pacote com `npm run instalador -- -c.extraMetadata.version=0.0.1`.
- A regra está em `cliff.toml`. Para ver o que sairia: `mise exec -- scripts/proxima-versao.sh`.

## Armadilhas

- ⚠️ Não use `setShape` para a área do clique: no Linux ele corta também o desenho, e quem anda aparece decepado. `entrada-x11.js` muda só a região de entrada.
- ⚠️ A janelinha de 1 ponto em `entrada-x11.js` parece sobra e não é. Sem ela o GNOME não percebe que a área mudou e o porquinho fica surdo ao mouse (acontecia em metade das vezes que o app abria).
- ⚠️ No Wayland, só se sabe onde o mouse está quando ele passa por cima de uma área nossa ou de uma janela X11. Interação nova tem de começar em cima de um porquinho, de uma folha ou do menu.
- ⚠️ O que aparece e deve pegar clique precisa entrar nas `areas()` de `recortar` (Linux) e no `pega` logo acima (Windows). Esquecer um deles funciona num sistema e não no outro.
- ⚠️ A janela não recebe foco (`focusable: false`), para nunca roubar o teclado. Por isso não há atalho nem campo de texto nela; o nome da pessoa se escreve numa janela à parte (`nome.html`).
- ⚠️ No Linux, a marca de um item da bandeja só muda quando o menu é refeito. Escolha nova no menu guarda o estado em `main.js` e chama `montarMenu`.
- ⚠️ O canvas cobre só o pedaço da tela em que há alguém (`enquadrar` em `palco.js`). Quem desenha fora da `caixa` do ator aparece cortado.
- ⚠️ Animação de CSS que roda o tempo todo redesenha a janela inteira a cada quadro. A do radar anda em degraus por isso.
- ⚠️ A forma da beirada da poça está escrita duas vezes em `lama.js`, em JavaScript (`beirada`, `longe`) e no shader. Mudou uma, mude a outra: senão o porquinho suja o pé fora da poça ou passa limpo por dentro dela.
- ⚠️ A lama troca o material das peças do ator (`sujar`), e só de quem usa `MAT`. Peça nova com material próprio nunca suja.
- ⚠️ A curva de cor escurece e satura: cor copiada da fazenda sai mais forte aqui. `clara` (`cor.js`) desconta isso, e é o que a Lúcia e o Jaca usam. Os rosas do Kevin, a motinha e os macacões do Popo e da Popi são mais claros que os da v1 por isso.
- ⚠️ A curva de cor (`cor.js`) é aplicada na cor do cubinho, antes da luz. Depois da luz, ela transforma a diferença entre faces vizinhas em pontilhado.

- ⚠️ `--ozone-platform=x11` só vale na linha de comando: `app.commandLine.appendSwitch` em `main.js` chega tarde, e o app abre pelo Wayland. Quem põe é o `npm start`, o atalho do `.deb` (`executableArgs`) ou o próprio app, que se reabre com ela.
- ⚠️ `enable-unsafe-swiftshader` (em `main.js`) é o que faz o app aparecer em máquina sem placa de vídeo, como a do CI no Ubuntu. Sem ela o WebGL é negado e a tela fica vazia, sem erro para a pessoa.
- ⚠️ `productName` fica só em `electron-builder.yml`. No `package.json`, ele muda a pasta de dados do app, e todo mundo perde o `voce.json`.
- ⚠️ Arquivo novo que a página carrega de `node_modules` precisa caber em `files` de `electron-builder.yml`. No `npm start` funciona sem isso, e no app instalado dá tela vazia.

## Pontos que não devem ser simplificados sem entender o porquê

- **A Picoça tem 1,25 vez a altura do Ed** (`ALTURA` em `modelo-picoca.js`). A da fazenda fica 69% maior, porque o Ed de lá encolheu e ela não; o Lucas pediu os 25%.
- **Quem cuida dos pequenos é a Picolla, e não a Picoça** (`gosta` em `familia.js`). As duas são das mais velhas, mas o Lucas pediu a Picoça menos maternal: ela é a vaidosa, do cappuccino e dos pulinhos.
- **A Luma é a última em `IDADES`**, abaixo do Dani, mesmo que tenha mais anos: é a cachorrinha, e todos a tratam como a neném.
- **O Jaca e a Lúcia nunca dizem mamãe nem papai** (`eFilho` em `familia.js`). Não são irmãos dos porquinhos: ele é o melhor amigo do Beto, ela é a nano que aluga um terreno do Ed, e o Lucas pediu assim. Com a pessoa de mamãe ou papai, eles a chamam como antes, não pedem colo nem conversam sobre ela, e o comentário do nome novo fica para um filho.
- **A Lúcia tem 1/146 por cubinho, e não os 1/224 da fazenda** (`LUCIA` em `modelo-lucia.js`). No tamanho de lá não se vê o rosto dela; aqui ela ainda é a menor de todos.
- **A lama não passa da jardineira da Lúcia** (`sujar` em `Comandante`). No rosto dela, pequeno assim, cobriria os óculos e o sorriso.
- **A Lúcia tira os óculos quando perde a pose** (`SEM_OCULOS` em `atores.js`): no colo, na cócega, no abraço e tonta. As falas contam com isso ("Cadê os meus óculos?", em `PEGO`).
- **O Popo e a Popi saem juntos da fila** (`proximo` em `turnos.js`). Na sorte, com dezesseis na família, quase nunca se encontrariam.
- **Um de cada vez, com uma sobra de 90 segundos** (`turnos.js`). Todos juntos foi a primeira versão, e era gente demais. Sem a sobra, as cenas de dois nunca aconteceriam.
- **A fala fica de 4,5 a 11 segundos no balão** (`tempoDeLeitura`). Parece muito, mas quem lê está olhando para outra coisa.
- **Só há som quando a pessoa mexe com eles.** Um porquinho que guincha sozinho no meio de uma reunião não dura um dia instalado.
