// ✏️ Personalização central: textos, datas, perguntas, fotos e surpresas vivem aqui.
const CONFIG = {
  nomes: ["Gabriel", "Renatta"],
  frase: "Cada segundo com você vira memória.",
  senhaEntrada: "1706", // use null para abrir sem senha
  primeiroBeijo: "2026-06-10T00:00",
  namoro: "2026-06-17T00:00",
  fotoCapa: "./assets/fotos/foto-01.jpg",
  musica: "", // informe ./assets/audio/musica.mp3 depois de adicionar o arquivo
  musicaTitulo: "Nossa canção",
  musicaLegenda: "A música que me faz lembrar de você.",

  capitulos: [
    { foto: "./assets/fotos/foto-02.jpg", data: "10/06", titulo: "O primeiro beijo", legenda: "Debaixo de um guarda-chuva, num ponto de ônibus, o mundo ficou só nosso." },
    { foto: "./assets/fotos/foto-03.jpg", data: "Um registro nosso", titulo: "Risadas sem motivo", legenda: "Os dias comuns também merecem virar lembrança." },
    { foto: "./assets/fotos/foto-04.jpg", data: "Um carinho", titulo: "Cesta, abraço e sorriso", legenda: "O melhor presente continua sendo ver você sorrir." },
    { foto: "./assets/fotos/foto-05.jpg", data: "Um passeio", titulo: "Lado a lado", legenda: "Qualquer caminho fica mais bonito com você por perto." },
    { foto: "./assets/fotos/foto-06.jpg", data: "Um passeio", titulo: "Mais um clique", legenda: "Mais um pedacinho da nossa coleção de momentos." },
    { foto: "./assets/fotos/foto-07.jpg", data: "Uma lembrança", titulo: "Nosso universo", legenda: "Até os passeios mais simples ganham brilho quando são juntos." }
  ],
  cliques: [
    { foto: "./assets/fotos/foto-08.jpg", data: "Um instante", titulo: "Seu sorriso", legenda: "Um daqueles detalhes que melhoram qualquer dia." },
    { foto: "./assets/fotos/foto-09.jpg", data: "Um retrato", titulo: "Seu olhar", legenda: "Eu poderia passar muito tempo admirando você." },
    { foto: "./assets/fotos/foto-10.jpg", data: "Um retrato", titulo: "Seu jeito", legenda: "Cada detalhe seu tem uma personalidade que eu amo." },
    { foto: "./assets/fotos/foto-11.jpg", data: "Nós dois", titulo: "Pausa para descansar", legenda: "Até a pausa mais simples vira boa lembrança." },
    { foto: "./assets/fotos/foto-12.jpg", data: "Bobeiras", titulo: "Sem perder a graça", legenda: "Com filtro ou sem filtro, a gente encontra motivo para rir." },
    { foto: "./assets/fotos/foto-13.jpg", data: "Passeio", titulo: "Com o Freddy", legenda: "Uma turma, um urso gigante e mais uma história para contar." }
  ],

  polaroids: [
    { foto: "./assets/fotos/foto-01.jpg", titulo: "Um abraço que fica", data: "Um registro nosso", local: "Local não registrado no arquivo", verso: "Um daqueles abraços que dizem muito sem precisar de nenhuma palavra. Que bom que a gente pode guardar esse instante." },
    { foto: "./assets/fotos/foto-02.jpg", titulo: "Carinho sem aviso", data: "Um instante", local: "Área externa", verso: "Um beijo roubado da rotina e guardado aqui para sempre. Gosto de como até um clique consegue trazer a sensação daquele carinho." },
    { foto: "./assets/fotos/foto-03.jpg", titulo: "Nosso jeito de rir", data: "Um registro nosso", local: "Área externa", verso: "A gente, do nosso jeito: um pouco de pose, um pouco de bagunça e muita vontade de estar perto." },
    { foto: "./assets/fotos/foto-04.jpg", titulo: "Um gesto de carinho", data: "Uma surpresa", local: "Local do presente não identificado", verso: "Uma lembrança de um dia de presente, abraço e sorriso. No fim, o que mais importa é poder dividir esses momentos." },
    { foto: "./assets/fotos/foto-05.jpg", titulo: "Dois no mesmo caminho", data: "Um passeio", local: "Durante um passeio", verso: "Não preciso que todo caminho seja extraordinário. Só quero continuar tendo você ao meu lado enquanto a gente descobre os próximos." },
    { foto: "./assets/fotos/foto-06.jpg", titulo: "Mais uma memória", data: "Um passeio", local: "Durante um passeio", verso: "Mais uma fotografia para provar que a felicidade também mora nas coisas simples: sair, conversar e ficar juntinho." },
    { foto: "./assets/fotos/foto-07.jpg", titulo: "Dia de passeio", data: "Uma lembrança", local: "Painel de evento / passeio", verso: "Um registro de passeio que agora também faz parte do nosso pequeno arquivo de momentos favoritos." },
    { foto: "./assets/fotos/foto-08.jpg", titulo: "Seu sorriso", data: "Um retrato", local: "Local não registrado no arquivo", verso: "Eu gosto desse sorriso. Gosto da alegria que ele carrega e da facilidade com que consegue melhorar meu dia." },
    { foto: "./assets/fotos/foto-09.jpg", titulo: "Você, simplesmente", data: "Um retrato", local: "No carro", verso: "Não precisa acontecer nada grandioso. Às vezes, só olhar para você já é a parte boa do dia." },
    { foto: "./assets/fotos/foto-10.jpg", titulo: "Seu jeito único", data: "Um retrato", local: "Local não registrado no arquivo", verso: "Seu estilo, suas expressões e todos esses detalhes que fazem você ser exatamente quem é. Eu amo conhecer cada pedacinho." },
    { foto: "./assets/fotos/foto-11.jpg", titulo: "No mesmo quadro", data: "Nós dois", local: "Local não registrado no arquivo", verso: "Uma foto simples, mas cheia de presença. É assim que eu quero continuar: dividindo o espaço, o tempo e a vida." },
    { foto: "./assets/fotos/foto-12.jpg", titulo: "A nossa palhaçada", data: "Bobeiras", local: "Registro divertido", verso: "A gente não precisa levar tudo tão a sério. Ainda bem que temos nossas bobeiras para deixar os dias mais leves." },
    { foto: "./assets/fotos/foto-13.jpg", titulo: "Com o Freddy", data: "Um passeio", local: "Durante um passeio", verso: "Um encontro com um urso gigante e mais uma lembrança para a nossa coleção. Que nunca faltem passeios assim." }
  ],

  cartas: [
    { titulo: "Abra quando sentir saudade", texto: "Se você está lendo isto com saudade, saiba que ela mora aqui também. Fecha os olhos e lembra do nosso último abraço: ele continua valendo até o próximo." },
    { titulo: "Abra num dia difícil", texto: "Você não precisa dar conta de tudo hoje. Respira. Eu acredito em você até nas horas em que você esquece de acreditar, e estou do seu lado." },
    { titulo: "Abra no nosso mesversário", texto: "Mais um mês escolhendo você. O que começou com um beijo virou o meu jeito favorito de contar o tempo. Obrigado por cada dia, inclusive os bagunçados." }
  ],
  cartaPrincipal: "Renatta, se eu pudesse voltar a alguns momentos, não seria para mudar nada. Seria para sentir de novo a expectativa do começo, a alegria das nossas primeiras conversas, o frio na barriga daquele beijo debaixo do guarda-chuva e a felicidade de te pedir em namoro. Eu gosto da nossa história até nas partes engraçadas e caóticas. Obrigado por dividir seus dias comigo, por me deixar conhecer seu mundo e por construir o nosso. Ainda temos muitos lugares para conhecer, filmes para assistir, jogos para jogar e memórias para guardar. Eu amo você — e quero continuar escolhendo você, um dia de cada vez.",
  mensagemRaspadinha: "Meu lugar favorito no mundo ainda é qualquer lugar onde você esteja. Te amo, Renatta! ♥",
  mensagemSecreta: "Prometo continuar criando momentos com você: conhecer lugares novos, rir das nossas próprias trapalhadas, apoiar seus sonhos e construir um futuro em que a gente ainda se reconheça no olhar. Quando o mundo ficar barulhento, lembra: eu estou no seu time.",
  segredoEasterEgg: "Você encontrou nosso pequeno segredo. Que a nossa história continue sendo esse lugar onde cabem sonhos enormes, piadas internas, aventuras inesperadas e um amor que cresce nos detalhes.",

  abraQuando: [
    { tema: "Estiver com saudade", icone: "♡", mensagem: "Fecha os olhos por um instante e lembra de um abraço nosso. A distância pode ocupar espaço, mas nunca muda o carinho que eu sinto. Já estou contando os momentos até te ver de novo." },
    { tema: "Tiver um dia difícil", icone: "☁", mensagem: "Você não precisa resolver tudo de uma vez. Respira, descansa e vai no seu tempo. Eu acredito em você e não vou gostar menos de você nos dias em que tudo parecer pesado." },
    { tema: "Quiser sorrir", icone: "✦", mensagem: "Lembra da bola de vôlei chamada Babi, das nossas implicâncias e das histórias que parecem inventadas? A gente já colecionou motivos para rir. Ainda vamos colecionar muitos outros." },
    { tema: "Precisar de um abraço", icone: "♡", mensagem: "Imagina meus braços ao seu redor, sem pressa e sem precisar explicar nada. Você pode descansar um pouquinho. Eu estou aqui, do seu lado." },
    { tema: "For dormir", icone: "☾", mensagem: "Que sua noite seja tranquila e que amanhã venha mais leve. Obrigado por existir na minha vida. Espero que você durma sabendo o quanto é amada." },
    { tema: "Chegar nosso próximo mês", icone: "✧", mensagem: "Mais um capítulo, mais histórias e mais motivos para escolher você. Que a gente continue crescendo junto, sem perder a leveza e a vontade de se surpreender." }
  ],

  frasesAmor: [
    "Com você, até o dia mais comum ganha cor.",
    "Eu não preciso de pressa: o meu lugar favorito é onde você está.",
    "Você é a minha calma e a minha alegria ao mesmo tempo.",
    "Amar você é a decisão mais fácil que eu já tomei.",
    "Se o amor tem endereço, o meu é o seu abraço.",
    "Todo dia eu escolho você de novo, e sempre com o mesmo sorriso.",
    "Você transformou o meu ‘talvez’ em ‘com certeza’.",
    "O melhor do meu dia é saber que você existe."
  ],
  frasesForca: [
    "Você é mais forte do que imagina. Respira e segue, um passo de cada vez.",
    "Dias difíceis passam, e você já superou todos os que apareceram até aqui.",
    "Não precisa ser perfeita. Precisa ser você, e isso já basta.",
    "Seus sonhos têm o tamanho certo: grandes. Continue.",
    "Descansar também é avançar. Cuide de você com carinho.",
    "Cada pequena conquista conta. Estou orgulhoso de você.",
    "Acredite no seu tempo: florescer não tem prazo.",
    "Se der medo, vá com medo mesmo. Eu estou torcendo por você daqui."
  ],
  promessas: [
    "Ouvir você de verdade, mesmo quando o assunto for difícil.",
    "Comemorar cada conquista sua como se fosse minha.",
    "Estar por perto nos dias bons e, principalmente, nos ruins.",
    "Continuar te surpreendendo com os pequenos detalhes.",
    "Fazer da nossa história a minha parte favorita da vida."
  ],

  musicas: [
    { titulo: "Linha do Equador", artista: "Djavan", busca: "Linha do Equador Djavan", dedicatoria: "Porque o mundo é grande, mas o meu norte é você.", link: "" },
    { titulo: "Ma Meilleure Ennemie", artista: "Stromae & Pomme", dedicatoria: "Para lembrar que a gente é dupla até nas brigas bobas.", link: "" },
    { titulo: "She's My Collar", artista: "Gorillaz feat. Kali Uchis", dedicatoria: "Pelo seu jeito único, que nenhuma playlist explica.", link: "" },
    { titulo: "She", artista: "Tyler, The Creator · Goblin", busca: "She Goblin Tyler The Creator", dedicatoria: "Porque toda vez que penso em você, essa música toca na minha cabeça.", link: "" },
    { titulo: "Lonely Day", artista: "System of a Down", dedicatoria: "Para os dias em que você precisar lembrar que não está sozinha.", link: "" }
  ],

  motivos: [
    "Porque você faz um dia comum parecer especial.",
    "Porque o seu riso desarma qualquer mau humor.",
    "Porque com você eu posso ser exatamente quem sou.",
    "Porque você lembra dos detalhes que eu nem percebi ter contado.",
    "Porque o seu abraço tem gosto de casa.",
    "Porque você me faz querer ser alguém melhor.",
    "Porque até o silêncio ao seu lado é bom.",
    "Porque você cuida de quem ama sem pedir nada em troca.",
    "Porque o seu sorriso é um dos meus lugares favoritos."
  ],

  linhaDoTempo: [
    { data: "O começo", titulo: "Primeiro dia de aula", texto: "A gente se viu pela primeira vez na sala de Engenharia Elétrica. Eu reparei no seu cabelo e no seu estilo — sem imaginar tudo o que ainda viria." },
    { data: "Um corredor", titulo: "A blusa esquecida", texto: "Você deixou a blusa cair e foi embora. Eu guardei e esperei uma oportunidade para devolver. Foi nossa primeira interação." },
    { data: "Vôlei & WhatsApp", titulo: "Uma amizade com nome próprio", texto: "Vieram o vôlei, as implicâncias nas mensagens e a bola que ganhou nome: Babi." },
    { data: "29 de maio", titulo: "A sessão de Backrooms", texto: "O cinema para assistir Backrooms foi a faísca que fez a amizade acender e a conversa não parar mais." },
    { data: "10 de junho", titulo: "O primeiro beijo", texto: "Uma tarde desenhando no braço um do outro, um guarda-chuva e um beijo no ponto de ônibus. Um dia que merece replay." },
    { data: "15 de junho", titulo: "Digital Circus", texto: "Mais um filme juntos, mais uma memória e mais um pedacinho da nossa conexão." },
    { data: "17 de junho", titulo: "O pedido de namoro", texto: "O dia em que o Gabriel fez o pedido e a nossa história ganhou oficialmente um novo nome: nós." },
    { data: "19 de julho", titulo: "Um passo importante", texto: "O dia em que pedi sua mão aos seus pais. Um gesto de compromisso com o futuro que quero construir ao seu lado." },
    { data: "DNJ & outras aventuras", titulo: "Torre, gincana e caos", texto: "A torre, a corrida que eu ganhei, o Roblox e o dia em que ficamos presos na comunidade depois que o professor Álvaro estourou o cano. Nossa coleção de histórias improváveis." }
  ],

  quiz: [
    { pergunta: "Qual era o nome da nossa bola de vôlei?", opcoes: ["Babi", "Renatta", "Freddy", "Backrooms"], correta: 0, elogio: "Você nunca esquece a Babi! Uma celebridade do nosso começo. ♥" },
    { pergunta: "O que a Renatta deixou cair no corredor?", opcoes: ["O celular", "A blusa", "Um livro", "A mochila"], correta: 1, elogio: "A blusa que virou a desculpa para nossa primeira interação. ♥" },
    { pergunta: "Quem estourou o cano e causou aquele episódio na comunidade?", opcoes: ["O professor Álvaro", "O Gabriel", "A Babi", "Um vizinho"], correta: 0, elogio: "O professor Álvaro entrou para a história — literalmente. ♥" },
    { pergunta: "Quem ganhou a corrida na gincana do DNJ?", opcoes: ["Renatta", "Gabriel", "Os dois", "A gente não lembra"], correta: 1, elogio: "Gabriel levou essa! Mas a melhor vitória é ter você por perto. ♥" },
    { pergunta: "Qual filme vocês foram assistir no cinema em 29 de maio?", opcoes: ["Digital Circus", "Toy Story", "Backrooms", "Jogos Vorazes"], correta: 2, elogio: "Backrooms: o filme que fez a conversa continuar depois da sessão. ♥" },
    { pergunta: "O que vocês assistiram juntos em 15 de junho?", opcoes: ["Digital Circus", "Backrooms", "Roblox", "Toy Story"], correta: 0, elogio: "Digital Circus entrou para a lista das nossas sessões especiais. ♥" }
  ],

  vales: [
    { id: "jantar", titulo: "Vale um jantar especial", detalhe: "Feito por mim, com direito a sobremesa." },
    { id: "cinema", titulo: "Vale uma maratona de filmes", detalhe: "Você escolhe os filmes e a pipoca é por minha conta." },
    { id: "massagem", titulo: "Vale uma massagem relaxante", detalhe: "Sem pressa, com carinho e uma pausa na correria." },
    { id: "passeio", titulo: "Vale escolher o próximo passeio", detalhe: "O destino é seu. A companhia já está garantida." }
  ],

  cinemaGames: [
    { nome: "Backrooms", tipo: "O começo no cinema", detalhe: "A sessão que fez a conversa não querer acabar." },
    { nome: "Digital Circus", tipo: "15 de junho", detalhe: "Mais um filme que virou parte da nossa história." },
    { nome: "Toy Story", tipo: "Maratona", detalhe: "Todos os filmes: uma missão para repetir." },
    { nome: "Jogos Vorazes", tipo: "Maratona", detalhe: "Uma saga para assistir juntinhos." },
    { nome: "Roblox", tipo: "Modo caos", detalhe: "Construções, partidas e histórias que só a gente entende." },
    { nome: "DNJ", tipo: "Aventura real", detalhe: "Torre, gincana, corrida e lembranças inesquecíveis." }
  ],

  mensagemFinal: "A melhor parte da nossa história é que ela está só começando. Eu te amo, Renatta. Obrigado por construir esse universo comigo."
};
