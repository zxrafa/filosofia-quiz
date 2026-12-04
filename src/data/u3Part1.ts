import { Question } from "../types/quiz";

export const U3_PART_1: Question[] = [
  {
    id: "u3-q1",
    unit: "u3",
    number: 1,
    stem: "Na Seção 7 das Investigações sobre o Entendimento Humano, fiel ao critério segundo o qual toda ideia legítima há de remeter a uma impressão que a antecede, David Hume indaga pela origem da ideia de poder, força ou conexão necessária. Ao examinar inicialmente os objetos externos — como o impulso de uma bola de bilhar que provoca o movimento de outra —, o filósofo constata que aquilo que efetivamente se oferece aos nossos sentidos externos é:",
    options: [
      { letter: "a", text: "a energia secreta e tangível que se transfere de um corpo ao outro no instante exato do choque." },
      { letter: "b", text: "a necessidade lógica que vincula o segundo movimento ao primeiro antes mesmo de qualquer observação empírica." },
      { letter: "c", text: "apenas a sucessão de um evento acompanhado de outro, sem que jamais se apreenda qualquer força ou vínculo oculto entre eles." },
      { letter: "d", text: "uma noção inata de causalidade, anterior à experiência sensível e imune à dúvida." },
      { letter: "e", text: "a comprovação definitiva de que um único caso observado basta para estabelecer uma lei universal da natureza." },
    ],
    correctLetters: ["c"],
    simpleSummary: "Quando uma bola bate na outra, nossos olhos só veem uma batendo e depois a outra andando — nunca uma 'força invisível' passando entre elas.",
    explanation: [
      "c (certa): os sentidos captam só a sucessão (evento 1 seguido do evento 2), nunca uma força oculta.",
      "a e b: não vemos energia transferida nem há necessidade lógica visível.",
      "d e e: Hume rejeita ideias inatas e afirma que um único caso não funda lei universal.",
    ],
    terms: [
      { term: "Sucessão", meaning: "Uma coisa acontecer depois da outra no tempo." },
      { term: "Conexão necessária", meaning: "Um elo obrigatório que forçaria o efeito a acontecer após a causa." },
    ],
  },
  {
    id: "u3-q2",
    unit: "u3",
    number: 2,
    stem: "Hume observa que, diante de um objeto inteiramente novo, jamais encontrado na experiência, a razão humana — por mais aguda que seja — mostra-se incapaz de descobrir, a partir do exame exclusivo de suas qualidades sensíveis, quais causas o produziram ou que efeitos dele decorrerão. Tal constatação evidencia que, para o filósofo escocês:",
    options: [
      { letter: "a", text: "as relações de causa e efeito são descobertas pela razão pura a priori, independentemente do testemunho empírico." },
      { letter: "b", text: "o conhecimento das relações causais nos fatos da natureza depende inteiramente da experiência, e não de dedução puramente racional." },
      { letter: "c", text: "a observação sensível é dispensável na investigação da natureza, bastando o rigor das demonstrações geométricas." },
      { letter: "d", text: "todo efeito já se acha logicamente contido na definição de sua causa, de modo que negá-lo implica contradição." },
      { letter: "e", text: "as qualidades visíveis de um corpo revelam de imediato o poder secreto pelo qual ele opera sobre outros corpos." },
    ],
    correctLetters: ["b"],
    simpleSummary: "Se alguém vir fogo ou água pela primeira vez, só olhando sem experimentar nunca adivinhará que fogo queima ou água afoga.",
    explanation: [
      "b (certa): causas e efeitos na natureza dependem totalmente da experiência, não de dedução pura.",
      "a, c, d e e: afirmam que a razão pura ou a aparência visível já bastam para prever efeitos.",
    ],
    terms: [
      { term: "Testemunho empírico", meaning: "O que você aprende observando e experimentando na prática." },
      { term: "A priori", meaning: "Antes da experiência; só pensando na cabeça." },
    ],
  },
  {
    id: "u3-q3",
    unit: "u3",
    number: 3,
    stem: "Não encontrando nos corpos externos a impressão originária da ideia de conexão necessária, Hume volta-se para o âmbito interno e examina a influência da vontade sobre os órgãos do próprio corpo — como o simples ato de mover o braço quando assim o desejamos. Acerca desse exame, todas as afirmações abaixo são corretas, exceto:",
    options: [
      { letter: "a", text: "aprendemos unicamente pela experiência que o movimento dos membros acompanha o comando da vontade." },
      { letter: "b", text: "permanece oculto à consciência o meio ou a energia secreta pela qual o espírito move a matéria corporal." },
      { letter: "c", text: "o domínio da vontade sobre certos órgãos não abrange todos eles, o que só conhecemos empiricamente, e não pela razão pura." },
      { letter: "d", text: "a experiência imediata de mover o próprio corpo fornece, enfim, a impressão sensível direta do poder causal que faltava no exemplo das bolas de bilhar." },
      { letter: "e", text: "assim como nos acontecimentos físicos exteriores, também na ação voluntária apreendemos apenas sucessão de eventos, nunca uma ligação necessária." },
    ],
    correctLetters: ["d"],
    simpleSummary: "Você mexe o braço quando quer, mas também não enxerga como a mente move o músculo — sabe só pela experiência.",
    explanation: [
      "Pede a FALSA ('todas são corretas, exceto').",
      "d (FALSA): nem na vontade interna encontramos a impressão direta de uma força causal.",
      "a, b, c e e resumem corretamente o argumento de Hume sobre mente e corpo.",
    ],
    terms: [
      { term: "Âmbito interno", meaning: "O que acontece dentro da própria mente/consciência." },
      { term: "Empiricamente", meaning: "Pela prática e observação, não por teoria pura." },
    ],
  },
  {
    id: "u3-q4",
    unit: "u3",
    number: 4,
    stem: "Ao avançar para a Parte 2 da Seção 7, Hume formula uma de suas sentenças mais célebres: \"Todos os acontecimentos parecem inteiramente soltos e separados\". Com tal declaração, ele estabelece uma distinção rigorosa entre dois conceitos decisivos de sua filosofia — conjunção constante e conexão necessária. Assinale a alternativa que exprime com exatidão essa diferença:",
    options: [
      { letter: "a", text: "conjunção constante designa uma demonstração matemática irrefutável; conexão necessária designa uma crença destituída de fundamento." },
      { letter: "b", text: "conjunção constante ocorre apenas no domínio da vontade humana; conexão necessária ocorre exclusivamente nos choques entre corpos físicos." },
      { letter: "c", text: "conjunção constante refere-se ao fato empírico de dois eventos aparecerem repetidamente um após o outro; conexão necessária seria um elo obrigatório que jamais é observado nos fatos." },
      { letter: "d", text: "não há distinção real entre ambos os termos, empregando-os Hume como sinônimos para fundamentar a certeza absoluta da física." },
      { letter: "e", text: "conjunção constante resulta de raciocínio a priori; conexão necessária resulta da percepção visual direta de uma força material." },
    ],
    correctLetters: ["c"],
    simpleSummary: "A gente vê eventos andando juntos várias vezes (conjunção constante), mas nunca vê uma corrente obrigatória prendendo um ao outro (conexão necessária).",
    explanation: [
      "c (certa): conjunção constante = repetição observada; conexão necessária = vínculo obrigatório nunca visto nos fatos.",
      "a, b, d e e invertem ou confundem os dois conceitos.",
    ],
    terms: [
      { term: "Conjunção constante", meaning: "Dois fatos acontecerem sempre um depois do outro na nossa observação." },
      { term: "Destituída de", meaning: "Sem, privada de." },
    ],
  },
  {
    id: "u3-q5",
    unit: "u3",
    number: 5,
    stem: "Para Hume, um único exemplo de dois eventos sucessivos — por mais atento que seja o observador — jamais engendra no espírito a ideia de conexão necessária. Somente após o comparecimento repetido de casos semelhantes é que essa ideia emerge. Segundo a análise humeana, a verdadeira fonte dessa ideia consiste:",
    options: [
      { letter: "a", text: "na descoberta racional de uma lei metafísica que obriga a natureza a manter-se imutável no futuro." },
      { letter: "b", text: "em uma impressão interna (de reflexão) produzida pelo hábito ou costume, que determina a imaginação a passar do primeiro objeto à expectativa do segundo." },
      { letter: "c", text: "na captação direta, pelos sentidos externos, de uma força oculta que antes passara despercebida no primeiro caso." },
      { letter: "d", text: "na garantia conferida por um Deus veraz e onipotente que assegura a regularidade dos fenômenos naturais." },
      { letter: "e", text: "na identidade lógica entre a ideia da causa e a ideia do efeito, tornando impossível concebê-los separadamente." },
    ],
    correctLetters: ["b"],
    simpleSummary: "Depois de ver A seguido de B mil vezes, nasce dentro da mente o HÁBITO: a imaginação passa a esperar B automaticamente.",
    explanation: [
      "b (certa): a ideia de conexão necessária nasce de uma impressão interna gerada pelo hábito/costume.",
      "a, c, d e e atribuem a conexão aos sentidos externos, a Deus ou à lógica pura — o que Hume recusa.",
    ],
    terms: [
      { term: "Engendra", meaning: "Gera, faz nascer, produz." },
      { term: "Impressão de reflexão", meaning: "Sentimento interno da mente (expectativa criada pelo hábito)." },
    ],
  },
];
