// Conteúdo da página do Fast Money.
// Fontes: apresentação do estudo de caso de 2023 (Google Drive) e prints do estudo de caso no Figma Make.
// Regras: os números do Figma Make (86%, NPS, -62% etc.) eram ilustrativos e NÃO entram aqui.
// Dados reais: 7 entrevistas e 1 estudo de usabilidade moderado com 3 participantes.

const pasta = '/projetos/fast-money';
// Redesign de 2026 (telas exportadas do Figma)
const pasta2026 = '/projetos/fast-money/2026';

export const links = {
  prototipoMobile:
    'https://www.figma.com/proto/6W9joazr9xSCg9YpfkoJTB/Site----Fluxo-de-transfer%C3%AAncia-de-saldo-para-banco?node-id=1101-128&t=Fk59eGVf7a777UnX-1&scaling=min-zoom&content-scaling=fixed&page-id=1094%3A2378&starting-point-node-id=1101%3A2',
  prototipoDesktop:
    'https://www.figma.com/proto/6W9joazr9xSCg9YpfkoJTB/Site----Fluxo-de-transfer%C3%AAncia-de-saldo-para-banco?node-id=1102-486&t=ymUo5iev4YRzmXB1-1&scaling=min-zoom&content-scaling=fixed&page-id=1094%3A2377&starting-point-node-id=1102%3A486&show-proto-sidebar=1',
};

export const hero = {
  rotulo: 'Estudo de caso · UX/UI Design · Fintech',
  titulo: 'Pix com mais clareza,',
  tituloDestaque: 'para errar menos.',
  texto:
    'Fluxo de transferência via Pix para o site responsivo de um banco fictício. Comecei em 2023, a partir de entrevistas com usuários. Em 2026, revisitei o projeto à luz do que os bancos e o próprio Pix passaram a oferecer.',
  aviso: 'Projeto do Certificado Google UX Design (2023) · redesign autoral (2026) · banco fictício',
  imagemDesktop: `${pasta2026}/desktop-2026-06-revisao.webp`,
  // A mesma tela no monitor 3D usado na Home
  imagemMonitor: `${pasta}/monitor-confirmacao-2026.webp`,
  altDesktop:
    'Tela de revisão do Pix no desktop: nome completo do destinatário em destaque, CPF mascarado, banco, alerta de primeiro Pix para a chave e resumo com valor e forma de pagamento',
  imagemMobile: `${pasta2026}/mobile-2026-06-revisao.webp`,
  alturaMobile: 781, // 892 px de altura em 411 de largura, convertido para a largura de 360
  altMobile: 'Tela de revisão do Pix no celular, com o nome do destinatário em destaque e o alerta de primeiro Pix para esta chave',
};

export const ficha = [
  { rotulo: 'Produto', texto: 'Site bancário responsivo, desktop e mobile' },
  { rotulo: 'Período', texto: 'Out–nov/2023 · redesign em dez/2026' },
  { rotulo: 'Meu papel', texto: 'UX/UI Designer, do início ao fim' },
  { rotulo: 'Ferramentas', texto: 'Figma (variáveis, componentes e protótipo) e FigJam' },
];

/** Os quatro capítulos da história do projeto, na linha do tempo e nas aberturas */
export const capitulos = [
  { id: 'entender', numero: '01', titulo: 'Entender o usuário', resumo: 'Entrevistas, persona e jornada' },
  { id: 'iniciar', numero: '02', titulo: 'Iniciar o design', resumo: 'Fluxo, wireframes e telas' },
  { id: 'refinar', numero: '03', titulo: 'Refinar', resumo: 'Teste de usabilidade e ajustes' },
  { id: 'revisitar', numero: '04', titulo: 'Revisitar em 2026', resumo: 'Pesquisa de mercado e redesign' },
  { id: 'aprender', numero: '05', titulo: 'Aprender', resumo: 'Acessibilidade e próximos passos' },
] as const;

export const contexto = {
  rotulo: 'Contexto',
  titulo: 'Um Pix enviado errado é difícil de desfazer.',
  paragrafos: [
    'O Fast Money é um banco fictício, criado como projeto do Certificado Google UX Design (Coursera). O desafio: desenhar o fluxo de transferência via Pix do site responsivo do banco.',
    'O Pix é instantâneo, e essa é a sua força e o seu risco. Uma chave digitada errada, um golpe ou um boleto adulterado podem mandar o dinheiro para a pessoa errada, e reverter isso é burocrático.',
    'Três anos depois, os aplicativos de banco já resolviam parte dessas dores de outro jeito, e o Pix ganhou regras novas, como o agendamento recorrente e o botão de contestação. Voltei ao Fast Money para descobrir o que o meu fluxo de 2023 ainda não oferecia.',
  ],
  responsabilidades: [
    'Entrevistas com usuários',
    'Wireframes em papel e digitais',
    'Protótipos de baixa e alta fidelidade',
    'Estudo de usabilidade',
    'Acessibilidade',
    'Iteração e design responsivo',
    'Pesquisa de mercado (2026)',
    'Design system com variáveis Light e Dark (2026)',
  ],
};

export const entender = {
  pesquisa: {
    titulo: 'O que as entrevistas mostraram',
    texto:
      'Entrevistei 7 pessoas que fazem transferências com frequência e organizei o que ouvi em mapas de empatia. Quem faz muitos Pix comete erros de digitação e se frustra com a burocracia para pedir o dinheiro de volta.',
    numeros: [
      { valor: '7', rotulo: 'entrevistas com usuários' },
      { valor: '3', rotulo: 'pontos de dor principais' },
    ],
  },
  dores: [
    {
      titulo: 'Erro do usuário',
      texto: 'Transferir para a conta ou a pessoa errada por um erro de digitação na chave.',
    },
    {
      titulo: 'Segurança',
      texto: 'O medo de ser induzido a fazer uma transação, como em golpes e boletos adulterados.',
    },
    {
      titulo: 'Clareza',
      texto: 'Não conseguir ver com clareza os dados que digitou antes de confirmar.',
    },
  ],
  persona: {
    nome: 'Thainá',
    descricao: 'Analista contábil · 28 anos · São Paulo',
    bio: 'Usa o banco para as finanças pessoais e as da empresa onde trabalha. Faz vários Pix por semana.',
    citacao: 'Fico com medo de enviar o Pix para a pessoa errada, porque não aparece uma tela clara de confirmação.',
    objetivos: ['Transferir com segurança', 'Conferir os dados antes do envio', 'Ter um comprovante claro e imediato'],
    frustracoes: ['Medo de digitar a chave errada', 'Não ver os dados do destinatário', 'Botão de confirmar pouco visível'],
  },
  jornada: {
    titulo: 'A jornada de Thainá no Pix',
    texto: 'A tensão aparece justamente nas etapas em que um erro custa caro: a chave, o valor e a confirmação.',
    etapas: [
      { titulo: 'Acessa a conta', sentimento: 'tranquila' },
      { titulo: 'Abre o Pix', sentimento: 'tranquila' },
      { titulo: 'Digita a chave', sentimento: 'tensa' },
      { titulo: 'Informa o valor', sentimento: 'tensa' },
      { titulo: 'Confirma o envio', sentimento: 'tensa' },
      { titulo: 'Recebe o comprovante', sentimento: 'aliviada' },
    ],
  },
};

export const iniciar = {
  fluxo: {
    titulo: 'O fluxo antes das telas',
    texto:
      'Antes de desenhar, mapeei o caminho completo: do login por QR Code ao comprovante, incluindo o erro na senha e a escolha entre salvar ou compartilhar o comprovante.',
    imagem: `${pasta}/fluxo-pix.webp`,
    largura: 2000,
    altura: 1738,
    alt: 'Fluxograma do Pix no Fast Money: início, login por QR Code, home com saldo, dados do destinatário, valor, agendamento, confirmação, processamento, verificação da senha com caminho de erro, comprovante e escolha entre salvar ou compartilhar',
  },
  wireframes: {
    titulo: 'Do papel ao digital',
    texto:
      'Os primeiros esboços foram em papel, para testar ideias rápido. Nos wireframes digitais, duas decisões guiaram o fluxo: um resumo dos dados digitados, em letra fácil de ler, e uma etapa extra de validação antes de finalizar.',
  },
  comparadorConfirmacao: {
    titulo: 'A tela de confirmação, do wireframe ao protótipo',
    texto: 'Arraste a divisória para comparar.',
    antes: { imagem: `${pasta}/confirmacao-wireframe.webp`, rotulo: 'Wireframe', alt: 'Wireframe da tela de confirmação, com textos provisórios e ícones de espaço reservado' },
    depois: { imagem: `${pasta}/desktop-confirmacao.webp`, rotulo: 'Alta fidelidade', alt: 'Tela de confirmação em alta fidelidade, com o resumo dos dados num quadro e os botões Cancelar e Confirmar transferência' },
  },
};

export const refinar = {
  estudo: {
    titulo: 'Testar com quem usa',
    texto: 'Com o protótipo navegável pronto, conduzi um estudo de usabilidade para ver onde o fluxo ainda travava.',
    detalhes: [
      { rotulo: 'Formato', texto: 'Moderado e remoto' },
      { rotulo: 'Participantes', texto: '3 pessoas, no Brasil' },
      { rotulo: 'Duração', texto: '40 a 50 minutos cada' },
    ],
  },
  descobertas: [
    {
      titulo: 'Salvar e compartilhar',
      texto: 'Os participantes queriam salvar e compartilhar o comprovante. Entraram as opções no comprovante.',
    },
    {
      titulo: 'Contraste das fontes',
      texto: 'Alguns textos tinham pouco contraste. As fontes ficaram maiores e os campos, mais fáceis de identificar.',
    },
    {
      titulo: 'Ícones do Pix',
      texto: 'Os títulos dos ícones na página inicial do Pix confundiam os participantes e entraram na lista de ajustes.',
    },
  ],
  comparadorLogin: {
    titulo: 'A tela de acesso, antes e depois',
    texto:
      'Depois do teste, a tela de acesso ganhou um título claro, instruções para usar o QR Code e um aviso de segurança. O texto provisório deu lugar a uma imagem.',
    antes: { imagem: `${pasta}/login-antes.webp`, rotulo: 'Antes', alt: 'Tela de acesso antes do teste: QR Code isolado à direita, texto provisório à esquerda e botões no topo' },
    depois: { imagem: `${pasta}/login-depois.webp`, rotulo: 'Depois', alt: 'Tela de acesso depois do teste: “Acesse sua conta com segurança”, instruções para escanear o QR Code, aviso de segurança e links para baixar o app' },
  },
};

export interface TelaFluxo {
  imagem: string;
  titulo: string;
  alt: string;
  /** Só nas telas de celular: altura em 360 de largura */
  altura?: number;
}

// Altura das telas de celular (exportadas com 411 de largura) convertida para 360
const em360 = (alturaOriginal: number) => Math.round((alturaOriginal * 360) / 411);

// Fluxo de 2026 (a tela "Processando" fica fora do carrossel)
export const solucao = {
  rotulo: 'A solução',
  titulo: 'O fluxo completo, tela a tela.',
  texto: 'Navegue pelas etapas do Pix 2026 no desktop e no celular, e pelo Pix em lote, que existe só no desktop.',
  desktop: [
    { imagem: `${pasta2026}/desktop-2026-01-area-pix.webp`, titulo: 'Área Pix', alt: 'Área Pix no desktop: saldo de R$ 350,00, campo “Para quem e quanto?”, ações rápidas, Pix em lote e a lista de recentes e próximos agendados' },
    { imagem: `${pasta2026}/desktop-2026-02-destinatario.webp`, titulo: 'Destinatário', alt: 'Escolha do destinatário, com o campo da chave Pix, favoritos e recentes, e dicas de segurança ao lado' },
    { imagem: `${pasta2026}/desktop-2026-03-valor.webp`, titulo: 'Valor', alt: 'Valor de R$ 1.010,00 com o aviso de que faltam R$ 660,00 de saldo e a opção de pagar com cartão de crédito na próxima etapa' },
    { imagem: `${pasta2026}/desktop-2026-04-pagamento.webp`, titulo: 'Pagamento', alt: 'Forma de pagamento: saldo em conta, crédito à vista ou parcelado no crédito, com juros, IOF e total de cada opção' },
    { imagem: `${pasta2026}/desktop-2026-05-agendar.webp`, titulo: 'Agendar', alt: 'Agendamento do Pix: frequência todo mês, primeiro pagamento e data final, com o resumo do agendamento ao lado' },
    { imagem: `${pasta2026}/desktop-2026-06-revisao.webp`, titulo: 'Revisão', alt: 'Revisão antes de enviar: nome completo de quem recebe em destaque, CPF mascarado, banco, alerta de primeiro Pix para a chave e resumo do Pix' },
    { imagem: `${pasta2026}/desktop-2026-07-senha.webp`, titulo: 'Senha', alt: 'Janela para digitar a senha de 4 dígitos e confirmar o Pix, com o link Esqueci minha senha' },
    { imagem: `${pasta2026}/desktop-2026-08-senha-erro.webp`, titulo: 'Erro', alt: 'Senha incorreta: aviso de que restam 2 tentativas antes do bloqueio por 30 minutos e o botão Tentar de novo' },
    { imagem: `${pasta2026}/desktop-2026-10-comprovante.webp`, titulo: 'Comprovante', alt: 'Pix enviado: comprovante com valor, data, forma de pagamento e ID da transação, opções de baixar PDF e compartilhar e o botão Contestar esta transação' },
    { imagem: `${pasta2026}/desktop-2026-11-comprovante-agendado.webp`, titulo: 'Agendado', alt: 'Comprovante de agendamento, com o aviso de que ainda não foi pago e a lista dos próximos pagamentos' },
    { imagem: `${pasta2026}/desktop-2026-12-contestar.webp`, titulo: 'Contestar', alt: 'Contestar um Pix: opções golpe, não reconheço e fui coagido, campo para contar o que aconteceu e explicação de como funciona a devolução' },
    { imagem: `${pasta2026}/desktop-2026-13-agendados.webp`, titulo: 'Agendados', alt: 'Agendados e automáticos: Pix recorrentes e agendados com opção de cancelar, e a autorização de Pix Automático ao lado' },
  ] satisfies TelaFluxo[],
  mobile: [
    { imagem: `${pasta2026}/mobile-2026-01-area-pix.webp`, titulo: 'Área Pix', altura: em360(892), alt: 'Área Pix no celular, com o saldo, o campo “Para quem e quanto?”, as ações rápidas e os contatos recentes' },
    { imagem: `${pasta2026}/mobile-2026-02-destinatario.webp`, titulo: 'Destinatário', altura: em360(892), alt: 'Destinatário no celular: chave Pix, botões Colar chave e Ler QR code, favoritos e recentes' },
    { imagem: `${pasta2026}/mobile-2026-03-valor.webp`, titulo: 'Valor', altura: em360(892), alt: 'Valor no celular, com o aviso de saldo insuficiente e a escolha entre enviar agora, agendar ou repetir' },
    { imagem: `${pasta2026}/mobile-2026-04-pagamento.webp`, titulo: 'Pagamento', altura: em360(892), alt: 'Formas de pagamento no celular: saldo, crédito à vista e parcelas no crédito com juros e IOF' },
    { imagem: `${pasta2026}/mobile-2026-05-agendar.webp`, titulo: 'Agendar', altura: em360(892), alt: 'Agendamento no celular: frequência, primeiro pagamento, data final e total programado' },
    { imagem: `${pasta2026}/mobile-2026-06-revisao.webp`, titulo: 'Revisão', altura: em360(892), alt: 'Revisão no celular, com o nome de quem recebe em destaque, o alerta de primeiro Pix para a chave e o resumo' },
    { imagem: `${pasta2026}/mobile-2026-07-senha.webp`, titulo: 'Senha', altura: em360(892), alt: 'Senha de 4 dígitos no celular, com teclado numérico e opção de biometria' },
    { imagem: `${pasta2026}/mobile-2026-08-senha-erro.webp`, titulo: 'Erro', altura: em360(892), alt: 'Senha incorreta no celular, com o aviso de tentativas restantes antes do bloqueio' },
    { imagem: `${pasta2026}/mobile-2026-10-comprovante.webp`, titulo: 'Comprovante', altura: em360(892), alt: 'Comprovante no celular: Pix enviado, dados da transação, compartilhar, baixar PDF e contestar' },
    { imagem: `${pasta2026}/mobile-2026-11-comprovante-agendado.webp`, titulo: 'Agendado', altura: em360(892), alt: 'Comprovante de agendamento no celular, com o aviso de que ainda não foi pago' },
    { imagem: `${pasta2026}/mobile-2026-12-contestar.webp`, titulo: 'Contestar', altura: em360(892), alt: 'Contestação no celular, com os motivos golpe, não reconheço e fui coagido e um campo para contar o que aconteceu' },
    { imagem: `${pasta2026}/mobile-2026-13-agendados.webp`, titulo: 'Agendados', altura: em360(892), alt: 'Agendados e automáticos no celular, com recorrentes, agendados e o Pix Automático' },
  ] satisfies TelaFluxo[],
  // Só no desktop
  lote: [
    { imagem: `${pasta2026}/desktop-2026-lote-1-importar.webp`, titulo: 'Importar', alt: 'Pix em lote, etapa Importar: enviar uma planilha, imagem ou texto colado com a lista de pagamentos, com o passo a passo ao lado' },
    { imagem: `${pasta2026}/desktop-2026-lote-2-revisar.webp`, titulo: 'Revisar', alt: 'Revisão da lista: cinco Pix encontrados, quatro prontos e um com chave não encontrada, com a opção de corrigir' },
    { imagem: `${pasta2026}/desktop-2026-lote-3-confirmar.webp`, titulo: 'Confirmar', alt: 'Confirmação do lote: quem vai receber, alerta de chave nova para uma pessoa, pagamento com saldo e resumo do lote' },
    { imagem: `${pasta2026}/desktop-2026-lote-4-senha.webp`, titulo: 'Senha', alt: 'Senha de 4 dígitos para enviar os 4 Pix do lote de uma vez' },
    { imagem: `${pasta2026}/desktop-2026-lote-5-enviado.webp`, titulo: 'Enviado', alt: 'Pix em lote enviado: 4 Pix concluídos, total de R$ 310,00, comprovantes de cada um e o Pix que ficou faltando' },
  ] satisfies TelaFluxo[],
};

// Capítulo 04: o redesign de 2026, a partir da pesquisa de mercado dela (Figma, página "Pesquisa de mercado PIX - 2026")
export const revisitar = {
  mudancas: {
    titulo: 'O que mudou desde 2023',
    texto:
      'Em 2023, o fluxo resolvia o básico: conferir os dados e confirmar com segurança. Em 2026, fiz uma pesquisa de mercado nos apps do Itaú, Inter, Nubank e C6 Bank, olhando só a etapa de transferência por Pix, para listar o que o Fast Money ainda não fazia.',
    bancos: [
      { titulo: 'Itaú', texto: 'Pix por aproximação no app e Pix Automático para cobranças recorrentes.' },
      { titulo: 'Inter', texto: 'Pix pelo WhatsApp e agendamentos à vista na tela inicial, com opção de cancelar.' },
      { titulo: 'Nubank', texto: 'Pix no crédito parcelado, com taxas e parcelas visíveis antes de confirmar, e Pix por texto ou voz.' },
      { titulo: 'C6 Bank', texto: 'Pix recorrente semanal ou mensal e vários Pix de uma vez a partir de um print ou de uma lista.' },
    ],
    nota: 'E o próprio Pix mudou: o agendamento recorrente virou obrigatório para os bancos em 2024, e o botão para contestar uma transação em caso de golpe, em 2025.',
  },
  respostas: {
    titulo: 'Das dores de 2023 às funcionalidades de 2026',
    texto: 'Não quis copiar os bancos. Usei a pesquisa para responder às mesmas três dores que as entrevistas de 2023 revelaram.',
    // Mesmos títulos das dores do capítulo 01
    itens: [
      {
        titulo: 'Erro do usuário',
        texto:
          'Favoritos e recentes logo na primeira etapa, para não digitar a chave toda vez. Na revisão, o nome completo, o banco e parte do CPF aparecem em destaque.',
      },
      {
        titulo: 'Segurança',
        texto:
          'Um alerta quando é o primeiro Pix para aquela chave e um botão “Contestar esta transação” no comprovante, com a explicação de quando ele vale: golpe, fraude ou coerção, não erro de digitação.',
      },
      {
        titulo: 'Clareza',
        texto:
          'Os limites aparecem na hora de digitar o valor, e o comprovante de um Pix agendado avisa, com destaque, que o dinheiro ainda não saiu.',
      },
    ],
  },
  saldo: {
    rotulo: 'Uma dor que a pesquisa de 2023 já apontava',
    titulo: 'Saldo insuficiente deixou de ser um beco sem saída',
    texto:
      'Nas entrevistas, o saldo insuficiente aparecia como um ponto de frustração. Em 2023, o fluxo só avisava e parava. Agora, o aviso aparece na própria tela de valor e leva para a escolha da forma de pagamento: crédito à vista ou parcelado, com juros, IOF e total visíveis antes de confirmar. Quem recebe ganha o valor na hora, e quem paga sabe exatamente quanto vai custar.',
    imagem: `${pasta2026}/mobile-2026-04-pagamento.webp`,
    altura: em360(892),
    alt: 'Tela de forma de pagamento no celular: saldo em conta indisponível, crédito à vista e opções de parcelamento em 3x, 6x e 12x com juros e IOF',
  },
  comparadorConfirmacao: {
    titulo: 'A confirmação, de 2023 para 2026',
    texto:
      'A tela que mais preocupava a Thainá foi a que mais mudou. Em 2023, os dados ficavam num quadro único. Em 2026, quem recebe vem primeiro, com nome completo, banco e parte do CPF, seguido do alerta de primeiro Pix e só depois do resumo do valor.',
    antes: {
      imagem: `${pasta}/desktop-confirmacao.webp`,
      rotulo: '2023',
      alt: 'Confirmação de 2023: resumo com valor, recebedor, CPF mascarado, banco e data, e os botões Cancelar e Confirmar transferência',
    },
    depois: {
      imagem: `${pasta2026}/desktop-2026-06-revisao.webp`,
      rotulo: '2026',
      alt: 'Revisão de 2026: nome completo de quem recebe em destaque, CPF mascarado, banco, alerta de primeiro Pix para a chave e resumo do Pix',
    },
  },
  lote: {
    titulo: 'Pix em lote, pensado para o desktop',
    texto:
      'A Thainá cuida das finanças pessoais e das da empresa onde trabalha, e faz vários Pix por semana. No desktop, criei um fluxo para enviar vários Pix de uma vez a partir de uma planilha, de um print ou de um texto colado. O sistema confere as chaves, marca o que é chave nova ou inválida, e ela revisa um por um antes de autenticar o lote inteiro com uma única senha.',
    imagem: `${pasta2026}/desktop-2026-lote-2-revisar.webp`,
    alt: 'Tela de revisão do Pix em lote no desktop: tabela com cinco Pix, quatro prontos, um com chave nova e um com chave não encontrada destacado em vermelho',
  },
  sistema: {
    titulo: 'Um sistema, não só telas',
    texto:
      'Em 2023, as cores estavam aplicadas direto nas camadas. No redesign, transformei a paleta azul-marinho original em variáveis com modos Light e Dark e montei uma biblioteca de componentes com auto layout: botões, campos, alertas, selos de status e navegação. As mesmas peças montam as versões mobile e desktop, e o modo Dark sai com um clique.',
    // 9 funcionalidades: favoritos e recentes, alerta de primeiro Pix, pagamento com crédito ou parcelado, agendamento recorrente,
    // limites visíveis, comprovante de agendamento, contestação, central de agendados e automáticos, e Pix em lote
    numeros: [
      { valor: '31', rotulo: 'telas novas (13 mobile e 18 desktop)' },
      { valor: '2', rotulo: 'modos de cor, Light e Dark' },
      { valor: '9', rotulo: 'funcionalidades novas no fluxo' },
    ],
  },
};

export const aprender = {
  acessibilidade: {
    titulo: 'Acessibilidade desde o desenho',
    itens: [
      { titulo: 'Hierarquia', texto: 'Tamanhos de título diferentes para deixar clara a ordem de leitura.' },
      { titulo: 'Contraste', texto: 'Cores contrastantes para facilitar a leitura dos dados.' },
      { titulo: 'Texto alternativo', texto: 'Descrição das imagens para quem usa leitores de tela.' },
      { titulo: 'Modo Dark', texto: 'Cores semânticas com versão escura, pensadas para manter o contraste em ambientes com pouca luz.' },
    ],
  },
  impacto: {
    titulo: 'O que os participantes disseram',
    texto:
      'Os participantes acharam o fluxo intuitivo, mais envolvente com as imagens e com uma hierarquia clara das informações.',
    nota: 'Esse retorno é do teste de 2023. A versão de 2026 ainda não foi testada com usuários.',
  },
  aprendizado: {
    titulo: 'O que levo deste projeto',
    texto:
      'Em produtos financeiros, clareza é segurança. Revisitar o Fast Money três anos depois me mostrou que boas soluções envelhecem rápido: as dores continuavam as mesmas, mas as ferramentas para resolvê-las mudaram.',
  },
  proximosPassos: [
    'Testar o fluxo de 2026 com usuários, começando pelo pagamento com crédito e pelo Pix em lote',
    'Validar se o alerta de primeiro Pix reduz de fato o envio para a pessoa errada',
    'Desenhar a versão mobile do Pix em lote e o fluxo de Pix por voz',
  ],
  // Texto dela; ela vai confirmar se reflete exatamente o uso (inclusive o Figma Make)
  ia: 'A pesquisa e o design de 2023 foram feitos sem IA. Em 2026, usei o Claude para levantar a pesquisa de mercado dos bancos e para acelerar a montagem das telas e dos componentes no Figma. As decisões de escopo, de paleta e de fluxo foram minhas, e revisei cada tela antes de publicar. Também usei IA para reorganizar a apresentação deste estudo de caso.',
};
