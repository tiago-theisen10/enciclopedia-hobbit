import { useState, useMemo, useEffect } from "react";

const CHAPTERS = [
  { num: 0,  title: "Início (sem spoilers)" },
  { num: 1,  title: "Cap. 1 — Uma Festa Inesperada" },
  { num: 2,  title: "Cap. 2 — Carneiros Assados" },
  { num: 3,  title: "Cap. 3 — Uma Curta Estada" },
  { num: 4,  title: "Cap. 4 — Pelo Pé da Montanha" },
  { num: 5,  title: "Cap. 5 — Adivinhas no Escuro" },
  { num: 6,  title: "Cap. 6 — Da Frigideira para o Fogo" },
  { num: 7,  title: "Cap. 7 — Estranha Hospedagem" },
  { num: 8,  title: "Cap. 8 — Moscas e Aranhas" },
  { num: 9,  title: "Cap. 9 — Barris Fora d'Água" },
  { num: 10, title: "Cap. 10 — Bem-vindos à Frente d'Água" },
  { num: 11, title: "Cap. 11 — Na Soleira da Porta" },
  { num: 12, title: "Cap. 12 — Informações de Dentro" },
  { num: 13, title: "Cap. 13 — Não em Casa" },
  { num: 14, title: "Cap. 14 — Fogo e Água" },
  { num: 15, title: "Cap. 15 — A Nuvem de Corvos" },
  { num: 16, title: "Cap. 16 — Um Gatuno na Noite" },
  { num: 17, title: "Cap. 17 — A Nuvem Estoura" },
  { num: 18, title: "Cap. 18 — A Viagem de Volta" },
  { num: 19, title: "Cap. 19 — O Último Estágio" },
];

// ─────────────────────────────────────────────────────────────────
// AUDITORIA DE CAPÍTULOS — regras aplicadas:
//
// Cap.1  — A festa, os anãos chegam, Bilbo aceita e parte
// Cap.2  — Trolls capturados, libertados por Gandalf, esconderijo das armas
// Cap.3  — Chegada a Valfenda, runas de lua reveladas
// Cap.4  — Montanhas Névoa, tempestade, captura em Goblin-town
// Cap.5  — Bilbo encontra o Anel, Gollum, jogo de adivinhas, fuga
// Cap.6  — Fuga dos goblins, perseguição dos Wargs, resgate pelas Águias
// Cap.7  — Casa de Beorn, Gandalf parte para o sul (motivo vago)
// Cap.8  — Mirkwood, aranhas, anões capturados pelos elfos
// Cap.9  — Bilbo planeja fuga pelos barris
// Cap.10 — Esgaroth, o Mestre, chegada triunfal, Bard apresentado
// Cap.11 — Montanha Solitária, busca pela porta secreta
// Cap.12 — Bilbo entra sozinho, conversa com Smaug, descobre a falha
// Cap.13 — Anões entram em Erebor, Bilbo acha o Arkenstone, guarda segredo
// Cap.14 — Smaug ataca Esgaroth, Bard o mata, cidade destruída
// Cap.15 — Exércitos se aproximam, corvos, Thorin endurece
// Cap.16 — Bilbo entrega o Arkenstone a Bard e Thranduil
// Cap.17 — Batalha dos Cinco Exércitos começa, Beorn e Águias chegam
// Cap.18 — Thorin morre, fim da batalha, Bilbo recebe sua parte
// Cap.19 — Viagem de volta, Gandalf revela seus motivos reais, Bilbo chega em casa
// ─────────────────────────────────────────────────────────────────

const ENTRIES = [

  // ══════════════════════════════════════════
  // PERSONAGENS PRINCIPAIS
  // ══════════════════════════════════════════

  {
    id:"bilbo", type:"personagem",
    name:"Bilbo Bolseiro", subtitle:"Hobbit do Condado — O Ladrão da Companhia",
    icon:"🧙", iconBg:"#e8f5e9", iconBorder:"#4caf50",
    unlocksAtChapter:1,
    tags:["Hobbit","Protagonista","Ladrão"],
    sections:[
      {
        title:"Identidade & Origem",
        unlocksAtChapter:1,
        content:`Bilbo Bolseiro nasceu em 22 de setembro do ano 2890 da Terceira Era, na Colina de Bolseiro, em Fim-d'Aldeia, no Condado. É filho de Bungo Bolseiros e Belladonna Tûk — um casamento que uniu as duas famílias mais respeitadas do Condado.\n\nAo início da história, Bilbo tem 50 anos — equivalente à meia-idade hobbit. É considerado plenamente estabelecido, previsível e respeitável. Nunca havia saído do Condado para nenhuma aventura séria.`,
      },
      {
        title:"A Herança Bolseiros & Tûk",
        unlocksAtChapter:1,
        content:`Como todo hobbit, Bilbo é baixo (cerca de 90 cm), com pés largos e cabeludos que dispensam sapatos. Tem rosto rechonchudo e bondoso com olhos castanhos brilhantes.\n\nSua personalidade é dividida entre duas heranças: a parte Bolseiros — prudente, avessa a aventuras, amante de rotinas e seis refeições diárias — e a parte Tûk — inquieta, corajosa, capaz de agir por impulso. Gandalf enxerga o potencial Tûk nele antes que o próprio Bilbo o perceba.`,
      },
      {
        title:"O Recrutamento por Gandalf",
        unlocksAtChapter:1,
        content:`Gandalf marca a porta de Bilbo com um símbolo rúnico que significa "Gatunice: trabalho bom e barato; discreto e pronto para grandes aventuras". No dia seguinte, treze anãos aparecem à sua porta um por um, do maior ao menor, até a chegada de Thorin Escudo-de-Carvalho.\n\nBilbo quase desmaia ao ouvir a proposta de acompanhar a Companhia até Erebor como décimo quarto membro e "gatuno". Mas ao amanhecer do dia seguinte, algo acorda nele — e ele corre para alcançar a Companhia sem sequer pegar seu lenço.`,
      },
      {
        title:"Picada — A Faca Élfica",
        unlocksAtChapter:2,
        content:`No esconderijo dos trolls, após Gandalf libertá-los, Bilbo encontra uma faca curta de fabricação élfica antiga — pequena o suficiente para ele usar como espada. Ele a leva consigo, sem ainda saber ao certo para que irá servir.`,
      },
      {
        title:"Picada ganha seu nome",
        unlocksAtChapter:8,
        content:`Em Mirkwood, Bilbo usa a faca élfica pela primeira vez para matar sozinho uma das aranhas gigantes que amarraram os anãos. Ao nomear a faca "Picada" (Sting) naquele momento, sente-se um herói diferente — mais confiante em si mesmo do que em qualquer ponto anterior da jornada. Picada brilha em azul quando Orcs ou criaturas malignas estão por perto.`,
      },
      {
        title:"O Anel Mágico",
        unlocksAtChapter:5,
        content:`Nas profundezas das Montanhas Névoa, Bilbo encontrou no chão de uma caverna escura um anel de ouro liso. Ele o colocou no bolso sem pensar muito. Depois, durante a fuga de Gollum, descobriu por acidente que o anel o torna completamente invisível quando usado.\n\nDesde então, Bilbo usa o anel discretamente — mas não contou a ninguém na Companhia sobre ele. É seu segredo.`,
      },
      {
        title:"A Cota de Mithril",
        unlocksAtChapter:13,
        content:`Dentro de Erebor, ao explorar o tesouro, Thorin encontra uma cota de malha forjada em mithril — o metal mais precioso da Terra-Média, mais leve que couro e mais duro que aço. Ele a presenteia a Bilbo dizendo que vale mais do que todo o Condado. É o primeiro presente verdadeiramente pessoal que Bilbo recebe na jornada.`,
      },
      {
        title:"O Arkenstone",
        unlocksAtChapter:13,
        content:`Explorando o tesouro de Erebor sozinho, Bilbo encontra o Arkenstone — a pedra mais preciosa da montanha, que brilha com luz própria. Ele a esconde em silêncio, sem entregar a Thorin. Ainda não sabe exatamente por que o faz — mas sente que aquela pedra pode ser importante.`,
      },
      {
        title:"O Arkenstone entregue",
        unlocksAtChapter:16,
        content:`Na calada da noite, Bilbo desce pelos muros de Erebor e entrega o Arkenstone a Bard e Thranduil — para que possam usá-la como moeda de negociação com Thorin e evitar uma guerra.\n\nÉ o ato mais corajoso e mais solitário da jornada: Bilbo age contra seus aliados e sabe que Thorin pode nunca perdoá-lo.`,
      },
      {
        title:"A Transformação de Bilbo",
        unlocksAtChapter:19,
        content:`Ao regressar ao Condado, Bilbo já não é o mesmo hobbit respeitável que partiu. Ele resgatou sozinho a Companhia das aranhas de Mirkwood, planejou a fuga pelos barris, descobriu a fraqueza de Smaug e tentou por conta própria evitar uma guerra.\n\nA jornada não o tornou um guerreiro, mas algo mais sutil: um ser de caráter, capaz de agir por princípios mesmo contra seus aliados. Tolkien usa Bilbo para mostrar que heroísmo é sobre escolhas morais, não sobre força.`,
      },
    ],
  },

  {
    id:"gandalf", type:"personagem",
    name:"Gandalf, o Cinzento", subtitle:"Mago — Organizador da Demanda de Erebor",
    icon:"🧙‍♂️", iconBg:"#f5f5f5", iconBorder:"#9e9e9e",
    unlocksAtChapter:1,
    tags:["Mago","Istari","Aliado"],
    sections:[
      {
        title:"Quem é Gandalf",
        unlocksAtChapter:1,
        content:`Gandalf é um mago — um dos poucos no mundo. Viaja pela Terra-Média há séculos, frequentemente visitando o Condado para fazer fogos de artifício nas festas dos hobbits. É conhecido por envolve r outros em aventuras que não escolheram.\n\nTem aparência de um velho alto e magro, com chapéu pontudo cinzento, manto longo e uma barba branca comprida. Carrega um cajado de madeira e a espada Glamdring, que encontra no esconderijo dos trolls.`,
      },
      {
        title:"O Papel de Gandalf na Demanda",
        unlocksAtChapter:1,
        content:`É Gandalf quem organiza toda a Demanda de Erebor — foi ele quem reuniu os treze anãos e escolheu Bilbo como décimo quarto membro. Possui um mapa e uma chave que pertencem a Erebor, obtidos de forma que não revela imediatamente.\n\nEle insiste em incluir Bilbo mesmo diante da resistência dos anãos, dizendo que o hobbit vai surpreendê-los a todos. Gandalf enxerga em Bilbo algo que o próprio Bilbo ainda não sabe que tem.`,
      },
      {
        title:"Poderes & Armas",
        unlocksAtChapter:2,
        content:`Gandalf empunha Glamdring, uma espada élfica encontrada no esconderijo dos trolls — longa e brilhante, forjada em tempos antigos. Seu cajado é capaz de produzir luz intensa, fogo e outros efeitos — como demonstrado na fuga de Goblin-town, onde uma explosão de luz cega os Goblins e permite a fuga da Companhia.`,
      },
      {
        title:"A Partida Misteriosa em Mirkwood",
        unlocksAtChapter:7,
        content:`Ao chegar à borda de Mirkwood, Gandalf anuncia subitamente que não pode acompanhar a Companhia pela floresta — tem "assuntos urgentes e perigosos a tratar a sul". Não explica o que são. Deixa os anãos e Bilbo à beira da floresta e parte sozinho, prometendo reencontrá-los quando puder.`,
      },
      {
        title:"O Retorno de Gandalf",
        unlocksAtChapter:17,
        content:`Gandalf reaparece no momento em que a Batalha dos Cinco Exércitos começa — chegando junto com as Grandes Águias e Beorn para virar o rumo da luta. Não explica ainda o que fez durante a ausência.`,
      },
      {
        title:"O que Gandalf estava fazendo",
        unlocksAtChapter:19,
        content:`Na viagem de volta, Gandalf finalmente revela parte de seus motivos reais. Ele sabia que Sauron — o Senhor das Trevas que todos julgavam destruído — estava retornando aos poucos, escondido como o "Necromante" numa fortaleza ao sul de Mirkwood chamada Dol Guldur.\n\nA Demanda de Erebor não foi apenas para recuperar o reino dos anãos: Gandalf precisava remover Smaug do caminho antes que Sauron pudesse usá-lo como arma. O dragão e o Senhor das Trevas juntos seriam devastadores para o Norte livre.`,
      },
    ],
  },

  {
    id:"thorin", type:"personagem",
    name:"Thorin Escudo-de-Carvalho", subtitle:"Rei sob a Montanha — Líder da Companhia",
    icon:"⚔️", iconBg:"#fff3e0", iconBorder:"#ff9800",
    unlocksAtChapter:1,
    tags:["Anão","Casa de Durin","Rei","Líder"],
    sections:[
      {
        title:"Linhagem & Herança",
        unlocksAtChapter:1,
        content:`Thorin II Escudo-de-Carvalho é neto de Thrór, o Rei sob a Montanha que governou Erebor antes de Smaug. É, portanto, o herdeiro legítimo do trono anão. Seu título "Escudo-de-Carvalho" vem de uma batalha passada: quando seu escudo se partiu, ele usou um galho de carvalho para continuar lutando — tornando-se símbolo de resistência anã.`,
      },
      {
        title:"A Perda de Erebor & O Exílio",
        unlocksAtChapter:1,
        content:`Em 2770 da Terceira Era, o dragão Smaug desceu do norte e destruiu Erebor num ataque surpresa, expulsando ou matando os anãos e tomando todo o tesouro. O jovem Thorin conseguiu escapar. Desde então, vive em exílio, trabalhando com as próprias mãos em forjas humanas — uma humilhação para um príncipe anão.\n\nSeu avô Thrór foi assassinado por um Orc ao tentar retornar a Moria. Seu pai Thráin desapareceu misteriosamente anos antes — Thorin não sabe seu paradeiro.`,
      },
      {
        title:"Personalidade & Liderança",
        unlocksAtChapter:1,
        content:`Thorin é orgulhoso, determinado e pouco dado a sorrisos. Carrega décadas de perda e humilhação nas costas, o que o torna tenso e difícil — mas também inabalável. Os anãos o seguem por respeito genuíno e por lealdade à Casa de Durin.\n\nSua relação com Bilbo começa com franca desconfiança: ele não acredita que um hobbit seja útil para a missão. Mas observa o hobbit de perto, sem revelar o que pensa.`,
      },
      {
        title:"Orcrist — A Espada dos Trolls",
        unlocksAtChapter:2,
        content:`No esconderijo dos trolls, Thorin encontra Orcrist — uma espada élfica longa e bela, forjada em tempos antigos. Ele a empunha com habilidade imediata. Os Goblins a chamam de "Morde-Goblins" em sua língua — ela tem história de ter matado muitos deles em guerras antigas.`,
      },
      {
        title:"Orcrist confiscada",
        unlocksAtChapter:9,
        content:`Quando Thorin é capturado pelos Elfos de Thranduil, o rei élfico reconhece Orcrist e a confisca — a espada tem uma história de conflito com os elfos do Bosque. Thorin fica sem sua arma mais poderosa durante o aprisionamento.`,
      },
      {
        title:"A Doença do Dragão",
        unlocksAtChapter:15,
        content:`Desde que entrou em Erebor, Thorin mudou. Está obcecado em encontrar o Arkenstone — a joia mais preciosa da montanha — e recusa qualquer negociação com Bard e Thranduil, que acamparam do lado de fora exigindo sua parte do tesouro.\n\nOs outros anãos e Bilbo percebem a mudança com preocupação. Ele fala com paranoia, desconfia de todos e trata aliados como possíveis traidores. Os anãos chamam isso de "doença do dragão" — uma loucura possessiva que o ouro de Smaug parece despertar.`,
      },
      {
        title:"Morte & Redenção",
        unlocksAtChapter:18,
        content:`Na Batalha dos Cinco Exércitos, Thorin sai de Erebor em carga heroica que quebra a formação inimiga — o Thorin de antes, nobre e corajoso. Ele é mortalmente ferido na batalha.\n\nAntes de morrer, pede para ver Bilbo uma última vez e se despede com humildade: "Se mais de nós valorizássemos comida, alegria e canções acima de ouro acumulado, seria um mundo mais alegre." É sepultado dentro de Erebor com sua espada e o Arkenstone sobre o peito.`,
      },
    ],
  },

  {
    id:"gollum", type:"personagem",
    name:"Gollum", subtitle:"Criatura misteriosa das profundezas",
    icon:"👁️", iconBg:"#f3e5f5", iconBorder:"#9c27b0",
    unlocksAtChapter:5,
    tags:["Criatura","Misterioso","Guardião do Anel"],
    sections:[
      {
        title:"O Encontro nas Profundezas",
        unlocksAtChapter:5,
        content:`Nas profundezas das Montanhas Névoa, Bilbo encontra uma criatura que rema sozinha num barquinho em um lago subterrâneo escuro. A criatura se chama Gollum — um ser magro, pálido, com olhos grandes e luminosos como lâmpadas, pés e mãos finos como garras.\n\nFala sozinho constantemente, dividido entre dois "eus" — um mais dócil, outro perigoso. Chama algo de "Precioso" com obsessão, mas o que seria esse precioso não fica claro de imediato.`,
      },
      {
        title:"O Jogo de Adivinhas",
        unlocksAtChapter:5,
        content:`Gollum propõe um jogo de adivinhas a Bilbo: quem perder deve ceder ao outro o que pedir. Gollum quer comer Bilbo se vencer; Bilbo pede que Gollum o guie para fora das montanhas se perder.\n\nAs adivinhas vão e vêm — sobre o tempo, o vento, os dentes, os ovos — até Bilbo trapacear com "O que tenho no bolso?", que não é uma adivinha verdadeira, mas Gollum aceita. Depois de três tentativas erradas, Gollum perde.`,
      },
      {
        title:"O Precioso & A Fuga",
        unlocksAtChapter:5,
        content:`Ao ir buscar o que precisava para guiar Bilbo, Gollum descobre que seu "Precioso" — o anel de ouro que carregava há séculos — sumiu. Enlouquece de raiva e desespero, percebendo que Bilbo o tem.\n\nBilbo escapa correndo pelos túneis enquanto Gollum grita atrás dele. É nesse momento que Bilbo descobre por acidente que o anel o torna invisível — e assim consegue passar por Gollum e pelos Goblins sem ser visto.`,
      },
      {
        title:"Quem é Gollum de verdade",
        unlocksAtChapter:5,
        content:`Pelos fragmentos do que Gollum diz de si mesmo, é possível deduzir que ele não nasceu assim. Parece ter sido uma criatura muito diferente no passado — algo mais próximo de um hobbit do que de um monstro. O quanto o anel o transformou ao longo dos séculos que o carregou é uma questão que fica no ar.`,
      },
    ],
  },

  {
    id:"smaug", type:"personagem",
    name:"Smaug", subtitle:"O Dourado — O Dragão de Erebor",
    icon:"🐉", iconBg:"#ffebee", iconBorder:"#f44336",
    unlocksAtChapter:1,
    tags:["Dragão","Antagonista","Usurpador de Erebor"],
    sections:[
      {
        title:"O Terror do Norte",
        unlocksAtChapter:1,
        content:`Smaug é um dragão enorme que tomou o reino anão de Erebor há quase 170 anos. Destruiu tanto Erebor quanto a cidade humana de Dale num único ataque ao anoitecer, expulsando ou matando todos os habitantes. Desde então, dorme sobre o tesouro acumulado dentro da montanha.\n\nNinguém foi capaz de expulsá-lo. Ele é o maior e mais perigoso dragão vivo na Terra-Média — e é exatamente por isso que a Demanda de Erebor é tão arriscada.`,
      },
      {
        title:"O que se sabe sobre dragões",
        unlocksAtChapter:1,
        content:`Dragões são criaturas antigas e inteligentes — muito mais do que simples animais. Entendem a linguagem dos homens e elfos, são capazes de conversas complexas e de manipulação sutil. São extremamente orgulhosos e podem ser bajulados, mas nunca enganados facilmente.\n\nSeu fogo é devastador. Suas escamas funcionam como uma armadura quase impenetrável — mas há lendas de que ventre dos dragões, onde as escamas não crescem tão densas, pode ter pontos mais vulneráveis.`,
      },
      {
        title:"A Conversa com Bilbo",
        unlocksAtChapter:12,
        content:`Quando Bilbo desce sozinho pela passagem secreta e entra no covil, Smaug está adormecido sobre montanhas de ouro. Bilbo o estuda invisível — e nota que o ventre do dragão, voltado para cima, está coberto de pedras preciosas grudadas nas escamas como uma armadura extra, exceto por uma região próxima ao ombro esquerdo, onde há uma pequena área descoberta.\n\nSmaug acorda e detecta Bilbo pelo cheiro e pelo calor, mesmo sem vê-lo. Os dois travam uma conversa de adivinhas — Bilbo nunca revela seu nome, e Smaug tenta descobrir quem o enviou. O dragão é inteligente e persuasivo, mas Bilbo resiste.`,
      },
      {
        title:"O Ataque a Esgaroth",
        unlocksAtChapter:14,
        content:`Furioso com a invasão de Erebor e convencido de que a Cidade do Lago ajudou os anãos, Smaug levanta voo e ataca Esgaroth à noite, lançando chamas contra as casas de madeira. A destruição é enorme — a cidade pega fogo e desmorona sobre a água.`,
      },
      {
        title:"A Morte de Smaug",
        unlocksAtChapter:14,
        content:`Um tordo — que entende a fala dos homens velhos do Norte — ouviu a descrição da falha no ventre de Smaug e voou até Bard, o Arqueiro, para revelá-la. Com a última Flecha Negra de herança familiar, Bard mirou na região descoberta perto do ombro esquerdo de Smaug e disparou.\n\nO dragão caiu em espiral sobre as águas do Lago Longa, morto. Seu peso afundou o que restava da Cidade do Lago ao cair.`,
      },
    ],
  },

  {
    id:"elrond", type:"personagem",
    name:"Elrond", subtitle:"Senhor de Valfenda",
    icon:"🌟", iconBg:"#e8f5e9", iconBorder:"#4caf50",
    unlocksAtChapter:3,
    tags:["Elfo","Sábio","Senhor de Valfenda"],
    sections:[
      {
        title:"Quem é Elrond",
        unlocksAtChapter:3,
        content:`Elrond é o senhor de Valfenda — um refúgio élfico escondido num vale profundo entre as montanhas. É um dos seres mais antigos e sábios da Terra-Média, de origem élfica e humana ao mesmo tempo. Sua casa é famosa por ser um lugar de cura, sabedoria e segurança para viajantes.`,
      },
      {
        title:"As Runas de Lua no Mapa de Thrór",
        unlocksAtChapter:3,
        content:`Ao examinar o mapa de Thrór, Elrond descobre runas de lua — letras escritas com um tipo especial de tinta que só se torna visível sob a luz da lua na mesma fase e mesma época do ano em que foram escritas.\n\nAs runas revelam: "Fica na pedra do canto norte, e o sol poente na última luz do Dia de Durin brilhará sobre o buraco da fechadura." O Dia de Durin é o primeiro dia do ano anão. Essa informação é indispensável — sem ela, a Companhia nunca encontraria a Porta Secreta de Erebor.`,
      },
    ],
  },

  {
    id:"beorn", type:"personagem",
    name:"Beorn", subtitle:"O Skin-changer — Senhor das Abelhas e Ursos",
    icon:"🐻", iconBg:"#efebe9", iconBorder:"#795548",
    unlocksAtChapter:7,
    tags:["Skin-changer","Aliado","Misterioso"],
    sections:[
      {
        title:"Quem é Beorn",
        unlocksAtChapter:7,
        content:`Beorn é um homem enorme que vive entre os rios Carrock e a borda de Mirkwood. É um skin-changer — capaz de se transformar em urso gigante. Sua origem é desconhecida, mesmo para ele mesmo.\n\nEm forma humana é imenso, com braços e ombros de lenhador e cabelos pretos espessos. Em forma de urso é ainda maior. Cria abelhas gigantes e cavalos que trata como iguais. Come mel, creme e pão — nunca carne em forma humana.`,
      },
      {
        title:"A Chegada da Companhia",
        unlocksAtChapter:7,
        content:`Gandalf é cuidadoso: apresenta a Companhia a Beorn em grupos de dois em dois, para não intimidá-lo com o número de estranhos. Mesmo assim, Beorn desconfia. Ele sai à noite em forma de urso para verificar pessoalmente os rastros de Orcs e Wargs que a Companhia descreveu.\n\nQuando confirma que a história é verdadeira, torna-se um aliado generoso — fornece cavalos, comida e orientações para a travessia de Mirkwood.`,
      },
      {
        title:"O Retorno de Beorn",
        unlocksAtChapter:17,
        content:`Beorn reaparece durante a Batalha dos Cinco Exércitos em forma de urso gigante — maior do que jamais foi visto. Ele vira o rumo da batalha quase sozinho, espalhando terror entre os Orcs.`,
      },
    ],
  },

  {
    id:"thranduil", type:"personagem",
    name:"Thranduil", subtitle:"Rei Élfico de Mirkwood",
    icon:"🌿", iconBg:"#e8f5e9", iconBorder:"#66bb6a",
    unlocksAtChapter:8,
    tags:["Elfo","Rei","Ambíguo"],
    sections:[
      {
        title:"Quem é Thranduil",
        unlocksAtChapter:8,
        content:`Thranduil é o rei dos Elfos do Bosque — aqueles que habitam Mirkwood. Seu reino é esculpido na rocha viva, iluminado por tochas, com portões imensos de carvalho. É orgulhoso, possessivo com suas joias e profundamente desconfiado de estranhos, especialmente anãos, com quem tem velhas disputas não resolvidas.`,
      },
      {
        title:"O Aprisionamento da Companhia",
        unlocksAtChapter:8,
        content:`Após a Companhia escapar das aranhas de Mirkwood, os Elfos de Thranduil capturam os treze anãos — Bilbo escapa invisível usando o anel. Thranduil interroga Thorin sobre o propósito da jornada. Thorin se recusa a responder, e os anãos são levados para celas individuais.`,
      },
      {
        title:"O Plano de Fuga de Bilbo",
        unlocksAtChapter:9,
        content:`Bilbo passa semanas circulando pelo palácio de Thranduil invisível, mapeando as celas dos anãos e o funcionamento do lugar. Descobre que barris de vinho são despachados pelo rio de dentro do palácio. Organiza a fuga: coloca cada anão dentro de um barril vazio que será jogado no rio — e flutua ele próprio segurando a parte de fora de um deles, congelando na água.`,
      },
    ],
  },

  {
    id:"bard", type:"personagem",
    name:"Bard, o Arqueiro", subtitle:"Barqueiro de Esgaroth",
    icon:"🏹", iconBg:"#e3f2fd", iconBorder:"#2196f3",
    unlocksAtChapter:10,
    tags:["Humano","Arqueiro","Esgaroth"],
    sections:[
      {
        title:"Quem é Bard",
        unlocksAtChapter:10,
        content:`Bard é um barqueiro de Esgaroth — homem sombrio e de poucas palavras que os habitantes da cidade consideram de mau augúrio. Foi ele quem ajudou a tirar os anãos dos barris e a trazê-los para a cidade. Parece carregar algo de passado nobre, mas não fala sobre isso.`,
      },
      {
        title:"A Linhagem de Bard",
        unlocksAtChapter:10,
        content:`Bard é descendente de Girion, o último Senhor de Dale — a cidade humana destruída por Smaug junto com Erebor. Isso lhe dá direito moral ao trono de Dale e justifica sua reivindicação de parte do tesouro de Erebor quando Smaug for morto. Guarda a última Flecha Negra de sua herança familiar.`,
      },
      {
        title:"A Morte de Smaug",
        unlocksAtChapter:14,
        content:`Quando Smaug ataca Esgaroth, Bard organiza a defesa enquanto todos fogem. Seu arco poderoso se parte, e ele usa o ombro do filho como apoio para o último disparo. Um tordo — que entende a fala dos homens do Norte — revela a falha no ventre de Smaug. Bard mira e dispara a Flecha Negra. Smaug cai morto no Lago Longa.`,
      },
    ],
  },

  // ══════════════════════════════════════════
  // OS 13 ANÕES DA COMPANHIA
  // ══════════════════════════════════════════

  {
    id:"balin", type:"anao",
    name:"Balin", subtitle:"O Mais Velho da Companhia",
    icon:"🪨", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Casa de Durin","Veterano"],
    sections:[
      {
        title:"Identidade & Aparência",
        unlocksAtChapter:1,
        content:`Balin é filho de Fundin e irmão de Dwalin. É o membro mais velho da Companhia depois de Thorin — tem cabelos e barba brancos e usa um chapéu vermelho brilhante. Pertence à Casa de Durin e viveu a perda de Erebor quando ainda era jovem.`,
      },
      {
        title:"Papel na Companhia",
        unlocksAtChapter:1,
        content:`Dos treze, Balin é o que mais se aproxima de Bilbo em temperamento — curioso, amigável e mais disposto ao diálogo do que à bravata. Funciona como uma espécie de segundo em comando informal, com memória aguçada para mapas, histórias e genealogias. É o anão que melhor conhece os detalhes da história de Erebor.`,
      },
      {
        title:"Balin e o Anel de Bilbo",
        unlocksAtChapter:6,
        content:`Quando Bilbo reaparece do nada entre os anãos após escapar de Goblin-town — surgindo do ar, como se caísse do céu — é Balin quem mais se impressiona. Ele estava montando guarda na saída dos túneis e jura que Bilbo não passou por ele. Isso deixa todos intrigados sobre como exatamente o hobbit escapou.`,
      },
      {
        title:"Destino após Erebor",
        unlocksAtChapter:19,
        content:`Após a reconquista de Erebor e a morte de Thorin, Balin se torna um dos anãos mais respeitados do reino restaurado. Sua história continua muito além dos acontecimentos desta jornada.`,
      },
    ],
  },

  {
    id:"dwalin", type:"anao",
    name:"Dwalin", subtitle:"O Primeiro a Chegar — O Guerreiro Feroz",
    icon:"🪓", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Guerreiro","Casa de Durin"],
    sections:[
      {
        title:"Identidade & Aparência",
        unlocksAtChapter:1,
        content:`Dwalin é filho de Fundin e irmão de Balin — primo de Thorin. É o primeiro dos anãos a chegar à Toca-Bolso, batendo tão forte na porta que quase a arranca das dobradiças. Veste manto verde escuro e tem barba escura dividida em duas tranças.\n\nÉ o mais fisicamente imponente da Companhia: largo de ombros, com punhos como marretas. Tatuou runas anãs na cabeça calva — marca de guerreiro veterano.`,
      },
      {
        title:"Papel na Companhia",
        unlocksAtChapter:1,
        content:`Dwalin é o braço marcial de Thorin — onde há perigo físico, ele está na linha de frente. Empunha dois machados de batalha e um maço de guerra. Não é dado a muitas palavras, mas quando fala é com autoridade. Leal acima de qualquer questionamento.`,
      },
    ],
  },

  {
    id:"fili", type:"anao",
    name:"Fíli", subtitle:"Sobrinho de Thorin — O Jovem Herdeiro",
    icon:"✨", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Jovem","Casa de Durin","Herdeiro"],
    sections:[
      {
        title:"Identidade & Linhagem",
        unlocksAtChapter:1,
        content:`Fíli é filho de Dís — a única filha de Thráin II e irmã de Thorin — tornando-o sobrinho direto de Thorin e herdeiro legítimo do trono de Erebor. É um dos dois membros mais jovens da Companhia, ao lado do irmão Kíli.\n\nTem cabelos dourados e barba longa e loira em tranças — coloração incomum entre anãos. Usa dois machados curtos e várias facas escondidas na capa.`,
      },
      {
        title:"O Par Inseparável",
        unlocksAtChapter:1,
        content:`Fíli e Kíli funcionam como um par inseparável — os jovens da Companhia, sempre enviados em missões de reconhecimento por serem os mais ágeis e de visão mais aguçada. Raramente tomam decisões individualmente e cobrem as costas um do outro em combate.`,
      },
      {
        title:"Morte na Batalha",
        unlocksAtChapter:17,
        content:`Fíli morre na Batalha dos Cinco Exércitos ao lado de Kíli, defendendo Thorin. São sepultados com honras dentro de Erebor.`,
      },
    ],
  },

  {
    id:"kili", type:"anao",
    name:"Kíli", subtitle:"Sobrinho de Thorin — O Arqueiro",
    icon:"🏹", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Jovem","Arqueiro","Casa de Durin"],
    sections:[
      {
        title:"Identidade & Aparência",
        unlocksAtChapter:1,
        content:`Kíli é irmão mais novo de Fíli e sobrinho de Thorin. É o mais jovem da Companhia. Tem cabelos castanhos escuros e barba rala para padrões anãos. É o único arqueiro da Companhia — usa arco e flecha junto com uma espada curta para combate próximo. É mais esguio e ágil que a maioria dos anãos.`,
      },
      {
        title:"Caráter & Humor",
        unlocksAtChapter:1,
        content:`Kíli é o mais irreverente e bem-humorado dos anãos — frequentemente fazendo comentários em momentos inapropriados, o que alivia a tensão. É o que mais rapidamente aceita Bilbo como membro de pleno direito, sem a desconfiança típica dos anãos mais velhos.`,
      },
      {
        title:"Morte na Batalha",
        unlocksAtChapter:17,
        content:`Kíli morre ao lado de Fíli na Batalha dos Cinco Exércitos, defendendo Thorin. São sepultados juntos dentro de Erebor.`,
      },
    ],
  },

  {
    id:"oin", type:"anao",
    name:"Oín", subtitle:"O Curandeiro da Companhia",
    icon:"🔥", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Curandeiro","Irmão de Glóin"],
    sections:[
      {
        title:"Identidade & Habilidades",
        unlocksAtChapter:1,
        content:`Oín é filho de Gróin e irmão de Glóin. É o curandeiro informal da Companhia — o que possui mais conhecimento de ervas medicinais e cuidado de ferimentos. Também é o responsável por acender o fogo do grupo — habilidade valiosa em situações difíceis.\n\nÉ parcialmente surdo e carrega um corno de ouvido, o que gera confusões cômicas durante a jornada.`,
      },
    ],
  },

  {
    id:"gloin", type:"anao",
    name:"Glóin", subtitle:"O Orgulhoso — Irmão de Oín",
    icon:"⛏️", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Guerreiro","Irmão de Oín"],
    sections:[
      {
        title:"Identidade & Personalidade",
        unlocksAtChapter:1,
        content:`Glóin é filho de Gróin e irmão de Oín. É descrito como um dos anãos mais robustos e bem-estabelecidos da Companhia — com barba longa e vermelha. Tem orgulho aguçado: foi um dos que mais duvidou de Bilbo no início, questionando em voz alta o que um hobbit poderia fazer de útil para a missão.`,
      },
      {
        title:"Papel na Companhia",
        unlocksAtChapter:1,
        content:`Glóin é um dos guerreiros mais experientes do grupo. Junto com Dwalin, forma o núcleo de combate da Companhia. Também tem bom trato com negociações — junto com Balin, é um dos mais acostumados a lidar com outros povos.`,
      },
    ],
  },

  {
    id:"dori", type:"anao",
    name:"Dori", subtitle:"O Mais Forte — O Guardião Relutante de Bilbo",
    icon:"💪", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Forte","Irmão de Nori e Ori"],
    sections:[
      {
        title:"Identidade & Força",
        unlocksAtChapter:1,
        content:`Dori é irmão de Nori e Ori. É descrito como provavelmente o mais forte dos treze anãos — fisicamente impressionante mesmo por padrões anãos. Veste roupas em tons de roxo e cinza.\n\nDos três irmãos, é o mais responsável e consciencioso — frequentemente reclamando que está sempre encarregado das tarefas mais pesadas, mas cumprindo-as assim mesmo.`,
      },
      {
        title:"O Guardião Relutante de Bilbo",
        unlocksAtChapter:4,
        content:`Na fuga de Goblin-town, Dori é designado a carregar Bilbo nas costas enquanto todos correm pelos túneis. Reclama a cada passo — Bilbo não é leve nem ágil. Mas carrega assim mesmo. Quando as Grandes Águias chegam para o resgate, Dori é o último a ser apanhado — ainda segurando Bilbo enquanto os outros já estavam a bordo.`,
      },
    ],
  },

  {
    id:"nori", type:"anao",
    name:"Nori", subtitle:"O Discreto da Companhia",
    icon:"🔍", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Discreto","Irmão de Dori e Ori"],
    sections:[
      {
        title:"Identidade & Temperamento",
        unlocksAtChapter:1,
        content:`Nori é irmão de Dori e Ori. É o mais discreto dos três — onde Dori reclama em voz alta e Ori pergunta com curiosidade, Nori simplesmente observa e guarda para si. Veste roupas em tons de roxo como seu irmão Dori.\n\nParece ter um jeito particular de notar saídas e caminhos alternativos antes dos outros — útil quando a Companhia precisa de opções rápidas.`,
      },
    ],
  },

  {
    id:"ori", type:"anao",
    name:"Ori", subtitle:"O Jovem Escriba da Companhia",
    icon:"📜", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Jovem","Escriba"],
    sections:[
      {
        title:"Identidade & Caráter",
        unlocksAtChapter:1,
        content:`Ori é o mais jovem dos três irmãos e um dos mais inocentes da Companhia. Veste um capuz cinza e usa um lenço branco por baixo — detalhe que o torna levemente cômico entre os guerreiros robustos. Fala com entusiasmo genuíno e sem muito filtro.\n\nTem boa caligrafia e gosta de registrar as coisas — um hábito que se revelará significativo no futuro.`,
      },
    ],
  },

  {
    id:"bifur", type:"anao",
    name:"Bífur", subtitle:"O Guerreiro com Machado na Cabeça",
    icon:"🪚", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Guerreiro","Primo de Bófur e Bômbur"],
    sections:[
      {
        title:"Identidade & A Ferida",
        unlocksAtChapter:1,
        content:`Bífur é primo de Bófur e Bômbur. O detalhe mais marcante de sua aparência é uma ponta de machado cravada em sua testa — resquício de uma batalha antiga com Orcs. O machado ficou alojado no crânio e não pode ser removido sem risco de vida.\n\nComo resultado, Bífur perdeu a habilidade de falar em Westron (a língua comum) e se comunica quase exclusivamente em Khuzdul, a língua secreta dos anãos. Bófur funciona como seu intérprete.`,
      },
      {
        title:"Resiliência em Combate",
        unlocksAtChapter:1,
        content:`Apesar da ferida, Bífur é um guerreiro completamente funcional — talvez mais determinado precisamente por ter sobrevivido a algo que mataria qualquer outro. Sua dificuldade de comunicação o torna discreto nas conversas, mas sua presença em combate é inabalável.`,
      },
    ],
  },

  {
    id:"bofur", type:"anao",
    name:"Bófur", subtitle:"O Alegre — O Músico da Companhia",
    icon:"🎶", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Músico","Bem-humorado"],
    sections:[
      {
        title:"Identidade & Temperamento",
        unlocksAtChapter:1,
        content:`Bófur é primo de Bífur e irmão de Bômbur. Usa um chapéu amarelo de abas largas — o mais vistoso da Companhia. É dos anãos mais bem-humorados: onde Dori reclama, Bófur ri.\n\nÉ músico — toca instrumento de sopro durante a reunião na Toca-Bolso. As canções dos anãos naquela noite, que convencem Bilbo de que a aventura é real e possível, têm sua contribuição direta.`,
      },
      {
        title:"O Intérprete de Bífur",
        unlocksAtChapter:1,
        content:`Bófur serve como intérprete principal para Bífur, desenvolvendo com ele uma linguagem gestual e de abreviações ao longo de anos. É também o que mais rapidamente inclui Bilbo nas conversas e piadas da Companhia — por amizade genuína, não por estratégia.`,
      },
    ],
  },

  {
    id:"bombur", type:"anao",
    name:"Bômbur", subtitle:"O Mais Gordo da Companhia",
    icon:"🍖", iconBg:"#fff8e1", iconBorder:"#f9a825",
    unlocksAtChapter:1,
    tags:["Anão","Irmão de Bófur","Resistente"],
    sections:[
      {
        title:"Identidade & Aparência",
        unlocksAtChapter:1,
        content:`Bômbur é irmão de Bófur e primo de Bífur. É o mais gordo dos treze anãos — tão gordo que precisa de dois cavalos para carregá-lo durante a jornada. Tolkien o usa frequentemente para momentos cômicos: na cena dos barris é o mais difícil de empacotar; nas caminhadas difíceis é o que mais reclama de cansaço.\n\nSua apreciação pela comida rivaliza com a de qualquer hobbit — criando uma conexão inesperada com Bilbo.`,
      },
      {
        title:"O Riacho Encantado de Mirkwood",
        unlocksAtChapter:8,
        content:`Em Mirkwood, Bômbur cai num riacho encantado que a Companhia deveria ter cruzado sem tocar. Ele entra em sono profundo imediatamente. Os outros mal conseguem arrastá-lo para fora da água. Ele dorme por dias enquanto a Companhia tenta carregá-lo — um peso literal e metafórico numa jornada já difícil.\n\nQuando finalmente acorda, narra sonhos de festas inimagináveis com comida e música sem fim.`,
      },
    ],
  },

  // ══════════════════════════════════════════
  // LUGARES
  // ══════════════════════════════════════════

  {
    id:"condado", type:"lugar",
    name:"O Condado", subtitle:"Lar dos Hobbits — Noroeste da Terra-Média",
    icon:"🌿", iconBg:"#e8f5e9", iconBorder:"#4caf50",
    unlocksAtChapter:1,
    tags:["Hobbiton","Região","Pacífico"],
    sections:[
      {
        title:"O que é o Condado",
        unlocksAtChapter:1,
        content:`O Condado é uma região pacífica e fértil no noroeste da Terra-Média, habitada exclusivamente por hobbits. É delimitado pelo Rio Brandivino a leste e pelo Mar das Torrentes a oeste. Divide-se em quatro Quadrantes: Norte, Sul, Leste e Oeste. Hobbiton fica no Quadrante Oeste.`,
      },
      {
        title:"Toca-Bolso & A Colina",
        unlocksAtChapter:1,
        content:`Toca-Bolso (Bag End) é a moradia dos Bolseiros — escavada na encosta sul da Colina de Bolseiro, em Fim-d'Aldeia. É considerada a melhor toca do Condado: porta redonda verde com puxador dourado de latão, janelas redondas, jardim bem cuidado e um longo corredor com muitas salas.\n\nAs tocas de hobbits ricos são secas, quentes e confortáveis — com lareiras em cada cômodo e despensas sempre abarrotadas.`,
      },
    ],
  },

  {
    id:"valfenda", type:"lugar",
    name:"Valfenda (Imladris)", subtitle:"A Terra dos Últimos Homens — Casa de Elrond",
    icon:"🏰", iconBg:"#e8f5e9", iconBorder:"#4caf50",
    unlocksAtChapter:3,
    tags:["Refúgio Élfico","Sabedoria","Vale Escondido"],
    sections:[
      {
        title:"O que é Valfenda",
        unlocksAtChapter:3,
        content:`Valfenda é um refúgio élfico escondido num vale profundo entre os Montes Névoa, nas cabeceiras do Rio Bruinen. É difícil de encontrar — o vale é escondido por colinas altas e florestas densas, acessível apenas por trilhas sinuosas que parecem sumir.\n\nÉ governada por Elrond e é conhecida como lugar de cura, sabedoria e segurança. A Companhia chega aqui após escapar dos trolls.`,
      },
      {
        title:"As Runas de Lua",
        unlocksAtChapter:3,
        content:`Em Valfenda, Elrond examina o mapa de Thrór sob a luz da lua e revela runas invisíveis escritas por magia. Elas descrevem como encontrar a Porta Secreta de Erebor: apenas no Dia de Durin, com o sol poente, a sombra de uma rocha específica aponta para o buraco da fechadura. Sem essa informação, a entrada seria completamente indetectável.`,
      },
    ],
  },

  {
    id:"erebor", type:"lugar",
    name:"A Montanha Solitária (Erebor)", subtitle:"Reino de Durin — O Destino da Companhia",
    icon:"🏔️", iconBg:"#fff3e0", iconBorder:"#ff9800",
    unlocksAtChapter:1,
    tags:["Reino Anão","Destino Final","Tesouro"],
    sections:[
      {
        title:"O que é Erebor",
        unlocksAtChapter:1,
        content:`Erebor — a Montanha Solitária — é o antigo reino anão construído e escavado pelos Anãos de Durin. Era o mais rico reino anão do mundo, com minas de ouro, prata, esmeraldas, rubis e um filão de mithril (o metal mais precioso da Terra-Média) em suas entranhas.\n\nEm 2770 da Terceira Era, o dragão Smaug destruiu Erebor num único ataque, tomando todo o tesouro para si. Desde então, a montanha permanece dominada pelo dragão.`,
      },
      {
        title:"O Arkenstone",
        unlocksAtChapter:1,
        content:`Dentro de Erebor existe a joia mais preciosa já encontrada pelos anãos: o Arkenstone — o Coração da Montanha. Uma gema única, encontrada nas raízes da montanha, que brilha com luz própria como se contivesse a luz das estrelas. Thrór a declarou herança eterna da Casa de Durin. Thorin a deseja acima de qualquer outra coisa do tesouro.`,
      },
      {
        title:"A Porta Secreta",
        unlocksAtChapter:11,
        content:`Além da entrada principal — bloqueada e guardada por Smaug — existe uma Porta Secreta na face ocidental da montanha, invisível quando fechada e esculpida na rocha por magia anã. Ela só pode ser aberta com a Chave de Thrór, num momento específico do ano: ao pôr do sol no Dia de Durin, a luz revela o buraco da fechadura, até então invisível.`,
      },
      {
        title:"O Tesouro de Erebor",
        unlocksAtChapter:12,
        content:`Quando Bilbo desce sozinho pela passagem secreta, o que vê é indescritível: uma câmara enorme onde moedas de ouro formam colinas e montanhas, com joias espalhadas entre elas — copos, jarras, armaduras, armas e mantos de mithril. E no centro, enrolado sobre tudo isso, Smaug dorme.`,
      },
      {
        title:"O Arkenstone encontrado",
        unlocksAtChapter:13,
        content:`Na segunda incursão de Bilbo ao tesouro, ele encontra o Arkenstone — e imediatamente entende por que Thorin a deseja tanto. A pedra brilha com uma luz que parece viva, facetada em mil planos que refletem qualquer claridade em feixes dourados e prateados. Bilbo a guarda em segredo.`,
      },
    ],
  },

  {
    id:"montanhas_nevoa", type:"lugar",
    name:"Montanhas Névoa", subtitle:"A Grande Cadeia do Centro da Terra-Média",
    icon:"⛰️", iconBg:"#eceff1", iconBorder:"#607d8b",
    unlocksAtChapter:4,
    tags:["Perigoso","Goblins","Barreira"],
    sections:[
      {
        title:"As Montanhas Névoa",
        unlocksAtChapter:4,
        content:`As Montanhas Névoa são a grande cadeia de montanhas que divide a Terra-Média de norte a sul. Para a Companhia, atravessá-las é obrigatório no caminho a Erebor. As passagens de montanha são perigosas — sujeitas a tempestades violentas e habitadas por Goblins nas profundezas.`,
      },
      {
        title:"A Tempestade & A Captura",
        unlocksAtChapter:4,
        content:`Durante a travessia, uma tempestade colossal apanha a Companhia numa passagem estreita — não é uma tempestade comum, mas uma batalha de gigantes de pedra que arremessam rochas entre si. A Companhia busca refúgio numa caverna que, na verdade, é uma armadilha: o chão cede e eles caem diretamente nos túneis de Goblin-town.`,
      },
    ],
  },

  {
    id:"goblintown", type:"lugar",
    name:"Goblin-town", subtitle:"Cidade Subterrânea dos Goblins",
    icon:"💀", iconBg:"#fce4ec", iconBorder:"#e91e63",
    unlocksAtChapter:4,
    tags:["Perigo","Goblins","Subterrâneo"],
    sections:[
      {
        title:"O que é Goblin-town",
        unlocksAtChapter:4,
        content:`Goblin-town é uma vasta rede de túneis e cavernas habitada por centenas de Goblins das Montanhas Névoa. Tem salas, pontes precárias e fogueiras espalhadas por toda parte. É governada pelo Gran Goblin — imenso, com cabeça enorme e dentes como lâminas amarelas.`,
      },
      {
        title:"O Que Aconteceu Aqui",
        unlocksAtChapter:4,
        content:`Os anãos foram levados ao Gran Goblin, que reconheceu Orcrist na bainha de Thorin — a espada tem fama de ter matado muitos Goblins em guerras antigas. Furioso, mandou torturá-los a todos. Gandalf salvou a situação surgindo do nada com uma explosão de luz cegante, matou o Gran Goblin com Glamdring e liderou a fuga pelos túneis.`,
      },
    ],
  },

  {
    id:"mirkwood", type:"lugar",
    name:"Floresta das Trevas (Mirkwood)", subtitle:"O Antigo Bosque Verde — Agora Corrompido",
    icon:"🌲", iconBg:"#e8f5e9", iconBorder:"#388e3c",
    unlocksAtChapter:7,
    tags:["Floresta","Perigoso","Mirkwood"],
    sections:[
      {
        title:"O que é Mirkwood",
        unlocksAtChapter:7,
        content:`Mirkwood era antigamente chamada de Bosque Verde — uma floresta saudável e bela no leste da Terra-Média. Com o tempo, uma sombra veio do sul e a corrompeu: as árvores fecharam seus galhos, as trilhas desapareceram, e criaturas malignas passaram a habitar suas profundezas. O nome mudou para Floresta das Trevas.\n\nA Companhia precisa atravessá-la sem se desviar do caminho marcado — Gandalf avisou que sair da trilha seria fatal.`,
      },
      {
        title:"As Regras de Mirkwood",
        unlocksAtChapter:7,
        content:`Beorn e Gandalf são enfáticos: a Companhia deve seguir a trilha sem desvios. Não deve beber nem tocar na água dos riachos da floresta — são encantados. Não deve sair da trilha por nenhum motivo, mesmo que vejam luzes ou ouçam sons.`,
      },
      {
        title:"As Aranhas de Mirkwood",
        unlocksAtChapter:8,
        content:`A Companhia quebrou as regras — Bômbur caiu no riacho encantado, os anãos saíram da trilha atraídos por luzes de elfos na floresta. Na escuridão, aranhas gigantes os envolveram — do tamanho de um homem adulto, elas falam entre si numa língua áspera.\n\nBilbo, usando o anel para ficar invisível, matou aranhas sozinho e libertou todos os anãos um por um.`,
      },
    ],
  },

  {
    id:"esgaroth", type:"lugar",
    name:"Esgaroth — A Cidade do Lago", subtitle:"Cidade Humana sobre o Lago Longa",
    icon:"🚢", iconBg:"#e3f2fd", iconBorder:"#2196f3",
    unlocksAtChapter:10,
    tags:["Humanos","Comércio","Lago Longa"],
    sections:[
      {
        title:"O que é Esgaroth",
        unlocksAtChapter:10,
        content:`Esgaroth é uma cidade construída sobre estacas no Lago Longa — uma cidade flutuante de madeira, intermediária entre os elfos de Mirkwood e as terras do sul. É próspera e comercial, governada pelo "Mestre" — um homem político e calculista, eleito pelos cidadãos.`,
      },
      {
        title:"A Chegada da Companhia",
        unlocksAtChapter:10,
        content:`A Companhia chegou a Esgaroth dentro de barris, saindo do rio. O Mestre os recebe com pompa apenas porque a multidão se entusiasma com as velhas canções sobre o Rei sob a Montanha — é pressão popular, não hospitalidade genuína. Bard, o barqueiro, é quem desconfia da expedição desde o início.`,
      },
      {
        title:"A Destruição por Smaug",
        unlocksAtChapter:14,
        content:`Smaug atacou Esgaroth à noite, lançando fogo sobre as casas de madeira. O Mestre foi o primeiro a fugir num barco particular, abandonando o povo. Bard organizou a defesa e matou Smaug, mas a carcaça do dragão afundou sobre a cidade ao cair no lago, destruindo o que restava. Os sobreviventes acamparam miseráveis na margem sul.`,
      },
    ],
  },

  // ══════════════════════════════════════════
  // EVENTOS
  // ══════════════════════════════════════════

  {
    id:"demanda_erebor", type:"evento",
    name:"A Demanda de Erebor", subtitle:"A Missão para Recuperar o Reino Anão",
    icon:"🗺️", iconBg:"#fff3e0", iconBorder:"#ff9800",
    unlocksAtChapter:1,
    tags:["Missão","Central","Anãos"],
    sections:[
      {
        title:"O que é a Demanda",
        unlocksAtChapter:1,
        content:`A Demanda de Erebor é o nome dado à missão de Thorin Escudo-de-Carvalho para recuperar o reino de seus ancestrais da Montanha Solitária, tomado pelo dragão Smaug há quase 170 anos. A companhia é formada por treze anãos, um hobbit "gatuno" e — por pouco tempo — um mago.\n\nO plano: entrar em Erebor pela Porta Secreta, roubar o tesouro de volta e, de alguma forma, lidar com Smaug.`,
      },
      {
        title:"O Mapa e a Chave",
        unlocksAtChapter:1,
        content:`Gandalf possui um mapa de Erebor e uma chave pequena — ambos pertencentes à Casa de Durin. O mapa mostra a Montanha e marca a localização de uma Porta Secreta que poucos conhecem. A chave é a única que abre essa porta. Sem os dois, a missão seria impossível.`,
      },
    ],
  },

  {
    id:"fuga_barris", type:"evento",
    name:"A Fuga pelos Barris", subtitle:"Como Bilbo libertou a Companhia de Mirkwood",
    icon:"🛶", iconBg:"#e3f2fd", iconBorder:"#1976d2",
    unlocksAtChapter:9,
    tags:["Fuga","Bilbo","Engenhoso"],
    sections:[
      {
        title:"O Plano",
        unlocksAtChapter:9,
        content:`Com os anãos presos em celas individuais no palácio de Thranduil, Bilbo passou semanas circulando invisível pelo lugar, mapeando cada detalhe. Descobriu que barris de vinho vazios eram regularmente despachados pelo rio que corria por baixo do palácio.\n\nSeu plano: esconder cada anão dentro de um barril antes do embarque. Bilbo, sem lugar dentro dos barris, se segura na parte de fora de um deles e flutua no rio congelante.`,
      },
      {
        title:"A Execução",
        unlocksAtChapter:9,
        content:`A fuga funciona — mas os anãos chegam à Cidade do Lago tonto, enjoados, machucados e encolhidos de frio dentro dos barris. Bômbur era o mais difícil de encaixar. Bilbo chega completamente encharcado e congelando, sem que ninguém tivesse pensado em como ele sairia do rio.\n\nFoi o plano mais engenhoso de Bilbo até então — e também o que mais custou a ele pessoalmente.`,
      },
    ],
  },

  {
    id:"batalha5", type:"evento",
    name:"A Batalha dos Cinco Exércitos", subtitle:"O Clímax da Demanda de Erebor",
    icon:"⚔️", iconBg:"#ffebee", iconBorder:"#f44336",
    unlocksAtChapter:17,
    tags:["Batalha","Clímax","Decisivo"],
    sections:[
      {
        title:"Os Cinco Exércitos",
        unlocksAtChapter:17,
        content:`Os cinco exércitos são: (1) Anãos de Thorin, reforçados pelos anãos de Dáin vindos das Colinas de Ferro; (2) Humanos de Bard; (3) Elfos de Thranduil; (4) Goblins e Wargs do norte, que desceram das montanhas para saquear; (5) As Grandes Águias de Gwaihir e Beorn, que chegam no momento decisivo.\n\nA batalha começa quando o exército de Dáin chega e ataca Elfos e Humanos — exatamente quando os Goblins descem das montanhas atacando todos. O inimigo comum une os três primeiros exércitos.`,
      },
      {
        title:"A Carga de Thorin",
        unlocksAtChapter:17,
        content:`Thorin sai de Erebor em carga heroica — o Thorin de antes, nobre e guerreiro, por trás da loucura do tesouro. Ele quebra a formação inimiga e luta com ferocidade, mas é mortalmente ferido.`,
      },
      {
        title:"A Virada da Batalha",
        unlocksAtChapter:17,
        content:`Beorn chega em forma de urso gigante e quase sozinho vira o rumo da luta. As Grandes Águias de Gwaihir chegam pelo céu. Os Goblins e Wargs são destruídos. A batalha termina com vitória dos povos livres.`,
      },
    ],
  },

  // ══════════════════════════════════════════
  // CRIATURAS
  // ══════════════════════════════════════════

  {
    id:"aguias", type:"criatura",
    name:"Grandes Águias", subtitle:"Senhores do Vento — Servos de Manwë",
    icon:"🦅", iconBg:"#e3f2fd", iconBorder:"#1565c0",
    unlocksAtChapter:6,
    tags:["Criatura","Aliada","Poderosa"],
    sections:[
      {
        title:"O que são as Grandes Águias",
        unlocksAtChapter:6,
        content:`As Grandes Águias não são animais comuns — são seres inteligentes e de fala, capazes de entender e se comunicar. São imensas, capazes de carregar um adulto no dorso. Seu líder é Gwaihir, o Senhor dos Ventos, que governa as águias do norte.`,
      },
      {
        title:"O Resgate nas Montanhas Névoa",
        unlocksAtChapter:6,
        content:`Quando a Companhia, perseguida por Goblins e Wargs, trepa em pinheiros que são incendiados por baixo, as Grandes Águias chegam no último momento e os carregam para longe da perseguição. Depositam todos no Carrock — uma grande pedra plana no rio. Gandalf havia enviado um mensageiro para elas.`,
      },
      {
        title:"Na Batalha dos Cinco Exércitos",
        unlocksAtChapter:17,
        content:`As Grandes Águias chegam pelo céu durante a Batalha dos Cinco Exércitos, junto com Beorn. Sua chegada é decisiva — eles destroem os Goblins e Wargs que ainda restavam e encerram a batalha.`,
      },
    ],
  },

  {
    id:"wargs", type:"criatura",
    name:"Wargs", subtitle:"Lobos Malignas — Aliados dos Goblins",
    icon:"🐺", iconBg:"#fce4ec", iconBorder:"#c62828",
    unlocksAtChapter:6,
    tags:["Criatura","Inimiga","Lobo"],
    sections:[
      {
        title:"O que são os Wargs",
        unlocksAtChapter:6,
        content:`Wargs são lobos de inteligência elevada, capazes de comunicação entre si numa língua própria. Não são animais comuns: têm malícia deliberada e organização estratégica. Formam uma aliança duradoura com os Goblins das Montanhas Névoa — os Goblins montam sobre eles como cavalaria, e os Wargs recebem em troca presas capturadas nos ataques.`,
      },
      {
        title:"A Reunião de Wargs",
        unlocksAtChapter:6,
        content:`A Companhia caiu no meio de uma reunião de Wargs numa clareira da montanha — um encontro noturno de planejamento onde discutiam ataques a aldeias humanas junto com os Goblins. A cena deixa claro que são aliados estratégicos, não simples bestas selvagens.`,
      },
    ],
  },

  {
    id:"trolls", type:"criatura",
    name:"Os Três Trolls", subtitle:"Bert, Tom e William",
    icon:"👹", iconBg:"#f3e5f5", iconBorder:"#7b1fa2",
    unlocksAtChapter:2,
    tags:["Criatura","Inimiga","Derrotada"],
    sections:[
      {
        title:"O Encontro",
        unlocksAtChapter:2,
        content:`Os três trolls — Bert, Tom e William — são criaturas enormes do norte que falam de forma rude e brigam entre si constantemente. Capturam os anãos um por um enquanto Bilbo tenta, sem sucesso, roubá-los como gatuno. Discutem longamente como cozinhá-los — assados, cozidos ou em molho.\n\nGandalf, escondido nas sombras, imita a voz de cada um dos trolls para fazê-los brigar entre si. Prolonga a discussão até o amanhecer — quando os trolls se transformam em pedra sob a luz do sol.`,
      },
      {
        title:"O Esconderijo das Armas Élficas",
        unlocksAtChapter:2,
        content:`Após os trolls virarem pedra, Gandalf encontra um esconderijo subterrâneo próximo com suprimentos e armas de fabricação élfica antiga — saqueadas em algum momento do passado. Ali estão Glamdring (para Gandalf), Orcrist (para Thorin) e a faca pequena que Bilbo levará consigo.`,
      },
    ],
  },

  {
    id:"aranhas", type:"criatura",
    name:"Aranhas de Mirkwood", subtitle:"Descendentes de Criaturas Antigas",
    icon:"🕷️", iconBg:"#f3e5f5", iconBorder:"#6a1b9a",
    unlocksAtChapter:8,
    tags:["Criatura","Inimiga","Mirkwood"],
    sections:[
      {
        title:"O que são",
        unlocksAtChapter:8,
        content:`As aranhas de Mirkwood são enormes — do tamanho de um homem adulto ou maiores. São descendentes de criaturas ainda mais antigas e malignas. Vivem na parte mais escura de Mirkwood e falam entre si numa linguagem áspera que Bilbo consegue ouvir e entender quando está invisível.`,
      },
      {
        title:"O Ataque aos Anãos",
        unlocksAtChapter:8,
        content:`Após a Companhia sair da trilha atraída por luzes de elfos, os anãos foram capturados pelas aranhas enquanto dormiam — embrulhados em teia e pendurados nas árvores. Bilbo, que havia acordado antes, usou o anel para ficar invisível e Picada para cortar as teias e distrair as aranhas enquanto libertava cada anão.`,
      },
    ],
  },

];

// ── CHAPTER SUMMARIES ─────────────────────────────────────────────────────────
const CHAPTER_SUMMARIES = [
  {
    num: 1,
    title: "Uma Festa Inesperada",
    hook: "Bilbo recebe uma visita que vai mudar tudo.",
    events: [
      "Gandalf aparece na porta de Bilbo e deixa uma marca rúnica — sinal para uma aventura.",
      "Treze anãos chegam um por um à Toca-Bolso: Dwalin, Balin, Fíli, Kíli, Dori, Nori, Ori, Oín, Glóin, Bífur, Bófur, Bômbur e, por último, Thorin Escudo-de-Carvalho.",
      "Os anãos cantam sobre Erebor — o reino perdido tomado pelo dragão Smaug — e Bilbo sente algo despertar nele.",
      "Thorin apresenta o mapa de Erebor e a chave da Porta Secreta. A missão: recuperar o tesouro e o reino.",
      "Bilbo quase recusa, desmaia, mas no dia seguinte corre atrás da Companhia sem sequer pegar seu lenço.",
    ],
  },
  {
    num: 2,
    title: "Carneiros Assados",
    hook: "A primeira armadilha — três trolls e um esconderijo de surpresas.",
    events: [
      "A Companhia perde os cavalos e Bilbo é mandado investigar uma fogueira à noite.",
      "Três trolls — Bert, Tom e William — capturam os anãos um por um enquanto Bilbo tenta roubá-los sem sucesso.",
      "Gandalf, escondido, imita a voz de cada troll para fazê-los brigar entre si a noite toda.",
      "Com o amanhecer, os trolls se transformam em pedra sob a luz do sol.",
      "No esconderijo dos trolls, Gandalf e Thorin encontram espadas élficas antigas: Glamdring e Orcrist. Bilbo fica com uma faca menor.",
    ],
  },
  {
    num: 3,
    title: "Uma Curta Estada",
    hook: "Refúgio em Valfenda e a revelação que torna a missão possível.",
    events: [
      "A Companhia chega a Valfenda — o vale escondido de Elrond, senhor élfico de grande sabedoria.",
      "Os elfos recebem bem os viajantes, exceto os anãos, que desconfiam mutuamente.",
      "Elrond examina o mapa de Thrór sob a luz da lua e descobre runas de lua invisíveis a olho nu.",
      "As runas revelam o segredo da Porta Secreta: apenas no Dia de Durin, com o sol poente, a entrada de Erebor se revela.",
      "A Companhia parte descansada, com o mapa decifrado — agora sabem exatamente quando e como entrar.",
    ],
  },
  {
    num: 4,
    title: "Pelo Pé da Montanha",
    hook: "Uma tempestade gigantesca e uma queda nas profundezas.",
    events: [
      "A Companhia tenta cruzar as Montanhas Névoa por uma passagem perigosa.",
      "Uma tempestade brutal apanha o grupo numa trilha estreita — não é clima comum, mas gigantes de pedra arremessando rochas entre si.",
      "Em busca de refúgio, encontram uma caverna que parece segura — mas é uma armadilha.",
      "O chão cede e todos caem nos túneis de Goblin-town, a cidade subterrânea dos Goblins.",
      "O Gran Goblin reconhece Orcrist na bainha de Thorin e ordena a tortura de todos. Bilbo se perde no caos.",
    ],
  },
  {
    num: 5,
    title: "Adivinhas no Escuro",
    hook: "No escuro mais fundo, Bilbo encontra algo que vai mudar o destino do mundo.",
    events: [
      "Bilbo acorda sozinho nas profundezas — separado dos outros durante o caos de Goblin-town.",
      "No escuro, tropeça e pega algo do chão: um anel de ouro liso. O guarda no bolso.",
      "Encontra Gollum — uma criatura pálida e de olhos grandes que rema num barquinho num lago subterrâneo.",
      "Os dois travam um jogo de adivinhas: quem perder cede ao outro o que pedir. Bilbo trapaceia com 'O que tenho no bolso?'.",
      "Gollum perde e vai buscar seu 'Precioso' para guiar Bilbo — mas não encontra o anel. Percebe que Bilbo o tem.",
      "Bilbo coloca o anel e descobre que fica invisível. Escapa correndo pelos túneis, pulando por cima de Gollum sem ser visto.",
    ],
  },
  {
    num: 6,
    title: "Da Frigideira para o Fogo",
    hook: "Fuga dos goblins, cerco dos Wargs — e um resgate inesperado do céu.",
    events: [
      "Gandalf reencontra os anãos e lidera a fuga para fora das montanhas. Bilbo reaparece misteriosamente — Balin jura que ele não passou por ele.",
      "Do lado de fora, a Companhia é perseguida por Goblins e Wargs (lobos malignas aliados dos Goblins).",
      "Encurralados em pinheiros em chamas, parece que o fim chegou.",
      "As Grandes Águias de Gwaihir chegam do céu e carregam todos para longe — cada anão no dorso de uma águia.",
      "A Companhia pousa no Carrock, uma pedra plana no rio. Seguros, mas sem cavalos, comida ou caminho claro.",
    ],
  },
  {
    num: 7,
    title: "Estranha Hospedagem",
    hook: "Um anfitrião perigoso e uma despedida inesperada.",
    events: [
      "Gandalf leva a Companhia até Beorn — um enorme skin-changer capaz de virar urso gigante.",
      "Gandalf apresenta os anãos em grupos de dois para não assustar Beorn. Este verifica as histórias pessoalmente em forma de urso durante a noite.",
      "Beorn se torna aliado, fornecendo cavalos, comida e orientações para a travessia de Mirkwood.",
      "Na borda da Floresta das Trevas, Gandalf anuncia que não pode continuar — tem 'assuntos urgentes e perigosos a tratar a sul'. Parte sem explicar.",
      "A Companhia entra em Mirkwood sozinha, com ordens claras: nunca sair da trilha, nunca tocar na água dos riachos.",
    ],
  },
  {
    num: 8,
    title: "Moscas e Aranhas",
    hook: "A floresta enlouquece a Companhia — e Bilbo descobre do que é capaz.",
    events: [
      "Mirkwood é opressiva: escura, silenciosa, sufocante. Os suprimentos acabam mais rápido que o esperado.",
      "Bômbur cai num riacho encantado e entra em sono profundo — os outros o carregam por dias.",
      "Atraídos por luzes de elfos, os anãos saem da trilha e acordam envoltos em teias de aranhas gigantes.",
      "Bilbo, que acordou antes, usa o anel para ficar invisível e Picada para libertar os anãos um por um.",
      "É a primeira vez que Bilbo age completamente sozinho como herói — e nomeia sua faca 'Picada' nesse momento.",
      "Os elfos de Thranduil capturam os treze anãos enquanto lutam com as aranhas. Bilbo escapa invisível.",
    ],
  },
  {
    num: 9,
    title: "Barris Fora d'Água",
    hook: "Bilbo planeja a fuga mais inventiva da jornada.",
    events: [
      "Os anãos estão presos em celas individuais no palácio subterrâneo de Thranduil. Bilbo circula invisível pelas semanas seguintes, mapeando tudo.",
      "Thorin se recusa a dizer o propósito da jornada — os anãos permanecem presos.",
      "Bilbo descobre que barris de vinho vazios são despachados pelo rio que corre sob o palácio.",
      "Plano executado: cada anão é escondido dentro de um barril. Bilbo flutua pendurado por fora de um deles, encharcado e congelando.",
      "Os barris descem o rio e chegam ao Lago Longa — os anãos saem tonto, enjoados e machucados, mas livres.",
    ],
  },
  {
    num: 10,
    title: "Bem-vindos à Frente d'Água",
    hook: "A última cidade antes da Montanha — e uma recepção que não é o que parece.",
    events: [
      "A Companhia chega a Esgaroth — a Cidade do Lago, construída sobre estacas no Lago Longa.",
      "O Mestre da cidade os recebe com pompa, mas apenas pela pressão da multidão entusiasmada com as velhas canções.",
      "Bard, o barqueiro sombrio, desconfia de tudo desde o início — mas ninguém o ouve.",
      "A Companhia descansa, come bem e reúne forças. Daqui, Erebor já é visível no horizonte.",
      "Partem para a Montanha Solitária com suprimentos, cavalos e a expectativa de toda a cidade.",
    ],
  },
  {
    num: 11,
    title: "Na Soleira da Porta",
    hook: "Diante da montanha, o tempo se esgota — e a esperança quase some.",
    events: [
      "A Companhia chega ao sopé de Erebor e começa a busca pela Porta Secreta na face ocidental.",
      "Dias se passam sem encontrar nada — a parede parece lisa e intransponível.",
      "O desânimo toma conta. Alguns anãos querem desistir.",
      "Bilbo, sozinho, permanece na beira da pedra enquanto o sol se põe — e percebe uma lasca de luz na rocha.",
      "É o Dia de Durin. A chave abre a Porta Secreta. A passagem para Erebor está aberta.",
    ],
  },
  {
    num: 12,
    title: "Informações de Dentro",
    hook: "Bilbo desce sozinho para o covil do dragão.",
    events: [
      "Os anãos insistem que Bilbo, como 'gatuno' oficial, entre primeiro na passagem.",
      "Bilbo desce no escuro por um longo corredor quente até uma câmara enorme iluminada pelo brilho do ouro.",
      "Smaug está lá — enorme, dormindo sobre montanhas de moedas e joias.",
      "Bilbo estuda o dragão e nota uma área sem escamas perto do ombro esquerdo — o ventre não estava completamente protegido pelas pedras preciosas.",
      "Smaug acorda. Os dois travam uma conversa de adivinhas — Bilbo nunca revela seu nome nem quem o enviou.",
      "Smaug fica furioso, suspeita que a Cidade do Lago ajudou os anãos e parte em direção ao lago.",
    ],
  },
  {
    num: 13,
    title: "Não em Casa",
    hook: "Erebor vazia — e uma descoberta que Bilbo guarda só para si.",
    events: [
      "Com Smaug fora da montanha, os anãos entram em Erebor pela primeira vez em décadas.",
      "O tesouro é imensurável — ouro, joias, armaduras, armas. Os anãos ficam mudos de emoção.",
      "Thorin presenteia Bilbo com uma cota de mithril — a armadura mais preciosa do mundo.",
      "Explorando o tesouro sozinho, Bilbo encontra o Arkenstone — a joia mais importante de Erebor.",
      "Bilbo guarda o Arkenstone em segredo, sem entregar a Thorin. Não sabe ainda o que vai fazer com ela.",
    ],
  },
  {
    num: 14,
    title: "Fogo e Água",
    hook: "Smaug destrói a Cidade do Lago — e encontra sua morte.",
    events: [
      "Smaug ataca Esgaroth à noite em chamas. O Mestre é o primeiro a fugir.",
      "Bard organiza a defesa. Seu arco se parte — ele usa o ombro do filho como apoio para o último tiro.",
      "Um tordo revela a Bard a falha no ventre de Smaug, perto do ombro esquerdo.",
      "Bard dispara a Flecha Negra — Smaug cai morto sobre o Lago Longa, afundando o que restava da cidade.",
      "Os sobreviventes acampam miseráveis na margem. Furiosos, marcham em direção a Erebor para exigir sua parte do tesouro.",
    ],
  },
  {
    num: 15,
    title: "A Nuvem de Corvos",
    hook: "O tesouro está livre — mas Thorin não está.",
    events: [
      "Com Smaug morto, elfos de Thranduil e os humanos de Bard marcham juntos rumo a Erebor.",
      "Thorin se fecha dentro da montanha — recusa qualquer negociação e manda tapar todas as entradas.",
      "Os corvos trazem notícias: o exército de Dáin, primo de Thorin das Colinas de Ferro, está a caminho.",
      "Bilbo percebe que Thorin está mudando — obcecado com o tesouro, paranóico, irreconhecível.",
      "A 'doença do dragão' toma conta de Thorin: a mesma loucura possessiva que Smaug deixou impregnada no ouro.",
    ],
  },
  {
    num: 16,
    title: "Um Gatuno na Noite",
    hook: "O ato mais corajoso de Bilbo — e o que quase o destrói.",
    events: [
      "Bilbo decide agir por conta própria para evitar uma guerra.",
      "Na calada da noite, desce pelos muros de Erebor e vai até o acampamento de Bard e Thranduil.",
      "Entrega o Arkenstone a eles — para que usem como moeda de negociação com Thorin.",
      "Gandalf reaparece no acampamento, aprovando silenciosamente a decisão de Bilbo.",
      "Bilbo volta para dentro de Erebor sabendo que, quando Thorin descobrir, pode nunca ser perdoado.",
    ],
  },
  {
    num: 17,
    title: "A Nuvem Estoura",
    hook: "Três exércitos, cinco ao todo — e o céu que salva tudo.",
    events: [
      "Bard tenta negociar usando o Arkenstone. Thorin, furioso ao descobrir que Bilbo a entregou, quase o joga da muralha.",
      "O exército de Dáin chega e ataca elfos e humanos — a guerra parece inevitável.",
      "Uma nuvem de Goblins e Wargs desce das montanhas atacando todos — o inimigo comum une os três lados.",
      "Thorin sai de Erebor em carga heroica — o rei guerreiro de volta por um momento.",
      "Beorn aparece em forma de urso gigante e vira o rumo. As Grandes Águias chegam pelo céu.",
      "A Batalha dos Cinco Exércitos termina com a vitória dos povos livres. Mas o custo foi alto.",
    ],
  },
  {
    num: 18,
    title: "A Viagem de Volta",
    hook: "Vitória com um sabor amargo — e uma despedida.",
    events: [
      "Thorin foi mortalmente ferido na batalha. Antes de morrer, pede para ver Bilbo e pede perdão.",
      "Suas últimas palavras: 'Se mais de nós valorizássemos comida, alegria e canções acima de ouro, seria um mundo mais alegre.'",
      "Thorin, Fíli e Kíli são sepultados dentro de Erebor com honras. Orcrist é posta sobre o túmulo de Thorin.",
      "Dáin torna-se o novo Rei sob a Montanha. Bilbo recebe sua parte do tesouro — menor do que o contrato dizia, mas mais do que consegue carregar.",
      "Bilbo e Gandalf partem juntos de volta ao Condado.",
    ],
  },
  {
    num: 19,
    title: "O Último Estágio",
    hook: "O caminho de volta — e um Bilbo que já não é o mesmo.",
    events: [
      "Na viagem de volta, Gandalf finalmente revela seus motivos reais: Sauron estava voltando escondido como o Necromante, e Smaug seria uma arma em suas mãos.",
      "Bilbo e Gandalf visitam Beorn e depois Valfenda — uma última pausa antes do Condado.",
      "Ao chegar em casa, Bilbo encontra sua toca sendo leiloada — todos julgavam que ele tinha morrido.",
      "Ele recupera o que pode, mas sua reputação no Condado nunca mais é a mesma — passou a ser visto como excêntrico.",
      "Bilbo guarda o anel em silêncio. Começa a escrever sobre sua aventura. A jornada acabou — mas algo começou.",
    ],
  },
];

// ── MÚSICAS DO HOBBIT ─────────────────────────────────────────────────────────
// Nota: As letras completas das músicas são obras protegidas por direitos autorais
// de J.R.R. Tolkien e suas editoras. Por esse motivo, não é possível reproduzi-las
// integralmente neste app. Abaixo você encontra contexto, análise e trechos breves
// a título de referência. Para ler as letras completas, consulte o livro oficial.

const MUSICAS = [
  {
    id:"chip-the-glasses",
    capitulo: 1,
    titulo_original: "Chip the glasses and crack the plates!",
    titulo_pt: "Quebra as taças e parte os pratos!",
    cantores: "Os anãos (a turba toda)",
    quando: "Cap. 1 — logo ao chegar à Toca-Bolso de Bilbo",
    icone: "🍽️",
    contexto: `Enquanto os anãos fazem a festa na casa de Bilbo sem cerimônia, eles começam a bagunçar a louça e os mantimentos do hobbit — e cantam esta música burlesca para provocá-lo. É uma canção de propósito cômico: os anãos querem testar Bilbo, ver se ele se irrita, se é um hobbit burguês demais para lidar com eles. É também uma forma de dominar o espaço da casa alheia.`,
    trecho_original: `"Chip the glasses and crack the plates!
Blunt the knives and bend the forks!
That's what Bilbo Baggins hates —
Smash the bottles and burn the corks!"`,
    trecho_pt: `"Quebra as taças e parte os pratos!
Embota as facas, torce os garfos!
É o que Bilbo Bolseiro odeia —
Esmaga as garrafas e queima as rolhas!"`,
    nota_direitos: true,
  },
  {
    id:"far-over-misty-mountains",
    capitulo: 1,
    titulo_original: "Far Over the Misty Mountains Cold",
    titulo_pt: "Longe Além das Névoa-Montanhas Frias",
    cantores: "Os anãos, liderados por Thorin",
    quando: "Cap. 1 — ao final da reunião na Toca-Bolso, após Thorin apresentar o mapa",
    icone: "🏔️",
    contexto: `Após toda a conversa prática sobre a missão, Thorin pega o alaúde e começa a cantar. Os outros anãos se juntam em harmonia crescente. A canção fala de Erebor, do tesouro perdido, do dragão que dorme, e do chamado que os anãos sentem para retornar ao seu lar.\n\nÉ o momento em que Bilbo sente algo despertar nele — a parte Tûk, a vontade de aventura. Tolkien descreve que Bilbo fica em transe ouvindo a canção, e que algo mudou nele antes mesmo de ele perceber.`,
    trecho_original: `"Far over the Misty Mountains cold
To dungeons deep and caverns old
We must away ere break of day
To seek the pale enchanted gold.

The dwarves of yore made mighty spells,
While hammers fell like ringing bells
In places deep, where dark things sleep,
In hollow halls beneath the fells."`,
    trecho_pt: `"Longe além das Névoa-Montanhas frias,
Por masmorras fundas e cavernas velhas,
Partir devemos antes do dia
Em busca do ouro pálido encantado.

Os anãos de outrora forjavam grandes feitiços,
Enquanto os martelos soavam como sinos
Em lugares fundos, onde coisas sombrias dormem,
Em salões ocos sob as colinas."`,
    nota_direitos: true,
  },
  {
    id:"que-a-chuva-venha",
    capitulo: 3,
    titulo_original: "O! What are you doing?",
    titulo_pt: "Ó! Que fazeis aqui?",
    cantores: "Os Elfos de Valfenda",
    quando: "Cap. 3 — quando a Companhia se aproxima de Valfenda pela primeira vez",
    icone: "🌊",
    contexto: `Os elfos de Valfenda cantam do alto das margens do rio, provocando os anãos com canções alegres e levemente zombeteiras. A música contrasta com o peso da missão dos anãos — os elfos parecem leves, quase etéreos, brincalhões. Os anãos ficam irritados com o tom. Gandalf ri. Bilbo acha encantador.`,
    trecho_original: `"O! What are you doing,
And where are you going?
Your ponies need shoeing!
The river is flowing!

O! tra-la-la-lally
Come back to the valley!"`,
    trecho_pt: `"Ó! Que fazeis aqui,
E para onde ides?
Vossos pôneis precisam de ferraduras!
O rio está correndo!

Ó! tra-la-la-lally
Voltai para o vale!"`,
    nota_direitos: true,
  },
  {
    id:"canção-da-louça",
    capitulo: 3,
    titulo_original: "O! Tra-la-la-lally",
    titulo_pt: "Ó! Tra-la-la-lally (canção de despedida)",
    cantores: "Os Elfos de Valfenda",
    quando: "Cap. 3 — quando a Companhia parte de Valfenda ao amanhecer",
    icone: "🌅",
    contexto: `Ao amanhecer, enquanto a Companhia parte de Valfenda, os elfos cantam uma canção de despedida da margem do rio. É alegre, melódica e um pouco melancólica — como toda despedida élfica. Reforça o contraste entre o mundo seguro e belo de Elrond e o perigo que a Companhia está prestes a enfrentar.`,
    trecho_original: `"O! Tra-la-la-lally
Here down in the valley!
O! Tra-la-la-lally
It's cold and it's pale!
O! Long and merry
The leaves of the cherry
Shall sing of our meeting
When winter is past!"`,
    trecho_pt: `"Ó! Tra-la-la-lally
Aqui embaixo no vale!
Ó! Tra-la-la-lally
Está frio e está pálido!
Ó! Longas e alegres,
As folhas da cerejeira
Cantarão de nosso encontro
Quando o inverno tiver passado!"`,
    nota_direitos: true,
  },
  {
    id:"goblin-song",
    capitulo: 4,
    titulo_original: "Clap! Snap! the black crack!",
    titulo_pt: "Clap! Snap! a fenda escura!",
    cantores: "Os Goblins de Goblin-town",
    quando: "Cap. 4 — enquanto os Goblins arrastam os anãos pelos túneis após a captura",
    icone: "💀",
    contexto: `Enquanto os Goblins conduzem os prisioneiros pelas profundezas, eles cantam uma canção sombria e rítmica sobre escravidão, tortura e o prazer de capturar viajantes. A música tem um ritmo percussivo que imita o arrastar de correntes e passos nos túneis. Um dos momentos mais sombrios do livro até então — Tolkien usa a canção para mostrar que os Goblins não são apenas maus, mas ativamente apreciam o sofrimento alheio.`,
    trecho_original: `"Clap! Snap! the black crack!
Grip, grab! Pinch, nab!
And down down to Goblin-town
You go, my lad!

Clash, crash! Crush, smash!
Hammer and tongs! Knocker and gongs!
Pound, pound, far underground!"`,
    trecho_pt: `"Clap! Snap! a fenda escura!
Agarra, aperta! Apanha, solta!
E para baixo, para baixo, até a Cidade Goblin
Você vai, rapaz!

Choque, estrondo! Esmaga, tritura!
Martelo e tenaz! Aldrava e gongo!
Bate, bate, lá no fundo da terra!"`,
    nota_direitos: true,
  },
  {
    id:"old-fat-spider",
    capitulo: 8,
    titulo_original: "Old fat spider spinning in a tree!",
    titulo_pt: "Velha aranha gorda fiando na árvore!",
    cantores: "Bilbo Bolseiro",
    quando: "Cap. 8 — em Mirkwood, para atrair e distrair as aranhas gigantes enquanto liberta os anãos",
    icone: "🕷️",
    contexto: `Bilbo, usando o anel para ficar invisível, canta esta canção para provocar as aranhas gigantes e atraí-las para longe dos anãos aprisionados. Ele os chama de nomes — "fat" (gordas), "attercop" (palavra arcaica inglesa para aranha) — enquanto corre entre as árvores. As aranhas ficam furiosas com os insultos e o perseguem, afastando-se dos anãos.\n\nÉ a primeira vez que Bilbo age como herói completamente por conta própria — sem Gandalf, sem os anãos. Ele improvisa um plano de distração usando apenas sua voz e o anel.`,
    trecho_original: `"Old fat spider spinning in a tree!
Old fat spider can't see me!
Attercop! Attercop!
Won't you stop,
Stop your spinning and look for me?

Old Tomnoddy, all big body,
Old Tomnoddy can't spy me!"`,
    trecho_pt: `"Velha aranha gorda fiando na árvore!
Velha aranha gorda não me vê!
Attercop! Attercop!
Não vai parar,
Parar de fiar e me procurar?

Velha Tomnoddy, corpo enorme,
Velha Tomnoddy não me enxerga!"`,
    nota_direitos: true,
  },
  {
    id:"attercop",
    capitulo: 8,
    titulo_original: "Lazy Lob and crazy Cob",
    titulo_pt: "Lob preguiçosa e Cob doida",
    cantores: "Bilbo Bolseiro",
    quando: "Cap. 8 — segunda canção de distração das aranhas, logo após a primeira",
    icone: "🕸️",
    contexto: `Uma segunda canção que Bilbo improvisa para continuar provocando as aranhas enquanto as conduz para longe dos anãos. Mostra que Bilbo não apenas improvisa uma vez, mas mantém a estratégia com disciplina — ele está com medo mas não para de agir.`,
    trecho_original: `"Lazy Lob and crazy Cob
Are weaving webs to wind me.
I am far more sweet than other meat,
But still they cannot find me!

Here am I, naughty little fly;
You are fat and lazy.
You cannot trap me, though you rap me
Round and round till you're all crazy!"`,
    trecho_pt: `"Lob preguiçosa e Cob doida
Tecem teias para me prender.
Sou muito mais saboroso que outra carne,
Mas ainda assim não me podem encontrar!

Aqui estou, mosquinha levada;
Vocês são gordas e preguiçosas.
Não podem me prender, por mais que me rodeiem
Em círculos até ficarem loucas!"`,
    nota_direitos: true,
  },
  {
    id:"barrels-out-of-bond",
    capitulo: 9,
    titulo_original: "Roll-roll-roll-roll, roll-roll-rolling down the hole!",
    titulo_pt: "Rola-rola-rola-rola, rolando pela toca!",
    cantores: "Bilbo Bolseiro",
    quando: "Cap. 9 — enquanto os barris com os anãos dentro são empurrados para o rio",
    icone: "🛶",
    contexto: `Bilbo está sozinho executando sua parte mais difícil do plano de fuga — ele próprio vai se pendurar do lado de fora de um barril na água gelada. Enquanto os barris rolam e caem no rio, ele canta brevemente esta cantiga. Tolkien descreve que ele canta em parte para se animar, em parte porque a situação é tão absurda que não há mais o que fazer senão rir.`,
    trecho_original: `"Roll-roll-roll-roll,
Roll-roll-rolling down the hole!
Heave ho! Splash plump!
Down they go, down they bump!"`,
    trecho_pt: `"Rola-rola-rola-rola,
Rolando, rolando pela toca!
Força, ei! Splash, bum!
Lá vão eles, lá vão eles com estrondo!"`,
    nota_direitos: true,
  },
  {
    id:"canção-dos-elfos-de-mirkwood",
    capitulo: 9,
    titulo_original: "The Wood is changing: Winter is near!",
    titulo_pt: "O Bosque está mudando: O Inverno está próximo!",
    cantores: "Elfos de Mirkwood",
    quando: "Cap. 9 — os guardas élficos cantam enquanto os barris são liberados para o rio, sem saber que os anãos estão dentro",
    icone: "🍂",
    contexto: `Os elfos de Thranduil cantam enquanto abrem as comportas e empurram os barris de vinho vazios para o rio — estão de bom humor, celebrando o envio do carregamento. Bilbo está escondido, congelando, observando tudo. Contraste dramático: os elfos cantam sobre outono e beleza enquanto a fuga acontece sob seus narizes.`,
    trecho_original: `"The dragon is withered,
His bones are now crumbled;
His armour is shivered,
His splendour is humbled!
Though sword shall be rusted,
And throne and crown perish
With strength that men trusted
And wealth that they cherish..."`,
    trecho_pt: `"O dragão definha,
Seus ossos se esfacelam;
Sua armadura se estilhaça,
Seu esplendor se humilha!
Embora a espada enferruje
E trono e coroa pereçam
Com a força em que os homens confiavam
E a riqueza que prezavam..."`,
    nota_direitos: true,
  },
  {
    id:"canção-da-montanha-solitária",
    capitulo: 11,
    titulo_original: "Under the Mountain dark and tall",
    titulo_pt: "Sob a Montanha escura e alta",
    cantores: "Os anãos",
    quando: "Cap. 11 — ao avistar a Montanha Solitária pela primeira vez de perto",
    icone: "🏔️",
    contexto: `Quando a Companhia finalmente avista Erebor ao longe, os anãos param e cantam. É um momento de emoção contida — depois de meses de jornada e décadas de exílio, o lar está à vista. Espelha a grande canção do Cap. 1, mas com uma emoção diferente: lá era saudade e determinação; aqui é a chegada, que traz tanto euforia quanto medo real, pois Smaug ainda está lá dentro.`,
    trecho_original: `"Under the Mountain dark and tall
The King has come unto his hall!
His foe is dead, his foe is dead,
And the Lonely Mountain's watchers wake!

The sword is sharp, the spear is long,
The arrow swift, the Gate is strong;
The heart is bold that looks on gold;
The dwarves no more shall suffer wrong."`,
    trecho_pt: `"Sob a Montanha escura e alta
O Rei chegou ao seu salão!
Seu inimigo está morto, seu inimigo está morto,
E os sentinelas da Montanha Solitária despertam!

A espada é afiada, a lança é longa,
A flecha é veloz, o Portão é forte;
Corajoso é o coração que olha o ouro;
Os anãos não mais sofrerão injustiça."`,
    nota_direitos: true,
  },
];

// ── MÚSICAS VIEW COMPONENT ────────────────────────────────────────────────────
function MusicasView({currentChapter}) {
  const [openId, setOpenId] = useState(null);
  const desbloqueadas = MUSICAS.filter(m=>m.capitulo<=currentChapter);
  const bloqueadas = MUSICAS.filter(m=>m.capitulo>currentChapter);
  return (
    <div style={{padding:"10px 12px 16px",display:"flex",flexDirection:"column",gap:8}}>
      {/* Aviso direitos autorais */}
      <div style={{background:"rgba(201,168,76,0.08)",border:`0.5px solid rgba(201,168,76,0.35)`,borderRadius:10,padding:"10px 13px",display:"flex",gap:9,alignItems:"flex-start"}}>
        <span style={{fontSize:15,flexShrink:0}}>⚠️</span>
        <p style={{fontSize:11,color:V.txS,lineHeight:1.6,margin:0}}>
          As letras completas das músicas são obras protegidas por direitos autorais de J.R.R. Tolkien e suas editoras. Por esse motivo, só é possível reproduzir trechos breves aqui. Para ler as letras na íntegra, consulte o livro <em>O Hobbit</em> na edição oficial em português.
        </p>
      </div>

      {currentChapter===0&&(
        <div style={{textAlign:"center",padding:32,color:V.txS}}>
          <div style={{fontSize:28,marginBottom:8}}>🎵</div>
          <div style={{fontSize:13}}>Selecione um capítulo para ver as músicas.</div>
        </div>
      )}

      {desbloqueadas.map(musica=>{
        const aberta = openId===musica.id;
        return(
          <div key={musica.id} style={{background:V.bg,border:`0.5px solid ${V.bd}`,borderRadius:12,overflow:"hidden"}}>
            <button onClick={()=>setOpenId(aberta?null:musica.id)}
              style={{width:"100%",background:aberta?"rgba(201,168,76,0.05)":"none",border:"none",padding:"12px 14px",textAlign:"left",cursor:"pointer",display:"flex",gap:10,alignItems:"flex-start",fontFamily:"Georgia,serif"}}>
              <div style={{width:36,height:36,borderRadius:"50%",background:"rgba(201,168,76,0.1)",border:`0.5px solid rgba(201,168,76,0.4)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                {musica.icone}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,color:GOLD,fontWeight:"bold",fontStyle:"italic",lineHeight:1.3}}>{musica.titulo_original}</div>
                <div style={{fontSize:11,color:V.txS,marginTop:2}}>{musica.titulo_pt}</div>
                <div style={{fontSize:10,color:V.txS,marginTop:3,display:"flex",gap:6,flexWrap:"wrap"}}>
                  <span style={{background:V.bgS,border:`0.5px solid ${V.bd}`,borderRadius:20,padding:"1px 7px"}}>Cap. {musica.capitulo}</span>
                  <span style={{background:V.bgS,border:`0.5px solid ${V.bd}`,borderRadius:20,padding:"1px 7px"}}>{musica.cantores}</span>
                </div>
              </div>
              <span style={{color:V.txS,fontSize:18,transform:aberta?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1,flexShrink:0,marginTop:4}}>›</span>
            </button>
            {aberta&&(
              <div style={{borderTop:`0.5px solid ${V.bd}`,padding:"14px"}}>
                {/* Contexto */}
                <div style={{marginBottom:12}}>
                  <div style={{fontSize:10,color:V.txS,letterSpacing:0.8,textTransform:"uppercase",marginBottom:4,fontFamily:"Georgia,serif"}}>Contexto da cena</div>
                  <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{musica.contexto}</p>
                </div>
                {/* Contexto */}
                <div style={{marginBottom:14}}>
                  <div style={{fontSize:10,color:V.txS,letterSpacing:0.8,textTransform:"uppercase",marginBottom:4,fontFamily:"Georgia,serif"}}>Contexto da cena</div>
                  <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:0,whiteSpace:"pre-line"}}>{musica.contexto}</p>
                </div>
                {/* Trechos */}
                <div style={{background:"rgba(201,168,76,0.05)",border:`0.5px solid rgba(201,168,76,0.25)`,borderRadius:10,padding:"11px 13px"}}>
                  <div style={{fontSize:10,color:GOLD,letterSpacing:0.8,textTransform:"uppercase",marginBottom:8,fontFamily:"Georgia,serif"}}>Trecho (referência)</div>
                  <div style={{marginBottom:8}}>
                    <div style={{fontSize:10,color:V.txS,marginBottom:3}}>Original (inglês)</div>
                    <p style={{fontSize:13,color:V.tx,fontStyle:"italic",lineHeight:1.7,margin:0,borderLeft:`2px solid rgba(201,168,76,0.4)`,paddingLeft:10}}>{musica.trecho_original}</p>
                  </div>
                  <div>
                    <div style={{fontSize:10,color:V.txS,marginBottom:3}}>Tradução (português)</div>
                    <p style={{fontSize:13,color:V.tx,fontStyle:"italic",lineHeight:1.7,margin:0,borderLeft:`2px solid rgba(201,168,76,0.4)`,paddingLeft:10}}>{musica.trecho_pt}</p>
                  </div>
                  <p style={{fontSize:10,color:V.txS,margin:"10px 0 0",fontStyle:"italic",lineHeight:1.5}}>⚠️ Trecho reproduzido apenas como referência. Letras completas disponíveis no livro oficial.</p>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {bloqueadas.length>0&&currentChapter>0&&(
        <div style={{background:V.bgS,border:`0.5px dashed ${V.bd}`,borderRadius:12,padding:"13px",textAlign:"center"}}>
          <div style={{fontSize:18,marginBottom:5}}>🔒</div>
          <div style={{fontSize:13,color:V.txS}}><strong>{bloqueadas.length}</strong> música{bloqueadas.length!==1?"s":""} ainda bloqueada{bloqueadas.length!==1?"s":""}</div>
          <div style={{fontSize:11,color:V.txS,marginTop:4,fontStyle:"italic",opacity:0.7}}>Avance nos capítulos para desbloqueá-las.</div>
        </div>
      )}
    </div>
  );
}

// ── CITAÇÕES DIVERSAS ─────────────────────────────────────────────────────────
const CITACOES = [
  {
    id:"eras", categoria:"As Idades da Terra-Média", icon:"⏳", cor:"#7b5800", corBg:"#fff8e1",
    itens:[
      {termo:"Idade dos Árvores", def:"A era mais antiga, antes do sol e da lua. A luz do mundo vinha das Duas Árvores de Valinor — Telperion (prateada) e Laurelin (dourada). Termina quando Morgoth e Ungoliant as destroem."},
      {termo:"Primeira Era", def:"A era das grandes guerras pelos Silmarils — as joias de luz das Árvores roubadas por Morgoth. Termina com a Batalha da Ira, quando os Valar destroem o reino de Morgoth. O mundo muda de forma."},
      {termo:"Segunda Era", def:"Época de Númenor — o grande reino dos homens mortais recompensados pelos Valar. Sauron forja os Anéis de Poder nesta era. Termina com a queda de Númenor e a derrota de Sauron pela Última Aliança de Elfos e Homens."},
      {termo:"Terceira Era", def:"A era em que se passa O Hobbit e O Senhor dos Anéis. Começa com a derrota de Sauron e a perda do Um Anel no Rio Gladden. Termina com a destruição do Um Anel e a partida dos portadores dos Três Anéis para o Oeste."},
    ],
  },
  {
    id:"racas_elfo", categoria:"As Raças dos Elfos", icon:"🧝", cor:"#1b5e20", corBg:"#e8f5e9",
    itens:[
      {termo:"Eldar", def:"Nome coletivo para os elfos que aceitaram o chamado dos Valar e partiram para Valinor. Dividem-se em Vanyar, Noldor e Teleri."},
      {termo:"Vanyar", def:"Os 'elfos dourados' — o primeiro grupo a partir para Valinor. Os mais próximos dos Valar, de cabelos loiros. Raramente aparecem nas histórias pois nunca retornaram à Terra-Média."},
      {termo:"Noldor", def:"Os 'elfos sábios' — criadores, forjadores, artistas. Forjaram os Silmarils e os Anéis de Poder. Retornaram à Terra-Média na Primeira Era para lutar contra Morgoth. Elrond tem sangue Noldor."},
      {termo:"Teleri", def:"O maior grupo de elfos, divididos por sua jornada. Incluem os Sindar e os Nandor. Os Teleri que chegaram a Valinor tornaram-se excelentes construtores de navios e músicos."},
      {termo:"Sindar / Elfos Sombrios", def:"Teleri que ficaram na Terra-Média e nunca viram a luz de Valinor. Thranduil e seu povo de Mirkwood são Sindar. Mais próximos da natureza e dos reinos físicos do mundo."},
      {termo:"Nandor / Silvanos", def:"Elfos que desistiram da jornada para Valinor nas Montanhas Névoa e voltaram para as florestas. São os elfos mais selvagens — mas profundamente ligados às árvores e animais."},
      {termo:"Avari", def:"Elfos que recusaram completamente o chamado dos Valar e nunca partiram. Permanecem nas terras do Leste da Terra-Média, quase desconhecidos dos outros povos."},
    ],
  },
  {
    id:"racas_homem", categoria:"As Raças dos Homens", icon:"⚔️", cor:"#37474f", corBg:"#eceff1",
    itens:[
      {termo:"Atani / Edain", def:"Nome élfico para os Homens — 'os Segundos Filhos de Ilúvatar'. Os Edain são os homens que lutaram ao lado dos elfos contra Morgoth na Primeira Era."},
      {termo:"Númenorianos", def:"Descendentes dos Edain recompensados com a ilha de Númenor. Eram mais altos, mais sábios e viviam muito mais do que homens comuns. A linhagem mais nobre dos Homens."},
      {termo:"Homens do Norte", def:"Descendentes dos Edain que ficaram na Terra-Média. Os habitantes de Dale e Esgaroth pertencem a essa linhagem — por isso entendem a fala dos tordos e outros pássaros do norte."},
      {termo:"Rohirrim", def:"Homens que habitam as planícies de Rohan, criadores de cavalos. Aparecem mais centralmente em O Senhor dos Anéis, mas existem durante os eventos de O Hobbit."},
    ],
  },
  {
    id:"racas_anao", categoria:"As Raças dos Anãos", icon:"🪨", cor:"#7f1e00", corBg:"#fbe9e7",
    itens:[
      {termo:"As Sete Casas dos Anãos", def:"Os anãos foram criados por Aulë em sete grupos diferentes. A Casa de Durin — à qual pertencem Thorin e seus companheiros — é a mais nobre e a primeira a despertar."},
      {termo:"Casa de Durin", def:"A mais antiga e respeitada das casas anãs. Fundada por Durin, o Imortal. Seus descendentes governaram Khazad-dûm (Moria) e depois Erebor."},
      {termo:"Durin, o Imortal", def:"O patriarca da Casa de Durin, chamado 'o Imortal' porque reencarnou várias vezes ao longo das eras. Cada reencarnação é chamada de 'Durin' — Thorin seria de linhagem direta do sexto Durin."},
      {termo:"Khazad-dûm / Moria", def:"O maior reino anão já construído, nas Montanhas Névoa. Abandonado quando os anãos acordaram um Balrog nas minas. Balin tentará recolonizá-lo depois de Erebor."},
      {termo:"Colinas de Ferro", def:"Reino anão ao norte, governado por Dáin Pé-de-Ferro — primo de Thorin. É daqui que o exército de Dáin vem para a Batalha dos Cinco Exércitos."},
      {termo:"Khuzdul", def:"A língua secreta dos anãos, criada por Aulë. Nunca ensinada a não-anãos. Os anãos raramente revelam nem mesmo seus nomes em Khuzdul para estranhos."},
    ],
  },
  {
    id:"valar_maiar", categoria:"Os Valar e Maiar", icon:"✨", cor:"#4a148c", corBg:"#f3e5f5",
    itens:[
      {termo:"Ilúvatar / Eru", def:"O Único — o criador supremo de tudo. Criou os Ainur e o mundo através de uma grande música. Interveio diretamente poucas vezes, mas cada intervenção mudou o curso da história."},
      {termo:"Ainur", def:"Os espíritos criados por Ilúvatar antes do mundo. Dividem-se em Valar (os mais poderosos) e Maiar (os menores). Sauron, Gandalf, os Balrogs — todos são Ainur."},
      {termo:"Valar", def:"Os 14 poderes guardiões do mundo. Os mais conhecidos: Manwë (rei dos Valar, senhor do vento), Aulë (forjador), Ulmo (senhor das águas), Yavanna (criadora de plantas), Mandos (senhor dos mortos)."},
      {termo:"Maiar", def:"Espíritos angélicos menores que os Valar. Incluem Gandalf (Olórin), Sauron (Mairon), os Balrogs (corrompidos por Morgoth) e os Istari. Podem assumir formas físicas mas não são limitados por elas."},
      {termo:"Manwë", def:"O mais alto dos Valar, rei de Arda. Governa os ventos e as águias — as Grandes Águias são seus mensageiros. Seu par é Varda (Elbereth), a mais amada pelos elfos."},
      {termo:"Aulë", def:"O forjador entre os Valar — criador das montanhas, pedras e metais. Foi ele quem, por impaciência, criou os Anãos antes que Ilúvatar fizesse os homens e elfos. Ilúvatar os corrigiu mas permitiu que existissem."},
      {termo:"Morgoth / Melkor", def:"O primeiro e maior Senhor das Trevas — um Valar corrompido por seu próprio orgulho. Criou os Orcs, Trolls, Balrogs e Dragões. Destruído no fim da Primeira Era. Sauron foi apenas seu servo."},
      {termo:"Istari / Os Cinco Magos", def:"Cinco Maiar enviados pelos Valar em forma de velhos sábios para ajudar os povos livres. São: Gandalf (Olórin), Saruman (Curunír), Radagast (Aiwendil) e os dois Magos Azuis (Alatar e Pallando)."},
    ],
  },
  {
    id:"aneis_poder", categoria:"Os Anéis de Poder", icon:"💍", cor:"#7b5800", corBg:"#fff8e1",
    itens:[
      {termo:"Os Três Anéis dos Elfos", def:"Narya (Fogo) — portado por Gandalf. Nenya (Água) — portado por Galadriel. Vilya (Ar) — portado por Elrond. Forjados pelos elfos sem a ajuda direta de Sauron — não foram corrompidos, mas perdem seu poder quando o Um Anel é destruído."},
      {termo:"Os Sete Anéis dos Anãos", def:"Dados aos líderes das sete casas anãs. Tornaram os anãos mais gananciosos com ouro — mas não os escravizaram completamente, pois anãos são resistentes à magia. Sauron recuperou alguns; dragões destruíram outros."},
      {termo:"Os Nove Anéis dos Homens", def:"Dados a nove reis humanos. Os homens sucumbiram completamente — tornaram-se os Nazgûl, escravos eternos e invisíveis de Sauron. São seus servos mais temidos."},
      {termo:"O Um Anel", def:"Forjado por Sauron no Monte da Perdição na Segunda Era. Contém parte da própria essência de Sauron — enquanto existir, ele nunca será verdadeiramente destruído. Torna seu portador invisível mas o corrompe lentamente. Encontrado por Bilbo nas Montanhas Névoa."},
      {termo:"Nazgûl / Espectros do Anel", def:"Os nove reis humanos que receberam os Nove Anéis e tornaram-se imortais escravos de Sauron. São invisíveis no mundo físico. O mais poderoso é o Rei dos Espectros, antes rei de Angmar."},
    ],
  },
  {
    id:"lugares_citados", categoria:"Lugares Mencionados", icon:"🗺️", cor:"#1b5e20", corBg:"#e8f5e9",
    itens:[
      {termo:"Valinor / Aman", def:"A Terra Abençoada além do Mar Ocidental — lar dos Valar e dos elfos que partiram. Inacessível aos mortais comuns. Os portadores dos Três Anéis partem para lá ao fim da Terceira Era."},
      {termo:"Gondolin", def:"Cidade élfica escondida da Primeira Era, fundada por Turgon. Local onde foram forjadas Glamdring, Orcrist e Picada — as três espadas élficas encontradas no esconderijo dos trolls. Foi destruída por traição."},
      {termo:"Númenor", def:"A grande ilha-reino dos homens na Segunda Era. Destruída pelos Valar quando os númenorianos tentaram invadir Valinor, instigados por Sauron. Seus descendentes fundaram Gondor e Arnor na Terra-Média."},
      {termo:"Mordor", def:"A terra sombria a leste, dominada por Sauron. Lá fica o Monte da Perdição, onde o Um Anel foi forjado. Na época de O Hobbit, Sauron ainda está se reorganizando."},
      {termo:"Dol Guldur", def:"Fortaleza sombria no sul de Mirkwood onde Sauron se esconde como o 'Necromante'. Gandalf vai até lá durante O Hobbit. O Conselho Branco expulsa Sauron daqui, mas ele se retira para Mordor."},
      {termo:"Bree", def:"Cidade na encruzilhada dos grandes caminhos do noroeste, habitada por homens e hobbits. Foi em Bree que Gandalf e Thorin se encontraram para planejar a Demanda de Erebor."},
      {termo:"Portos Cinzentos (Mithlond)", def:"Porto élfico no extremo oeste da Terra-Média, governado por Círdan. É daqui que os elfos partem para Valinor. Círdan foi quem deu Narya a Gandalf ao chegar à Terra-Média."},
      {termo:"Lothlórien", def:"Reino élfico nas florestas entre os rios Nimrodel e Celebrant, governado por Galadriel e Celeborn. Não aparece em O Hobbit, mas é um dos grandes refúgios élficos da Terceira Era."},
      {termo:"Eriador", def:"A grande região entre as Montanhas Névoa e o Mar Ocidental. Inclui o Condado, Bree e os Pântanos dos Trolls. É pelo Eriador que a Companhia viaja nos primeiros capítulos."},
    ],
  },
  {
    id:"criaturas_citadas", categoria:"Criaturas & Raças Mencionadas", icon:"🐲", cor:"#4a148c", corBg:"#f3e5f5",
    itens:[
      {termo:"Balrogs", def:"Maiar corrompidos por Morgoth — espíritos de fogo e sombra. O mais famoso é Durin's Bane, que habita Moria. Foi um Balrog que expulsou os anãos de Khazad-dûm."},
      {termo:"Orcs / Goblins", def:"A mesma criatura com nomes diferentes. Criados por Morgoth na Primeira Era, provavelmente a partir de elfos capturados e corrompidos. Temem a luz do sol mas não são destruídos por ela."},
      {termo:"Trolls", def:"Criaturas grandes criadas por Morgoth como paródia dos Ents. São petrificados pela luz do sol. Os três trolls do Cap. 2 são uma variedade do norte, capaz de fala rudimentar."},
      {termo:"Ents", def:"Os pastores das árvores — criaturas muito antigas, metade planta, metade animal, guardiões das florestas. Aparecem em O Senhor dos Anéis mas existem desde a Primeira Era."},
      {termo:"Ungoliant", def:"Um ser de escuridão e fome da Primeira Era, em forma de aranha colossal. Ajudou Morgoth a destruir as Duas Árvores de Valinor. As aranhas de Mirkwood e Shelob são suas descendentes."},
      {termo:"Skin-changers", def:"Seres capazes de assumir a forma de animais. Beorn é o único exemplo explícito em O Hobbit. A origem exata dos skin-changers é misteriosa — Tolkien deixa propositalmente vago."},
      {termo:"Uruk-hai", def:"Uma raça maior e mais feroz de Orcs, criada por Saruman cruzando Orcs com Homens. Aparecem mais centralmente em O Senhor dos Anéis. Na época de O Hobbit, Saruman ainda finge ser aliado."},
    ],
  },
  {
    id:"eventos_historicos", categoria:"Eventos Históricos Citados", icon:"📜", cor:"#7f0000", corBg:"#ffebee",
    itens:[
      {termo:"A Grande Música (Ainulindalë)", def:"Antes da criação do mundo, Ilúvatar propôs aos Ainur que cantassem. Da música surgiu a visão do mundo. Morgoth introduziu dissonância — e essa discórdia também entrou no mundo."},
      {termo:"A Batalha da Ira (1ª Era)", def:"A guerra final contra Morgoth. Os Valar saíram de Valinor em força total e destruíram seu reino. O mundo foi mudado — o Grande Mar se expandiu e Beleriand foi afundado."},
      {termo:"A Queda de Gondolin", def:"A destruição da cidade élfica escondida de Gondolin por Morgoth. As espadas encontradas no esconderijo dos trolls foram forjadas em Gondolin antes de sua queda."},
      {termo:"A Forja dos Anéis (2ª Era)", def:"Sauron, disfarçado como Annatar ('Senhor dos Presentes'), ensinou os elfos a forjar os Anéis de Poder. Quando forjou o Um Anel para controlar todos os outros, os elfos perceberam o engano e o retiraram."},
      {termo:"A Queda de Númenor", def:"Os númenorianos tentaram invadir Valinor instigados por Sauron. Ilúvatar interveio: Númenor foi afundada, o mundo foi tornado redondo e Valinor removida do mundo físico."},
      {termo:"A Última Aliança (2ª Era)", def:"A aliança entre Elendil e Gil-galad que derrotou Sauron. Isildur cortou o Um Anel do dedo de Sauron — mas recusou-se a destruí-lo. Séculos depois o anel acabou com Gollum."},
      {termo:"Batalha de Azanulbizar (2799, 3ª Era)", def:"A grande batalha dos anãos contra os Orcs de Moria para vingar a morte de Thrór. Thorin ganhou seu título 'Escudo-de-Carvalho' aqui. Os anãos venceram mas não recuperaram Moria."},
      {termo:"A Tomada de Erebor (2770, 3ª Era)", def:"O ano em que Smaug destruiu o reino de Erebor e a cidade de Dale. Ponto de partida emocional de toda a história de O Hobbit — o trauma que Thorin carrega desde jovem."},
      {termo:"O Conselho Branco", def:"Reunião dos maiores sábios da Terra-Média da Terceira Era — liderada por Saruman. Durante O Hobbit, expulsa Sauron de Dol Guldur, mas Sauron se retira para Mordor, onde é mais forte."},
    ],
  },
  {
    id:"linguas", categoria:"Línguas & Escritas", icon:"📖", cor:"#01579b", corBg:"#e3f2fd",
    itens:[
      {termo:"Quenya", def:"A língua de alto-élfico, falada pelos Vanyar e Noldor em Valinor. É a língua cerimonial e poética dos elfos — usada em cânticos, nomes e textos formais."},
      {termo:"Sindarin", def:"A língua élfica da Terra-Média, desenvolvida pelos Sindar. É a língua élfica mais comum nas histórias — nomes como Erebor, Mirkwood (Eryn Galen) e Valfenda (Imladris) têm origens Sindarin."},
      {termo:"Westron (Língua Comum)", def:"A língua falada por homens, hobbits, anãos e a maioria dos povos da Terra-Média na Terceira Era. Descendente do Adûnaico (língua de Númenor). Tolkien a apresenta como se fosse o inglês nos livros."},
      {termo:"Khuzdul", def:"A língua secreta dos anãos. 'Baruk Khazâd! Khazâd ai-mênu!' (Machados dos Anãos! Os Anãos estão sobre vós!) é o grito de guerra anão. Nunca ensinada a estranhos."},
      {termo:"Língua Negra", def:"A língua criada por Sauron para unificar seus servos. A inscrição do Um Anel está em Língua Negra. Gandalf a recita em Valfenda (em O SdA) e todos tremem ao ouvi-la."},
      {termo:"Runas de Lua", def:"Letras élficas escritas com tinta de luz lunar e orvalho — completamente invisíveis exceto sob a mesma fase da lua em que foram escritas. Elrond descobre as runas no mapa de Thrór."},
      {termo:"Cirth / Runas Anãs", def:"Sistema de escrita rúnico adotado amplamente pelos anãos. Bífur tem runas Cirth tatuadas na cabeça. O Livro de Mazarbul (escrito por Ori em Moria) usa Cirth."},
      {termo:"Tengwar", def:"Sistema de escrita élfico mais elegante, desenvolvido pelos Noldor. Usado para escrever em várias línguas. A inscrição do Um Anel está em Tengwar — mas em Língua Negra."},
    ],
  },
  {
    id:"objetos", categoria:"Objetos & Artefatos Citados", icon:"⚗️", cor:"#7b5800", corBg:"#fff8e1",
    itens:[
      {termo:"Os Silmarils", def:"Três joias criadas por Fëanor na Primeira Era, contendo a luz das Duas Árvores de Valinor. Morgoth as roubou — causando as guerras da Primeira Era. Eärendil (pai de Elrond) carregava um Silmaril ao navegar para Valinor."},
      {termo:"Glamdring", def:"'Martelo de Inimigos' em élfico. Espada de Gondolin, pertencia ao Rei Turgon. Encontrada no esconderijo dos trolls. Brilha azul na presença de Orcs. Empunhada por Gandalf."},
      {termo:"Orcrist", def:"'Morde-Goblins' em língua goblin. Espada de Gondolin, companheira de Glamdring. Empunhada por Thorin. Colocada sobre seu túmulo em Erebor, onde continua a brilhar como aviso."},
      {termo:"Mithril", def:"'Verdadeiro-prata' em Sindarin — o metal mais precioso da Terra-Média, encontrado apenas em Moria. Mais leve que couro, mais resistente que aço. A cota de mithril de Bilbo salva sua vida (e a de Frodo décadas depois)."},
      {termo:"O Arkenstone", def:"'O Coração da Montanha' — uma gema única encontrada nas raízes de Erebor, que brilha com luz própria. Declarada herança eterna da Casa de Durin por Thrór. Bilbo a usa para tentar evitar a guerra."},
      {termo:"A Chave de Thrór", def:"Uma chave pequena de aparência comum — a única que abre a Porta Secreta de Erebor. Thráin a deu a Gandalf em Dol Guldur antes de morrer."},
      {termo:"Flecha Negra", def:"Uma flecha especial herdada por Bard do último Senhor de Dale. Bard a usa para matar Smaug com o último disparo de seu arco partido."},
    ],
  },
  {
    id:"personagens_citados", categoria:"Personagens Mencionados", icon:"👤", cor:"#37474f", corBg:"#eceff1",
    itens:[
      {termo:"Thrór", def:"Avô de Thorin — o Rei sob a Montanha antes de Smaug. Assassinado pelo Orc Azog ao tentar retornar a Moria. Deu início à Guerra dos Anãos e Orcs."},
      {termo:"Thráin II", def:"Pai de Thorin — desapareceu misteriosamente. Gandalf o encontra preso em Dol Guldur e o liberta, mas ele morre pouco depois. Era o guardião do mapa e da chave de Erebor."},
      {termo:"Dís", def:"A única filha de Thráin II — irmã de Thorin e mãe de Fíli e Kíli. É uma das únicas mulheres anãs mencionadas por nome em toda a obra de Tolkien."},
      {termo:"Dáin Pé-de-Ferro (Dáin II)", def:"Primo de Thorin, governante das Colinas de Ferro. Traz um exército na Batalha dos Cinco Exércitos. Após a morte de Thorin, torna-se o novo Rei sob a Montanha."},
      {termo:"Girion, Senhor de Dale", def:"O último governante de Dale antes de Smaug destruí-la. Ancestral de Bard. Tentou abater Smaug durante o ataque mas falhou — Bard completa essa missão gerações depois."},
      {termo:"Azog", def:"O Orc que decapitou Thrór em Moria — o maior inimigo pessoal de Thorin. Na batalha de Azanulbizar, Thorin o feriu gravemente. Nos livros é dado como morto nessa batalha."},
      {termo:"Bolg", def:"Filho de Azog — o Grande Orc que lidera o exército de Goblins e Wargs na Batalha dos Cinco Exércitos. Morto por Beorn durante a batalha."},
      {termo:"Gwaihir, o Senhor dos Ventos", def:"O líder das Grandes Águias do norte. Resgata a Companhia nas Montanhas Névoa e aparece na Batalha dos Cinco Exércitos. Em O Senhor dos Anéis, resgata Gandalf e depois Frodo e Sam."},
      {termo:"Círdan, o Construtor de Navios", def:"Senhor dos Portos Cinzentos — o mais antigo dos elfos ainda na Terra-Média. Foi ele quem deu Narya (Anel do Fogo) a Gandalf, reconhecendo nele um portador mais digno."},
      {termo:"Radagast, o Pardo", def:"Um dos cinco Istari — o mago mais próximo dos animais e plantas. Mencionado como irmão de ordem de Gandalf. Vive nas florestas e se comunica com aves e animais."},
      {termo:"Saruman, o Branco", def:"Líder dos Istari e do Conselho Branco. Em O Hobbit, ainda se apresenta como aliado. Em O Senhor dos Anéis, sua corrupção é revelada."},
      {termo:"Isildur", def:"Filho de Elendil. Cortou o Um Anel do dedo de Sauron após a Última Aliança. Recusou-se a destruí-lo — foi morto por Orcs no Rio Gladden e perdeu o anel, que acabou com Gollum séculos depois."},
    ],
  },
];

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
const TYPE_COLORS = {
  personagem:{bg:"#fff8e1",border:"#f9a825",text:"#7b5800"},
  anao:      {bg:"#fff8e1",border:"#f9a825",text:"#7b5800"},
  lugar:     {bg:"#e8f5e9",border:"#2e7d32",text:"#1b5e20"},
  evento:    {bg:"#ffebee",border:"#b71c1c",text:"#7f0000"},
  criatura:  {bg:"#f3e5f5",border:"#6a1b9a",text:"#4a148c"},
};
const TYPE_LABELS = {personagem:"Personagem",anao:"Personagem",lugar:"Lugar",evento:"Evento",criatura:"Criatura"};
const GOLD = "#C9A84C";
const DARK = "#1a0f00";
const V = {
  bg:"var(--color-background-primary,#fff)",
  bgS:"var(--color-background-secondary,#f5f5f5)",
  tx:"var(--color-text-primary,#111)",
  txS:"var(--color-text-secondary,#777)",
  bd:"var(--color-border-tertiary,#ddd)",
};
const TABS = [
  {id:"all",        label:"Tudo"},
  {id:"resumos",    label:"📖 Resumos"},
  {id:"citacoes",   label:"📚 Citações"},
  {id:"musicas",    label:"🎵 Músicas"},
  {id:"personagem", label:"Personagens"},
  {id:"lugar",      label:"Lugares"},
  {id:"evento",     label:"Eventos"},
  {id:"criatura",   label:"Criaturas"},
];

// ── CITACAO CARD ──────────────────────────────────────────────────────────────
function CitacaoCard({grupo}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  return (
    <div style={{background:V.bg,border:`0.5px solid ${V.bd}`,borderRadius:12,overflow:"hidden"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{width:"100%",background:open?"rgba(201,168,76,0.04)":"none",border:"none",padding:"11px 14px",textAlign:"left",cursor:"pointer",display:"flex",gap:10,alignItems:"center",fontFamily:"Georgia,serif"}}>
        <div style={{width:32,height:32,borderRadius:"50%",background:grupo.corBg,border:`1px solid ${grupo.cor}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>
          {grupo.icon}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:13,color:V.tx,fontWeight:"bold"}}>{grupo.categoria}</div>
          <div style={{fontSize:11,color:V.txS,marginTop:1}}>{grupo.itens.length} verbetes</div>
        </div>
        <span style={{color:V.txS,fontSize:18,transform:open?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1,flexShrink:0}}>›</span>
      </button>
      {open&&(
        <div style={{borderTop:`0.5px solid ${V.bd}`}}>
          {grupo.itens.map((item,i)=>(
            <div key={i} style={{borderBottom:i<grupo.itens.length-1?`0.5px solid ${V.bd}`:"none"}}>
              <button onClick={()=>setExpanded(expanded===i?null:i)}
                style={{width:"100%",background:expanded===i?"rgba(201,168,76,0.04)":"none",border:"none",padding:"9px 14px",textAlign:"left",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,fontFamily:"Georgia,serif"}}>
                <span style={{fontSize:12,color:grupo.cor,fontWeight:"bold"}}>{item.termo}</span>
                <span style={{color:V.txS,fontSize:16,transform:expanded===i?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1,flexShrink:0}}>›</span>
              </button>
              {expanded===i&&(
                <div style={{padding:"0 14px 12px"}}>
                  <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:0}}>{item.def}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── CHAPTER SUMMARY CARD ─────────────────────────────────────────────────────
function ChapterSummaryCard({summary, isCurrent}) {
  const [open, setOpen] = useState(isCurrent);
  return (
    <div style={{background:V.bg,border:`0.5px solid ${isCurrent?GOLD:V.bd}`,borderRadius:12,overflow:"hidden",transition:"border-color 0.2s"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{width:"100%",background:isCurrent?"rgba(201,168,76,0.05)":"none",border:"none",padding:"11px 14px",textAlign:"left",cursor:"pointer",display:"flex",gap:10,alignItems:"center",fontFamily:"Georgia,serif"}}>
        <div style={{width:30,height:30,borderRadius:"50%",background:isCurrent?GOLD:V.bgS,border:`0.5px solid ${isCurrent?GOLD:V.bd}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:"bold",color:isCurrent?DARK:V.txS,flexShrink:0}}>
          {summary.num}
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:13,color:isCurrent?GOLD:V.tx,fontWeight:"bold",letterSpacing:0.2}}>{summary.title}</div>
          <div style={{fontSize:11,color:V.txS,fontStyle:"italic",marginTop:1,lineHeight:1.3}}>{summary.hook}</div>
        </div>
        {isCurrent&&<span style={{fontSize:9,color:GOLD,background:"rgba(201,168,76,0.15)",border:`0.5px solid rgba(201,168,76,0.4)`,borderRadius:20,padding:"2px 7px",whiteSpace:"nowrap",flexShrink:0}}>atual</span>}
        <span style={{color:V.txS,fontSize:18,transform:open?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1,flexShrink:0}}>›</span>
      </button>
      {open&&(
        <div style={{padding:"0 14px 14px",borderTop:`0.5px solid ${V.bd}`}}>
          <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:10}}>
            {summary.events.map((ev,i)=>(
              <div key={i} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <span style={{color:GOLD,fontSize:11,flexShrink:0,marginTop:3}}>◆</span>
                <span style={{fontSize:13,color:V.tx,lineHeight:1.65}}>{ev}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── UNLOCK TOAST ─────────────────────────────────────────────────────────────
function UnlockToast({visible}) {
  const [render, setRender] = useState(!!visible);
  const [show,   setShow]   = useState(false);
  const [type,   setType]   = useState(visible);

  useEffect(()=>{
    if(visible){
      setType(visible);
      setRender(true);
      requestAnimationFrame(()=>requestAnimationFrame(()=>setShow(true)));
    } else {
      setShow(false);
      const t = setTimeout(()=>setRender(false), 400);
      return ()=>clearTimeout(t);
    }
  },[visible]);

  if(!render) return null;

  const isEntry = type === "entry";
  return (
    <div style={{
      position:"fixed", bottom:24, left:"50%",
      transform:`translateX(-50%) translateY(${show?0:20}px)`,
      opacity: show?1:0,
      transition:"opacity 0.35s ease, transform 0.35s ease",
      zIndex:200, pointerEvents:"none",
      width:"calc(100% - 48px)", maxWidth:352,
    }}>
      <div style={{
        background:`linear-gradient(135deg,#1a0f00,#2d1a00)`,
        border:`1px solid rgba(201,168,76,0.55)`,
        borderRadius:14, padding:"12px 16px",
        display:"flex", gap:12, alignItems:"center",
        boxShadow:"0 8px 32px rgba(0,0,0,0.4)",
      }}>
        <span style={{fontSize:20,flexShrink:0}}>✨</span>
        <div>
          <div style={{fontSize:13,color:GOLD,fontWeight:"bold",fontFamily:"Georgia,serif"}}>Novos conteúdos desbloqueados!</div>
          <div style={{fontSize:11,color:"rgba(201,168,76,0.65)",marginTop:2,fontFamily:"Georgia,serif"}}>
            {isEntry
              ? "Esta página tem novas seções disponíveis."
              : "Novas entradas foram adicionadas à enciclopédia."}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MENU SECTION ─────────────────────────────────────────────────────────────
function MenuSection({icon, title, children}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={()=>setOpen(o=>!o)}
        style={{width:"100%",background:"none",border:"none",padding:"13px 20px",textAlign:"left",cursor:"pointer",display:"flex",alignItems:"center",gap:12,fontFamily:"Georgia,serif"}}>
        <span style={{fontSize:17,flexShrink:0}}>{icon}</span>
        <span style={{flex:1,fontSize:14,color:V.tx,fontWeight:"bold"}}>{title}</span>
        <span style={{color:V.txS,fontSize:18,transform:open?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1}}>›</span>
      </button>
      {open&&(
        <div style={{padding:"0 20px 14px"}}>
          {children}
        </div>
      )}
    </div>
  );
}

// ── ENTRY CARD ────────────────────────────────────────────────────────────────
function EntryCard({entry, onOpen, isFav, onToggleFav, sectionsCount}) {
  const cols = TYPE_COLORS[entry.type] || TYPE_COLORS.personagem;
  return (
    <button onClick={()=>onOpen(entry)}
      style={{background:isFav?"rgba(201,168,76,0.04)":V.bg,border:`0.5px solid ${isFav?"rgba(201,168,76,0.5)":V.bd}`,borderRadius:12,padding:"11px 12px",textAlign:"left",cursor:"pointer",display:"flex",gap:11,alignItems:"flex-start",width:"100%",fontFamily:"Georgia,serif"}}
      onMouseEnter={e=>e.currentTarget.style.borderColor=GOLD}
      onMouseLeave={e=>e.currentTarget.style.borderColor=isFav?"rgba(201,168,76,0.5)":V.bd}
    >
      <div style={{width:44,height:44,borderRadius:"50%",background:entry.iconBg,border:`1.5px solid ${entry.iconBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>
        {entry.icon}
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,marginBottom:2}}>
          <span style={{fontSize:14,color:V.tx,fontWeight:"bold"}}>{entry.name}</span>
          <div style={{display:"flex",alignItems:"center",gap:4,flexShrink:0}}>
            <button onClick={e=>{e.stopPropagation();onToggleFav(entry.id);}}
              style={{background:"none",border:"none",cursor:"pointer",fontSize:16,color:isFav?GOLD:V.txS,padding:"0 2px",lineHeight:1}}>
              {isFav?"★":"☆"}
            </button>
            <span style={{background:cols.bg,color:cols.text,border:`0.5px solid ${cols.border}`,borderRadius:20,padding:"2px 7px",fontSize:10,whiteSpace:"nowrap"}}>{TYPE_LABELS[entry.type]}</span>
          </div>
        </div>
        <div style={{fontSize:11,color:V.txS,fontStyle:"italic",marginBottom:5,lineHeight:1.35}}>{entry.subtitle}</div>
        <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
          {entry.tags.slice(0,3).map(t=>(
            <span key={t} style={{background:V.bgS,color:V.txS,border:`0.5px solid ${V.bd}`,borderRadius:20,padding:"2px 6px",fontSize:10}}>{t}</span>
          ))}
        </div>
        <div style={{marginTop:5,fontSize:11,color:"rgba(201,168,76,0.7)"}}>{sectionsCount} seç{sectionsCount===1?"ão":"ões"} →</div>
      </div>
    </button>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function HobbitEncyclopedia() {
  // readChapters: Set of chapter numbers the user has marked as read
  const [readChapters,   setReadChapters]  = useState(new Set());
  const [chapterSet,     setChapterSet]    = useState(false);
  const [activeTab,      setActiveTab]     = useState("all");
  const [searchQuery,    setSearchQuery]   = useState("");
  const [selectedEntry,  setSelectedEntry] = useState(null);
  const [expandedSec,    setExpandedSec]   = useState(null);
  const [showPicker,     setShowPicker]    = useState(false);
  const [favorites,      setFavorites]     = useState(new Set());
  const [showFavsOnly,   setShowFavsOnly]  = useState(false);
  const [showMenu,       setShowMenu]      = useState(false);
  // unlockToast: null | "list" | "entry"
  const [unlockToast,    setUnlockToast]   = useState(null);
  // seenEntries: Set of entry ids the user has opened (to show new-content badge)
  const [seenEntries,    setSeenEntries]   = useState(new Set());
  // newlyUnlocked: Set of entry ids that got new sections since last chapter advance
  const [newlyUnlocked,  setNewlyUnlocked] = useState(new Set());

  // currentChapter = highest chapter marked as read (0 if none)
  const currentChapter = useMemo(()=>
    readChapters.size===0 ? 0 : Math.max(...readChapters),
    [readChapters]
  );

  function toggleChapter(num) {
    const prevMax = readChapters.size === 0 ? 0 : Math.max(...readChapters);
    const isUnlocking = !readChapters.has(num) && num > prevMax;

    setReadChapters(prev => {
      const next = new Set(prev);
      if (next.has(num)) {
        for (const n of next) { if (n >= num) next.delete(n); }
      } else {
        for (let i = 1; i <= num; i++) next.add(i);
      }
      return next;
    });

    if (isUnlocking) {
      // Find entries that gain new sections or become newly unlocked at this chapter range
      const newIds = new Set(
        ENTRIES.filter(e =>
          (e.unlocksAtChapter > prevMax && e.unlocksAtChapter <= num) ||
          e.sections.some(s => s.unlocksAtChapter > prevMax && s.unlocksAtChapter <= num)
        ).map(e => e.id)
      );

      if (newIds.size > 0) {
        setNewlyUnlocked(newIds);

        // Decide which toast to show based on current view
        if (selectedEntry && newIds.has(selectedEntry.id)) {
          // User is on a page that got new content
          showToast("entry");
        } else if (!selectedEntry) {
          // User is on the main list
          showToast("list");
        }
        // If user is on a page that did NOT get new content, no toast
      }
    }
    if (!chapterSet) setChapterSet(true);
  }

  const toastTimerRef = { current: null };
  function showToast(type) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setUnlockToast(type);
    toastTimerRef.current = setTimeout(() => setUnlockToast(null), 3500);
  }

  function openEntry(entry) {
    setSelectedEntry(entry);
    setExpandedSec(null);
    // Mark as seen — remove from newlyUnlocked badge
    setSeenEntries(prev => new Set([...prev, entry.id]));
    setNewlyUnlocked(prev => { const n = new Set(prev); n.delete(entry.id); return n; });
  }

  const unlocked = useMemo(()=>ENTRIES.filter(e=>e.unlocksAtChapter<=currentChapter),[currentChapter]);
  const lockedCount = ENTRIES.length - unlocked.length;
  const progress = Math.round((currentChapter/19)*100);
  const chaptersRead = readChapters.size;

  // filteredDirect = name/subtitle/tag match; filteredIndirect = only in section content
  const {filteredDirect, filteredIndirect} = useMemo(()=>{
    if(activeTab==="resumos"||activeTab==="citacoes"||activeTab==="musicas")
      return {filteredDirect:[], filteredIndirect:[]};
    let list = unlocked;
    if(showFavsOnly) list = list.filter(e=>favorites.has(e.id));
    if(activeTab==="personagem") list = list.filter(e=>e.type==="personagem"||e.type==="anao");
    else if(activeTab!=="all") list = list.filter(e=>e.type===activeTab);
    if(!searchQuery.trim()) return {filteredDirect:list, filteredIndirect:[]};
    const q = searchQuery.toLowerCase();
    const direct = [], indirect = [];
    list.forEach(e=>{
      const nameMatch = e.name.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q) || e.tags.some(t=>t.toLowerCase().includes(q));
      const contentMatch = e.sections.some(s=>s.title.toLowerCase().includes(q)||s.content.toLowerCase().includes(q));
      if(nameMatch) direct.push(e);
      else if(contentMatch) indirect.push(e);
    });
    return {filteredDirect:direct, filteredIndirect:indirect};
  },[unlocked,activeTab,searchQuery,showFavsOnly,favorites]);

  const filtered = searchQuery.trim() ? [...filteredDirect, ...filteredIndirect] : filteredDirect;

  function toggleFav(id){
    setFavorites(p=>{const n=new Set(p);n.has(id)?n.delete(id):n.add(id);return n;});
  }

  function visibleSections(entry){
    return entry.sections
      .filter(s=>!s.unlocksAtChapter||s.unlocksAtChapter<=currentChapter)
      .sort((a,b)=>(a.unlocksAtChapter||0)-(b.unlocksAtChapter||0));
  }

  // ── ONBOARDING ───────────────────────────────────────────────────────────────
  if(!chapterSet) return (
    <div style={{fontFamily:"Georgia,serif",maxWidth:400,margin:"0 auto"}}>
      <div style={{background:`linear-gradient(135deg,${DARK},#2d1a00)`,padding:"26px 20px",textAlign:"center",borderRadius:"0 0 16px 16px"}}>
        <div style={{width:58,height:58,border:`3px solid ${GOLD}`,borderRadius:"50%",margin:"0 auto 12px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 20px rgba(201,168,76,0.3)`}}>
          <span style={{fontSize:26}}>⬤</span>
        </div>
        <div style={{fontSize:10,color:GOLD,letterSpacing:2,marginBottom:8,fontStyle:"italic",opacity:0.75}}>Ash nazg durbatulûk...</div>
        <h1 style={{fontFamily:"Georgia,serif",fontSize:22,color:GOLD,letterSpacing:3,margin:0}}>ENCICLOPÉDIA</h1>
        <h1 style={{fontFamily:"Georgia,serif",fontSize:22,color:GOLD,letterSpacing:3,margin:"2px 0 4px"}}>DA TERRA-MÉDIA</h1>
        <div style={{fontSize:11,color:"rgba(201,168,76,0.5)",letterSpacing:4}}>O HOBBIT • {ENTRIES.length} ENTRADAS</div>
      </div>
      <div style={{padding:"20px 16px"}}>
        <div style={{background:V.bgS,borderRadius:12,padding:"13px 15px",border:`0.5px solid ${V.bd}`,marginBottom:14}}>
          <div style={{fontSize:12,color:V.txS,marginBottom:3}}>🔒 Proteção anti-spoiler</div>
          <div style={{fontSize:13,color:V.tx,lineHeight:1.6}}>Marque o capítulo mais avançado que você já leu. O app abre automaticamente e desbloqueia o conteúdo até aquele ponto.</div>
        </div>

        {/* Chapter checklist */}
        <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:8}}>
          {CHAPTERS.filter(ch=>ch.num>0).map(ch=>{
            const checked = readChapters.has(ch.num);
            return (
              <button key={ch.num} onClick={()=>toggleChapter(ch.num)}
                style={{background:checked?"rgba(201,168,76,0.08)":V.bg,border:`0.5px solid ${checked?GOLD:V.bd}`,borderRadius:10,padding:"10px 14px",textAlign:"left",cursor:"pointer",display:"flex",alignItems:"center",gap:12,fontFamily:"Georgia,serif",transition:"all 0.15s"}}>
                <div style={{width:22,height:22,borderRadius:6,border:`1.5px solid ${checked?GOLD:V.bd}`,background:checked?GOLD:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
                  {checked&&<span style={{fontSize:13,color:DARK,fontWeight:"bold",lineHeight:1}}>✓</span>}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,color:checked?GOLD:V.tx}}>{ch.title}</div>
                </div>
                <span style={{fontSize:11,color:V.txS}}>
                  {ENTRIES.filter(e=>e.unlocksAtChapter===ch.num).length > 0
                    ? `+${ENTRIES.filter(e=>e.unlocksAtChapter===ch.num).length}`
                    : ""}
                </span>
              </button>
            );
          })}
        </div>

        <button onClick={()=>setChapterSet(true)}
          style={{width:"100%",background:"none",border:`0.5px solid ${V.bd}`,borderRadius:10,padding:"11px",cursor:"pointer",fontSize:12,fontFamily:"Georgia,serif",color:V.txS}}>
          Entrar sem marcar capítulos
        </button>
      </div>
    </div>
  );

  // ── DETAIL VIEW ───────────────────────────────────────────────────────────────
  if(selectedEntry){
    const cols = TYPE_COLORS[selectedEntry.type]||TYPE_COLORS.personagem;
    const secs = visibleSections(selectedEntry);
    const lockedSecs = selectedEntry.sections.filter(s=>s.unlocksAtChapter&&s.unlocksAtChapter>currentChapter);
    const isFav = favorites.has(selectedEntry.id);
    const nextLockedCh = lockedSecs.length>0 ? Math.min(...lockedSecs.map(s=>s.unlocksAtChapter)) : null;
    return(
      <div style={{fontFamily:"Georgia,serif",maxWidth:400,margin:"0 auto"}}>
        <UnlockToast visible={unlockToast}/>
        <div style={{background:`linear-gradient(135deg,${DARK},#2d1a00)`,padding:"12px 14px",display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>setSelectedEntry(null)}
            style={{background:"rgba(201,168,76,0.15)",border:`0.5px solid rgba(201,168,76,0.3)`,borderRadius:8,color:GOLD,padding:"6px 12px",cursor:"pointer",fontSize:12,fontFamily:"Georgia,serif"}}>
            ← Voltar
          </button>
          <div style={{flex:1}}/>
          <button onClick={()=>toggleFav(selectedEntry.id)}
            style={{background:isFav?"rgba(201,168,76,0.22)":"rgba(201,168,76,0.08)",border:`0.5px solid ${isFav?GOLD:"rgba(201,168,76,0.3)"}`,borderRadius:8,padding:"6px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
            <span style={{fontSize:17,lineHeight:1,color:isFav?GOLD:V.txS}}>{isFav?"★":"☆"}</span>
            <span style={{fontSize:11,color:GOLD,fontFamily:"Georgia,serif"}}>{isFav?"Salvo":"Salvar"}</span>
          </button>
          <span style={{background:cols.bg,color:cols.text,border:`0.5px solid ${cols.border}`,borderRadius:20,padding:"3px 10px",fontSize:11}}>{TYPE_LABELS[selectedEntry.type]}</span>
        </div>

        {/* Hero */}
        <div style={{background:`linear-gradient(180deg,${DARK},#2d1a00)`,padding:"16px 16px 14px",borderBottom:`0.5px solid rgba(201,168,76,0.2)`}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:54,height:54,borderRadius:"50%",background:selectedEntry.iconBg,border:`2px solid ${selectedEntry.iconBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{selectedEntry.icon}</div>
            <div style={{flex:1,minWidth:0}}>
              <h2 style={{fontFamily:"Georgia,serif",fontSize:16,color:GOLD,margin:0,letterSpacing:1}}>{selectedEntry.name}</h2>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",marginTop:2,fontStyle:"italic"}}>{selectedEntry.subtitle}</div>
            </div>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5,marginTop:10}}>
            {selectedEntry.tags.map(t=>(
              <span key={t} style={{background:"rgba(201,168,76,0.12)",color:GOLD,border:`0.5px solid rgba(201,168,76,0.35)`,borderRadius:20,padding:"2px 8px",fontSize:11}}>{t}</span>
            ))}
          </div>

          {/* Chapter progress bar in detail */}
          <div style={{marginTop:14,borderTop:`0.5px solid rgba(201,168,76,0.2)`,paddingTop:12}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.45)"}}>
                {chaptersRead===0
                  ? "Nenhum capítulo lido ainda"
                  : `${chaptersRead} de 19 capítulos lidos`}
              </div>
              <div style={{fontSize:11,color:"rgba(201,168,76,0.6)"}}>
                {visibleSections(selectedEntry).length}/{selectedEntry.sections.length} seções
              </div>
            </div>
            {/* Progress bar */}
            <div style={{height:3,background:"rgba(255,255,255,0.1)",borderRadius:2,overflow:"hidden",marginBottom:10}}>
              <div style={{width:`${Math.round((chaptersRead/19)*100)}%`,height:"100%",background:GOLD,borderRadius:2,transition:"width 0.4s"}}/>
            </div>
            {/* Next chapter CTA */}
            {currentChapter<19&&(
              <button
                onClick={()=>toggleChapter(currentChapter+1)}
                style={{width:"100%",background:"rgba(201,168,76,0.15)",border:`0.5px solid rgba(201,168,76,0.45)`,borderRadius:9,padding:"9px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:10,fontFamily:"Georgia,serif"}}>
                <div style={{width:22,height:22,borderRadius:6,border:`1.5px solid ${GOLD}`,background:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <span style={{fontSize:13,color:GOLD,lineHeight:1}}>✓</span>
                </div>
                <div style={{flex:1,textAlign:"left"}}>
                  <div style={{fontSize:12,color:GOLD,fontWeight:"bold"}}>Terminei o capítulo {currentChapter+1}</div>
                  <div style={{fontSize:10,color:"rgba(201,168,76,0.6)",marginTop:1}}>
                    {CHAPTERS[currentChapter+1]?.title} — toca para desbloquear
                  </div>
                </div>
                <span style={{fontSize:16,color:"rgba(201,168,76,0.6)"}}>›</span>
              </button>
            )}
            {currentChapter===19&&(
              <div style={{textAlign:"center",fontSize:12,color:GOLD,fontStyle:"italic",opacity:0.8}}>
                ✦ Todos os capítulos lidos ✦
              </div>
            )}
          </div>
        </div>

        {/* Sections */}
        <div style={{padding:"10px 12px 4px",display:"flex",flexDirection:"column",gap:7}}>
          {secs.length===0&&<div style={{textAlign:"center",padding:24,color:V.txS,fontSize:13}}>Avance mais capítulos para ver o conteúdo.</div>}
          {secs.map(sec=>{
            const key=`${selectedEntry.id}::${sec.title}`;
            const open = expandedSec===key;
            return(
              <div key={sec.title} style={{background:V.bg,border:`0.5px solid ${V.bd}`,borderRadius:12,overflow:"hidden"}}>
                <button onClick={()=>setExpandedSec(open?null:key)}
                  style={{width:"100%",background:open?"rgba(201,168,76,0.05)":"none",border:"none",padding:"11px 14px",textAlign:"left",cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",fontFamily:"Georgia,serif"}}>
                  <span style={{fontSize:13,color:GOLD,letterSpacing:0.3}}>{sec.title}</span>
                  <span style={{color:V.txS,fontSize:18,transform:open?"rotate(90deg)":"none",transition:"transform 0.2s",display:"inline-block",lineHeight:1}}>›</span>
                </button>
                {open&&(
                  <div style={{padding:"0 14px 14px",borderTop:`0.5px solid ${V.bd}`}}>
                    <p style={{fontSize:13,color:V.tx,lineHeight:1.8,margin:"10px 0 0",whiteSpace:"pre-line"}}>{sec.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Locked sections hint */}
        {lockedSecs.length>0&&(
          <div style={{margin:"6px 12px 12px",background:V.bgS,border:`0.5px dashed ${V.bd}`,borderRadius:10,padding:"10px 13px",display:"flex",gap:10,alignItems:"center"}}>
            <span style={{fontSize:16,flexShrink:0}}>🔒</span>
            <div>
              <div style={{fontSize:12,color:V.txS}}><strong>{lockedSecs.length}</strong> seç{lockedSecs.length===1?"ão":"ões"} ainda bloqueada{lockedSecs.length>1?"s":""}</div>
              <div style={{fontSize:11,color:V.txS,marginTop:2,fontStyle:"italic",opacity:0.8}}>Próxima disponível no cap. {nextLockedCh} — avance acima ↑</div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── LIST VIEW ─────────────────────────────────────────────────────────────────
  return(
    <div style={{fontFamily:"Georgia,serif",maxWidth:400,margin:"0 auto",position:"relative"}}>
      <UnlockToast visible={unlockToast}/>

      {/* ── MENU MODAL ───────────────────────────────────────────── */}
      {showMenu&&(
        <div
          onClick={()=>setShowMenu(false)}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:100,display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
          <div
            onClick={e=>e.stopPropagation()}
            style={{width:"100%",maxWidth:400,background:V.bg,borderRadius:"16px 16px 0 0",padding:"0 0 24px",overflow:"hidden",boxShadow:"0 -4px 24px rgba(0,0,0,0.3)"}}>

            {/* Modal handle */}
            <div style={{display:"flex",justifyContent:"center",padding:"12px 0 8px"}}>
              <div style={{width:36,height:4,borderRadius:2,background:V.bd}}/>
            </div>

            {/* Modal header */}
            <div style={{padding:"8px 20px 16px",borderBottom:`0.5px solid ${V.bd}`,display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:40,height:40,border:`2px solid ${GOLD}`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>⬤</div>
              <div>
                <div style={{fontFamily:"Georgia,serif",fontSize:14,color:V.tx,fontWeight:"bold",letterSpacing:1}}>ENCICLOPÉDIA DA TERRA-MÉDIA</div>
                <div style={{fontSize:11,color:V.txS,marginTop:1}}>O Hobbit — versão 1.0</div>
              </div>
            </div>

            {/* Menu items */}
            <div style={{padding:"8px 0"}}>

              {/* Sobre o App */}
              <MenuSection icon="📖" title="Sobre o App">
                <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:0}}>
                  Esta enciclopédia foi criada por fãs, para fãs de J.R.R. Tolkien. É um projeto independente, sem fins lucrativos, feito por amor à obra de Tolkien e ao universo de O Hobbit e O Senhor dos Anéis.
                </p>
                <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:"10px 0 0"}}>
                  O objetivo é ser um companheiro de leitura — um lugar para relembrar personagens, eventos e o lore vasto da Terra-Média, sem spoilers além do ponto em que você está.
                </p>
              </MenuSection>

              <div style={{height:"0.5px",background:V.bd,margin:"4px 0"}}/>

              {/* Privacidade */}
              <MenuSection icon="🔒" title="Privacidade & Dados">
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {[
                    ["Nenhum dado coletado","Este app não coleta, armazena nem transmite nenhum dado pessoal. Nunca."],
                    ["Sem cadastro","Não é necessário criar conta, fazer login ou fornecer qualquer informação."],
                    ["100% local","Tudo funciona no seu dispositivo. Nenhuma informação sai do seu aparelho."],
                    ["Sem rastreamento","Não há anúncios, cookies de rastreamento ou analytics de nenhum tipo."],
                  ].map(([titulo,desc])=>(
                    <div key={titulo} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                      <span style={{color:GOLD,fontSize:12,marginTop:2,flexShrink:0}}>✓</span>
                      <div>
                        <div style={{fontSize:13,color:V.tx,fontWeight:"bold"}}>{titulo}</div>
                        <div style={{fontSize:12,color:V.txS,lineHeight:1.5,marginTop:1}}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </MenuSection>

              <div style={{height:"0.5px",background:V.bd,margin:"4px 0"}}/>

              {/* Direitos Autorais */}
              <MenuSection icon="⚖️" title="Direitos Autorais">
                <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:0}}>
                  O Hobbit e O Senhor dos Anéis são obras de J.R.R. Tolkien, cujos direitos pertencem ao <em>Tolkien Estate</em> e suas editoras licenciadas. Este app é um projeto de fã não oficial e não possui nenhuma afiliação com o Tolkien Estate, HarperCollins, Houghton Mifflin Harcourt ou New Line Cinema.
                </p>
                <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:"10px 0 0"}}>
                  Todo conteúdo é produzido de forma original pelos criadores do app, baseado nas obras publicadas. Letras de músicas são reproduzidas apenas em trechos breves, a título de referência cultural.
                </p>
              </MenuSection>

              <div style={{height:"0.5px",background:V.bd,margin:"4px 0"}}/>

              {/* Contato */}
              <MenuSection icon="✉️" title="Contato">
                <p style={{fontSize:13,color:V.tx,lineHeight:1.75,margin:"0 0 10px"}}>
                  Encontrou um erro? Quer sugerir um conteúdo? Tem algum feedback? Adoraríamos ouvir você.
                </p>
                <button
                  onClick={()=>{ window.location.href="mailto:contato@enciclopedia-terramedia.app"; }}
                  style={{background:"rgba(201,168,76,0.1)",border:`0.5px solid rgba(201,168,76,0.4)`,borderRadius:9,padding:"9px 16px",cursor:"pointer",fontSize:13,color:GOLD,fontFamily:"Georgia,serif",width:"100%",textAlign:"center"}}>
                  ✉️ contato@enciclopedia-terramedia.app
                </button>
              </MenuSection>

              <div style={{height:"0.5px",background:V.bd,margin:"4px 0"}}/>

              {/* Versão */}
              <div style={{padding:"12px 20px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontSize:12,color:V.txS}}>Versão do app</span>
                <span style={{fontSize:12,color:V.txS,background:V.bgS,border:`0.5px solid ${V.bd}`,borderRadius:20,padding:"2px 10px"}}>1.0.0</span>
              </div>

            </div>

            <div style={{padding:"0 20px"}}>
              <button onClick={()=>setShowMenu(false)}
                style={{width:"100%",background:V.bgS,border:`0.5px solid ${V.bd}`,borderRadius:10,padding:"12px",cursor:"pointer",fontSize:13,color:V.txS,fontFamily:"Georgia,serif"}}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
      <div style={{background:`linear-gradient(135deg,${DARK},#2d1a00)`,padding:"14px 14px 12px",borderRadius:"0 0 14px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
          <div style={{flex:1}}>
            <div style={{fontSize:12,color:GOLD,letterSpacing:2,fontWeight:"bold"}}>ENCICLOPÉDIA DA TERRA-MÉDIA</div>
            <div style={{fontSize:10,color:"rgba(201,168,76,0.5)",letterSpacing:3}}>O HOBBIT</div>
          </div>
          <button onClick={()=>setShowPicker(!showPicker)}
            style={{background:"rgba(201,168,76,0.15)",border:`0.5px solid rgba(201,168,76,0.4)`,borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:11,color:GOLD,fontFamily:"Georgia,serif",whiteSpace:"nowrap"}}>
            📖 {chaptersRead === 0 ? "Capítulos" : `${chaptersRead}/19 lidos`}
          </button>
          {/* Hamburger */}
          <button onClick={()=>setShowMenu(true)}
            style={{background:"rgba(201,168,76,0.10)",border:`0.5px solid rgba(201,168,76,0.3)`,borderRadius:8,padding:"6px 9px",cursor:"pointer",display:"flex",flexDirection:"column",gap:4,flexShrink:0}}>
            <span style={{display:"block",width:16,height:1.5,background:GOLD,borderRadius:1}}/>
            <span style={{display:"block",width:16,height:1.5,background:GOLD,borderRadius:1}}/>
            <span style={{display:"block",width:16,height:1.5,background:GOLD,borderRadius:1}}/>
          </button>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{flex:1,height:3,background:"rgba(255,255,255,0.1)",borderRadius:2,overflow:"hidden"}}>
            <div style={{width:`${progress}%`,height:"100%",background:GOLD,borderRadius:2,transition:"width 0.4s"}}/>
          </div>
          <div style={{fontSize:10,color:"rgba(201,168,76,0.6)",whiteSpace:"nowrap"}}>{unlocked.length}/{ENTRIES.length} entradas</div>
        </div>
        {showPicker&&(
          <div style={{background:"rgba(0,0,0,0.85)",border:`0.5px solid rgba(201,168,76,0.3)`,borderRadius:10,maxHeight:220,overflowY:"auto",marginTop:8,padding:"6px 0"}}>
            {CHAPTERS.filter(ch=>ch.num>0).map(ch=>{
              const checked = readChapters.has(ch.num);
              return (
                <button key={ch.num} onClick={()=>toggleChapter(ch.num)}
                  style={{width:"100%",background:"none",border:"none",borderBottom:`0.5px solid rgba(201,168,76,0.08)`,padding:"8px 14px",textAlign:"left",cursor:"pointer",display:"flex",alignItems:"center",gap:10,fontFamily:"Georgia,serif"}}>
                  <div style={{width:18,height:18,borderRadius:4,border:`1.5px solid ${checked?GOLD:"rgba(255,255,255,0.25)"}`,background:checked?GOLD:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all 0.15s"}}>
                    {checked&&<span style={{fontSize:11,color:DARK,fontWeight:"bold",lineHeight:1}}>✓</span>}
                  </div>
                  <span style={{fontSize:12,color:checked?GOLD:"rgba(255,255,255,0.65)",flex:1}}>{ch.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Search + Favs — hidden on resumos, citacoes and musicas tabs */}
      {activeTab!=="resumos"&&activeTab!=="citacoes"&&activeTab!=="musicas"&&(
      <div style={{padding:"10px 12px 0",display:"flex",gap:8,alignItems:"center"}}>
        <div style={{flex:1,position:"relative"}}>
          <span style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",fontSize:13,color:V.txS}}>🔍</span>
          <input type="text" placeholder="Buscar personagens, anãos, lugares..." value={searchQuery}
            onChange={e=>setSearchQuery(e.target.value)}
            style={{width:"100%",padding:"8px 32px 8px 30px",border:`0.5px solid ${V.bd}`,borderRadius:9,fontSize:13,background:V.bg,color:V.tx,outline:"none",boxSizing:"border-box",fontFamily:"Georgia,serif"}}/>
          {searchQuery&&(
            <button onClick={()=>setSearchQuery("")}
              style={{position:"absolute",right:6,top:"50%",transform:"translateY(-50%)",background:V.bgS,border:`0.5px solid ${V.bd}`,borderRadius:"50%",cursor:"pointer",width:24,height:24,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:V.txS,lineHeight:1,padding:0}}>×</button>
          )}
        </div>
        <button onClick={()=>setShowFavsOnly(!showFavsOnly)}
          style={{flexShrink:0,background:showFavsOnly?"rgba(201,168,76,0.2)":V.bgS,border:`0.5px solid ${showFavsOnly?GOLD:V.bd}`,borderRadius:9,padding:"7px 11px",cursor:"pointer",fontSize:17,lineHeight:1,position:"relative"}}>
          {showFavsOnly?"★":"☆"}
          {favorites.size>0&&(
            <span style={{position:"absolute",top:-5,right:-5,background:GOLD,color:DARK,borderRadius:"50%",width:16,height:16,fontSize:9,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:"bold",fontFamily:"Georgia,serif"}}>{favorites.size}</span>
          )}
        </button>
      </div>
      )}

      {showFavsOnly&&activeTab!=="resumos"&&activeTab!=="citacoes"&&activeTab!=="musicas"&&(
        <div style={{padding:"5px 14px 0",fontSize:12,color:GOLD,fontStyle:"italic"}}>
          ★ {favorites.size} favorito{favorites.size!==1?"s":""} salvos
        </div>
      )}

      <div style={{display:"flex",overflowX:"auto",padding:"8px 12px 0",gap:5,scrollbarWidth:"none"}}>
        {TABS.map(tab=>(
          <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
            style={{flexShrink:0,padding:"5px 12px",background:activeTab===tab.id?GOLD:V.bgS,color:activeTab===tab.id?DARK:V.txS,border:`0.5px solid ${activeTab===tab.id?GOLD:V.bd}`,borderRadius:20,cursor:"pointer",fontSize:11,fontFamily:"Georgia,serif",fontWeight:activeTab===tab.id?"bold":"normal",transition:"all 0.15s"}}>
            {tab.label}
          </button>
        ))}
      </div>

      {searchQuery&&activeTab!=="resumos"&&activeTab!=="citacoes"&&activeTab!=="musicas"&&(
        <div style={{padding:"5px 14px 0",fontSize:11,color:V.txS,fontStyle:"italic"}}>
          {filteredDirect.length===0&&filteredIndirect.length===0
            ? "Nenhum resultado encontrado."
            : `${filteredDirect.length} resultado${filteredDirect.length!==1?"s":""} direto${filteredDirect.length!==1?"s":""}${filteredIndirect.length>0?` · ${filteredIndirect.length} menção${filteredIndirect.length!==1?"ões":""}`:""}`}
        </div>
      )}

      {/* ── MÚSICAS VIEW ─────────────────────────────────────────── */}
      {activeTab==="musicas"&&(
        <MusicasView currentChapter={currentChapter}/>
      )}

      {/* ── CITAÇÕES VIEW ────────────────────────────────────────── */}
      {activeTab==="citacoes"&&(
        <div style={{padding:"10px 12px 16px",display:"flex",flexDirection:"column",gap:8}}>
          <div style={{padding:"8px 2px 2px",fontSize:11,color:V.txS,fontStyle:"italic",lineHeight:1.5}}>
            Termos, raças, eras e personagens mencionados rapidamente ao longo da história — com definições concisas.
          </div>
          {CITACOES.map(grupo=>(
            <CitacaoCard key={grupo.id} grupo={grupo}/>
          ))}
        </div>
      )}

      {/* ── RESUMOS VIEW ─────────────────────────────────────────── */}
      {activeTab==="resumos"&&(
        <div style={{padding:"10px 12px 16px",display:"flex",flexDirection:"column",gap:8}}>
          {currentChapter===0&&(
            <div style={{textAlign:"center",padding:36,color:V.txS}}>
              <div style={{fontSize:28,marginBottom:8}}>📖</div>
              <div style={{fontSize:13}}>Marque capítulos como lidos para ver os resumos.</div>
            </div>
          )}
          {CHAPTER_SUMMARIES.filter(s=>s.num<=currentChapter).map(summary=>(
            <ChapterSummaryCard key={summary.num} summary={summary} isCurrent={summary.num===currentChapter}/>
          ))}
          {currentChapter>0&&currentChapter<19&&(
            <div style={{background:V.bgS,border:`0.5px dashed ${V.bd}`,borderRadius:12,padding:"12px",textAlign:"center"}}>
              <div style={{fontSize:16,marginBottom:4}}>🔒</div>
              <div style={{fontSize:12,color:V.txS}}>{19-currentChapter} resumo{19-currentChapter!==1?"s":""} ainda bloqueado{19-currentChapter!==1?"s":""}</div>
              <div style={{fontSize:11,color:V.txS,marginTop:3,fontStyle:"italic",opacity:0.7}}>Marque o próximo capítulo como lido para desbloquear.</div>
            </div>
          )}
        </div>
      )}

      {/* ── ENTRIES VIEW ─────────────────────────────────────────── */}
      {activeTab!=="resumos"&&activeTab!=="citacoes"&&activeTab!=="musicas"&&(
      <div style={{padding:"8px 12px 16px",display:"flex",flexDirection:"column",gap:7}}>

        {/* Empty states */}
        {filteredDirect.length===0&&filteredIndirect.length===0&&!searchQuery&&showFavsOnly&&(
          <div style={{textAlign:"center",padding:36,color:V.txS}}>
            <div style={{fontSize:28,marginBottom:8}}>☆</div>
            <div style={{fontSize:13}}>Nenhum favorito ainda.</div>
            <div style={{fontSize:12,marginTop:5,fontStyle:"italic"}}>Toque em ★ numa entrada para salvá-la.</div>
          </div>
        )}
        {filteredDirect.length===0&&filteredIndirect.length===0&&!searchQuery&&!showFavsOnly&&(
          <div style={{textAlign:"center",padding:36,color:V.txS}}>
            <div style={{fontSize:28,marginBottom:8}}>🔒</div>
            <div style={{fontSize:13}}>Nenhuma entrada disponível nesta categoria.</div>
            <div style={{fontSize:12,marginTop:5,fontStyle:"italic"}}>Avance nos capítulos para desbloquear.</div>
          </div>
        )}
        {filteredDirect.length===0&&filteredIndirect.length===0&&searchQuery&&(
          <div style={{textAlign:"center",padding:36,color:V.txS}}>
            <div style={{fontSize:28,marginBottom:8}}>🔍</div>
            <div style={{fontSize:13}}>Nenhum resultado encontrado.</div>
          </div>
        )}

        {/* Direct results (name/tag match) */}
        {filteredDirect.map(entry=>(
          <EntryCard key={entry.id} entry={entry}
            onOpen={e=>{setSelectedEntry(e);setExpandedSec(null);}}
            isFav={favorites.has(entry.id)} onToggleFav={toggleFav}
            sectionsCount={visibleSections(entry).length}/>
        ))}

        {/* Indirect results (mentioned in descriptions) */}
        {searchQuery&&filteredIndirect.length>0&&(
          <>
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"4px 2px"}}>
              <div style={{flex:1,height:"0.5px",background:V.bd}}/>
              <span style={{fontSize:11,color:V.txS,whiteSpace:"nowrap",fontStyle:"italic",padding:"0 4px"}}>Aparece também nas seguintes páginas</span>
              <div style={{flex:1,height:"0.5px",background:V.bd}}/>
            </div>
            {filteredIndirect.map(entry=>(
              <EntryCard key={entry.id} entry={entry}
                onOpen={e=>{setSelectedEntry(e);setExpandedSec(null);}}
                isFav={favorites.has(entry.id)} onToggleFav={toggleFav}
                sectionsCount={visibleSections(entry).length}/>
            ))}
          </>
        )}

        {lockedCount>0&&!searchQuery&&!showFavsOnly&&(
          <div style={{background:V.bgS,border:`0.5px dashed ${V.bd}`,borderRadius:12,padding:"13px",textAlign:"center"}}>
            <div style={{fontSize:20,marginBottom:5}}>🔒</div>
            <div style={{fontSize:13,color:V.txS}}><strong>{lockedCount}</strong> {lockedCount===1?"entrada bloqueada":"entradas bloqueadas"}</div>
            <div style={{fontSize:11,color:V.txS,marginTop:4,fontStyle:"italic",opacity:0.7}}>Marque mais capítulos como lidos para desbloquear.</div>
          </div>
        )}
      </div>
      )}

      <div style={{borderTop:`0.5px solid ${V.bd}`,padding:"9px 14px",textAlign:"center",fontSize:11,color:V.txS,fontStyle:"italic"}}>
        "Não é a hobbit que eu conhecia." — Gandalf
      </div>
    </div>
  );
}
