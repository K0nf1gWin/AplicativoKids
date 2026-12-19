'use strict';
/* ========== conteúdo ========== */
const bank=s=>s.trim().split('\n').map(l=>{const p=l.trim().split('|');return{q:p[0],a:p[1],w:[p[2],p[3],p[4]],exp:p[5],d:+p[6]||1}});

const POR=bank(`
Qual palavra está escrita certo?|casa|caza|kasa|cassa|CASA se escreve com S. Entre duas vogais, o S tem som de Z.|1
Qual é o plural de FLOR?|flores|flors|floris|florzes|Palavras terminadas em R ganham ES no plural: flor → flores.|1
Qual é o contrário de GRANDE?|pequeno|alto|gordo|largo|GRANDE e PEQUENO são antônimos: um é o contrário do outro.|1
O que rima com PÃO?|mão|pé|bola|sol|PÃO e MÃO terminam com o mesmo som: ÃO.|1
Quantas sílabas tem BONECA?|3|2|4|5|BO-NE-CA: três pedacinhos, três sílabas.|1
Qual letra vem depois do M no alfabeto?|N|L|O|P|… K, L, M, N, O… Depois do M vem o N.|1
Qual é o feminino de MENINO?|menina|menine|meninoa|mana|Trocamos o O pelo A: menino → menina.|1
Qual destas palavras começa com vogal?|ovo|bola|dado|gato|As vogais são A, E, I, O, U. OVO começa com O.|1
O que rima com GATO?|rato|cão|sapo|gelo|GATO e RATO terminam com ATO.|1
Qual é o contrário de QUENTE?|frio|morno|seco|claro|QUENTE e FRIO são antônimos.|1
Qual é o diminutivo de CASA?|casinha|casão|casota|casada|O diminutivo deixa pequenininho: casa → casinha.|1
Qual é o aumentativo de CARRO?|carrão|carrinho|carrito|carrudo|O aumentativo deixa grandão: carro → carrão.|1
Qual palavra tem acento?|café|mesa|bola|dedo|CAFÉ tem acento agudo no É.|1
Qual palavra vem primeiro na ordem alfabética?|abelha|bola|casa|dado|A vem antes de B, C e D.|1
Qual letra vem antes do F?|E|G|D|H|… D, E, F, G… Antes do F vem o E.|1
Quantas sílabas tem BORBOLETA?|4|3|5|2|BOR-BO-LE-TA tem quatro sílabas.|2
Qual é o plural de PÃO?|pães|pãos|pãoes|panes|PÃO vira PÃES. Cada palavra com ÃO tem seu jeito de ir para o plural!|2
Qual palavra está escrita certo?|chuva|xuva|chiva|xiuva|CHUVA se escreve com CH.|2
Qual é o feminino de ATOR?|atriz|atora|atrisa|atorinha|Ator → atriz. Imperador → imperatriz também!|2
Em qual palavra o R tem som forte?|rato|caro|arara|parede|R no começo da palavra tem som forte: RATO.|2
Qual é o sinônimo de BONITO?|lindo|feio|alto|triste|Sinônimos têm o mesmo significado: bonito = lindo.|2
Qual frase é uma pergunta?|Você quer brincar?|Eu gosto de bolo.|Que dia lindo!|O gato dorme.|Perguntas terminam com ponto de interrogação (?).|2
Qual palavra se escreve com SS?|pássaro|pásaro|páçaro|pásssaro|PÁSSARO tem SS entre as vogais para fazer o som de S.|2
Qual palavra se escreve com Ç?|maçã|massã|macã|maxã|MAÇÃ tem Ç (cê-cedilha).|2
Quantas letras tem a palavra ESCOLA?|6|5|7|4|E-S-C-O-L-A: seis letras.|2
Qual palavra tem NH?|ninho|nilho|nino|nicho|NINHO tem NH, como galinha e banho.|2
Qual palavra tem LH?|palhaço|panhaço|palaço|paliaço|PALHAÇO tem LH, como folha e milho.|2
Qual é o contrário de ALEGRE?|triste|feliz|contente|risonho|ALEGRE e TRISTE são antônimos.|2
Qual é o plural de ANIMAL?|animais|animals|animales|animaus|Palavras terminadas em AL trocam por AIS: animal → animais.|3
Qual palavra é um nome próprio?|Brasil|cidade|país|rio|Nomes próprios de lugares e pessoas começam com letra maiúscula: Brasil.|3
Na frase "O cachorro correu", quem fez a ação?|o cachorro|correu|o|ninguém|Quem faz a ação é o cachorro.|3
Qual palavra é uma ação (verbo)?|pular|mesa|azul|feliz|PULAR é uma ação: é um verbo.|3
Qual palavra diz como algo é (adjetivo)?|cheiroso|correr|bola|ontem|CHEIROSO diz como algo é: é um adjetivo.|3
Como se chama um grupo de abelhas?|enxame|cardume|rebanho|alcateia|Enxame é um grupo de abelhas. Cardume é de peixes!|3
Como se chama um grupo de peixes?|cardume|enxame|matilha|bando|Cardume é um grupo de peixes.|3
Qual palavra é escrita com G?|girafa|jirafa|xirafa|chirafa|GIRAFA se escreve com G.|3
Qual palavra tem 2 sílabas?|bola|abacaxi|sol|telefone|BO-LA tem 2 sílabas.|3
`);

const CIE=bank(`
Qual órgão bombeia o sangue pelo corpo?|coração|pulmão|estômago|cérebro|O coração é um músculo que bate para levar o sangue a todo o corpo.|1
Com qual parte do corpo sentimos cheiros?|nariz|orelha|olho|mão|O nariz cuida do olfato, o sentido dos cheiros.|1
Do que as plantas precisam para crescer?|água, luz e ar|só doces|escuridão|plástico|As plantas usam água, luz do sol e ar para fazer seu próprio alimento.|1
O que a lagarta vira?|borboleta|abelha|minhoca|aranha|A lagarta faz um casulo e se transforma em borboleta. Isso se chama metamorfose!|1
Qual destes é um alimento saudável?|fruta|refrigerante|bala|salgadinho|Frutas têm vitaminas que ajudam o corpo a crescer forte.|1
Qual animal põe ovos?|galinha|cachorro|gato|vaca|A galinha é uma ave, e as aves põem ovos.|1
A água congelada vira…|gelo|vapor|areia|nuvem|Quando a água esfria muito, vira gelo (estado sólido).|1
Qual parte da planta fica embaixo da terra?|raiz|flor|folha|fruto|A raiz segura a planta e bebe água do solo.|1
Qual sentido usamos para ouvir?|audição|visão|paladar|tato|Ouvimos com as orelhas: é a audição.|1
Por que devemos escovar os dentes?|para tirar as bactérias|para dar sono|para o cabelo crescer|para enxergar melhor|Escovar tira restos de comida e bactérias que causam cáries.|1
O que as abelhas produzem?|mel|leite|seda|chocolate|As abelhas fazem mel com o néctar das flores.|1
Em qual planeta nós moramos?|Terra|Marte|Júpiter|Saturno|Moramos no planeta Terra, o terceiro a partir do Sol.|1
O que devemos fazer com o lixo?|separar e reciclar|jogar no rio|jogar na rua|esconder no mato|Separar o lixo ajuda a reciclar e protege a natureza.|1
Qual animal é um mamífero?|baleia|tubarão|sapo|galinha|A baleia é mamífero: respira ar e o filhote mama leite.|2
Onde o sapo nasce?|na água, de ovos|de uma semente|num ninho|numa caverna|O sapo nasce de ovos na água, vira girino e depois sapo.|2
Qual é a estrela mais próxima da Terra?|Sol|Lua|Marte|Estrela Polar|O Sol é uma estrela! A Lua não brilha sozinha: reflete a luz do Sol.|2
Quantas patas tem um inseto?|6|4|8|10|Insetos têm 6 patas. Aranhas têm 8, por isso não são insetos!|2
Quando a água ferve, ela vira…|vapor|gelo|pedra|leite|A água fervendo vira vapor (estado gasoso).|2
Quantos sentidos nós temos?|5|3|7|10|Visão, audição, olfato, paladar e tato: 5 sentidos.|2
Qual é o maior animal do mundo?|baleia-azul|elefante|girafa|tubarão|A baleia-azul é o maior animal que já existiu!|2
Qual destes animais come só plantas?|vaca|leão|tubarão|lobo|A vaca come capim: é herbívora.|2
Qual planeta tem anéis bem famosos?|Saturno|Terra|Marte|Mercúrio|Saturno tem anéis lindos feitos de gelo e pedras.|2
Todos os ossos juntos formam o…|esqueleto|coração|sangue|cabelo|Todos os ossos juntos formam o esqueleto.|2
Para que servem os pulmões?|respirar|digerir comida|pensar|andar|Os pulmões puxam o ar para dentro do corpo.|2
Quantos dentes de leite uma criança tem?|20|5|50|100|As crianças têm cerca de 20 dentes de leite.|3
O que protege o nosso cérebro?|crânio|joelho|unha|cabelo|O crânio é um osso duro que protege o cérebro.|3
Qual animal respira por guelras?|peixe|golfinho|baleia|pato|Os peixes respiram por guelras. Golfinhos e baleias respiram ar!|3
Qual gás precisamos respirar para viver?|oxigênio|fumaça|hélio|gás carbônico|Respiramos oxigênio, que as plantas ajudam a produzir.|3
Quanto tempo a Terra leva para dar uma volta no Sol?|1 ano|1 dia|1 semana|1 hora|Uma volta completa ao redor do Sol leva 1 ano.|3
Por que existe dia e noite?|a Terra gira|o Sol apaga|a Lua cobre o Sol|as nuvens tampam tudo|A Terra gira em torno de si mesma: o lado virado para o Sol é dia.|3
Como se chama o lugar onde um animal vive?|habitat|garagem|escola|mercado|Habitat é a casa natural do animal: floresta, mar, deserto…|3
O que as plantas soltam no ar que nos ajuda?|oxigênio|fumaça|poeira|areia|As plantas soltam oxigênio quando fazem fotossíntese.|3
`);

const FIS=bank(`
Se você soltar uma bola, para onde ela vai?|para baixo|para cima|para o lado|fica parada no ar|A gravidade da Terra puxa tudo para baixo.|1
O que o ímã atrai?|clipe de metal|papel|madeira|borracha|Ímãs atraem alguns metais, como o ferro.|1
Empurrar ou puxar algo é usar uma…|força|cor|música|sombra|Força é um empurrão ou um puxão.|1
O que acontece com o gelo no sol quente?|derrete|cresce|fica mais duro|vira pedra|O calor faz o gelo derreter e virar água.|1
Qual objeto afunda na água?|pedra|bola de praia|folha seca|patinho de borracha|A pedra é pesada para o seu tamanho, então afunda.|1
O que segura a gente no chão?|a gravidade|o vento|cola|o sapato|A gravidade da Terra nos puxa para o chão.|1
Para que serve um interruptor?|ligar e desligar a luz|esquentar a casa|fazer barulho|regar plantas|O interruptor abre e fecha o caminho da eletricidade.|1
O que empurra o barco a vela?|o vento|a lua|os peixes|as nuvens|O vento empurra a vela e o barco anda.|1
Bater palmas faz…|som|luz|chuva|frio|Bater palmas faz o ar vibrar, e isso é som!|1
O que faz a sombra aparecer?|algo tapa a luz|o vento|a água|o barulho|A sombra aparece quando um objeto bloqueia a luz.|2
Como o som chega aos nossos ouvidos?|vibrações no ar|pela luz|pelo cheiro|pela comida|O som são vibrações que viajam pelo ar até as orelhas.|2
Em qual chão a bola rola mais fácil?|chão liso|grama alta|areia|tapete fofo|Superfícies lisas têm menos atrito, então a bola rola mais.|2
Qual objeto flutua na água?|rolha|pedra|moeda|chave|A rolha é leve para o seu tamanho e flutua.|2
O que o espelho faz com a luz?|reflete|apaga|come|congela|O espelho reflete (rebate) a luz, por isso nos vemos nele.|2
Qual destes produz luz própria?|lâmpada acesa|espelho|lua|mesa|A lâmpada produz luz. A Lua só reflete a luz do Sol.|2
De onde vem a energia do painel solar?|do Sol|da chuva|da terra|do barulho|O painel solar transforma a luz do Sol em eletricidade.|2
Quantas cores tem o arco-íris?|7|3|5|10|Vermelho, laranja, amarelo, verde, azul, anil e violeta: 7 cores.|2
Esfregar as mãos rápido deixa elas…|quentinhas|molhadas|geladas|azuis|O atrito entre as mãos gera calor!|2
O que é mais rápido?|a luz|o som|um carro|uma tartaruga|A luz é a coisa mais rápida do universo! Por isso vemos o raio antes de ouvir o trovão.|3
O arco-íris aparece quando a luz do sol passa pela…|chuva|terra|madeira|parede|A luz atravessa as gotinhas de chuva e se separa em cores.|3
Um som bem fininho, como um apito, é…|agudo|grave|silencioso|pesado|Sons fininhos são agudos. Sons grossos, como um tambor, são graves.|3
Por que um astronauta flutua na estação espacial?|está sempre caindo em volta da Terra|está com sono|não tem peso nenhum|tem asas|Em órbita, a estação e o astronauta caem juntos o tempo todo, por isso ele flutua.|3
Qual material deixa a eletricidade passar?|metal|plástico|madeira|borracha|Metais conduzem eletricidade; por isso fios têm cobre por dentro e plástico por fora.|3
Para que serve uma rampa?|subir coisas pesadas com menos força|pintar paredes|fazer chover|apagar a luz|A rampa é uma máquina simples que facilita levantar coisas.|3
Uma gangorra é um exemplo de…|alavanca|ímã|lâmpada|motor|A gangorra é uma alavanca: um lado sobe quando o outro desce.|3
`);

const GEO=bank(`
Qual é a capital do Brasil?|Brasília|Rio de Janeiro|São Paulo|Salvador|Brasília é a capital do Brasil desde 1960.|1
Quais são as cores da bandeira do Brasil?|verde, amarelo, azul e branco|vermelho e branco|preto e amarelo|roxo e rosa|Nossa bandeira tem verde, amarelo, azul e branco.|1
Qual é a maior floresta tropical do mundo?|Amazônia|Mata Atlântica|Floresta Negra|Cerrado|A Amazônia é a maior floresta tropical do planeta!|1
Qual é a língua oficial do Brasil?|português|espanhol|inglês|francês|No Brasil falamos português.|1
Quantos dias tem uma semana?|7|5|10|30|Domingo, segunda, terça, quarta, quinta, sexta e sábado: 7 dias.|1
Quantos meses tem um ano?|12|10|7|24|De janeiro a dezembro: 12 meses.|1
Em que mês é o Natal?|dezembro|janeiro|julho|maio|O Natal é em 25 de dezembro.|1
O que mostra um mapa?|lugares vistos de cima|receitas|músicas|as horas|O mapa é um desenho de lugares visto de cima.|1
Qual estação do ano é a mais fria?|inverno|verão|primavera|outono|O inverno é a estação mais fria.|1
Em qual estação aparecem mais flores?|primavera|inverno|outono|nenhuma|A primavera é a estação das flores.|1
Em qual continente fica o Brasil?|América do Sul|Europa|Ásia|África|O Brasil fica na América do Sul.|2
Qual oceano banha o Brasil?|Atlântico|Pacífico|Índico|Ártico|O litoral brasileiro é banhado pelo Oceano Atlântico.|2
Qual destes é um continente?|África|Brasil|Paris|Amazonas|A África é um continente com muitos países.|2
Qual é o maior país da América do Sul?|Brasil|Argentina|Chile|Uruguai|O Brasil é o maior país da América do Sul.|2
Qual destes animais vive nas matas do Brasil?|onça-pintada|canguru|panda|urso-polar|A onça-pintada vive no Brasil. O canguru é da Austrália!|2
Qual é a cidade com mais moradores no Brasil?|São Paulo|Brasília|Manaus|Recife|São Paulo é a cidade com mais habitantes do Brasil.|2
Qual rio gigante corta a Amazônia?|Amazonas|Nilo|Tâmisa|Sena|O Rio Amazonas é o maior em volume de água do mundo.|2
Quantas horas tem um dia?|24|12|60|100|Um dia completo tem 24 horas.|2
Qual é o maior oceano do mundo?|Pacífico|Atlântico|Índico|Ártico|O Oceano Pacífico é o maior. O Brasil é banhado pelo Atlântico.|3
Qual brasileiro voou no avião 14-Bis?|Santos Dumont|Pelé|Tiradentes|Cabral|Santos Dumont voou com o 14-Bis em Paris, em 1906.|3
Em que lado o Sol nasce?|Leste|Oeste|Norte|Sul|O Sol nasce no Leste e se põe no Oeste.|3
Em que dia se comemora a Independência do Brasil?|7 de setembro|25 de dezembro|1º de janeiro|12 de outubro|A Independência do Brasil foi em 7 de setembro de 1822.|3
Qual destes é um bioma brasileiro?|Cerrado|Saara|Tundra|Sibéria|Cerrado, Amazônia, Caatinga, Pantanal, Mata Atlântica e Pampa são biomas do Brasil.|3
O Pantanal é famoso por…|áreas alagadas cheias de animais|neve|vulcões|deserto de areia|O Pantanal é uma enorme planície alagada, cheia de jacarés e aves.|3
Quantos estados o Brasil tem, mais o Distrito Federal?|26|10|50|5|O Brasil tem 26 estados e o Distrito Federal.|3
`);

const RID=bank(`
Se hoje é segunda-feira, que dia será amanhã?|terça-feira|domingo|quarta-feira|sábado|Depois da segunda vem a terça.|1
O que vem depois: manhã, tarde, …?|noite|manhã|almoço|ontem|Manhã, tarde e noite.|1
Tenho dentes mas não mordo. O que sou?|pente|cachorro|tubarão|jacaré|O pente tem "dentes" para pentear o cabelo!|2
O que é, o que é: cai em pé e corre deitado?|chuva|gato|bola|pássaro|A chuva cai em pé e escorre deitada no chão.|2
Tenho 3 balas, ganho mais 2 e como 1. Quantas tenho?|4|5|6|3|3 + 2 = 5, e 5 - 1 = 4.|2
Quantas patas têm 2 cachorros?|8|4|6|10|Cada cachorro tem 4 patas: 4 + 4 = 8.|2
Quanto mais eu tiro, maior eu fico. O que sou?|buraco|bolo|balão|lápis|Quanto mais terra você tira, maior fica o buraco!|3
Ana é mais alta que Bia. Bia é mais alta que Caio. Quem é o mais baixo?|Caio|Ana|Bia|todos iguais|Ana é maior que Bia, e Bia é maior que Caio. Então Caio é o mais baixo.|3
O que é, o que é: tem cabeça e tem dente, não é bicho nem é gente?|alho|pente|boneca|martelo|O alho tem cabeça e dentes!|3
Um pato tem 2 patas. Quantas patas têm 3 patos?|6|5|3|8|2 + 2 + 2 = 6.|3
Se ontem foi sexta-feira, que dia é hoje?|sábado|quinta-feira|domingo|segunda-feira|Depois da sexta vem o sábado.|3
`);

/* palavras: pt | estrangeira | emoji | dificuldade */
const words=s=>s.trim().split('\n').map(l=>{const p=l.trim().split('|');return{pt:p[0],x:p[1],e:p[2]||'',d:+p[3]||1}});
const ENG=words(`
vermelho|red|🟥|1
azul|blue|🟦|1
amarelo|yellow|🟨|1
verde|green|🟩|1
preto|black|⬛|1
branco|white|⬜|1
roxo|purple|🟪|1
cachorro|dog|🐶|1
gato|cat|🐱|1
pássaro|bird|🐦|1
peixe|fish|🐟|1
vaca|cow|🐮|1
cavalo|horse|🐴|1
pato|duck|🦆|1
porco|pig|🐷|1
um|one|1️⃣|1
dois|two|2️⃣|1
três|three|3️⃣|1
quatro|four|4️⃣|1
cinco|five|5️⃣|1
seis|six||2
sete|seven||2
oito|eight||2
nove|nine||2
dez|ten|🔟|2
mãe|mother|👩|2
pai|father|👨|2
irmão|brother|👦|2
irmã|sister|👧|2
bebê|baby|👶|2
maçã|apple|🍎|2
leite|milk|🥛|2
pão|bread|🍞|2
água|water|💧|2
bolo|cake|🎂|2
ovo|egg|🥚|2
mão|hand|✋|2
olho|eye|👁️|2
nariz|nose|👃|2
boca|mouth|👄|2
orelha|ear|👂|2
livro|book|📚|3
lápis|pencil|✏️|3
escola|school|🏫|3
cadeira|chair|🪑|3
correr|run|🏃|3
dormir|sleep|😴|3
comer|eat|🍽️|3
nadar|swim|🏊|3
olá|hello|👋|3
tchau|goodbye|👋|3
obrigado|thank you|🙏|3
sol|sun|☀️|3
lua|moon|🌙|3
estrela|star|⭐|3
chuva|rain|🌧️|3
Qual é o seu nome?|What is your name?||3
Como você está?|How are you?||3
Eu te amo|I love you|❤️|3
Vamos brincar!|Let's play!||3
Quantos anos você tem?|How old are you?||3
Boa noite|Good night|🌙|3
`);
const ESP=words(`
vermelho|rojo|🟥|1
amarelo|amarillo|🟨|1
preto|negro|⬛|1
branco|blanco|⬜|1
cachorro|perro|🐶|1
pássaro|pájaro|🐦|1
peixe|pez|🐟|1
cavalo|caballo|🐴|1
porco|cerdo|🐷|1
coelho|conejo|🐰|1
urso|oso|🐻|1
um|uno|1️⃣|1
dois|dos|2️⃣|1
três|tres|3️⃣|1
quatro|cuatro|4️⃣|1
cinco|cinco|5️⃣|1
seis|seis||2
sete|siete||2
oito|ocho||2
nove|nueve||2
dez|diez|🔟|2
mãe|madre|👩|2
pai|padre|👨|2
irmão|hermano|👦|2
irmã|hermana|👧|2
avô|abuelo|👴|2
avó|abuela|👵|2
maçã|manzana|🍎|2
leite|leche|🥛|2
pão|pan|🍞|2
ovo|huevo|🥚|2
queijo|queso|🧀|2
mão|mano|✋|2
olho|ojo|👁️|2
cabeça|cabeza|🙂|2
livro|libro|📚|3
lápis|lápiz|✏️|3
escola|escuela|🏫|3
cadeira|silla|🪑|3
brincar|jugar|🧸|3
falar|hablar|🗣️|3
ler|leer|📖|3
escrever|escribir|✍️|3
olá|hola|👋|3
tchau|adiós|👋|3
obrigado|gracias|🙏|3
bom dia|buenos días|☀️|3
lua|luna|🌙|3
estrela|estrella|⭐|3
chuva|lluvia|🌧️|3
Como você se chama?|¿Cómo te llamas?||3
Como você está?|¿Cómo estás?||3
Eu te amo|Te quiero|❤️|3
Vamos brincar!|¡Vamos a jugar!||3
Quantos anos você tem?|¿Cuántos años tienes?||3
Boa noite|Buenas noches|🌙|3
`);

const REG=[
 {id:'mat',nm:'Vila dos Números',sub:'Matemática',ic:'🔢',c:'#8b5cf6',gr:'#a78bfa',x:14,y:76,kind:'slime',mons:['Gosma Somadora','Gosma Diminuidora','Gosma Multiplicante'],boss:'Dragão dos Cálculos'},
 {id:'por',nm:'Floresta das Palavras',sub:'Português',ic:'📖',c:'#1f9d55',gr:'#56c27a',x:28,y:51,kind:'mushroom',mons:['Cogumelo Embaralhado','Cogumelo Sem Acento','Cogumelo Silabeiro'],boss:'Dragão do Alfabeto'},
 {id:'ing',nm:'Porto do Inglês',sub:'Inglês',ic:'⚓',c:'#1d7bf2',gr:'#7cc4ff',x:16,y:27,kind:'ghost',mons:['Fantasma Hello','Fantasma Fog','Fantasma Spooky'],boss:'Dragão de Londres'},
 {id:'esp',nm:'Mercado Español',sub:'Espanhol',ic:'💃',c:'#e8590c',gr:'#ffb26b',x:39,y:17,kind:'slime',mons:['Gosma Picante','Gosma Churro','Gosma Olé'],boss:'Dragão Flamenco'},
 {id:'cie',nm:'Jardim da Ciência',sub:'Ciências',ic:'🔬',c:'#0f9f8f',gr:'#5fd3c0',x:57,y:33,kind:'mushroom',mons:['Cogumelo Curioso','Cogumelo Esporento','Cogumelo Gigante'],boss:'Dragão da Natureza'},
 {id:'fis',nm:'Torre da Física',sub:'Física',ic:'🧲',c:'#d6336c',gr:'#f78fb3',x:78,y:19,kind:'robot',mons:['Robô Magnético','Robô Gravidade','Robô Faísca'],boss:'Dragão Elétrico'},
 {id:'log',nm:'Caverna da Lógica',sub:'Lógica e enigmas',ic:'🧩',c:'#5c4bc4',gr:'#9d8df1',x:86,y:52,kind:'ghost',mons:['Fantasma Charada','Fantasma Padrão','Fantasma Enigma'],boss:'Dragão dos Enigmas'},
 {id:'geo',nm:'Terra do Mundo',sub:'Geografia e Brasil',ic:'🌎',c:'#b7791f',gr:'#e6b85c',x:63,y:73,kind:'robot',mons:['Robô Bússola','Robô Mapa','Robô Globo'],boss:'Dragão dos Continentes'},
 {id:'fin',nm:'Castelo do Banco',sub:'Educação financeira',ic:'🏦',c:'#e08e0b',gr:'#ffd166',x:45,y:44,kind:'slime',mons:['Gosma Gastona','Gosma Desperdício','Gosma Dívida'],boss:'Dragão da Inflação'}
];
const reg=id=>REG.find(r=>r.id===id);

/* ========== geradores de perguntas ========== */
function numW(a){const s=new Set([a]);for(const x of shuffle([a+1,a-1,a+2,a-2,a+10,a-10,a+3,a+5]))if(s.size<4&&x>=0)s.add(x);let k=4;while(s.size<4)s.add(a+k++);return[...s].slice(1).map(String)}
function genMat(f){return f<=10?genMat1(f):genMatHi(f)}
function genMat1(f){
 const N='Alice';let q,a,exp;
 const t=f<=2?pick(['add','sub']):f<=4?pick(['add','sub','miss','wp']):f<=6?pick(['add2','sub2','tab','dbl','wp']):f<=8?pick(['tab','tab','wp','wp','big','even']):pick(['div','tab','wp','wp','three','money']);
 const m=f<=2?10:20;
 if(t==='add'){const x=1+R(m-1),y=1+R(m-x);a=x+y;q=`${x} + ${y} = ?`;exp=`${x} + ${y} = ${a}. Dica: comece no ${Math.max(x,y)} e conte mais ${Math.min(x,y)} nos dedinhos.`}
 else if(t==='sub'){const x=2+R(m-1),y=1+R(x);a=x-y;q=`${x} - ${y} = ?`;exp=`${x} - ${y} = ${a}. Tire ${y} de ${x} e veja quanto sobra.`}
 else if(t==='miss'){a=1+R(9);const x=1+R(10);q=`${x} + ? = ${x+a}`;exp=`${x+a} - ${x} = ${a}, então ${x} + ${a} = ${x+a}.`}
 else if(t==='add2'){const x=10+R(60),y=10+R(30);a=x+y;q=`${x} + ${y} = ?`;exp=`Some as dezenas e depois as unidades: ${x} + ${y} = ${a}.`}
 else if(t==='sub2'){const x=30+R(70),y=5+R(x-10);a=x-y;q=`${x} - ${y} = ?`;exp=`${x} - ${y} = ${a}. Confira: ${a} + ${y} = ${x}.`}
 else if(t==='tab'){const tb=f<=6?pick([2,5,10]):f<=8?2+R(8):2+R(9),b=1+R(10);a=tb*b;q=`${tb} × ${b} = ?`;exp=`${tb} × ${b} = ${a}. É o mesmo que juntar ${b} grupos de ${tb}.`}
 else if(t==='dbl'){if(Math.random()<.5){const x=2+R(20);a=x*2;q=`Qual é o dobro de ${x}?`;exp=`Dobro é somar o número com ele mesmo: ${x} + ${x} = ${a}.`}else{a=1+R(15);q=`Qual é a metade de ${a*2}?`;exp=`Metade é dividir em 2 partes iguais: ${a} + ${a} = ${a*2}.`}}
 else if(t==='big'){const ns=new Set();while(ns.size<4)ns.add(10+R(90));const arr=[...ns];a=Math.max(...arr);return{q:'Qual é o MAIOR número?',a:String(a),w:arr.filter(x=>x!==a).map(String),exp:`Olhe primeiro as dezenas: ${a} é o maior.`}}
 else if(t==='even'){a=2*(1+R(20));const w=new Set();while(w.size<3)w.add(2*R(20)+1);return{q:'Qual destes números é PAR?',a:String(a),w:[...w].map(String),exp:`Números pares terminam em 0, 2, 4, 6 ou 8. ${a} é par!`}}
 else if(t==='div'){const b=2+R(f>=10?8:4);a=1+R(10);q=`${a*b} ÷ ${b} = ?`;exp=`Dividir ${a*b} em ${b} grupos iguais dá ${a} em cada, porque ${b} × ${a} = ${a*b}.`}
 else if(t==='three'){const x=1+R(20),y=1+R(20),z=1+R(10);a=x+y+z;q=`${x} + ${y} + ${z} = ?`;exp=`${x} + ${y} = ${x+y}, e ${x+y} + ${z} = ${a}.`}
 else if(t==='money'){const p=2+R(8),n=2+R(4);a=p*n;q=`Um picolé custa R$ ${p}. Quanto custam ${n} picolés?`;exp=`${n} × ${p} = ${a} reais.`}
 else{
  const ws=[
   ()=>{const x=3+R(15),y=2+R(10);return[`${N} tem ${x} figurinhas e ganhou mais ${y}. Quantas ela tem agora?`,x+y,`${x} + ${y} = ${x+y}`]},
   ()=>{const x=8+R(15),y=1+R(7);return[`Havia ${x} pássaros na árvore. ${y} voaram embora. Quantos ficaram?`,x-y,`${x} - ${y} = ${x-y}`]},
   ()=>{const x=5+R(15),y=1+R(5);return[`${N} tinha ${x} balas e deu ${y} para o irmãozinho Davi. Com quantas ela ficou?`,x-y,`${x} - ${y} = ${x-y}`]},
   ()=>{const x=2+R(8),y=2+R(8);return[`No parque há ${x} meninas e ${y} meninos. Quantas crianças ao todo?`,x+y,`${x} + ${y} = ${x+y}`]}];
  if(f>=7)ws.push(()=>{const x=2+R(5),y=2+R(5);return[`Cada caixa tem ${x} lápis. Quantos lápis há em ${y} caixas?`,x*y,`${y} × ${x} = ${x*y}`]},()=>{const y=2+R(4);return[`Um gato tem 4 patas. Quantas patas têm ${y} gatos?`,4*y,`${y} × 4 = ${4*y}`]});
  if(f>=9)ws.push(()=>{const b=2+R(4),c=2+R(5);return[`${N} dividiu ${c*b} biscoitos igualmente entre ${b} amigos. Quantos cada um ganhou?`,c,`${c*b} ÷ ${b} = ${c}`]});
  const r=pick(ws)();q=r[0];a=r[1];exp=r[2]+'.';
 }
 return{q,a:String(a),w:numW(a),exp};
}
function genBank(list,f){const md=f<=3?1:f<=6?2:3;const c=list.filter(x=>x.d<=md),p=c.filter(x=>x.d===md);return pick(p.length&&Math.random()<.6?p:c)}
function genLang(id,f){
 const L=id==='ing'?{nm:'inglês',code:'en-US',list:ENG}:{nm:'espanhol',code:'es-ES',list:ESP};
 const md=f<=3?1:f<=6?2:3,pool=L.list.filter(w=>w.d<=md);
 const p=pool.filter(w=>w.d===md),w=pick(p.length&&Math.random()<.6?p:pool);
 const ph=w.pt.includes(' ')||w.x.includes(' ');
 const others=shuffle(pool.filter(o=>o.x!==w.x&&o.pt!==w.pt&&(o.pt.includes(' ')||o.x.includes(' '))===ph));
 const o3=(others.length>=3?others:shuffle(pool.filter(o=>o.x!==w.x&&o.pt!==w.pt))).slice(0,3);
 if(Math.random()<.5)return{q:`Como se diz "${w.pt}" ${w.e} em ${L.nm}?`,a:w.x,w:o3.map(o=>o.x),exp:`"${w.pt}" em ${L.nm} é "${w.x}".`,say:[[`Como se diz ${w.pt} em ${L.nm}?`,'pt-BR']],after:[[w.x,L.code]]};
 return{q:`O que significa "${w.x}"?`,a:w.pt,w:o3.map(o=>o.pt),exp:`"${w.x}" quer dizer "${w.pt}" ${w.e}.`,say:[['O que significa','pt-BR'],[w.x,L.code]],after:[[w.x,L.code]]};
}
const SYMS=[['🔴','🔵','🟡','🟢'],['🐶','🐱','🐭','🐰'],['⭐','🌙','☀️','☁️'],['🍎','🍌','🍇','🍓'],['🔺','🟦','⚪','💜']];
const ODD=[['frutas',['maçã','banana','uva','pera','manga']],['animais',['gato','cachorro','leão','cavalo','coelho']],['cores',['azul','verde','vermelho','amarelo','roxo']],['transportes',['carro','ônibus','avião','barco','trem']],['partes do corpo',['braço','perna','nariz','orelha','joelho']]];
function genLog(f){
 const t=pick(f>10?['pat','seq','seq','hi','rid']:['pat','seq','odd','rid']);
 if(t==='hi')return genLogHi(f);
 if(t==='rid')return genBank(RID,f);
 if(t==='seq'){let arr,a,exp;
  if(f<=3){const st=1+R(2),a0=1+R(10);arr=[0,1,2,3].map(i=>a0+i*st);a=a0+4*st;exp=`A regra é somar ${st} cada vez.`}
  else if(f<=6){let st=pick([2,3,5,10]),a0=R(20);if(Math.random()<.3){a0+=st*5;st=-st}arr=[0,1,2,3].map(i=>a0+i*st);a=a0+4*st;exp=`A regra é ${st>0?'somar':'tirar'} ${Math.abs(st)} cada vez.`}
  else if(Math.random()<.5){const a0=1+R(3);arr=[a0,a0*2,a0*4,a0*8];a=a0*16;exp='A regra é dobrar o número cada vez.'}
  else{const st=pick([3,4,6,7,9,11]),a0=R(30);arr=[0,1,2,3].map(i=>a0+i*st);a=a0+4*st;exp=`A regra é somar ${st} cada vez.`}
  return{q:`Qual número vem depois?\n${arr.join(', ')}, ?`,a:String(a),w:numW(a),exp};
 }
 if(t==='pat'){const S=shuffle(pick(SYMS));const pat=f<=3?[0,1]:f<=6?pick([[0,1],[0,0,1],[0,1,2]]):pick([[0,0,1],[0,1,2],[0,1,1],[0,1,2,1]]);
  const L=pat.length*2+R(pat.length),shown=[];for(let i=0;i<L;i++)shown.push(S[pat[i%pat.length]]);
  const a=S[pat[L%pat.length]];return{q:`O que vem depois?\n${shown.join(' ')} ❓`,a,w:S.filter(s=>s!==a).slice(0,3),exp:`O padrão se repete: ${pat.map(i=>S[i]).join(' ')}.`};
 }
 const [A,B]=shuffle(ODD),three=shuffle(A[1]).slice(0,3),x=pick(B[1]);
 return{q:`Qual NÃO combina com os outros?\n${shuffle([...three,x]).join(' · ')}`,a:x,w:three,exp:`${x} não é das ${A[0]}. Os outros são ${A[0]}.`};
}
const FIN=bank(`
Você tem 10 moedas e compra um doce de 4. Quantas sobram?|6|4|14|5|10 - 4 = 6. Isso é o que sobra na carteira.|1
O que é poupar?|guardar dinheiro para depois|gastar tudo hoje|jogar dinheiro fora|esquecer o dinheiro|Poupar é guardar uma parte para usar depois ou para comprar algo maior.|1
Qual destes é uma NECESSIDADE?|comida|brinquedo novo|figurinha|sorvete|Necessidades são coisas que precisamos para viver: comida, água, casa e roupa.|1
Qual destes é um DESEJO (uma vontade)?|boneca nova|água|remédio|comida|Desejos são coisas legais de ter, mas não precisamos delas para viver.|1
Onde é mais seguro guardar dinheiro?|no cofrinho ou no banco|no chão|num bolso furado|na rua|No cofrinho ou no banco o dinheiro fica protegido.|1
O mesmo suco custa 5 moedas numa loja e 3 na outra. Qual é melhor?|a de 3 moedas|a de 5 moedas|tanto faz|nenhuma|Comparar preços ajuda a economizar!|1
Doar é…|ajudar quem precisa|perder tudo|gastar com você|esconder dinheiro|Doar uma parte ajuda outras pessoas. Guardar, gastar e doar: os três potinhos!|1
De onde vem o dinheiro dos adultos?|do trabalho|das árvores|da geladeira|do céu|Os adultos trabalham e recebem dinheiro pelo trabalho: o salário.|1
Você quer um brinquedo de 20 moedas e tem 12. Quanto falta?|8|12|32|10|20 - 12 = 8. Guardando um pouquinho por dia você chega lá!|2
O que são juros do cofrinho?|um dinheirinho extra por guardar|uma multa|um doce|um tipo de moeda|Quando você guarda no banco, ele te paga juros: um extra pelo tempo que o dinheiro ficou lá.|2
Se você pega dinheiro emprestado, precisa…|devolver, muitas vezes com juros|nunca devolver|gastar e esquecer|esconder|Empréstimo precisa ser devolvido, normalmente com um pouco a mais: os juros.|2
Quem trabalha recebe…|salário|nada|lição de casa|figurinha|Salário é o dinheiro que a pessoa recebe pelo trabalho.|2
O que acontece se você não paga uma dívida na data?|ela fica maior com multa|ela some|ganha um prêmio|nada|Dívida atrasada cresce com multa e juros. Por isso é bom pagar em dia!|2
Emprestar dinheiro para um amigo…|tem risco: ele pode atrasar|sempre volta em dobro|nunca volta|é proibido|Emprestar é legal, mas tem risco. Empreste só o que você pode ficar sem.|2
Investir é…|colocar dinheiro para tentar fazer ele crescer|jogar dinheiro fora|gastar com doces|esconder embaixo da cama|Investir pode fazer o dinheiro crescer, mas também pode perder um pouco.|3
Qual investimento tem MAIS risco?|o que pode ganhar muito ou perder muito|o cofrinho|o que sempre rende um pouquinho|não investir|Risco alto: pode ganhar muito, mas também perder muito.|3
Por que não colocar todo o dinheiro num só investimento?|para não perder tudo de uma vez|porque é feio|porque é proibido|não tem motivo|Dividir o dinheiro em várias partes diminui o risco. Não coloque todos os ovos na mesma cesta!|3
O que é um orçamento?|um plano de quanto gastar e guardar|um tipo de bolo|uma moeda|um banco|Orçamento é planejar o dinheiro antes de gastar.|3
Por que é bom ter uma reserva de dinheiro?|para emergências|para jogar fora|não é bom|para perder|A reserva ajuda quando acontece algo inesperado.|3
O que é inflação?|quando as coisas ficam mais caras com o tempo|um balão|um tipo de banco|quando tudo fica de graça|Inflação é quando os preços sobem. O mesmo dinheiro compra menos coisas.|3
`);
function genFin(f){
 if(Math.random()<.55)return genBank(FIN,f);
 const t=f<=3?pick(['troco','total']):f<=6?pick(['troco','total','falta']):pick(['falta','juros','dias','total']);
 let q,a,exp;
 if(t==='troco'){const pay=pick(f<=3?[5,10]:[10,20,50]),c=1+R(pay-1);a=pay-c;q=`Você pagou ${pay} moedas por um lanche de ${c} moedas. Qual é o troco?`;exp=`Troco = o que pagou menos o preço: ${pay} - ${c} = ${a}.`}
 else if(t==='total'){const p1=1+R(f<=3?5:15),p2=1+R(f<=3?4:15);a=p1+p2;q=`Um lápis custa ${p1} moedas e uma borracha custa ${p2}. Quanto custam os dois?`;exp=`${p1} + ${p2} = ${a} moedas.`}
 else if(t==='falta'){const price=20+R(80),have=5+R(price-6);a=price-have;q=`O patinete custa ${price} moedas. Alice tem ${have}. Quanto falta?`;exp=`${price} - ${have} = ${a}. Guardando um pouco por dia, ela chega lá!`}
 else if(t==='juros'){const v=pick([10,20,50,100]),j=pick([10,20]);a=v+v*j/100;q=`Você guardou ${v} moedas e o banco paga ${j}% de juros. Com quantas fica?`;exp=`${j}% de ${v} é ${v*j/100}. ${v} + ${v*j/100} = ${a}.`}
 else{const d=2+R(5),pd=pick([2,3,5,10]);a=d*pd;q=`Se você guardar ${pd} moedas por dia, quanto terá em ${d} dias?`;exp=`${d} × ${pd} = ${a}. Pouquinho todo dia vira muito!`}
 return{q,a:String(a),w:numW(a),exp};
}
function gen(rid,f){switch(rid){case'mat':return genMat(f);case'por':return genBank(POR,f);case'ing':case'esp':return genLang(rid,f);case'cie':return genBank(CIE,f);case'fis':return genBank(FIS,f);case'log':return genLog(f);case'fin':return genFin(f);default:return genBank(GEO,f)}}

/* ===== matemática sem fim: f > 10 ===== */
const fracW=(a)=>{const[n,d]=a.split('/').map(Number);const s=new Set();for(const w of [`${n+1}/${d}`,`${Math.max(1,n-1)}/${d}`,`${n}/${d+1}`,`${d}/${n}`,`${n+2}/${d}`,`${n}/${d*2}`])if(w!==a&&s.size<3)s.add(w);return[...s]};
function genMatHi(f){
 const T=f<=15?['mul','div','add3','sub3','time','frac','wpm']:f<=25?['mul21','div2','fracq','pct','perim','min','money','wpm','add3']:['mul22','div3','ops','pct2','fracadd','sq','eq','perim','money','mul21'];
 const t=pick(T);let q,a,exp;
 if(t==='mul'){const x=2+R(9),y=2+R(9);a=x*y;q=`${x} × ${y} = ?`;exp=`${x} × ${y} = ${a}.`}
 else if(t==='div'){const b=2+R(9),c=2+R(9);a=c;q=`${b*c} ÷ ${b} = ?`;exp=`${b} × ${c} = ${b*c}, então ${b*c} ÷ ${b} = ${c}.`}
 else if(t==='add3'){const x=100+R(f*30),y=10+R(f*15);a=x+y;q=`${x} + ${y} = ?`;exp=`Some unidades, dezenas e centenas: ${x} + ${y} = ${a}.`}
 else if(t==='sub3'){const x=150+R(400),y=20+R(120);a=x-y;q=`${x} - ${y} = ?`;exp=`${x} - ${y} = ${a}. Confira: ${a} + ${y} = ${x}.`}
 else if(t==='time'){const h=1+R(9),d=1+R(5);a=h+d;q=`Agora são ${h} horas. Que horas serão daqui a ${d} horas?`;exp=`${h} + ${d} = ${a} horas.`}
 else if(t==='frac'){const d=pick([2,3,4,5]),k=1+R(8);a=k;q=`Quanto é 1/${d} de ${d*k}?`;exp=`1/${d} é dividir em ${d} partes iguais: ${d*k} ÷ ${d} = ${k}.`}
 else if(t==='mul21'){const x=11+R(f>25?80:40),y=2+R(8);a=x*y;q=`${x} × ${y} = ?`;exp=`${Math.floor(x/10)*10} × ${y} = ${Math.floor(x/10)*10*y} e ${x%10} × ${y} = ${(x%10)*y}. Somando: ${a}.`}
 else if(t==='div2'){const b=2+R(8),c=11+R(30);a=c;q=`${b*c} ÷ ${b} = ?`;exp=`${b} × ${c} = ${b*c}.`}
 else if(t==='fracq'){const d=pick([2,3,4,5,10]),n=1+R(d-1)||1,k=2+R(9);a=n*k;q=`Quanto é ${n}/${d} de ${d*k}?`;exp=`1/${d} de ${d*k} é ${k}. Então ${n}/${d} é ${n} × ${k} = ${a}.`}
 else if(t==='pct'){const p=pick([10,50,25]),v=pick([20,40,60,80,100,200,120]);a=v*p/100;q=`Quanto é ${p}% de ${v}?`;exp=p===50?`50% é a metade: ${a}.`:p===25?`25% é um quarto: ${v} ÷ 4 = ${a}.`:`10% é dividir por 10: ${a}.`}
 else if(t==='pct2'){const p=pick([20,30,75,5]),v=pick([40,60,80,100,200,300]);a=v*p/100;q=`Quanto é ${p}% de ${v}?`;exp=`1% de ${v} é ${v/100}. ${p}% é ${p} × ${v/100} = ${a}.`}
 else if(t==='perim'){const w=2+R(12),h=2+R(12);if(Math.random()<.5){a=2*(w+h);q=`Um retângulo tem lados ${w} e ${h}. Qual é o perímetro (a volta toda)?`;exp=`${w} + ${h} + ${w} + ${h} = ${a}.`}else{a=w*h;q=`Um retângulo tem lados ${w} e ${h}. Qual é a área?`;exp=`Área = ${w} × ${h} = ${a} quadradinhos.`}}
 else if(t==='min'){const h=1+R(3),half=Math.random()<.5;a=h*60+(half?30:0);q=`${h} hora${h>1?'s':''}${half?' e meia':''} = quantos minutos?`;exp=`1 hora = 60 minutos. ${h} × 60${half?' + 30':''} = ${a}.`}
 else if(t==='money'){const p=1+R(20),c=pick([0,25,50,75]),pay=pick([20,50,100].filter(v=>v>p+1));const tot=p*100+c,tr=pay*100-tot;a=`R$ ${Math.floor(tr/100)},${String(tr%100).padStart(2,'0')}`;q=`Comprou algo de R$ ${p},${String(c).padStart(2,'0')} e pagou com R$ ${pay},00. Qual o troco?`;exp=`${pay},00 - ${p},${String(c).padStart(2,'0')} = ${a.slice(3)}.`;
  const w=new Set();for(const d of [100,-100,50,-50,25,1000])if(tr+d>0&&w.size<3)w.add(`R$ ${Math.floor((tr+d)/100)},${String((tr+d)%100).padStart(2,'0')}`);return{q,a,w:[...w],exp}}
 else if(t==='wpm'){const x=3+R(9),y=3+R(9),it=pick(['figurinhas','moedas','flores','livros','cristais']);a=x*y;q=`Alice tem ${y} saquinhos com ${x} ${it} em cada. Quantas ${it} ao todo?`;exp=`${y} × ${x} = ${a}.`}
 else if(t==='mul22'){const x=11+R(19),y=11+R(14);a=x*y;q=`${x} × ${y} = ?`;exp=`${x} × ${y} = ${x} × ${Math.floor(y/10)*10} + ${x} × ${y%10} = ${x*Math.floor(y/10)*10} + ${x*(y%10)} = ${a}.`}
 else if(t==='div3'){const b=3+R(7),c=20+R(80);a=c;q=`${b*c} ÷ ${b} = ?`;exp=`${b} × ${c} = ${b*c}.`}
 else if(t==='ops'){const x=2+R(9),y=2+R(9),z=2+R(5);if(Math.random()<.5){a=x+y*z;q=`${x} + ${y} × ${z} = ?`;exp=`Primeiro a multiplicação: ${y} × ${z} = ${y*z}. Depois ${x} + ${y*z} = ${a}.`}else{a=(x+y)*z;q=`(${x} + ${y}) × ${z} = ?`;exp=`Primeiro o parêntese: ${x+y}. Depois ${x+y} × ${z} = ${a}.`}}
 else if(t==='fracadd'){const d=pick([3,4,5,6,7,8,10]),n1=1+R(d-2),n2=1+R(Math.max(1,d-n1-1));a=`${n1+n2}/${d}`;return{q:`${n1}/${d} + ${n2}/${d} = ?`,a,w:fracW(a),exp:`Mesmo denominador: some só os de cima. ${n1} + ${n2} = ${n1+n2}, então ${a}.`}}
 else if(t==='sq'){const x=2+R(13);a=x*x;q=`Quanto é ${x}² (${x} × ${x})?`;exp=`${x} × ${x} = ${a}.`}
 else{const x=2+R(20),k=2+R(8),b=R(15);a=x;q=`Descubra o número secreto ⭐: ⭐ × ${k}${b?` + ${b}`:''} = ${x*k+b}`;exp=`${x*k+b}${b?` - ${b} = ${x*k}, e`:''} ${x*k} ÷ ${k} = ${x}.`}
 return{q,a:String(a),w:numW(a),exp};
}
function genLogHi(f){
 const t=pick(['mul','sq','fib','alt','two']);let arr,a,exp;
 if(t==='mul'){const k=pick([2,3,4]),a0=1+R(3);arr=[0,1,2,3].map(i=>a0*k**i);a=a0*k**4;exp=`A regra é multiplicar por ${k}.`}
 else if(t==='sq'){const s=1+R(4);arr=[0,1,2,3].map(i=>(s+i)**2);a=(s+4)**2;exp=`São quadrados: ${s}×${s}, ${s+1}×${s+1}, ... o próximo é ${s+4}×${s+4} = ${a}.`}
 else if(t==='fib'){const x=1+R(3),y=x+R(3);arr=[x,y];while(arr.length<5)arr.push(arr[arr.length-1]+arr[arr.length-2]);a=arr[3]+arr[4];exp=`Cada número é a soma dos dois anteriores: ${arr[3]} + ${arr[4]} = ${a}.`}
 else if(t==='alt'){const p=2+R(5),m=1+R(3),a0=10+R(20);arr=[a0];for(let i=0;i<4;i++)arr.push(arr[i]+(i%2?-m:p));a=arr[4]+p;arr=arr.slice(0,5);exp=`A regra alterna: +${p}, -${m}, +${p}...`}
 else{const st=1+R(3);arr=[0,1,2,3,4].map(i=>1+i*(i+1)/2*st);a=1+15*st;exp=`O pulo cresce: +${st}, +${2*st}, +${3*st}, +${4*st}, +${5*st}.`}
 return{q:`Qual número vem depois?\n${arr.join(', ')}, ?`,a:String(a),w:numW(a),exp};
}
