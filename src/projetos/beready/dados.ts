// Conteúdo da página do app de mochilas. Textos vindos da versão do Wix (prints em Documentos/Claudia/prints).

const pasta = '/projetos/beready';
// Telas de média: 360 px de largura no Figma; `altura` é a altura da tela exportada.

export const links = {
  // Protótipo navegável de alta fidelidade no Figma (único botão do case, no hero). Vazio = o botão não aparece.
  prototipo:
    'https://www.figma.com/proto/odLjIMLIdl7DiqSVQB1Zjd/App-de-mochilas?node-id=2384-1916&t=6hRJjC7OZkXos7D4-1&scaling=min-zoom&content-scaling=fixed&page-id=2160%3A1506&starting-point-node-id=2384%3A1916&show-proto-sidebar=1',
};

// Telas de alta fidelidade exportadas do Figma (402 × 920), em WebP com até 600 px de largura
export interface TelaAlta {
  imagem: string;
  alt: string;
  largura: number;
  altura: number;
}

const alta = (nome: string, alt: string, largura = 600, altura = 1373): TelaAlta => ({
  imagem: `${pasta}/hifi-${nome}.webp`,
  alt,
  largura,
  altura,
});

const telasAlta = {
  boasVindas: alta(
    'onboarding-boas-vindas',
    'Tela de boas-vindas no modo claro: foto de uma família montando a mochila, o título “Sua segurança começa aqui”, três benefícios e o botão Começar',
  ),
  vamosComecar: alta(
    'onboarding-vamos-comecar',
    'Última tela do onboarding: “Pronto para se preparar?”, com as opções “Já tenho uma mochila” e “Vou criar do zero” e o link “Explorar o app primeiro”',
    402,
    920,
  ),
  inicio: alta(
    'inicio-alertas',
    'Tela inicial no modo claro: aviso de atenção com 3 itens para resolver em 2 mochilas, os itens vencido, vencendo e faltando e o botão “Resolver todos os itens”',
  ),
  inicioEscuro: alta('inicio-alertas-dark', 'Tela inicial com alertas de vencimento no modo escuro'),
  resolver: alta(
    'resolver-itens',
    'Painel “Resolver itens”: para cada item, pesquisar o preço no Google Shopping, marcar que já repôs, descartar ou lembrar depois, com o aviso de que o Google Shopping abre fora do app',
  ),
  criar: alta(
    'criar-mochila',
    'Criar mochila: campo para dar nome à mochila e a escolha entre as listas Padrão, Idoso, Criança, Pet, Pessoa com deficiência ou uma lista própria',
  ),
  pronta: alta(
    'mochila-pronta',
    'Confirmação “Mochila pronta!”, com os botões para ver os itens da mochila, criar outra mochila ou voltar para o início',
  ),
  itens: alta(
    'itens-alertas',
    'Mochila da Juliana: filtros por status (7 todos, 2 vencidos, 3 vencendo, 1 ok, 1 faltando) e os itens milho, água, apito e kit de primeiros socorros',
  ),
  itemAberto: alta(
    'item-expandido',
    'Mochila da Juliana com o card do milho vencido aberto, mostrando as ações “Já repus”, “Comprar online” e “Descartar”',
  ),
  listaIdoso: alta(
    'lista-idoso',
    'Listas prontas: a lista Idoso aberta, com remédios diários, receitas médicas, roupas de frio, máscaras e carregador de celular, e o botão para adicionar item',
  ),
};

// Hero: parede de telas em perspectiva (decorativa; as imagens não têm alt).
// Três colunas de duas telas; as da borda sangram (embaixo nas duas primeiras, em cima na terceira).
// A do meio começa mais alta. `foco` = ~15% maior; `borda` = tela da borda externa,
// com desfoque leve e opacidade 0,8. As demais ficam nítidas. `celular` = entra também na versão mobile (3 telas).
type TelaParede = { tela: TelaAlta; foco?: boolean; borda?: boolean; celular?: boolean };

export const parede: { rotulo: string; colunas: TelaParede[][] } = {
  rotulo: 'Telas do protótipo de alta fidelidade do app de mochilas',
  colunas: [
    [
      { tela: telasAlta.boasVindas, foco: true, celular: true },
      { tela: telasAlta.criar, borda: true },
    ],
    [
      { tela: telasAlta.inicio, foco: true, celular: true },
      { tela: telasAlta.itemAberto, borda: true },
    ],
    [
      { tela: telasAlta.listaIdoso, borda: true },
      { tela: telasAlta.inicioEscuro, celular: true },
    ],
  ],
};

export const altaFidelidade = {
  rotulo: 'Alta fidelidade',
  titulo: 'Protótipo de alta fidelidade',
  fluxos: [
    {
      titulo: 'Onboarding',
      legenda: 'Primeiro contato: apresenta o app e deixa a pessoa escolher como começar.',
      telas: [telasAlta.boasVindas, telasAlta.vamosComecar],
    },
    {
      titulo: 'Alertas de vencimento',
      legenda: 'Itens vencidos ou faltando aparecem logo no início, com ações para repor, comprar ou descartar.',
      telas: [telasAlta.inicio, telasAlta.resolver],
    },
    {
      titulo: 'Criar mochila',
      legenda: 'Montar uma mochila a partir de uma lista pronta, com confirmação ao final.',
      telas: [telasAlta.criar, telasAlta.pronta],
    },
    {
      titulo: 'Gerenciar itens',
      legenda: 'Filtros por status e ações rápidas direto no card do item.',
      telas: [telasAlta.itens, telasAlta.itemAberto],
    },
    {
      titulo: 'Listas para cada pessoa',
      legenda: 'Listas prontas para idosos, crianças, pets e pessoas com deficiência.',
      telas: [telasAlta.listaIdoso],
    },
    {
      titulo: 'Modo claro e escuro',
      legenda: 'O mesmo sistema de vidro e cores nos dois modos.',
      telas: [telasAlta.inicio, telasAlta.inicioEscuro],
    },
  ],
  // Pares média → alta. A média vem do carrossel "O produto" (índice em produto.telas).
  antesDepois: {
    titulo: 'Da média para a alta fidelidade',
    pares: [
      { titulo: 'Alertas de vencimento', media: 0, alta: telasAlta.inicio },
      { titulo: 'Criar mochila', media: 2, alta: telasAlta.criar },
      { titulo: 'Gerenciar itens', media: 1, alta: telasAlta.itens },
      { titulo: 'Listas para cada pessoa', media: 4, alta: telasAlta.listaIdoso },
    ],
  },
};

export const hero = {
  rotulo: 'Estudo de caso · App Android de mochilas',
  titulo: 'Sua família,',
  tituloDestaque: 'sempre preparada.',
  texto:
    'O app de mochilas ajuda famílias a montar, organizar e manter mochilas de emergência: o que falta, o que vence e quando agir, sem complicação e sem desperdício.',
};

export const ficha = [
  { rotulo: 'Meu papel', texto: 'UX/UI: pesquisa, fluxos, protótipo, testes de usabilidade e decisões de experiência' },
  { rotulo: 'Equipe', texto: 'Eu no design e Fabiano no desenvolvimento Android nativo' },
  { rotulo: 'Ferramentas', texto: 'Figma, Material Design 3, Google Forms, Trello, IA como apoio à análise e Leonardo AI na imagem de apresentação' },
  { rotulo: 'Período', texto: 'Pesquisa, testes e alta fidelidade em 2026' },
];

export const problema = {
  rotulo: 'O problema',
  titulo: ['Montar a mochila cansa.', 'Manter, quase ninguém mantém.'],
  cards: [
    {
      titulo: 'Não sabem por onde começar',
      texto: 'O assunto parece grande demais, e a falta de um primeiro passo claro faz muita gente adiar.',
    },
    {
      titulo: 'Caro e demorado',
      texto: 'Preparar o kit custa tempo e dinheiro, principalmente em famílias com mais de quatro pessoas.',
    },
    {
      titulo: 'A manutenção é esquecida',
      texto: 'Água, alimentos e remédios têm validade, e ninguém acompanha isso no dia a dia.',
    },
    {
      titulo: 'Vencido só na hora de usar',
      texto: 'Muita gente descobre o vencimento quando precisa do item, além do desperdício de comprar de novo.',
    },
  ],
  surpresa: {
    rotulo: 'O que mais me surpreendeu',
    texto:
      'Eu esperava que montar a mochila fosse a parte fácil. Nas entrevistas, o que ouvi foi o contrário: dá tanto trabalho que alguns ainda nem tinham uma.',
  },
};

export const pesquisa = {
  rotulo: 'Pesquisa e testes',
  titulo: 'Do que as pessoas disseram ao que elas conseguiram fazer.',
  metricas: [
    { valor: '7', legenda: 'respostas na pesquisa qualitativa' },
    { valor: '13', legenda: 'respostas na pesquisa quantitativa' },
    { valor: '7', legenda: 'formulários de teste de usabilidade (ago-set/2026)' },
  ],
  texto:
    'Os testes foram remotos e sem moderador, aplicados por Google Forms entre agosto e setembro de 2026, com uma etapa por fluxo. Cada participante recebeu um código, sem identificação por nome. Usei IA para apoiar a análise das respostas, e as decisões de produto continuam sendo minhas.',
  resultados: [
    {
      titulo: 'Onboarding',
      texto:
        'Os 5 participantes descreveram corretamente para que serve o app só com as telas iniciais. O interesse em criar a primeira mochila ficou em 4,0 de 5, em média.',
    },
    { titulo: 'Criar mochila', texto: 'Os 5 avaliaram a navegação como fluida, e a facilidade ficou em 4,2 de 5.' },
    { titulo: 'Adicionar item', texto: 'Recebeu notas 4 e 5.' },
  ],
  fluxosIntro: 'Os fluxos centrais foram entendidos sem esforço. Os testes cobriram:',
  fluxos: ['Onboarding', 'Criar mochila', 'Adicionar item', 'Etiqueta', 'Alertas', 'Internet (Google Shopping)', 'Lista'],
};

export const produto = {
  rotulo: 'O produto',
  titulo: 'Cada tela existe para reduzir um esforço.',
  telas: [
    {
      titulo: 'Início',
      texto: 'Alertas de validade e mochilas com pendências, com ação rápida para resolver.',
      imagem: `${pasta}/tela-inicio.webp`,
      alt: 'Início: alerta de atenção, itens vencidos e vencendo com ação para resolver, e as mochilas que precisam de revisão',
      altura: 876,
    },
    {
      titulo: 'Uma mochila por pessoa',
      texto: 'Cada membro da família tem a sua, com itens, etiquetas de localização e validade.',
      imagem: `${pasta}/tela-mochila.webp`,
      alt: 'Mochila da Juliana: filtros por status (7 itens, 2 vencidos, 3 vencendo, 1 ok, 1 faltando) e a lista de itens, como milho vencido, água vencendo, apito que falta e kit de primeiros socorros ok',
      altura: 816,
    },
    {
      titulo: 'Montagem guiada',
      texto: 'Dê um nome, escolha uma lista pronta ou monte a sua.',
      imagem: `${pasta}/tela-criar-mochila.webp`,
      alt: 'Criar mochila: campo para dar nome à mochila, escolha entre as listas Padrão, Idoso e Criança ou uma lista própria, e a criação de etiquetas de localização',
      altura: 1212,
    },
    {
      titulo: 'Status de cada item',
      texto: 'Vencido, vencendo, ok ou faltando, com edição direta.',
      imagem: `${pasta}/tela-status-itens.webp`,
      alt: 'Mochilas: progresso de 100%, com 21 de 21 itens completos e a mensagem "Sua família está protegida", e a mochila da Juliana com a lista Padrão e as etiquetas',
      altura: 818,
    },
    {
      titulo: 'Listas reutilizáveis',
      texto: 'Padrão, Idoso, Criança ou personalizada, prontas para novas mochilas.',
      imagem: `${pasta}/tela-listas.webp`,
      alt: 'Listas: listas prontas Padrão, Idoso e Criança, com o número de itens de cada uma, e a opção de criar uma lista personalizada',
      altura: 910,
    },
    {
      titulo: 'Alertas e nuvem',
      texto: 'Avisos com 7, 15 ou 30 dias de antecedência e sincronização na nuvem.',
      imagem: `${pasta}/tela-configuracoes.webp`,
      alt: 'Configurações: ativar notificações de validade e revisão e escolher o dia de compras para lembrar de repor itens perto do vencimento',
      altura: 800,
    },
  ],
};

export const iteracoes = {
  rotulo: 'Iterações após os testes',
  titulo: 'O que os testes mostraram e o que mudou.',
  texto:
    'Cada etapa teve entre 1 e 9 respostas, então trato tudo como sinal qualitativo para orientar decisões, não como estatística. Aqui está tudo o que foi apontado. As mudanças apontadas nos testes foram aplicadas nas telas de alta fidelidade.',
  itens: [
    {
      curto: 'Etiquetas',
      titulo: 'Etiquetas: boa ideia, conceito escondido',
      apareceu:
        '2 de 5 participantes ficaram em dúvida ao criar a mochila: um queria criar etiquetas depois de escolher uma lista pronta e não conseguiu, outro não entendeu para que serviam, já que existe a lista de itens. No teste dedicado, 1 de 3 não achou a aba Etiquetas e estranhou a separação entre Itens e Etiquetas. Ele também duvidou que alguém consulte o app numa emergência, enquanto os outros dois disseram que saber o bolso exato ajuda muito.',
      direcao:
        'A etiqueta vira um atributo opcional do próprio item, adicionada ao tocar nele, com um nome mais direto (por exemplo, “Local na mochila”), explicada na primeira vez que aparece e disponível também quando a mochila nasce de uma lista pronta.',
    },
    {
      curto: 'Ao salvar, ver a lista',
      titulo: 'Ao salvar, as pessoas querem ver a lista',
      apareceu:
        '4 de 5 esperavam ver a lista detalhada de itens logo após salvar a mochila. Um esperava voltar à tela inicial.',
      direcao: 'Levar direto para a mochila recém-criada, com acesso rápido à tela inicial.',
    },
    {
      curto: 'Data de validade',
      titulo: 'Data de validade: atrito no ponto central',
      apareceu:
        'Um participante relatou que o protótipo travou ao informar a validade, e outro citou “colocar data” como dificuldade ao adicionar item. Na criação de lista, um não percebeu que marcar “É perecível” leva ao pedido da data.',
      direcao:
        'Um seletor de data mais simples, com atalhos para os casos comuns (por exemplo, só mês e ano), e o rótulo “É perecível” trocado por algo como “Tem data de validade?”, com uma frase de apoio.',
    },
    {
      curto: 'Notificações',
      titulo: 'Notificações precisam de contexto',
      apareceu:
        '3 de 5 escolheram “Agora não” ao pedido de notificações no fim do onboarding, preferindo explorar o app antes de dar permissões. Na etapa de alertas, uma pessoa teve receio de excesso de notificações e dúvida se o lembrete havia sido salvo (resposta de um só participante, a validar no próximo teste).',
      direcao:
        'Pedir a permissão quando ela faz sentido, por exemplo ao cadastrar o primeiro item com validade, com confirmação visível ao salvar um lembrete e controle de frequência.',
    },
    {
      curto: 'Ações externas',
      titulo: 'Ações externas precisam ser transparentes',
      apareceu:
        'Os dois participantes que usaram o botão do Google Shopping só perceberam que sairiam do app depois de clicar. Um achou muito útil, outro preferiria pesquisar por conta própria. As sugestões foram um botão simples de remover o item vencido e a opção de adiar a reposição, para quem prefere comprar presencialmente.',
      direcao:
        'Indicar com rótulo e ícone que é um link externo e oferecer remover, adiar e comprar como ações de peso equivalente.',
    },
    {
      curto: 'Listas',
      titulo: 'Listas: partir de uma base',
      apareceu:
        'Um participante teve dificuldade para achar onde criar uma lista personalizada, e outro queria usar uma lista pronta e só ajustar alguns itens. Dois sentiram falta de perfis como animais de estimação e pessoas com deficiência.',
      direcao:
        'Criar lista a partir de uma lista existente e deixar a ação “Criar lista” mais visível. As listas de Pet e de Pessoa com deficiência foram adicionadas na alta fidelidade a partir dos testes.',
    },
    {
      curto: 'Nome da mochila',
      titulo: 'Nome da mochila',
      apareceu:
        'Dois participantes não conseguiram digitar o nome da mochila, porque o campo estava fixo no protótipo. Foi uma limitação da prototipação, não do fluxo.',
      direcao: 'Na alta fidelidade o campo ficou editável. O fluxo ainda vai ser testado de novo.',
    },
  ],
  tambemOuvi: {
    rotulo: 'Também ouvi',
    titulo: 'Ideias para depois',
    texto:
      'Um participante quis criar mochilas para todos da família e ver, numa lista única, o que deve ter em casa, para comprar de uma vez o que se repete. Guardei para uma próxima versão. Dois comentaram a cor do onboarding, o que entra na definição do visual.',
  },
};

export const designSystem = {
  rotulo: 'Design system',
  titulo: 'Uma base visual para a alta fidelidade.',
  texto:
    'O protótipo de média fidelidade partiu do Material Design 3. O design system da alta fidelidade tem modo claro e escuro. Os componentes foram construídos junto com as telas de alta fidelidade: botões, cabeçalho e navegação em vidro, cards, chips, campos e avisos, sobre as fundações de tipografia e cores.',
  tipografia: {
    titulo: 'Tipografia',
    texto:
      'Quatro papéis: Kanit para destaques, Plus Jakarta Sans para títulos, Roboto para o corpo e Roboto Condensed para etiquetas. Pedi uma direção de tipografia pensada para o produto e, depois de assistir a vídeos de designers mais experientes sobre o tema, escolhi entre as opções as que mais gostamos visualmente.',
    imagem: `${pasta}/ds-tipografia.webp`,
    alt: 'Card de tipografia do app de mochilas: Kanit (display), Plus Jakarta Sans (títulos), Roboto (corpo) e Roboto Condensed (etiquetas), com pesos e tamanhos.',
  },
  cores: {
    titulo: 'Cores, no claro e no escuro',
    texto:
      'Primária, secundária e terciária mudam com o tema. Já as cores de status dos itens (âmbar para vencendo, vermelho para vencidos, laranja para faltando) mantêm o mesmo significado nos dois temas. No claro, vencendo e faltando usam tons mais escuros, para garantir a leitura. Item vencido também nunca usa a cor de erro do sistema, para não misturar uma falha de validação com o estado de um item.',
    claro: {
      imagem: `${pasta}/ds-cores-claro.webp`,
      alt: 'Color System do app de mochilas no modo claro: primária #6750A4, secundária #0E5964, terciária #27C7D9, camadas de superfície e cores de status dos itens.',
    },
    escuro: {
      imagem: `${pasta}/ds-cores-escuro.webp`,
      alt: 'Color System do app de mochilas no modo escuro: primária #D0BCFF, secundária #84D2DF, terciária #5DDCEC, camadas de superfície e cores de status dos itens.',
    },
  },
};

// Onde usei IA (texto a partir do que ela contou)
export const ia =
  'Usei IA como apoio na análise das entrevistas e dos testes de usabilidade, e no protótipo de alta fidelidade, para criar as telas do fluxo, sempre a partir das telas de média fidelidade que eu já tinha. A imagem de fundo do tecido da mochila, usada na apresentação do projeto no portfólio, foi gerada no Leonardo AI.';

export const proximosPassos = {
  rotulo: 'Próximos passos',
  titulo: 'O projeto segue em andamento.',
  cards: [
    {
      titulo: 'Nova rodada de testes',
      texto: 
        'Testar o protótipo de alta fidelidade com usuários, com foco em etiquetas, data de validade e alertas, as etapas com menos respostas na primeira rodada.',
    },
    { titulo: 'Google Play', texto: 'É um app real, e a publicação na Play Store está nos planos.' },
    {
      titulo: 'Backlog',
      texto: 'Lista única da casa para toda a família.',
    },
  ],
};

export const equipe = {
  rotulo: 'A equipe',
  pessoas: [
    {
      nome: 'Claudia Ferreira de Mello',
      cargo: 'UX/UI Designer · Product Designer',
      texto: 'Da pesquisa inicial ao teste de usabilidade, tudo menos o código.',
      linkedin: 'https://www.linkedin.com/in/claudia-ferreira-de-mello',
    },
    {
      nome: 'Fabiano Augusto de Mello',
      cargo: 'Engenheiro de software',
      texto: 'Android nativo com Kotlin, Jetpack Compose e acessibilidade.',
      linkedin: 'https://www.linkedin.com/in/fabiano-augusto-de-mello',
    },
  ],
};
