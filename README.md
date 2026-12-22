# Reino do Saber 👑

Jogo educativo de aventura feito para a **Alice** (7 anos) e o **Davi** (2 anos), em português, que roda no navegador do celular, tablet ou computador. Não precisa instalar nada nem criar conta.

## Como jogar
- **Aplicativo Android (APK):** baixe [`apk/ReinoDoSaber.apk`](apk/ReinoDoSaber.apk) no celular e abra o arquivo. O Android vai pedir para permitir a instalação de "fontes desconhecidas": permita só para o navegador ou gerenciador de arquivos que você usou. No APK, a voz e o microfone usam os recursos nativos do Android.
- **Online (GitHub Pages):** em *Settings → Pages*, escolha *Deploy from a branch*, depois `main` e `/ (root)`. O jogo fica em `https://k0nf1gwin.github.io/AplicativoKids/`.
- **Como aplicativo:** abra esse link no Chrome do celular, toque em ⋮ e depois em **Adicionar à tela inicial**. O jogo ganha um ícone igual a um app e funciona offline depois da primeira vez.
- **No computador:** basta abrir o `index.html` com um servidor simples (`python3 -m http.server`).

## Alice: RPG de aventura infinito ⚔️
- **Crie a heroína:** são 7 raças (Humana, Elfa, Fada, Orc, Draconiana, Lupina e Felina), cada uma com um poder próprio, e 4 classes (Maga, Guerreira, Arqueira e Curandeira). Dá para escolher a cor da pele e o cabelo (14 penteados e 19 cores).
- **Mundo infinito:** o mapa é gerado a partir das coordenadas e não tem fim.
  - Cada terra é de uma matéria: matemática, português, inglês, espanhol, ciências, física, lógica, geografia e finanças.
  - Quanto mais longe da Capital, mais difíceis ficam as perguntas e mais fortes ficam os monstros.
  - Pelo caminho há masmorras com chefões, tesouros guardados e vilas com portais e lojas que mudam todo dia.
- **Batalhas com poderes:** cada acerto ataca o monstro e enche a mana ✨. Com a mana, a Alice usa poderes como Bola de Fogo, Escudo, Olho de Águia e Cura. Os poderes novos chegam com os níveis.
- **Mais de 120 equipamentos:** são armaduras, mantos, vestidos, capas, asas, elmos, coroas, varinhas, espadas, arcos e escudos, de 4 raridades.
- **Conquistas sem fim:** 19 conquistas com níveis infinitos, como vitórias, acertos, terras, distância e uma para cada matéria.
- **Banco:** tem cofrinho com juros, investimentos com risco, empréstimos com juros e multa, emprestar para amigos e metas de compra.
- **Matemática sem teto:** começa em somas simples e vai até tabuada, divisão, frações, porcentagem, área, perímetro, ordem das operações e "número secreto".

## Davi: modo calmo (TEA nível 1 / TDAH) 🧩
- **Rotina previsível:** agenda visual (primeiro → depois → prêmio), quadro de fichas, avisos antes de cada transição e Cantinho da calma.
- **Brincadeiras curtas:** cores, bichos, contar, formas, comidas, emoções, rotina e inglês. Não há som de erro, e a resposta certa aparece piscando depois de um erro.
- **🗣️ Falar:** uma prancha de comunicação com figuras.
  - Ao tocar numa figura, o app fala a palavra e depois uma frase um pouco maior (expansão).
  - Com o microfone (no Chrome), o Davi pode falar e o app entende.
  - Quando o app não entende, ele pede "me mostra na figura" e **aprende o jeitinho do Davi de falar** (por exemplo, "aga" = água).
  - Os pais podem ensinar palavras e criar figuras próprias.
- **🤖 Robô Bip:** um amigo robô que conversa com o Davi.
  - Com o botão **Conversar**, o Bip fala, espera a vez do Davi, ouve e responde, sem precisar apertar nada a cada frase.
  - Ele repete o que o Davi disse e acrescenta uma palavra ("Bola! Bola grande!"), varia as frases e lembra do que o Davi gosta.
  - Quando não entende, mostra figuras para o Davi apontar, e aprende a palavra.
  - Também nomeia emoções, ajuda a respirar, canta, conta historinhas, imita bichos e faz perguntas de escolha.
  - A voz e o tom podem ser escolhidos na Área dos Pais.
- **🎯 Mira (foco e precisão):** um bicho aparece e o Davi toca nele. O jogo começa com alvos grandes e parados, depois os alvos ficam menores e passam a se mexer. Mais adiante entra a regra "toque só no bicho, não na nuvem", que treina o controle do impulso. As rodadas são curtas, de 10 alvos, e errar não tem castigo. A dificuldade se ajusta sozinha, e a Área dos Pais mostra a precisão e o tempo de reação ao longo dos dias.
- Também tem bolhas, sons, boneco para vestir e um álbum de figurinhas infinito.

## Para os pais 👨‍👩‍👧‍👦
- **Área dos pais** (protegida por PIN): resumo do dia, tempo de tela, taxa de acerto por matéria, humor do Davi e as palavras que ele usou e que o app aprendeu.
- **Prêmios reais:** as crianças trocam 💎 e ⭐ por prêmios que os pais aprovam. Já vem o prêmio "1 episódio na Disney+".
- **🎬 Cinema:** os pais colam links de vídeos do YouTube, e as crianças ganham minutos estudando. O vídeo toca dentro do jogo, sem recomendações nem comentários.
- **Limite de tempo por dia**, com tela de descanso.

## Observações honestas
- **Como gerar o APK de novo:** instale Node, Java 21 e o Android SDK e rode `npm install` e depois `npm run apk`. A chave de assinatura (`android/reino.keystore`) fica no repositório para que cada versão nova instale **por cima** da anterior sem apagar o progresso. Se for publicar na Play Store, crie uma chave nova e guarde-a fora do repositório.
- O app **não bloqueia** o YouTube. Para isso, use o *Google Family Link* (Android) ou o *Tempo de Uso* (iPhone) e deixe este jogo liberado.
- A Disney+ não permite colocar os vídeos dela dentro de outros apps. Por isso ela entra como prêmio.
- O reconhecimento de voz depende do navegador (funciona melhor no Chrome) e precisa de internet.
- O modo do Davi usa princípios conhecidos de apoio a crianças com TEA, como rotina visual, comunicação com figuras, expansão da fala e tempo de espera. Ele **não substitui** a fono ou a terapia dele. Vale mostrar o app ao terapeuta.
- O progresso fica salvo no próprio aparelho.

## Novidades da versão 4.0
- Mundo aberto em **3D** com hexágonos: toque para andar, arraste para girar, zoom.
- Heroínas 3D com roupas, cabelos, raças e armas; batalhas 3D com magias e efeitos.
- **Quadro de missões** nas vilas (caçar, explorar, entregar, chefão, juntar).
- **Materiais**, **mercado** com preços que mudam por vila e por dia, **casa de câmbio** (diamante ↔ moedas, com gráfico) e **forja**.
- Os pais podem desligar os gráficos 3D em celulares fracos (Pais → Som/Config.).

## Novidades da versão 5.0
- **🦋 Guerreiros do Prisma:** a história da Alice virou parte do jogo. Ao entrar, aparecem Alice, Sofia, Pietro, Laura e Neto, as 3 Chaves do Tempo e o Episódio 19 (a fenda dourada), com escolha de caminho, enigma e combinação de poderes. Os aliados também ajudam nas batalhas.
- **Novas raças:** Borboleta (asas listradas e antenas) e Unicórnia (chifre mágico e rabo arco-íris).
- **🐾 Pets** que nascem de ovos e evoluem em 3 estágios; **auras**, **rastros** e **Transformação** na batalha.
- **🏡 Casa** para decorar e **🎡 roda da sorte** diária.
- **Prisma, Episódio 20:** "A Sala dos Relógios", com enigma de horas, escolha de líder e combinação de poderes. Os prêmios incluem as Asas de Borboleta e a Espada de Luz.
- **Davi:** bichinho virtual para cuidar, **pintar**, **quebra-cabeça**, **jogo da memória** e mais bichinhos para o boneco.

## Versão 5.1: arte 2D
- Retratos da Alice (raças Borboleta e Unicórnia), da equipe do Prisma, do Davi (com 4 humores) e de todos os pets agora usam as imagens desenhadas da pasta `assets/pack/`. Os pets e o bichinho do Davi mostram uma imagem diferente em cada estágio.
- Na tela Heroína, há um botão para ver os equipamentos no 3D.

## Créditos
- Gráficos 3D (heroínas, esqueletos e mundo de hexágonos): pacotes **KayKit** de Kay Lousberg (kaylousberg.com), licença **CC0** (domínio público). Motor 3D: **three.js** (licença MIT).
- Personagens em pixel art: **Universal LPC Spritesheet Character Generator** e artistas da Liberated Pixel Cup, sob as licenças CC-BY-SA 3.0, GPL 3.0 e OGA-BY 3.0. A lista completa de autores está em [`assets/rpg/CREDITS.txt`](assets/rpg/CREDITS.txt).
- Código do jogo: feito com Claude.
