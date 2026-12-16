# Joli Desktop

Os porquinhos da Joli Farm soltos na área de trabalho, no estilo do Desktop Goose: andam por cima das janelas, brincam entre eles, tiram foto, se sujam de lama e escrevem recados em aplicativos de mentira.

## Instalar

Os instaladores estão em [Releases](https://github.com/lucaspolo/joli-desktop/releases/latest):

- **Ubuntu:** baixe o `.deb`, rode `sudo apt install ~/Downloads/joli-desktop_*_amd64.deb` (troque a pasta, se ele foi para outra) e abra **Joli Desktop** no menu de aplicativos. Para tirar, `sudo apt remove joli-desktop`.
- **Windows:** baixe e abra o `.exe`. Ele não é assinado, e o SmartScreen avisa: escolha **Mais informações** e **Executar assim mesmo**. Instala só na sua conta, sem pedir senha de administrador.

Cada vez que abre, o app pergunta ao GitHub se saiu versão nova. Se saiu, um deles traz um aviso com o botão **Baixar**, que abre a página do release, e o item **Baixar a versão…** aparece no ícone da bandeja, que também diz qual é a instalada. Baixar e instalar é com você: instale por cima, do mesmo jeito, e abra o app de novo. É a única coisa que o app busca na internet.

## Rodar a partir do código

```sh
mise install && npm ci
npm start                     # a família toda, um de cada vez
npm start -- ed patrinho      # só esses dois se revezam
```

Cada um fica de 2 a 5 minutos, e o próximo chega um minuto e meio antes de ele ir: é nesse encontro que os dois brincam. Para ter mais gente junta, use **Quantos por vez** no ícone da bandeja.

Os nomes são `ed`, `hud`, `milton`, `beto`, `jaca`, `pelucio`, `patrinho`, `maurinho`, `picoca`, `picolla`, `dani`, `kevin`, `popo`, `popi`, `lucia` e `luma`. Para sair, use o ícone da bandeja (**Sair**) ou Ctrl+C no terminal.

## Mexer com eles

| Você faz | Acontece |
|---|---|
| Para o mouse em cima de um | Ele olha para você e puxa assunto |
| Esfrega o mouse nele | Cócegas |
| Clica | Carinho; dois cliques rápidos, um truque; seis ou mais, ele fica bravo |
| Arrasta | Ele vai no colo, esperneando |
| Solta em movimento | Ele sai voando, quica nas beiradas e derruba quem estiver no caminho. Se for um dos mais novos e a Picolla estiver na tela, ela larga tudo, corre para ver se machucou e dá uma bronca em você |
| Solta em cima de outro | Os dois se abraçam |
| Botão direito | Um menu: a mania dele, brincar com alguém (ou chamar alguém), rolar na lama, escrever um recado, lanche, truque (cada um tem o seu), nanar, tchau |
| Arrasta a bolinha da Luma e solta | Ela vai buscar |
| Arrasta um bilhete, um aplicativo ou uma foto, ou clica no × | Muda de lugar, ou fecha (some sozinho em 90 a 150 s) |
| Abre o ícone da bandeja | Escolhe quem pode vir e quantos por vez, chama todo mundo, manda nanar, esconde |

O clique fora deles passa para a janela de baixo.

## Como eles te chamam

No ícone da bandeja, em **Como eles me chamam**:

| Opção | O que muda |
|---|---|
| Mamãe ou Papai | Cada um tem falas, bilhetes e recados só para você. Eles também te chamam para nada, pedem colo, contam tudo um do outro e conversam sobre você. Menos o Jaca e a Lúcia, que não são filhos: para eles você continua sendo parceria e gigante |
| Pelo nome… | Abre uma janelinha para escrever um nome ou apelido, de até 24 letras |
| Cada um do seu jeito | Como vem: o Beto chama de maninho, a Picoça de corazón, a Picolla de amore, a Lúcia de gigante, o Jaca de parceria, e alguns não chamam de nada |

A escolha fica guardada em `voce.json`, na pasta de dados do app (`~/.config/joli-desktop` no Linux, `%APPDATA%\joli-desktop` no Windows), e não sai do seu computador.

## O que cada um faz

Todos passeiam, pulam, dormem (mais de noite), rolam na lama (e respingam nos irmãos e no vidro da tela), trazem bilhetes, correm atrás do mouse e abrem aplicativos de mentira (bloco de notas, terminal, conversa, planilha, painel, desenho, planta, radar, site e aviso) para deixar um recado. Às vezes o ETzinho passa de disco voador e leva um. Além disso:

| Quem | Gosta de |
|---|---|
| Ed | Plantar, regar e colher uma abóbora |
| Hud | Fotografar os irmãos (de colete, chapéu e câmera), correr até cansar e bagunçar as janelinhas |
| Milton | Passar de teco-teco, com uma faixa na segunda volta |
| Beto | Trazer um caixote do Joli Market |
| Jaca | Trazer um presente com laço, e se perder: pergunta o caminho, vai para o outro lado e deixa uma placa. Também adora planilha, dashboard e programar em Python, e deixa os dele na tela |
| Pelúcio | Servir café para um irmão |
| Patrinho | Farejar e cavar trufas |
| Maurinho | Medir a tela com a trena e endireitar janelinha torta |
| Picoça | Andar aos pulinhos, trazer cappuccino e exibir o colar e o topete |
| Picolla | Cuidar dos mais novos e de você: pergunta se comeu, dá conselho e traz um prato de macarronada |
| Dani | Buscar uma melancia do tamanho dele, comer inteira e levar os irmãos nas costas |
| Kevin | Espreitar e dar susto (em você também), e assombrar a tela de lençol, mais de noite |
| Popo | Passear de motinha, com alguém no sidecar (a Popi tem lugar cativo), e dar bombom |
| Popi | Vestir o avental e o chapelão e assar um bolo de fubá para alguém; para a Luma, biscoito |
| Lúcia | Trazer o aluguel do Nano Hostel, dar ordens no megafone e lançar o foguete da Missão NANO, que às vezes estoura |
| Luma | Brincar de bolinha com você, cavar, morder rabicó e fugir com um papel na boca |

E cada um tem o seu truque, que às vezes dá errado:

| Quem | Truque |
|---|---|
| Ed | Malabarismo com a colheita |
| Hud | Estrelinhas e bananeira |
| Milton | Looping sem avião |
| Beto | Três caixotes na cabeça |
| Jaca | Virar trem, com três vagões atrás |
| Pelúcio | Torre de canecas |
| Patrinho | Virar panqueca no ar |
| Maurinho | Torre de tijolos, no prumo |
| Picoça | Bambolê |
| Picolla | Girar a massa da pizza |
| Dani | Um pulo que treme a tela e derruba os outros |
| Kevin | Sumir debaixo do lençol |
| Popo | Empinar |
| Popi | Bolo de andares |
| Lúcia | Erguer alguém com uma mão só (ou uma abóbora, se não houver ninguém) |
| Luma | Fingir de morta e salto mortal |

Quando há dois na tela, eles:

- conversam (cada dupla tem pelo menos três conversas só dela), cochicham, se abraçam, dançam, dividem o lanche e o guarda-chuva, fazem piquenique e cochilam juntos;
- brincam de jokenpô, bola, pega-pega, corrida, susto, gangorra, cabo de guerra, esconde-esconde, bolha de sabão, estátua e pula-sela, e um faz truque para o outro aplaudir;
- pegam carona nas costas e posam para o Hud, que vem de fora só para a foto se for preciso.

Algumas cenas são de gente certa: a viola do Ed, a pechincha no caixote do Beto, o Beto e o Jaca empurrando o caminhão do Joli Market, o duelo dos chefs (Patrinho, Popi e Picolla), o Milton pousando com a Lúcia na torre, a Luma fugindo com a cenoura do Ed e a Picolla lavando o lençol do Kevin. O Popo e a Popi, que são casados, vêm um atrás do outro e também sentam juntos para ver o pôr do sol.

Com três ou mais (em **Quantos por vez**), há também conversa de roda (alguns trios têm a sua), telefone sem fio, ciranda, trenzinho e batata quente.

A Luma e a Picoça falam portunhol, e a Picolla, português com sotaque italiano.

Do mais velho ao mais novo: Popo e Popi; Maurinho e Patrinho; Kevin, Picolla e Picoça; Pelúcio; Milton; Ed; Beto; Hud; Dani. A Luma pode até ter mais anos que isso, mas é a cachorrinha, e todos a tratam como a neném da casa. A Lúcia não é irmã: é a nano que aluga um terreno do Ed, que ela chama de tomada. Pequena assim, a Picolla cuida dela também. O Jaca também não é irmão: é o melhor amigo do Beto e sócio dele no Joli Market, e os dois se chamam de sócio.

Os pesos e a ordem de idade estão em `src/nucleo/familia.js`, as falas e o tempo de cada uma em `src/nucleo/falas.js`, a duração das visitas em `src/nucleo/turnos.js`, os aplicativos de mentira em `src/nucleo/recados.js`, o que é só para a mamãe e o papai em `src/nucleo/mamae-papai.js` e os comportamentos em `src/tela/comportamentos.js` (os do Popo, da Popi e da Lúcia, em `popo-popi-lucia.js`, e os do Jaca, em `jaca.js`). Para um comportamento novo, escreva o gerador em `comportamentos.js` e dê um peso a ele em `familia.js`. Os truques estão em `src/tela/truques.js`; as conversas, em `src/nucleo/conversas/`; e as cenas têm as regras em `src/nucleo/entre-eles.js`, as falas em `src/nucleo/cenas/` e o que acontece em `src/tela/cenas/`. O passo a passo para acrescentar cada coisa está no `AGENTS.md`.

Para ver um comportamento sem esperar o sorteio, abra com `npm start -- --remote-debugging-port=9333`, entre em `chrome://inspect` no Chrome (com `localhost:9333` em *Configure*) e use o console: `joli.mandar('ed', 'horta')`.

## Limitações

- **Ubuntu com Wayland:** o app roda pelo XWayland, porque no Wayland uma janela não escolhe onde fica. Por isso ele só sabe onde está o mouse quando o mouse passa por um porquinho ou por uma janela X11, e eles correm menos atrás dele.
- **Sandbox no Ubuntu:** vale só para o `npm start`; o `.deb` instala com o sandbox ligado. O sistema bloqueia o sandbox do Electron instalado pelo npm, e o `npm start` abre sem ele. A página só carrega arquivos daqui. Para ligar o sandbox (refaça depois de cada `npm ci`):

  ```sh
  sudo chown root node_modules/electron/dist/chrome-sandbox
  sudo chmod 4755 node_modules/electron/dist/chrome-sandbox
  ```
- **Sem placa de vídeo:** numa máquina virtual, por exemplo, quem desenha é o processador, e o app pesa mais.
- Só o monitor principal.

## Desenvolvimento

```sh
npm run check         # lint e testes
npm run instalador    # em dist/, o .deb no Linux ou o .exe no Windows
```

Cada push na `main` que passa nos testes e traz novidade ou correção vira um release, com os dois instaladores. A versão sai das mensagens de commit; a tabela está no `AGENTS.md`.

`src/joli-farm/` é cópia sem mudança de arquivos da Joli Farm (os modelos, a luz e a classe `Porco`). Mudou um desenho lá, copie de novo em vez de editar aqui (de que versão elas são, e como copiar, está no `AGENTS.md`). É daqui, e não se copia: o modelo da Picoça, com o dobro da resolução, e o da Picolla, que é o mesmo com outra cor de pelo (`src/tela/modelo-picoca.js`), os trajes do Hud e da Popi (`src/tela/trajes.js`), o Dani, o Popo e a Popi, com o tamanho e as cores da primeira fazenda (`PORCOS`, em `src/tela/atores.js`), o Kevin (`src/tela/modelo-kevin.js`) e a motinha (`src/tela/modelo-moto.js`). A Lúcia é a da Joli Farm, repartida em corpo, cabeça e pernas para se mexer (`src/tela/modelo-lucia.js`), e o Jaca também, com o rabo à parte (`src/tela/modelo-jaca.js`).

## Licença

[MIT](LICENSE), e vale também para os arquivos copiados da Joli Farm. Os instaladores levam junto, cada um com a sua licença, o Electron (MIT), o three.js (MIT) e a fonte Rubik (OFL).
